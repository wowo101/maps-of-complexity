// The river view: the reading's SVG, fetched from the build the first time the River tab opens
// and inserted into a map area that scrolls both ways, so the page's custom properties colour it.
// It first shows as wide as its area (Fit), centred vertically; at full size with the selection in
// view when the link names one; and on a narrow screen at full size at its latest years. Zoomed out
// to the whole river it keeps to the area's right edge. A band or a strand may have
// more than one element with its id (a band's thread and labels, a strand's copies beneath and over
// other bands); the highlight writes `--o` and the classes on all of them, moves the strands it
// lights over the bands and under the labels, and fades a strand out of its bands where it is fainter. The year axis sits in the sticky
// map head and along the area's foot, and follows the area's horizontal scroll and the zoom; ctrl+wheel (which Chromium and
// Firefox send for a trackpad pinch), Safari's gesture events and a two-finger touch pinch zoom
// about the pointer.
import { LENSES, LENS_KEY, type Lens } from "../river/lens";
import { decadeTicks } from "../river/decades";
import type { Selected } from "./selection";
import type { DisplayState, Drawing, ViewEnv, ViewWork, ZoomControl } from "./types";
import { applyMarks, HOVER_BACKDROP, INFLUENCE_REST, type Highlight } from "./highlight";
import { wireMap, type MapHandlers } from "./interact";
import { wireTip } from "./tip";
import { NARROW, storeChoice, storedChoice } from "./display";
import { workLabel } from "../works";

export type { Lens };
const AXIS_H = 24;
const MAX_ZOOM = 8;

interface RiverDrawing extends Drawing {
  // the works and events, shown or hidden
  setDisplay(d: DisplayState): void;
  // draws another reading: true once drawn, false when a later choice overtook it; rejects,
  // leaving the drawn one, when it cannot be fetched
  setLens(lens: Lens): Promise<boolean>;
  // scrolls a selected band's start, or a selected strand, into view when it is out of it; the
  // first time the river is shown, puts it where it opens
  reveal(s: Selected): void;
  readonly zoom: ZoomControl;
}

// the strands lit are moved into the SVG's `plift` group, over the bands, in the order they are
// drawn in, and back to where they were (a placeholder marks the place) when no longer lit
const placeOf = new WeakMap<Element, Comment>();
function lift(node: SVGGElement, on: boolean, layer: SVGGElement): void {
  const placeholder = placeOf.get(node);
  if (on && !placeholder) {
    const mark = document.createComment("");
    node.before(mark);
    placeOf.set(node, mark);
    const next = [...layer.children].find((c) => mark.compareDocumentPosition(placeOf.get(c)!) & Node.DOCUMENT_POSITION_FOLLOWING);
    layer.insertBefore(node, next ?? null);
  } else if (!on && placeholder) {
    placeholder.replaceWith(node);
    placeOf.delete(node);
  }
}

// A custom property written only when its value changes, so an apply touches only what moved
const written = new WeakMap<Element, Map<string, string>>();
function setVar(el: HTMLElement | SVGElement, name: string, value: string): void {
  let m = written.get(el);
  if (!m) written.set(el, (m = new Map()));
  if (m.get(name) === value) return;
  m.set(name, value);
  el.style.setProperty(name, value);
}

// the SVG's marks, found once per drawing
const nodesOf = new WeakMap<SVGSVGElement, { bars: [number, SVGGElement][]; works: SVGGElement[]; links: SVGGElement[]; conns: SVGGElement[] }>();
function marksOf(svg: SVGSVGElement) {
  let n = nodesOf.get(svg);
  if (!n) {
    const all = <T extends Element>(sel: string) => [...svg.querySelectorAll<T>(sel)];
    n = { bars: all<SVGGElement>(".pbar").map((node) => [Number(node.dataset.id), node]), works: all<SVGGElement>(".pwork"), links: all<SVGGElement>(".pwork-links"), conns: all<SVGGElement>(".pconn") };
    nodesOf.set(svg, n);
  }
  return n;
}

