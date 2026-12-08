// The disciplines' counter-river in the river's SVG: which influences a selection shows, and their drawing
// (the geometry is src/lib/river/counter.ts). Its wedges are `.pwedge` groups with the relationship's id,
// which interact.ts treats as influences; every id it adds starts with `river-counter-`

import type { Lens } from "../river/config";
import type { CounterInfluence, CounterRiver, CounterTube } from "../river/counter";
import { categoryIndex } from "../palette";
import type { Highlight } from "./highlight";
import { prose } from "./details";
import { linkPhrase, typeLabel } from "./words";
import type { DisplayState, ViewData } from "./types";

const NS = "http://www.w3.org/2000/svg";
// the ground's fill, and the mouth's opacity, over the band's colour
const GROUND = 0.12;
const MOUTH = 0.92;

// A selected discipline's influences into programmes; a selected programme's from disciplines while the
// switch is on; a selected influence from a discipline; none otherwise. A programme in a hidden category
// gets none
export function counterOf(h: Highlight, data: ViewData, display: Pick<DisplayState, "disciplineInfluences">): CounterInfluence[] {
  const s = h.selected;
  if (!s || s.kind === "person") return [];
  const kind = new Map(data.paradigms.map((p) => [p.id, p.kind]));
  const shown = (id: number) => !h.paradigms.get(id)?.off;
  const inflows = data.relationships.filter((r) => kind.get(r.sourceId) === "discipline" && kind.get(r.targetId) === "programme" && shown(r.targetId));
  const pick =
    s.kind === "relationship" ? inflows.filter((r) => r.id === s.id)
    : kind.get(s.id) === "discipline" ? inflows.filter((r) => r.sourceId === s.id)
    : display.disciplineInfluences ? inflows.filter((r) => r.targetId === s.id)
    : [];
  const start = new Map(data.paradigms.map((p) => [p.id, p.startYear]));
  return pick.map((r) => ({ id: r.id, source: r.sourceId, target: r.targetId, year: r.year ?? start.get(r.targetId)!, strength: r.strength }));
}

function el<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent?.append(e);
  return e;
}

