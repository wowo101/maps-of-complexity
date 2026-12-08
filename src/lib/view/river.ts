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
// about the pointer. Pointing at either axis, or stepping along the head axis by keyboard, reads a
// year, which a rule marks across the river and both axes; a press keeps it (the page lights the
// programmes near their peak of generativity then, which the SVG carries).
import { HEIGHTS, HEIGHTS_KEY, HEIGHTS_RENAMED, LENSES, LENS_KEY, riverFile, type HeightScale, type Lens } from "../river/lens";
import { decadeTicks } from "../river/decades";
import type { Selected } from "./selection";
import type { DisplayState, Drawing, ViewData, ViewEnv, ViewWork, ZoomControl } from "./types";
import { counterRiver, type CounterRiver } from "../river/counter";
import { decodeField, type RiverField } from "../river/field";
import { counterOf, drawCounter, influenceTip } from "./counter";
import { applyMoves, drawMoves, movesOf, moveTip } from "./moves";
import { applyMarks, HOVER_BACKDROP, INFLUENCE_REST, type Highlight } from "./highlight";
import { wireMap, type MapHandlers, type Target, type YearReport } from "./interact";
import { wireTip } from "./tip";
import { NARROW, storeChoice, storedChoice } from "./display";
import { workLabel } from "../works";
import { decodeNear, nearIn, type NearYears } from "../generative";

export type { Lens };
const AXIS_H = 24;
const MAX_ZOOM = 8;
// leaving the axis clears its year after this, as leaving a mark clears its hover (interact.ts)
const AXIS_CLEAR = 100;

// the programmes near their peak in each measured year, which the SVG carries (`data-near`), read once
const nearCache = new WeakMap<SVGSVGElement, NearYears>();
const nearOf = (svg: SVGSVGElement): NearYears => nearCache.get(svg) ?? nearCache.set(svg, decodeNear(svg.dataset.near ?? "")).get(svg)!;
// the first and last measured years
const spanOf = (svg: SVGSVGElement): readonly [number, number] => { const n = nearOf(svg); return [n.from, n.from + n.years.length - 1]; };
// a year label on the axis keeps this far from the year shown, whose label it would touch
const AXIS_CLEARANCE = 28;