// While a band or strand is hovered with nothing selected, the river sets everything outside the
// hovered group further back than the other views do (the group stays as it is), so the group
// stands out against the many bands around it
const RIVER_BACKDROP = 0.4 / HOVER_BACKDROP;
function riverHighlight(h: Highlight): Highlight {
  const selection = [...h.paradigms.values()].some((s) => s.focus) || [...h.influences.values()].some((s) => s.focus);
  const hovering = [...h.paradigms.values()].some((s) => s.lit) || [...h.influences.values()].some((s) => s.lit);
  if (selection || !hovering) return h;
  const back = <S extends { opacity: number; lit: boolean }>(m: Map<number, S>) => new Map([...m].map(([id, s]) => [id, s.lit ? s : { ...s, opacity: s.opacity * RIVER_BACKDROP }]));
  return { ...h, paradigms: back(h.paradigms), influences: back(h.influences) };
}

// A highlight written onto the river's SVG (exported for WORK/river/layering's page too)
export function applyRiver(svg: SVGSVGElement, h: Highlight): void {
  const marks = marksOf(svg);
  // a band's thread carries its id too
  applyMarks(marks.bars, h);
  for (const node of marks.works) node.classList.toggle("is-hot", h.work === Number(node.dataset.id));
  // a work's lines show while the work is hovered, or its anchor is hovered or selected, or with a
  // selection, when they reach it; a line to a hidden paradigm hides
  for (const node of marks.links) {
    const id = Number(node.dataset.id), anchor = h.paradigms.get(Number(node.dataset.anchor));
    if (!anchor) continue;
    const lines = [...node.querySelectorAll<SVGElement>("[data-to]")];
    const ends = [Number(node.dataset.anchor), ...lines.map((t) => Number(t.dataset.to))];
    const on = h.work === id || anchor.hovered || anchor.focus || ends.some((e) => h.paradigms.get(e)?.focus);
    node.classList.toggle("is-on", on && !anchor.hidden);
    node.classList.toggle("is-hot", h.work === id);
    setVar(node, "--o", String(h.work === id ? 1 : Math.min(...ends.map((e) => h.paradigms.get(e)?.opacity ?? 1), 1)));
    for (const t of lines) t.classList.toggle("is-hidden", h.paradigms.get(Number(t.dataset.to))?.hidden ?? false);
  }
  // strands a band's hover lifts over the bands let the pointer through, so the hover stays on the
  // band under it (it would pass to a lifted strand and light only that); a selection's, and a
  // hovered strand, take presses
  svg.classList.toggle("has-selection", [...h.paradigms.values()].some((s) => s.focus) || [...h.influences.values()].some((s) => s.focus));
  svg.classList.toggle("hover-band", [...h.paradigms.values()].some((s) => s.hovered));
  const layer = svg.querySelector<SVGGElement>(".plift")!;
  const faded = new Set<number>();
  for (const node of marks.conns) {
    const id = Number(node.dataset.id), s = h.influences.get(id);
    if (!s) continue;
    // the strand at its two ends is as strong as its bands there, and in between as its own
    // opacity (the resting one is drawn at full strength); the group takes the strongest of the
    // three and the fade the rest as fractions of it, a weak line's as a strand's. A hidden strand
    // stays at its own throughout
    const own = Math.min(1, s.opacity / INFLUENCE_REST), plain = s.hidden, weak = node.classList.contains("pweak");
    const end = (id: string | undefined) => (plain ? own : (h.paradigms.get(Number(id))?.opacity ?? own));
    const a = end(node.dataset.source), b = end(node.dataset.target), top = Math.max(own, a, b, 1e-3);
    setVar(node, "--o", String(s.opacity));
    setVar(node, "--og", String(top));
    node.classList.toggle("is-hidden", s.hidden);
    node.classList.toggle("is-lit", s.lit);
    // the fade mask is drawn only while the strand fades somewhere along it
    node.classList.toggle("is-faded", a < top || own < top || b < top);
    // a weak line, shown only while lit, stays beneath the bands and blends with them; a strand's
    // copy over the bands stays where it is, hidden while the strand is lit (river.css)
    lift(node, s.lit && !plain && !weak && !node.classList.contains("pover"), layer);
    if (faded.has(id)) continue;
    faded.add(id);
    const fade = svg.getElementById(`river-fg-${id}`) as SVGElement | null;
    if (!fade) continue;
    setVar(fade, "--fa", String(a / top));
    setVar(fade, "--fm", String(own / top));
    setVar(fade, "--fb", String(b / top));
  }
}