// colours as numbers, through a canvas, which resolves any CSS colour
type RGB = [number, number, number];
let probe: CanvasRenderingContext2D | null = null;
function rgbOf(css: string): RGB {
  probe ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "#000";
  probe.fillStyle = css;
  probe.fillRect(0, 0, 1, 1);
  const d = probe.getImageData(0, 0, 1, 1).data;
  return [d[0]!, d[1]!, d[2]!];
}
const varRgb = (name: string) => rgbOf(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const hex = (c: RGB) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

// a gradient's colour at x, its stops of its own category carrying their share (`--m`) of its colour (`--c`)
function gradientAt(svg: SVGSVGElement, id: string, x: number, bg: RGB): RGB | null {
  const g = svg.querySelector<SVGLinearGradientElement>(`#${id}`);
  if (!g) return null;
  const x1 = Number(g.getAttribute("x1")), x2 = Number(g.getAttribute("x2")), f = Math.max(0, Math.min(1, (x - x1) / (x2 - x1 || 1)));
  const own = g.style.getPropertyValue("--c").match(/--cat-\d+/)?.[0];
  const stops = [...g.querySelectorAll("stop")].map((s) => {
    const m = s.style.getPropertyValue("--m"), c = s.style.getPropertyValue("--c").match(/--cat-\d+/)?.[0] ?? own;
    return { o: Number(s.getAttribute("offset")), c: m && c ? mix(bg, varRgb(c), parseFloat(m) / 100) : rgbOf(getComputedStyle(s).stopColor) };
  });
  if (!stops.length) return null;
  let c = stops[0]!.c;
  for (let i = 1; i < stops.length; i++) {
    const a = stops[i - 1]!, b = stops[i]!;
    if (f <= b.o) return mix(a.c, b.c, b.o > a.o ? (f - a.o) / (b.o - a.o) : 0);
    c = b.c;
  }
  return c;
}

// the band's visible colour where a tube lands: its body's shade, its thread's, or with the halo its core's,
// at the opacity it is drawn at over the ground
function entryColour(svg: SVGSVGElement, t: CounterTube, lens: Lens, cat: number): string {
  const bg = varRgb("--bg");
  const body = svg.querySelector(`.pbar[data-id="${t.target}"] > .pbody`), op = Number(body?.getAttribute("opacity") ?? 0.92);
  const c = t.entry.thread ? gradientAt(svg, `river-t-${t.target}`, t.entry.x, bg) : lens === "halo" ? varRgb(`--cat-${cat}`) : gradientAt(svg, `river-s-${t.target}`, t.entry.x, bg);
  return hex(mix(bg, c ?? varRgb(`--cat-${cat}`), t.entry.thread ? 0.92 : op));
}

const pathOf = (pts: [number, number][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L");

// Draws the counter-river into the river's SVG, under the people's moves, its lifted strands and labels, cutting out the lit bands
// (their cores with the halo), and clears it when `c` has no tube
export function drawCounter(svg: SVGSVGElement, c: CounterRiver | null, lit: ReadonlySet<number>, data: ViewData, lens: Lens): void {
  svg.querySelector(".pcounter")?.remove();
  if (!c || !c.tubes.length) return;
  const name = new Map(data.paradigms.map((p) => [p.id, p.name]));
  const catOf = new Map(data.paradigms.map((p) => [p.id, p.category]));
  const catIndex = (id: number) => categoryIndex(catOf.get(id)!);
  const root = el("g", { class: "pcounter" });
  // under the people's moves, where they are drawn, else under the lifted strands
  (svg.querySelector(".pmoves") ?? svg.querySelector(".plift")!).before(root);
  const defs = el("defs", {}, root);
  const mask = el("mask", { id: "river-counter-mask", maskUnits: "userSpaceOnUse", x: 0, y: 0, width: svg.viewBox.baseVal.width, height: svg.viewBox.baseVal.height }, defs);
  el("rect", { x: 0, y: 0, width: svg.viewBox.baseVal.width, height: svg.viewBox.baseVal.height, fill: "white" }, mask);
  for (const id of lit) {
    if (lens === "halo") for (const core of svg.querySelectorAll(`.pbar[data-id="${id}"] > .pcore`)) el("path", { d: core.getAttribute("d")!, fill: "black" }, mask);
    else if (svg.querySelector(`#river-ob-${id}`)) for (const part of ["ob", "ow"]) el("use", { href: `#river-${part}-${id}`, fill: "black" }, mask);
  }
  // the glow a hovered or focused wedge's lines take: a neon glow in the dark theme, a soft halo in the light
  for (const [id, narrow, wide, twice] of [["river-counter-glow-dark", 4, 12, true], ["river-counter-glow-light", 6, 14, false]] as const) {
    const f = el("filter", { id, x: "-5%", y: "-20%", width: "110%", height: "140%", "color-interpolation-filters": "sRGB" }, defs);
    el("feGaussianBlur", { in: "SourceGraphic", stdDeviation: narrow, result: "n" }, f);
    el("feGaussianBlur", { in: "SourceGraphic", stdDeviation: wide, result: "w" }, f);
    const merge = el("feMerge", {}, f);
    for (const n of twice ? ["w", "n", "n", "SourceGraphic"] : ["w", "n", "SourceGraphic"]) el("feMergeNode", { in: n }, merge);
  }
  const drawn = el("g", { mask: "url(#river-counter-mask)" }, root);
  const labels = el("g", { class: "pcounter-labels" }, root);
  // each discipline's tubes opaque in one translucent group, so no overlap or seam adds up
  const fills = new Map<number, SVGGElement>();
  for (const t of c.tubes) {
    const cat = catIndex(t.source), ink = `var(--cat-${cat}-ink)`, band = entryColour(svg, t, lens, catIndex(t.target));
    if (!fills.has(t.source)) fills.set(t.source, el("g", { class: "pcounter-fill", opacity: GROUND, fill: ink, stroke: ink, "stroke-width": 0.8, "stroke-linejoin": "round" }, drawn));
    const d = `M${pathOf(t.upper)}L${pathOf(t.lower.slice().reverse())}Z`;
    el("path", { d }, fills.get(t.source)!);
    const off = (x: number) => Math.max(0, Math.min(1, x / t.entry.x)).toFixed(4), L = t.entry.x - t.riseFrom;
    const rise = el("linearGradient", { id: `river-counter-a-${t.id}`, gradientUnits: "userSpaceOnUse", x1: 0, y1: 0, x2: t.entry.x, y2: 0 }, defs);
    for (const [o, col, op] of [[0, ink, 0], [off(t.riseFrom), ink, 0], [off(t.riseFrom + 0.5 * L), ink, 0.06], [off(t.riseFrom + 0.85 * L), band, 0.38], [1, band, MOUTH]] as const) el("stop", { offset: o, "stop-color": col, "stop-opacity": op }, rise);
    const type = data.relationships.find((r) => r.id === t.id)?.type ?? "Foundation";
    const label = `${name.get(t.source)}${linkPhrase(type)}${name.get(t.target)}, ${t.year}`;
    const wedge = el("g", { class: "pwedge", "data-id": t.id, "data-source": t.source, "data-target": t.target, "data-moved": String(t.entry.moved), tabindex: 0, role: "button", "aria-label": label }, drawn);
    el("path", { class: "pwedge-area", d, fill: `url(#river-counter-a-${t.id})` }, wedge);
    // inside the wedge, so its stops take the wedge's line opacities, which a hover raises
    const line = el("linearGradient", { id: `river-counter-l-${t.id}`, gradientUnits: "userSpaceOnUse", x1: 0, y1: 0, x2: t.entry.x, y2: 0 }, wedge);
    for (const [o, col, op] of [[0, ink, "var(--line-base)"], [off(t.riseFrom), ink, "var(--line-base)"], [off(t.riseFrom + 0.5 * L), ink, "var(--line-mid)"], [1, band, "var(--line-top)"]] as const) {
      const s = el("stop", { offset: o, "stop-color": col }, line);
      s.style.setProperty("stop-opacity", op);
    }

    const lines = el("g", { class: "pwedge-lines", fill: "none", stroke: `url(#river-counter-l-${t.id})`, "stroke-width": (1.1 + 0.08 * t.strength).toFixed(2) }, wedge);
    for (const pts of t.lines) el("path", { d: `M${pathOf(pts)}` }, lines);
    const hot = (on: boolean) => () => wedge.classList.toggle("is-hot", on);
    wedge.addEventListener("pointerenter", hot(true));
    wedge.addEventListener("pointerleave", hot(false));
    wedge.addEventListener("focus", hot(true));
    wedge.addEventListener("blur", hot(false));
    const year = el("text", { class: "pcounter-year pwedge-year", "data-id": t.id, x: (t.entry.x - 6).toFixed(1), y: (t.entry.top - 5).toFixed(1), "text-anchor": "end", fill: ink }, labels);
    year.textContent = String(t.year);
    year.addEventListener("pointerenter", hot(true));
    year.addEventListener("pointerleave", hot(false));
  }
  for (const n of c.names) {
    const h = n.y1 - n.y0, size = Math.max(11, Math.min(26, h * 0.55));
    const text = el("text", { class: "pcounter-name", x: 14, y: ((n.y0 + n.y1) / 2 + size * 0.35).toFixed(1), "font-size": size.toFixed(1), fill: `var(--cat-${catIndex(n.source)}-ink)` }, labels);
    text.textContent = name.get(n.source) ?? "";
  }
}

// What the tooltip says of an influence: as the panel words it, its year, type and strength, whether its wedge
// enters where its band begins (`moved`, from the drawing), and the note its year rests on
export function influenceTip(id: number, data: ViewData, moved: boolean): HTMLElement {
  const r = data.relationships.find((q) => q.id === id)!, name = (pid: number) => data.paradigms.find((p) => p.id === pid)?.name ?? "";
  const start = data.paradigms.find((p) => p.id === r.targetId)?.startYear ?? 0;
  const box = document.createElement("span");
  box.className = "influence-tip";
  const head = document.createElement("strong");
  head.textContent = `${name(r.sourceId)}${linkPhrase(r.type)}${name(r.targetId)}`;
  const facts = document.createElement("span");
  facts.textContent = `${r.year ?? start} · ${typeLabel(r.type)} · Strength ${r.strength} of 10.${moved ? " Enters where the band begins." : ""}`;
  box.append(head, facts);
  if (r.yearNote) box.append(prose("influence-tip-note", r.yearNote));
  return box;
}