interface RiverDrawing extends Drawing {
  // the works and events, shown or hidden
  setDisplay(d: DisplayState): void;
  // draws another reading, or the bands in another scale of heights: true once drawn, false when a
  // later choice overtook it; rejects, leaving the drawn one, when it cannot be fetched
  setLens(lens: Lens): Promise<boolean>;
  setHeights(heights: HeightScale): Promise<boolean>;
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
const nodesOf = new WeakMap<SVGSVGElement, { bars: [number, SVGGElement][]; works: SVGGElement[]; links: [SVGGElement, SVGElement[]][]; conns: SVGGElement[]; hits: SVGUseElement[] }>();
function marksOf(svg: SVGSVGElement) {
  let n = nodesOf.get(svg);
  if (!n) {
    const all = <T extends Element>(sel: string) => [...svg.querySelectorAll<T>(sel)];
    n = { bars: all<SVGGElement>(".pbar").map((node) => [Number(node.dataset.id), node]), works: all<SVGGElement>(".pwork"), links: all<SVGGElement>(".pwork-links").map((node) => [node, [...node.querySelectorAll<SVGElement>("[data-to]")]]), conns: all<SVGGElement>(".pconn"), hits: all<SVGUseElement>(".phit use") };
    nodesOf.set(svg, n);
  }
  return n;
}

// The river previews a hover as the selection it would be: a hovered band, influence or person
// fades the rest by influence distance exactly as selecting it does (`Highlight.preview`), with no
// band pressed and the hover's own network lit (which lifts its strands); the hovered or selected
// band itself is drawn with more emphasis (`is-centre`, river.css). A year pointed at, or a work
// hovered, lights its group and sets everything else further back than the other views do, so the
// group stands out against the many bands around it
const RIVER_BACKDROP = 0.4 / HOVER_BACKDROP;
function riverHighlight(h: Highlight): Highlight {
  const selection = [...h.paradigms.values()].some((s) => s.focus) || [...h.influences.values()].some((s) => s.focus);
  if (selection) return h;
  if (h.preview) {
    const p = h.preview;
    const paradigms = new Map([...p.paradigms].map(([id, s]) => { const own = h.paradigms.get(id)!; return [id, { ...s, focus: false, lit: own.lit, hovered: own.hovered, centre: own.centre }]; }));
    const influences = new Map([...p.influences].map(([id, s]) => [id, { ...s, focus: false, lit: h.influences.get(id)!.lit }]));
    return { ...h, paradigms, influences };
  }
  const hovering = h.byYear || [...h.paradigms.values()].some((s) => s.lit) || [...h.influences.values()].some((s) => s.lit);
  if (!hovering) return h;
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
  for (const [node, lines] of marks.links) {
    const id = Number(node.dataset.id), anchor = h.paradigms.get(Number(node.dataset.anchor));
    if (!anchor) continue;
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
  yearRule(svg, h.year);
  // a hidden strand's hit area takes no pointer
  for (const node of marks.hits) node.classList.toggle("is-hidden", h.influences.get(Number(node.dataset.id))?.hidden ?? false);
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
    // a lit strand of the band a selection or hover centres on takes that band's richer colour, so it
    // meets the band with no step where it joins it (river.css)
    const centred = (end: string | undefined) => h.paradigms.get(Number(end))?.centre === true;
    node.classList.toggle("is-centre", s.lit && !weak && (centred(node.dataset.source) || centred(node.dataset.target)));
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

// What the pointer is on, outlined in an SVG of its own laid over the river at its size: a band's body
// (its outline and windows) or a strand's ribbon, copied without their fills, 1.5 px on screen outside
// the shape (a stroke twice that, masked by the shape, so the seams between a body's pieces show no
// line). It follows the river as it zooms or the area resizes, and `again` draws it anew after a new
// drawing replaces the area's content
interface Outliner {
  show: (t: Target) => void;
  again: () => void;
}
function pointerOutline(area: HTMLElement, getSvg: () => SVGSVGElement | null): Outliner {
  const NS = "http://www.w3.org/2000/svg";
  const over = document.createElementNS(NS, "svg");
  over.setAttribute("class", "river-pointed");
  over.setAttribute("aria-hidden", "true");
  let watched: SVGSVGElement | null = null, current: Target = null;
  const place = () => {
    const svg = getSvg();
    if (!svg || !over.isConnected) return;
    const r = svg.getBoundingClientRect(), a = area.getBoundingClientRect(), view = svg.viewBox.baseVal;
    over.setAttribute("viewBox", `${view.x} ${view.y} ${view.width} ${view.height}`);
    over.style.left = `${r.left - a.left + area.scrollLeft}px`;
    over.style.top = `${r.top - a.top + area.scrollTop}px`;
    over.style.width = `${r.width}px`;
    over.style.height = `${r.height}px`;
    over.style.strokeWidth = String((3 * view.width) / Math.max(r.width, 1));
  };
  const resized = new ResizeObserver(place);
  const show = (t: Target) => {
    current = t;
    const svg = getSvg();
    const refs = !svg ? [] : t?.kind === "paradigm" ? [`river-ob-${t.id}`, `river-ow-${t.id}`] : t?.kind === "relationship" ? [`river-r-${t.id}`] : [];
    const found = refs.flatMap((id) => svg!.getElementById(id) ?? []);
    if (!found.length || !svg) return void over.replaceChildren();
    // the shapes again, without their ids and the paint the river gives them
    const copies = (fill: string) => found.map((el) => {
      const c = el.cloneNode(true) as SVGElement;
      for (const n of [c, ...c.querySelectorAll("*")]) for (const k of ["id", "fill", "fill-opacity"]) n.removeAttribute(k);
      c.setAttribute("fill", fill);
      return c;
    });
    const view = svg.viewBox.baseVal, box = { x: view.x - view.width, y: view.y - view.height, width: 3 * view.width, height: 3 * view.height };
    const mask = document.createElementNS(NS, "mask"), ground = document.createElementNS(NS, "rect"), lines = document.createElementNS(NS, "g");
    mask.id = "river-pointed-mask";
    mask.setAttribute("maskUnits", "userSpaceOnUse");
    for (const [k, v] of Object.entries(box)) {
      mask.setAttribute(k, String(v));
      ground.setAttribute(k, String(v));
    }
    ground.setAttribute("fill", "white");
    mask.append(ground, ...copies("black"));
    lines.setAttribute("mask", "url(#river-pointed-mask)");
    lines.dataset.kind = t!.kind;
    lines.dataset.id = String(t!.id);
    lines.append(...copies("none"));
    over.replaceChildren(mask, lines);
    if (!over.isConnected) area.append(over);
    if (watched !== svg) {
      resized.disconnect();
      resized.observe(svg);
      resized.observe(area);
      watched = svg;
    }
    place();
  };
  return { show, again: () => show(current) };
}

// The year pointed at on the axis, as a rule from one axis to the other, over everything and taking
// no pointer
function yearRule(svg: SVGSVGElement, year: number | null): void {
  let rule = svg.querySelector<SVGLineElement>(":scope > .pyear-rule");
  if (year === null) return void rule?.remove();
  if (!rule) {
    rule = document.createElementNS("http://www.w3.org/2000/svg", "line");
    rule.setAttribute("class", "pyear-rule");
    svg.append(rule);
  }
  const f = frameOf(svg), x = f.x(year).toFixed(2);
  rule.setAttribute("x1", x);
  rule.setAttribute("x2", x);
  // past the drawing's margins to the area's edges, which clip it
  rule.setAttribute("y1", String(-f.height));
  rule.setAttribute("y2", String(2 * f.height));
  rule.dataset.year = String(year);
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
  const per = (width - ml - mr) / (y1 - y0);
  return { width, height, years: [y0, y1] as const, x: (t: number) => ml + (t - y0) * per, t: (x: number) => y0 + (x - ml) / per };
}

// the SVG's top in the area's scrolled coordinates (the margin above it)
const topOf = (area: HTMLElement, svg: SVGSVGElement) => svg.getBoundingClientRect().top - area.getBoundingClientRect().top + area.scrollTop;

// the year axis at scale k: a label every ten years, kept at its own size whatever the zoom, and the
// year shown, if any, as a rule with its label, the decades' labels it would touch left out
function axisSvg(frame: ReturnType<typeof frameOf>, k: number, year: number | null): string {
  const at = year === null ? null : frame.x(year) * k;
  const ticks = decadeTicks(...frame.years).filter((t) => at === null || Math.abs(frame.x(t) * k - at) >= AXIS_CLEARANCE).map((t) => `<text x="${(frame.x(t) * k).toFixed(1)}" y="16" text-anchor="middle">${t}</text>`).join("");
  const x = at === null ? 0 : at.toFixed(1);
  const rule = year === null ? "" : `<line class="paxis-rule" x1="${x}" x2="${x}" y1="0" y2="${AXIS_H}"/><text class="paxis-year" x="${x}" y="16" text-anchor="middle">${year}</text>`;
  return `<svg width="${frame.width * k}" height="${AXIS_H}" aria-hidden="true">${ticks}${rule}</svg>`;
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
  // redraws the axes, for the year pointed at
  axes(): void;
  scrollTo(left: number, top: number): void;
}
function scrollZoom(area: HTMLElement, strips: HTMLElement[], getSvg: () => SVGSVGElement | null, yearOf: () => number | null): ScrollZoom {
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
  // each axis is moved to the SVG's left edge on screen, whatever its strip's own left
  const follow = () => {
    const svg = getSvg(), left = svg ? svg.getBoundingClientRect().left : 0;
    for (const strip of strips) {
      const axis = strip.querySelector("svg");
      if (axis) axis.style.transform = `translateX(${left - strip.getBoundingClientRect().left}px)`;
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
  const axes = () => {
    const svg = getSvg();
    if (!svg) return;
    for (const strip of strips) strip.innerHTML = axisSvg(frameOf(svg), k, yearOf());
    follow();
  };
  const apply = () => {
    const svg = getSvg();
    if (!svg) return;
    const f = frameOf(svg);
    // the size as a style, over the stylesheet's automatic width and height
    svg.style.width = `${f.width * k}px`;
    svg.style.height = `${f.height * k}px`;
    // the strands' hit areas keep their width on screen (river.css)
    svg.querySelector<SVGGElement>(".phit")?.style.setProperty("--k", String(k));
    axes();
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
  return { zoomBy: (f) => at(k * f), reset: () => fit(), k: () => k, apply, axes, scrollTo };
}

// Pointing at a year axis reads the year under the pointer (the nearest whole year on the river's
// time axis, wherever it is scrolled and zoomed) and reports it with the programmes near their peak
// then, which the SVG carries (`data-near`); leaving the axis reports null after AXIS_CLEAR, so
// passing from one axis to the other or onto a band does not drop to rest between. A touch has no
// hover, so one moving over the axis (a scroll) reads nothing; a press, or a tap, keeps the year or
// lets go of the one kept. The head axis is a slider for the keyboard (`help` says how): the arrow
// keys step and keep a year (with Shift ten) from the year shown (`current`), or from the year in the
// middle of the view, Home and End the measured ends, and Escape lets go (the page's own Escape);
// `reveal` scrolls a year stepped to into view
function wireAxes(area: HTMLElement, strips: HTMLElement[], getSvg: () => SVGSVGElement | null, k: () => number, current: () => number | null, reveal: (year: number) => void, onYear: NonNullable<MapHandlers["onYear"]>): void {
  let clearing = 0, shown: number | null = null, downType = "mouse";
  const rows = (year: number | null) => {
    const svg = getSvg();
    return year === null || !svg ? [] : nearIn(nearOf(svg), year);
  };
  const yearAt = (clientX: number, strip: HTMLElement): number | null => {
    const svg = getSvg(), axis = strip.querySelector("svg");
    if (!svg || !axis) return null;
    const f = frameOf(svg), year = Math.round(f.t((clientX - axis.getBoundingClientRect().left) / k()));
    return year >= f.years[0] && year <= f.years[1] ? year : null;
  };
  const report = (year: number | null, how?: YearReport) => {
    clearTimeout(clearing);
    if (!how && year === shown) return;
    shown = how?.hover === false ? null : year;
    onYear(year, rows(year), how);
  };
  for (const strip of strips) {
    strip.addEventListener("pointerdown", (e) => (downType = e.pointerType));
    strip.addEventListener("pointermove", (e) => e.pointerType !== "touch" && report(yearAt(e.clientX, strip)));
    strip.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "touch") return;
      clearTimeout(clearing);
      clearing = window.setTimeout(() => report(null), AXIS_CLEAR);
    });
    strip.addEventListener("click", (e) => {
      const year = yearAt(e.clientX, strip);
      if (year !== null) report(year, downType === "touch" ? { keep: "toggle", hover: false } : { keep: "toggle" });
    });
  }
  const head = strips[0]!;
  head.tabIndex = 0;
  head.removeAttribute("aria-hidden");
  head.setAttribute("role", "slider");
  head.setAttribute("aria-label", "Year");
  const help = document.createElement("span");
  help.id = "river-axis-help";
  help.className = "sr-only";
  help.textContent = "The arrow keys step a year, with Shift ten, and Home and End go to the first and last measured; each year lights the programmes near their own peak of generativity then, and Escape lets it go.";
  head.after(help);
  head.setAttribute("aria-describedby", help.id);
  head.addEventListener("keydown", (e) => {
    const svg = getSvg();
    if (!svg) return;
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const [first, last] = spanOf(svg), now = current();
    const middle = Math.round(frameOf(svg).t((area.getBoundingClientRect().left + area.clientWidth / 2 - svg.getBoundingClientRect().left) / k()));
    const clamp = (y: number) => Math.min(last, Math.max(first, y));
    const year = e.key === "Home" ? first : e.key === "End" ? last : now === null ? clamp(middle) : clamp(now + step * (e.shiftKey ? 10 : 1));
    reveal(year);
    report(year, { keep: "set", hover: false });
  });
}

async function loadRiver(area: HTMLElement, strips: HTMLElement[], base: string, lens: Lens, heights: HeightScale, handlers: MapHandlers, data: ViewData, arrived: Promise<void>): Promise<RiverDrawing> {
  const works = data.works;
  let svg: SVGSVGElement | null = null;
  // the disciplines' counter-river: each drawing's field, fetched once (a failed fetch is tried again on the next
  // selection), the last geometry and what it was drawn for, and the Show switches it reads
  let display: DisplayState | null = null;
  const fields = new Map<string, RiverField>(), fetching = new Map<string, Promise<RiverField | null>>();
  let geometry: { key: string; river: CounterRiver } | null = null, drawnKey: string | null = null, refocus: string | null = null;
  const fieldOf = (file: string): Promise<RiverField | null> => {
    if (!fetching.has(file))
      fetching.set(file, fetch(`${base}/timeline/field/${file}.json`).then(async (res) => {
        if (!res.ok) throw new Error(String(res.status));
        const f = decodeField(await res.text());
        fields.set(file, f);
        return f;
      }).catch(() => {
        fetching.delete(file);
        return null;
      }));
    return fetching.get(file)!;
  };
  // draws the counter-river the highlight asks for, or clears it; while it shows, the bands it does not light fall to
  // 0.1 and those it lights (the selection, its entries and, for a programme, its direct neighbours) stand at 1
  const updateCounter = (): void => {
    const h = last, s = svg;
    if (!s || !h || !display) return;
    const influences = counterOf(h, data, display);
    // a wedge holding the keyboard's focus is remembered across the redraws a selection makes (it may clear the
    // drawing before drawing the selection's), and focused again in the next drawing that has it
    const holder = document.activeElement?.closest?.(".pwedge")?.getAttribute("data-id");
    if (holder) refocus = holder;
    if (!influences.length) {
      if (drawnKey !== null) drawCounter(s, null, new Set(), data, area.dataset.lens as Lens);
      drawnKey = null;
      area.dataset.counter = "0";
      return;
    }
    const l = area.dataset.lens as Lens, file = riverFile(l, area.dataset.heights as HeightScale), field = fields.get(file);
    if (!field) {
      void fieldOf(file).then((f) => { if (f && svg === s) updateCounter(); });
      return;
    }
    const key = `${file}:${influences.map((i) => i.id).sort((a, b) => a - b).join(",")}`;
    if (geometry?.key !== key) geometry = { key, river: counterRiver(field, influences, l) };
    const lit = counterLit(h)!;
    const litKey = `${key}|${[...lit].sort((a, b) => a - b).join(",")}`;
    if (drawnKey !== litKey || !s.querySelector(".pcounter")) {
      drawCounter(s, geometry.river, lit, data, l);
      if (refocus) s.querySelector<SVGGElement>(`.pwedge[data-id="${refocus}"]`)?.focus({ preventScroll: true });
      refocus = null;
    }
    drawnKey = litKey;
    area.dataset.counter = String(geometry.river.tubes.length);
  };
  // The bands a counter-river lights, following the selection alone, so a hover leaves them as they are: every
  // programme its influences enter (a skipped one's too), the selection and a programme's direct neighbours, or an
  // influence's two ends; null when no counter-river shows
  const counterLit = (h: Highlight): Set<number> | null => {
    if (!display) return null;
    const influences = counterOf(h, data, display);
    if (!influences.length) return null;
    const lit = new Set<number>(influences.map((i) => i.target)), sel = h.selected;
    if (sel?.kind === "paradigm") {
      lit.add(sel.id);
      if (data.paradigms.find((p) => p.id === sel.id)?.kind === "programme")
        for (const r of data.relationships) if (r.sourceId === sel.id || r.targetId === sel.id) lit.add(r.sourceId === sel.id ? r.targetId : r.sourceId);
    } else if (sel?.kind === "relationship") {
      const r = data.relationships.find((q) => q.id === sel.id);
      if (r) { lit.add(r.sourceId); lit.add(r.targetId); }
    }
    for (const id of [...lit]) if (h.paradigms.get(id)?.hidden) lit.delete(id);
    return lit;
  };
  // People's moves: a person's path, or a selected programme's moves under the switch, and a hovered person's path,
  // drawn on the same field as the counter-river once it is in (`data-moves`, the lines drawn, "pending" while the
  // field loads), and their highlight written on every apply
  const updateMoves = (): void => {
    const h = last, s = svg;
    if (!s || !h || !display) return;
    const set = movesOf(h, data, display);
    if (!set) {
      s.querySelector(".pmoves")?.remove();
      area.dataset.moves = "0";
      return;
    }
    const file = riverFile(area.dataset.lens as Lens, area.dataset.heights as HeightScale), field = fields.get(file);
    if (!field) {
      area.dataset.moves = "pending";
      void fieldOf(file).then((f) => { if (f && svg === s) updateMoves(); });
      return;
    }
    drawMoves(s, set, field);
    applyMoves(s, h);
    area.dataset.moves = String(s.querySelectorAll(".pmoves .pmove").length);
  };
  // The bands a programme's moves light, following the selection alone: the programme and the far ends of its
  // moves; null when none show (a person's path, selected or hovered, keeps the highlight as it is)
  const movesLit = (h: Highlight): Set<number> | null => {
    if (!display || h.selected?.kind !== "paradigm") return null;
    const set = movesOf(h, data, display);
    if (!set?.farEnds.size) return null;
    const lit = new Set([h.selected.id, ...set.farEnds]);
    for (const id of [...lit]) if (h.paradigms.get(id)?.hidden) lit.delete(id);
    return lit;
  };
  // The highlight the river draws: its own; while a counter-river shows, the bands it or a programme's moves light at
  // 1 and the rest at 0.1; while only a programme's moves show, their far ends at 1 and the rest as the selection
  // fades them; written through the one highlight so the strands' ends and the works follow
  const painted = (h: Highlight): Highlight => {
    const r = riverHighlight(h), counter = counterLit(h), moves = movesLit(h);
    if (!counter && !moves) return r;
    const lit = new Set([...(counter ?? []), ...(moves ?? [])]);
    const opacity = (id: number, o: number) => (lit.has(id) ? 1 : counter ? 0.1 : o);
    const paradigms = new Map([...r.paradigms].map(([id, s]) => [id, s.hidden ? s : { ...s, opacity: opacity(id, s.opacity) }]));
    return { ...r, paradigms };
  };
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
  let outliner: Outliner | null = null;
  // the reading and the heights last asked for; only the latest request draws, both as asked for
  // then, and stores them when they were chosen (the first drawing stores nothing); one that fails
  // leaves the drawn river as it was and asks for it again, so a later choice starts from what is drawn
  const wanted = { lens, heights };
  const insert = async (chosen = true): Promise<boolean> => {
    const mine = ++request;
    const { lens: l, heights: s } = wanted, file = riverFile(l, s);
    area.dataset.ready = "false";
    let text: string;
    try {
      const res = await fetch(`${base}/timeline/${file}.svg`);
      if (!res.ok) throw new Error(`river ${file}: ${res.status}`);
      text = await res.text();
    } catch (e) {
      if (mine !== request) return false;
      if (svg) {
        area.dataset.ready = "true";
        wanted.lens = area.dataset.lens as Lens;
        wanted.heights = area.dataset.heights as HeightScale;
      }
      throw e;
    }
    if (mine !== request) return false;
    // a band focused from the keyboard keeps the focus in the new drawing
    const active = document.activeElement;
    const focused = active && area.contains(active) ? active.closest<SVGGElement>(".pbar[tabindex]")?.dataset.id : undefined;
    area.innerHTML = text;
    svg = area.querySelector<SVGSVGElement>("svg.priver")!;
    const [first, lastYear] = spanOf(svg);
    strips[0]!.setAttribute("aria-valuemin", String(first));
    strips[0]!.setAttribute("aria-valuemax", String(lastYear));
    // the area's zoom, pointer and tooltip listeners, attached once, with the first drawing
    if (!zoom) {
      zoom = scrollZoom(area, strips, () => svg, () => last?.year ?? null);
      outliner = pointerOutline(area, () => svg);
      wireMap(area, handlers, outliner.show);
      wireTip(area, workMap, (id) => influenceTip(id, data, geometry?.river.tubes.find((t) => t.id === id)?.entry.moved ?? false), (mark) => moveTip(mark, data));
      const z = zoom;
      // a year's place across the area's view, in pixels from its left edge, and a year stepped to by
      // the keyboard scrolled into the middle of the area when out of view
      const xIn = (s: SVGSVGElement, year: number) => s.getBoundingClientRect().left + frameOf(s).x(year) * z.k() - area.getBoundingClientRect().left;
      const reveal = (year: number) => {
        if (!svg) return;
        const x = xIn(svg, year);
        if (x < 0 || x > area.clientWidth) z.scrollTo(area.scrollLeft + x - area.clientWidth / 2, area.scrollTop);
      };
      if (handlers.onYear) wireAxes(area, strips, () => svg, () => z.k(), () => last?.year ?? null, reveal, handlers.onYear);
    }
    svg.classList.toggle("works-on", worksOn);
    zoom.apply();
    // the outline, which the new content replaced, drawn on the new drawing
    outliner?.again();
    drawnKey = null;
    area.dataset.lens = l;
    area.dataset.heights = s;
    if (last) {
      applyRiver(svg, painted(last));
      labelWorks(svg, workMap);
      updateCounter();
      updateMoves();
    }
    if (focused) svg.querySelector<SVGGElement>(`.pbar[data-id="${focused}"][tabindex]`)?.focus({ preventScroll: true });
    area.dataset.lens = l;
    area.dataset.heights = s;
    area.dataset.ready = "true";
    if (chosen) {
      storeChoice(LENS_KEY, l);
      storeChoice(HEIGHTS_KEY, s);
    }
    return true;
  };
  await insert(false);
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
      const moved = h.year !== (last?.year ?? null);
      last = h;
      if (!svg) return;
      applyRiver(svg, painted(h));
      labelWorks(svg, workMap);
      updateCounter();
      updateMoves();
      if (moved) drawn.axes();
      // the slider's value is the year shown, however it came: pointed at, kept or stepped
      const head = strips[0]!;
      if (h.year === null) {
        head.removeAttribute("aria-valuenow");
        head.removeAttribute("aria-valuetext");
      } else {
        const n = nearIn(nearOf(svg), h.year).filter((r) => !h.paradigms.get(r.id)?.hidden).length;
        head.setAttribute("aria-valuenow", String(h.year));
        head.setAttribute("aria-valuetext", `${h.year}, ${n === 0 ? "no programme" : n === 1 ? "one programme" : `${n} programmes`} near ${n === 1 ? "its" : "their"} peak`);
      }
    },
    setLens(l) {
      wanted.lens = l;
      return insert();
    },
    setHeights(s) {
      wanted.heights = s;
      return insert();
    },
    setDisplay(d) {
      worksOn = d.works;
      display = d;
      svg?.classList.toggle("works-on", worksOn);
      // the switches decide whether a counter-river or a programme's moves show, and so the bands' fade
      if (svg && last) applyRiver(svg, painted(last));
      updateCounter();
      updateMoves();
    },
    // the counter-river's entry colours are read from the theme's colours, so a theme change redraws it
    setTheme() {
      drawnKey = null;
      updateCounter();
    },
    reveal(sel) {
      if (!svg || area.clientWidth === 0) return;
      // a discipline opens the whole river, fitted, so its counter-river shows at once (on a narrow screen as
      // the river opens there)
      if (sel?.kind === "paradigm" && data.paradigms.find((p) => p.id === sel.id)?.kind === "discipline" && !matchMedia(NARROW).matches) {
        placed = true;
        return drawn.reset();
      }
      if (!placed) return place(sel);
      const p = pointOf(sel);
      if (p) show(p);
    },
    zoom: drawn,
  };
}

// The reading and the heights last chosen, kept in local storage
const storedLens = (): Lens => storedChoice(LENS_KEY, LENSES);
// (a value an older page stored is stored as the one it became, once)
const storedHeights = (): HeightScale => {
  try {
    const old = localStorage.getItem(HEIGHTS_KEY), renamed = old !== null && Object.hasOwn(HEIGHTS_RENAMED, old) ? HEIGHTS_RENAMED[old] : undefined;
    if (renamed) storeChoice(HEIGHTS_KEY, renamed);
  } catch {
    // blocked storage: the default
  }
  return storedChoice(HEIGHTS_KEY, HEIGHTS);
};

// The river once drawn, which the reading and heights switches redraw
let river: RiverDrawing | undefined;
let lensWired = false;

// Both choices' radios set from what the river draws: a choice that cannot be fetched draws nothing,
// and a request it overtook draws nothing either, so after a failure both groups read the drawing
let resyncChoices = (): void => {};

// A choice's radios (the reading's, the heights'), set from storage and wired once for the page:
// before the river loads, a choice is stored for the load; after, it is drawn and stored once drawn
// (the river stores what it draws), and one that cannot be fetched leaves the drawn river and both
// groups of radios as they draw it
function wireChoice<T extends string>(boxes: HTMLInputElement[], key: string, stored: () => T, draw: (r: RiverDrawing, v: T) => Promise<boolean>): void {
  for (const box of boxes) {
    box.checked = box.value === stored();
    box.addEventListener("change", () => {
      if (!box.checked) return;
      if (!river) return storeChoice(key, box.value);
      draw(river, box.value as T).catch((e: unknown) => {
        console.error(e);
        resyncChoices();
      });
    });
  }
}

// The view's mount: the river fetched in the reading last chosen, the first time its tab opens;
// placed where it opens by the page's first `reveal` once shown
export async function mountRiver(env: ViewEnv): Promise<RiverDrawing> {
  const area = env.surface;
  const boxes = [...document.querySelectorAll<HTMLInputElement>('input[name="riverLens"]')];
  const scales = [...document.querySelectorAll<HTMLInputElement>('input[name="riverHeights"]')];
  if (!lensWired) {
    wireChoice(boxes, LENS_KEY, storedLens, (r, v: Lens) => r.setLens(v));
    wireChoice(scales, HEIGHTS_KEY, storedHeights, (r, v: HeightScale) => r.setHeights(v));
  }
  resyncChoices = () => {
    for (const b of boxes) b.checked = b.value === area.dataset.lens;
    for (const b of scales) b.checked = b.value === area.dataset.heights;
  };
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
  river = await loadRiver(area, [env.strip!, foot], env.base, storedLens(), storedHeights(), env.handlers, env.data, env.details.ready);
  // a reading or heights chosen while the river loaded are drawn now
  const chosen = boxes.find((b) => b.checked), scale = scales.find((b) => b.checked);
  if (chosen && chosen.value !== area.dataset.lens) chosen.dispatchEvent(new Event("change"));
  if (scale && scale.value !== area.dataset.heights) scale.dispatchEvent(new Event("change"));
  return river;
}