// A work's label, written from the works data the first time it is to show: on its own hover or
// with its band's selection (where `data-l` puts it, river/svg.ts)
function labelWorks(svg: SVGSVGElement, works: Map<number, ViewWork>): void {
  for (const node of svg.querySelectorAll<SVGGElement>(".pwork.is-hot, .pworks.is-focus .pwork")) {
    const work = works.get(Number(node.dataset.id));
    if (!work || node.querySelector(".pwork-label")) continue;
    const [x, y, ...flags] = node.dataset.l!.split(" ");
    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("class", "pwork-label");
    text.setAttribute("x", x!);
    text.setAttribute("y", y!);
    text.setAttribute("dominant-baseline", "central");
    if (flags.includes("e")) text.setAttribute("text-anchor", "end");
    text.textContent = workLabel(work);
    node.append(text);
  }
}

// the SVG's own size and time axis, which it carries (viewBox, data-years, data-margins)
function frameOf(svg: SVGSVGElement) {
  const [, , width, height] = svg.getAttribute("viewBox")!.split(" ").map(Number) as [number, number, number, number];
  const [y0, y1] = svg.dataset.years!.split(" ").map(Number) as [number, number];
  const [ml, mr] = svg.dataset.margins!.split(" ").map(Number) as [number, number];
  return { width, height, years: [y0, y1] as const, x: (t: number) => ml + ((t - y0) * (width - ml - mr)) / (y1 - y0) };
}

// the SVG's top in the area's scrolled coordinates (the margin above it)
const topOf = (area: HTMLElement, svg: SVGSVGElement) => svg.getBoundingClientRect().top - area.getBoundingClientRect().top + area.scrollTop;

// the year axis at scale k: a label every ten years, kept at its own size whatever the zoom
function axisSvg(frame: ReturnType<typeof frameOf>, k: number): string {
  const ticks = decadeTicks(...frame.years).map((t) => `<text x="${(frame.x(t) * k).toFixed(1)}" y="16" text-anchor="middle">${t}</text>`).join("");
  return `<svg width="${frame.width * k}" height="${AXIS_H}" aria-hidden="true">${ticks}</svg>`;
}

// Zoom by size: the area scrolls both ways, so a zoom resizes the SVG and keeps a point (the
// pointer's, or the middle of the view) where it was. Fit (`reset`) makes the river exactly as wide
// as the area, centred vertically, and keeps that as the area resizes; the scale runs from the
// whole river in the area (the smaller of its width's and its height's ratio, the height less the
// SVG's margins) to MAX_ZOOM times full size. A river narrower than the area keeps to its right
// edge (river.css), so the years and the axes stay aligned with it. Where the area is scrolled is
// kept while it is shown and restored when its tab opens again; a scroll the code makes goes through
// `scrollTo`, which keeps it at once, so the restore cannot undo it
interface ScrollZoom extends ZoomControl {
  k(): number;
  apply(): void;
  scrollTo(left: number, top: number): void;
}
function scrollZoom(area: HTMLElement, strips: HTMLElement[], getSvg: () => SVGSVGElement | null): ScrollZoom {
  let k = 1, fitted = false;
  // where the area was scrolled while shown, which a hidden tab (no layout, no scroll) loses
  let shown = true, kept = { left: 0, top: 0 };
  const widthK = (svg: SVGSVGElement) => area.clientWidth / frameOf(svg).width;
  const minK = (svg: SVGSVGElement) => {
    const f = frameOf(svg), css = getComputedStyle(svg);
    const room = area.clientHeight - parseFloat(css.marginTop) - parseFloat(css.marginBottom);
    return Math.min(widthK(svg), room / f.height);
  };
  // the SVG's left edge in the area's scrolled coordinates (above zero while it keeps to the right)
  const leftOf = (svg: SVGSVGElement) => svg.getBoundingClientRect().left - area.getBoundingClientRect().left + area.scrollLeft;
  const follow = () => {
    const svg = getSvg(), left = svg ? leftOf(svg) : 0;
    for (const strip of strips) {
      const axis = strip.querySelector("svg");
      if (axis) axis.style.transform = `translateX(${left - area.scrollLeft}px)`;
    }
    if (shown) kept = { left: area.scrollLeft, top: area.scrollTop };
  };
  // kept at once while the area has a layout, before the observer learns that its tab opened again
  const scrollTo = (left: number, top: number) => {
    area.scrollLeft = left;
    area.scrollTop = top;
    follow();
    if (area.clientWidth > 0) kept = { left: area.scrollLeft, top: area.scrollTop };
  };
  const apply = () => {
    const svg = getSvg();
    if (!svg) return;
    const f = frameOf(svg);
    // the size as a style, over the stylesheet's automatic width and height
    svg.style.width = `${f.width * k}px`;
    svg.style.height = `${f.height * k}px`;
    for (const strip of strips) strip.innerHTML = axisSvg(f, k);
    follow();
  };
  const at = (next: number, clientX?: number, clientY?: number) => {
    const svg = getSvg();
    if (!svg) return;
    const box = area.getBoundingClientRect();
    const px = clientX === undefined ? area.clientWidth / 2 : clientX - box.left;
    const py = clientY === undefined ? area.clientHeight / 2 : clientY - box.top;
    const top = topOf(area, svg), left = leftOf(svg), cx = (area.scrollLeft + px - left) / k, cy = (area.scrollTop + py - top) / k;
    k = Math.max(minK(svg), Math.min(MAX_ZOOM, next));
    fitted = false;
    apply();
    scrollTo(cx * k + leftOf(svg) - px, cy * k + top - py);
  };
  // the river as wide as the area, centred vertically; on a refit (`keep`) the point at the middle of
  // the view stays at the same share of the river's height, so a scroll made since is not undone
  let fitWidth = 0;
  const fit = (keep = false) => {
    const svg = getSvg();
    if (!svg) return;
    const share = (area.scrollTop + area.clientHeight / 2) / Math.max(1, area.scrollHeight);
    k = widthK(svg);
    apply();
    fitted = true;
    fitWidth = area.clientWidth;
    scrollTo(0, keep ? share * area.scrollHeight - area.clientHeight / 2 : (area.scrollHeight - area.clientHeight) / 2);
  };
  area.addEventListener("scroll", follow, { passive: true });
  new ResizeObserver(() => {
    if (area.clientWidth === 0) {
      shown = false;
      return;
    }
    if (!shown) {
      shown = true;
      area.scrollLeft = kept.left;
      area.scrollTop = kept.top;
    }
    // only a new width refits; a tab opening again keeps the scroll it restored or a reveal made
    if (fitted && area.clientWidth !== fitWidth) fit(true);
  }).observe(area);
  // ctrl+wheel, which a trackpad pinch sends, zooms about the pointer; a plain wheel scrolls
  area.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      // a pinch Safari also sends as gesture events zooms by those alone
      if (gesturing) return;
      at(k * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.05 : 0.002)), e.clientX, e.clientY);
    },
    { passive: false },
  );
  // two fingers pinch about their middle; one finger scrolls natively, and a pinch the browser
  // has already taken as a scroll (its moves can no longer be cancelled) is left to it
  let pinch: { d: number; k: number } | "native" | null = null;
  const span = (t: TouchList) => Math.hypot(t[0]!.clientX - t[1]!.clientX, t[0]!.clientY - t[1]!.clientY);
  area.addEventListener("touchstart", (e) => { pinch = e.touches.length === 2 ? { d: span(e.touches), k } : null; }, { passive: true });
  area.addEventListener(
    "touchmove",
    (e) => {
      if (!pinch || pinch === "native" || e.touches.length !== 2) return;
      if (!e.cancelable) {
        pinch = "native";
        return;
      }
      e.preventDefault();
      const [a, b] = [e.touches[0]!, e.touches[1]!];
      at((pinch.k * span(e.touches)) / pinch.d, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
    },
    { passive: false },
  );
  area.addEventListener("touchend", (e) => { if (e.touches.length < 2) pinch = null; });
  // Safari sends a trackpad pinch as gesture events with the scale since its start, and zooms the
  // page unless they are cancelled; on a touch screen it sends them beside the touches, which zoom
  // (a pinch the touches zoom, or the browser took as a scroll, is left to them)
  let gesture = k, gesturing = false;
  type Gesture = Event & { scale: number; clientX: number; clientY: number };
  area.addEventListener("gesturestart", (e) => { e.preventDefault(); gesture = k; gesturing = true; });
  area.addEventListener("gesturechange", (e) => {
    e.preventDefault();
    const g = e as Gesture;
    if (!pinch && g.scale > 0) at(gesture * g.scale, g.clientX, g.clientY);
  });
  area.addEventListener("gestureend", (e) => { e.preventDefault(); gesturing = false; });
  return { zoomBy: (f) => at(k * f), reset: () => fit(), k: () => k, apply, scrollTo };
}

async function loadRiver(area: HTMLElement, strips: HTMLElement[], base: string, lens: Lens, handlers: MapHandlers, works: ViewWork[], arrived: Promise<void>): Promise<RiverDrawing> {
  let svg: SVGSVGElement | null = null;
  let worksOn = true;
  let last: Highlight | null = null;
  // the works the labels and the tooltip read, filled when the page's details arrive, and the
  // labels a selection already shows written then
  const workMap = new Map(works.map((w) => [w.id, w]));
  void arrived.then(() => {
    for (const w of works) workMap.set(w.id, w);
    if (svg) labelWorks(svg, workMap);
  });
  let request = 0;
  let zoom: ScrollZoom | null = null;
  // only the latest request draws; one that fails leaves the drawn reading as it was
  const insert = async (l: Lens): Promise<boolean> => {
    const mine = ++request;
    area.dataset.ready = "false";
    let text: string;
    try {
      const res = await fetch(`${base}/timeline/${l}.svg`);
      if (!res.ok) throw new Error(`river ${l}: ${res.status}`);
      text = await res.text();
    } catch (e) {
      if (mine !== request) return false;
      if (svg) area.dataset.ready = "true";
      throw e;
    }
    if (mine !== request) return false;
    // a band focused from the keyboard keeps the focus in the new drawing
    const active = document.activeElement;
    const focused = active && area.contains(active) ? active.closest<SVGGElement>(".pbar[tabindex]")?.dataset.id : undefined;
    area.innerHTML = text;
    svg = area.querySelector<SVGSVGElement>("svg.priver")!;
    // the area's zoom, pointer and tooltip listeners, attached once, with the first drawing
    if (!zoom) {
      zoom = scrollZoom(area, strips, () => svg);
      wireMap(area, handlers);
      wireTip(area, workMap);
    }
    svg.classList.toggle("works-on", worksOn);
    zoom.apply();
    if (last) {
      applyRiver(svg, riverHighlight(last));
      labelWorks(svg, workMap);
    }
    if (focused) svg.querySelector<SVGGElement>(`.pbar[data-id="${focused}"][tabindex]`)?.focus({ preventScroll: true });
    area.dataset.lens = l;
    area.dataset.ready = "true";
    return true;
  };
  await insert(lens);
  const drawn = zoom!;
  // the point a selection shows, in the area's scrolled coordinates, and how far across the view
  // it should sit; null when the river does not draw it
  const pointOf = (sel: Selected): { x: number; y: number; at: number } | null => {
    if (!svg || !sel || sel.kind === "person") return null;
    const k = drawn.k(), top = topOf(area, svg), box = area.getBoundingClientRect();
    if (sel.kind === "paradigm") {
      const mid = svg.querySelector<SVGPathElement>(`#river-mid-${sel.id}`);
      if (!mid) return null;
      // the SVG's left edge in the area's scrolled coordinates, above zero while it keeps to the right
      const q = mid.getPointAtLength(0), left = svg.getBoundingClientRect().left - box.left + area.scrollLeft;
      return { x: q.x * k + left, y: q.y * k + top, at: 0.15 };
    }
    const el = svg.querySelector<SVGGElement>(`.pconn[data-id="${sel.id}"]:not([mask])`);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - box.left + area.scrollLeft, y: r.top + r.height / 2 - box.top + area.scrollTop, at: 0.5 };
  };
  // a point is seen when it lies in the left 70 per cent of the view (a band runs on to the
  // right) and a tenth inside its top and bottom; otherwise it is scrolled to
  const show = (p: { x: number; y: number; at: number }) => {
    const w = area.clientWidth, h = area.clientHeight;
    const seen = p.x >= area.scrollLeft + w * 0.05 && p.x <= area.scrollLeft + w * 0.7 && p.y >= area.scrollTop + h / 10 && p.y <= area.scrollTop + h * 0.9;
    if (!seen) drawn.scrollTo(p.x - w * p.at, p.y - h / 2);
  };
  // where the river opens, the first time it is shown with a layout: with a selection it draws,
  // at full size, centred vertically and the selection in view; with none, as wide as the area, or on a narrow
  // screen at full size, centred vertically and scrolled to its latest years
  let placed = false;
  const place = (sel: Selected) => {
    placed = true;
    const middle = (area.scrollHeight - area.clientHeight) / 2;
    // a narrow screen opens at full size on the latest years: fitted, the largest labels would be under 3 px
    if (pointOf(sel)) {
      drawn.scrollTo(0, middle);
      show(pointOf(sel)!);
    } else if (matchMedia(NARROW).matches) drawn.scrollTo(area.scrollWidth - area.clientWidth, middle);
    else drawn.reset();
  };
  return {
    apply(h) {
      last = h;
      if (!svg) return;
      applyRiver(svg, riverHighlight(h));
      labelWorks(svg, workMap);
    },
    setLens: insert,
    setDisplay(d) {
      worksOn = d.works;
      svg?.classList.toggle("works-on", worksOn);
    },
    reveal(sel) {
      if (!svg || area.clientWidth === 0) return;
      if (!placed) return place(sel);
      const p = pointOf(sel);
      if (p) show(p);
    },
    zoom: drawn,
  };
}

// The reading last chosen, kept in local storage
const storedLens = (): Lens => storedChoice(LENS_KEY, LENSES);

// The river once drawn, which the reading switch redraws
let river: RiverDrawing | undefined;
let lensWired = false;

// The reading switch's radios, set from storage and wired once for the page: before the river
// loads, a choice is stored for the load; after, it is drawn and stored once drawn, and a reading
// that cannot be fetched leaves the drawn one and its radio
function wireLens(boxes: HTMLInputElement[], area: HTMLElement): void {
  for (const box of boxes) {
    box.checked = box.value === storedLens();
    box.addEventListener("change", () => {
      if (!box.checked) return;
      const lens = box.value as Lens;
      const store = () => storeChoice(LENS_KEY, lens);
      if (!river) return store();
      river.setLens(lens).then((drawn) => drawn && store(), (e: unknown) => {
        console.error(e);
        for (const b of boxes) b.checked = b.value === area.dataset.lens;
      });
    });
  }
}

// The view's mount: the river fetched in the reading last chosen, the first time its tab opens;
// placed where it opens by the page's first `reveal` once shown
export async function mountRiver(env: ViewEnv): Promise<RiverDrawing> {
  const area = env.surface;
  const boxes = [...document.querySelectorAll<HTMLInputElement>('input[name="riverLens"]')];
  if (!lensWired) wireLens(boxes, area);
  lensWired = true;
  // the year axis twice: in the sticky map head (the registry's strip) and along the area's foot
  // (kept from an earlier attempt whose fetch failed, so a retry adds no second one)
  let foot = area.nextElementSibling as HTMLElement | null;
  if (!foot?.classList.contains("river-axis-foot")) {
    foot = document.createElement("div");
    foot.className = "river-axis-foot";
    foot.setAttribute("aria-hidden", "true");
    area.after(foot);
  }
  river = await loadRiver(area, [env.strip!, foot], env.base, storedLens(), env.handlers, env.data.works, env.details.ready);
  // a reading chosen while the river loaded is drawn now
  const chosen = boxes.find((b) => b.checked);
  if (chosen && chosen.value !== area.dataset.lens) chosen.dispatchEvent(new Event("change"));
  return river;
}
