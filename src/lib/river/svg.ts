// The river's geometry written as an SVG for the page: one group per band (`pbar`) and per strand
// (`pconn`) with its id, so the page's highlight reaches them; colours only as the theme's custom
// properties; paths simplified to 0.3 px and written relative, so each reading stays small.
import { decadeTicks } from "./decades";
import { RIVER, xOf } from "./config";
import { simplify, type Pt } from "./geometry";
import { flat, mixCss, mixShare, type Mix } from "./mix";
import type { BandGeometry, Gradient, RiverGeometry, StrandGeometry } from "./render";
import { workGlyph } from "../works";
import { byStrength } from "./layering";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const num = (v: number) => { const s = v.toFixed(1); return s.endsWith(".0") ? s.slice(0, -2) : s === "-0" ? "0" : s; };

// a path of absolute M/L rings (as the geometry writes them), simplified to `tol` px and written
// with relative commands from points rounded to 0.1 px, so the rounding never accumulates
export function compactPath(d: string, tol = 0.3): string {
  const rings = d.split("M").filter((r) => r.trim()).map((r) => {
    const closed = /Z\s*$/.test(r);
    const pts = r.replace(/Z\s*$/, "").split("L").map((q) => q.split(",").map((v) => Math.round(Number(v) * 10) / 10) as Pt);
    // a ring that returns to its first point is simplified as two halves, split at the point
    // farthest from its first (whole, its ends coincide and every point would lie on their line)
    const far = pts.reduce((bi, q, i) => (Math.hypot(q[0] - pts[0]![0], q[1] - pts[0]![1]) > Math.hypot(pts[bi]![0] - pts[0]![0], pts[bi]![1] - pts[0]![1]) ? i : bi), 0);
    return { pts: far > 0 ? [...simplify(pts.slice(0, far + 1), tol), ...simplify(pts.slice(far), tol).slice(1)] : pts, closed };
  });
  return rings.map(({ pts, closed }) => {
    let out = `M${num(pts[0]![0])} ${num(pts[0]![1])}`;
    for (let i = 1; i < pts.length; i++) out += `${i === 1 ? "l" : " "}${num(pts[i]![0] - pts[i - 1]![0])} ${num(pts[i]![1] - pts[i - 1]![1])}`;
    return out + (closed ? "z" : "");
  }).join("");
}

// the bounding box of an absolute M/L path, [x0, y0, x1, y1]
function extent(d: string): [number, number, number, number] {
  const xs: number[] = [], ys: number[] = [];
  for (const m of d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)) { xs.push(Number(m[1])); ys.push(Number(m[2])); }
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

// a gradient's stops, with those a straight blend of their neighbours dropped (a shade changes
// slowly from year to year)
function thinned(g: Gradient): Gradient {
  if (g.stops.length < 3 || !g.stops.every((s) => !("of" in s.color) && s.opacity === 1 && "cat" in s.color && s.color.cat === (g.stops[0]!.color as { cat: number }).cat)) return g;
  const keep = simplify(g.stops.map((s) => [s.offset, (s.color as { f: number }).f] as Pt), 0.01).map(([o]) => o);
  return { ...g, stops: g.stops.filter((s) => keep.includes(s.offset)) };
}

// The category most of a gradient's stops mix into the surface is the gradient's `--c`; each stop
// of it, or of the surface alone, carries only its share as `--m`, which river.css mixes, and any
// other stop its own colour
function gradient(id: string, g: Gradient): string {
  const stops = thinned(g).stops.map((s) => ({ ...s, color: flat(s.color) }));
  const counts = new Map<number, number>();
  for (const { color: m } of stops) if (!("of" in m) && m.cat >= 0) counts.set(m.cat, (counts.get(m.cat) ?? 0) + 1);
  const cat = [...counts].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0];
  const colour = (m: Mix) => (cat !== undefined && !("of" in m) && (m.cat === cat || m.cat < 0) ? `--m:${m.cat < 0 ? "0%" : mixShare(Math.min(1, m.f))}` : `stop-color:${mixCss(m)}`);
  const body = stops.map((s) => `<stop offset="${Number(s.offset.toFixed(4))}" style="${colour(s.color)}"${s.opacity < 1 ? ` stop-opacity="${Number(s.opacity.toFixed(3))}"` : ""}/>`).join("");
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${num(g.x1)}" x2="${num(g.x2)}"${cat !== undefined ? ` style="--c:var(--cat-${cat})"` : ""}>${body}</linearGradient>`;
}

const bandFill = (b: BandGeometry) => (b.shade ? `url(#river-s-${b.id})` : `var(--cat-${b.cat})`);

// a band's group, split in three: the body (which carries the focus), the core, and the labels,
// which lie over every strand, lit ones too. In shape and shade the labels' group (`plabels`) stays
// opaque and the page's stylesheet blends their ink into the surface by the band's opacity, so a
// faded label reads as it would inside its faded band. With the halo the body lies beneath the
// strands, the core over them
function bandGroup(b: BandGeometry, tol: number): { back: string; core: string; labels: string } {
  const fill = bandFill(b);
  const body = `<use href="#river-ob-${b.id}" fill="${fill}"/>${b.body.length > 1 ? `<use href="#river-ow-${b.id}" fill="${fill}"/>` : ""}`;
  const core = b.core ? `<path class="pcore" d="${compactPath(b.core, tol)}" fill="${b.coreFade ? `url(#river-k-${b.id})` : `var(--cat-${b.cat})`}" fill-opacity="${RIVER.opacity}"/>` : "";
  const labels = b.labels
    .map((l) => `<text class="plabel ink-l-${l.ink.light} ink-d-${l.ink.dark}" font-size="${num(l.size)}" dy="${num(l.size * 0.35)}"><textPath href="#river-mid-${b.id}" startOffset="${l.startOffset.toFixed(2)}%">${esc(b.name)}</textPath></text>`)
    .join("");
  const back = `<g class="pbar" data-id="${b.id}" tabindex="0" role="button" aria-label="${esc(b.name)}"><g class="pbody" opacity="${b.bodyOpacity}">${body}</g></g>`;
  return {
    back,
    core: core ? `<g class="pbar" data-id="${b.id}">${core}</g>` : "",
    labels: labels ? `<g class="pbar${b.core ? "" : " plabels"}" data-id="${b.id}">${labels}</g>` : "",
  };
}

function strandPieces(s: StrandGeometry, cp: (d: string) => string): { casing: string; fill: string } {
  return {
    casing: s.casing ? `<path d="${cp(s.casing)}" fill="url(#river-e-${s.id})"${s.casingOpacity < 1 ? ` fill-opacity="${s.casingOpacity}"` : ""}/>` : "",
    fill: `<path d="${cp(s.ribbon)}" fill="url(#river-c-${s.id})" fill-opacity="${s.opacity}" id="river-r-${s.id}"/>`,
  };
}
// every piece of a strand is drawn through its fade (below), which the page sets from the highlight
const conn = (s: StrandGeometry, inner: string, extra = "", cls = "") =>
  `<g class="pconn${cls}" data-id="${s.id}" data-type="${s.type}" data-source="${s.source}" data-target="${s.target}"${extra}><g mask="url(#river-f-${s.id})">${inner}</g></g>`;

// A strand's fade: a mask over its extent (the boxes) whose opacity eases from --fa at its source
// end to --fm over FADE px (at most half the way) from r0, where its ribbon leaves the source's
// stub, and back to --fb at r1, its target end, so a strand fainter than its bands fades out of them
// instead of dropping off at their edge; a weak line, from border to border, eases the same way
const FADE = 48;
function fade(id: number, boxes: [number, number, number, number][], r0: number, r1: number): string {
  const x0 = Math.min(...boxes.map((b) => b[0])) - 2, y0 = Math.min(...boxes.map((b) => b[1])) - 2;
  const x1 = Math.max(...boxes.map((b) => b[2])) + 2, y1 = Math.max(...boxes.map((b) => b[3])) + 2;
  const l = Math.min(FADE, (r1 - r0) / 2), at = (x: number) => Number(((x - x0) / (x1 - x0)).toFixed(4));
  // a stop's opacity comes from its class (river.css): an end's, the middle's, or, halfway through a
  // fade, three quarters of the end's and a quarter of the middle's, so the strand eases out
  const stop = (x: number, c: string) => `<stop offset="${at(x)}" class="${c}"/>`;
  const box = `x="${num(x0)}" y="${num(y0)}" width="${num(x1 - x0)}" height="${num(y1 - y0)}"`;
  // the first and last stops hold to the box's edges, as a gradient pads
  const stops = `${stop(r0, "fa")}${stop(r0 + l / 2, "ea")}${stop(r0 + l, "fm")}${stop(r1 - l, "fm")}${stop(r1 - l / 2, "eb")}${stop(r1, "fb")}`;
  return `<linearGradient id="river-fg-${id}" gradientUnits="userSpaceOnUse" x1="${num(x0)}" x2="${num(x1)}">${stops}</linearGradient><mask id="river-f-${id}" maskUnits="userSpaceOnUse" ${box}><rect ${box} fill="url(#river-fg-${id})"/></mask>`;
}
const strandFade = (s: StrandGeometry) => {
  const [r0, , r1] = extent(s.ribbon);
  return fade(s.id, [s.ribbon, s.casing, s.hidden?.casing].filter((d): d is string => !!d).map(extent), r0, r1);
};

// the canvas ends at the bands' last year, so the river meets the panel's border (the layout keeps
// a margin there)
const RIGHT = 0;

export function riverSvg(g: RiverGeometry): string {
  const { height: H } = g, W = g.width - (RIVER.margin.right - RIGHT);
  const defs: string[] = [];
  const byId = new Map(g.strands.map((s) => [s.id, s]));
  const hasWindows = new Set(g.bands.filter((b) => b.body.length > 1).map((b) => b.id));
  // the bands' outlines and the closed windows round their junctions, once each: the bodies use
  // them and the strands' masks show them
  // a stacked river's lines bend a little at every year, as its stack does: their outlines and the
  // names' paths are kept to a coarser tolerance, so the file keeps within its budget
  const tol = { body: 0.5, mid: 0.25, path: 0.5 };
  const cp = (d: string) => compactPath(d, tol.path);
  for (const b of g.bands) {
    defs.push(`<path id="river-ob-${b.id}" d="${compactPath(b.body[0]!, tol.body)}"/>`, `<path id="river-mid-${b.id}" d="${compactPath(b.mid, tol.mid)}" fill="none"/>`);
    if (b.body.length > 1) defs.push(`<g id="river-ow-${b.id}" fill-rule="evenodd">${b.body.slice(1).map((d) => `<path d="${cp(d)}"/>`).join("")}</g>`);
  }
  for (const b of g.bands) {
    if (b.shade) defs.push(gradient(`river-s-${b.id}`, b.shade));
    if (b.thread?.d) defs.push(gradient(`river-t-${b.id}`, b.thread.fill));
    if (b.coreFade) defs.push(gradient(`river-k-${b.id}`, b.coreFade));
  }
  for (const s of g.strands) defs.push(gradient(`river-c-${s.id}`, s.fill), gradient(`river-e-${s.id}`, s.casingFade), strandFade(s));
  // the year lines every ten years
  const axis = `<g class="paxis">${decadeTicks(...RIVER.years).map((t) => `<line x1="${num(xOf(t))}" x2="${num(xOf(t))}" y1="0" y2="${H}"/>`).join("")}</g>`;
  // the strands' hit areas (below), threads and the strands' full lengths beneath other bands go first, then the strands, then
  // the bands (with the halo, the halos before the strands), the strands' copies over the bands
  // they cross over, the labels, the lit strands and the ancestor marks
  const threads = g.bands.filter((b) => b.thread?.d).map((b) => `<g class="pbar" data-id="${b.id}"><path d="${cp(b.thread!.d)}" fill="url(#river-t-${b.id})" fill-opacity="${RIVER.opacity}"/></g>`);
  const hidden = g.strands.filter((s) => s.hidden).map((s) => {
    const h = s.hidden!;
    // the mask covers the strand's own extent (with its casing), which keeps a repaint cheap
    const [x0, y0, x1, y1] = extent(h.casing), box = `x="${num(x0 - 2)}" y="${num(y0 - 2)}" width="${num(x1 - x0 + 4)}" height="${num(y1 - y0 + 4)}"`;
    defs.push(gradient(`river-o-${s.id}`, h.fill), `<mask id="river-m-${s.id}" maskUnits="userSpaceOnUse" ${box}><rect ${box} fill="black"/>${h.beneath.map((id) => `<use href="#river-ob-${id}" fill="white"/>`).join("")}</mask>`);
    return conn(s, `<path d="${cp(h.casing)}" fill="var(--bg)"${s.casingOpacity < 1 ? ` fill-opacity="${s.casingOpacity}"` : ""}/><path d="${cp(h.ribbon)}" fill="url(#river-o-${s.id})" fill-opacity="${s.opacity}"/>`, ` mask="url(#river-m-${s.id})"`);
  });
  // crossing strands are drawn casing and fill one at a time; one band's founders merge, so all
  // their casings go first, then their fills. In shape and shade the weakest go first, so the
  // strongest lies on top
  const split = g.lens === "halo";
  const order = split ? g.strandOrder : byStrength(g.strandOrder, byId);
  const strands = order.flatMap((group) => {
    const ss = group.map((id) => byId.get(id)!), pieces = ss.map((s) => strandPieces(s, cp));
    return group.length === 1 ? [conn(ss[0]!, pieces[0]!.casing + pieces[0]!.fill)] : [...ss.map((s, i) => conn(s, pieces[i]!.casing)), ...ss.map((s, i) => conn(s, pieces[i]!.fill))];
  });
  // influences drawn as no strand, in the strands' colours and casing, shown while they are lit;
  // from border to border, through a fade like a strand's from each band's opacity to their own
  const weak = g.weak.map((w) => {
    const half = w.width / 2 + 0.8, box: [number, number, number, number] = [Math.min(w.from[0], w.to[0]) - half, Math.min(w.from[1], w.to[1]) - half, Math.max(w.from[0], w.to[0]) + half, Math.max(w.from[1], w.to[1]) + half];
    defs.push(gradient(`river-w-${w.id}`, w.fill), fade(w.id, [box], w.from[0], w.to[0]));
    return `<g class="pconn pweak" data-id="${w.id}" data-type="${w.type}" data-source="${w.source}" data-target="${w.target}"><g mask="url(#river-f-${w.id})"><path d="${w.d}" fill="none" stroke="var(--bg)" stroke-width="${num(w.width + 1.6)}"/><path d="${w.d}" fill="none" stroke="url(#river-w-${w.id})" stroke-width="${w.width}"${w.opacity < 1 ? ` stroke-opacity="${w.opacity}"` : ""}/></g></g>`;
  });
  // with the halo the strands run over the pale halos (beneath them their colour would step at
  // every halo's edge) and under the cores and labels
  const bandParts = g.bands.map((b) => bandGroup(b, tol.body));
  // in shape and shade, a copy of each strand that crosses over a band (layering.ts), its casing
  // and ribbon, shown through a mask of the whole of every band it crosses over: the band's outline
  // and windows. The copy is hidden while its strand is lit, since the page lifts the strand
  const over = order.flat().flatMap((id) => {
    const s = byId.get(id)!, h = s.hidden, on = h?.crossings.filter((c) => c.over) ?? [];
    if (!h || !on.length) return [];
    const [x0, y0, x1, y1] = extent(h.casing), box = `x="${num(x0 - 2)}" y="${num(y0 - 2)}" width="${num(x1 - x0 + 4)}" height="${num(y1 - y0 + 4)}"`;
    const uses = on.map((c) => `<use href="#river-ob-${c.band}" fill="white"/>${hasWindows.has(c.band) ? `<use href="#river-ow-${c.band}" fill="white"/>` : ""}`).join("");
    defs.push(`<mask id="river-v-${s.id}" maskUnits="userSpaceOnUse" ${box}>${uses}</mask>`);
    return [conn(s, `<path d="${cp(h.casing)}" fill="var(--bg)"${s.casingOpacity < 1 ? ` fill-opacity="${s.casingOpacity}"` : ""}/><path d="${cp(h.ribbon)}" fill="url(#river-o-${s.id})" fill-opacity="${s.opacity}"/>`, ` mask="url(#river-v-${s.id})"`, " pover")];
  });
  // each band's marks of older works in a group with its id, so they fade with the band
  // (their citation is the page's tooltip, from the data attributes; their ring is river.css's)
  const marks = g.bands.filter((b) => b.ancestors.length).map((b) => `<g class="pbar" data-id="${b.id}" fill="var(--cat-${b.cat})">${b.ancestors.map((a) => `<circle class="pancestor" cx="${num(a.x)}" cy="${num(a.y)}" r="3" data-title="${esc(a.title)}" data-year="${a.year}" data-band="${esc(b.name)}"/>`).join("")}</g>`);
  // works and events, in a group per band that fades with it: a paper or book a dot, software a
  // square, an event a ring trailing a line to a tick at its last year (the classes in works.css). Each
  // carries where its label goes (`data-l`: x and y, then `e` when it ends there, `d` when the
  // band's selection leaves it out), which the page writes from its works data when it is first
  // shown, on the band's selection or the work's own hover
  const works = g.bands.filter((b) => b.works.length).map((b) => {
    const items = b.works.map((w) => {
      const glyph = workGlyph(w.type, w.x, w.y, 3, w.span?.at(-1), num);
      const span = w.span ? `<path class="pwork-span" d="M${w.span.map(([x, y]) => `${num(x)} ${num(y)}`).join("L")}" fill="none"/>` : "";
      return `<g class="pwork pwork-${w.type}" data-id="${w.id}" data-anchor="${w.anchor}" data-l="${num(w.lx)} ${num(w.ly)}${w.end ? " e" : ""}${w.drop ? " d" : ""}">${span}${glyph}</g>`;
    });
    return `<g class="pbar pworks" data-id="${b.id}">${items.join("")}</g>`;
  });
  // each work's dashed lines to the other programmes it shaped, ending in a dot on their
  // centreline, with a wide transparent twin that takes the pointer; shown by the page
  const links = g.bands.flatMap((b) => b.works.filter((w) => w.links.length).map((w) => `<g class="pwork-links" data-id="${w.id}" data-anchor="${w.anchor}">${w.links.map((l) => `<line class="pwork-hit" data-to="${l.to}" x1="${num(w.x)}" y1="${num(w.y)}" x2="${num(l.x)}" y2="${num(l.y)}"/><line class="pwork-link" data-to="${l.to}" x1="${num(w.x)}" y1="${num(w.y)}" x2="${num(l.x)}" y2="${num(l.y)}"/><circle class="pwork-end" data-to="${l.to}" cx="${num(l.x)}" cy="${num(l.y)}" r="2"/>`).join("")}</g>`));
  // each strand's ribbon again, beneath everything and unpainted, whose wide stroke takes the pointer
  // (river.css), so a thin strand can be reached from the background beside it; a band beside it keeps
  // its own points
  const hits = `<g class="phit">${order.flat().map((id) => `<use href="#river-r-${id}" data-id="${id}"/>`).join("")}</g>`;
  // the page draws the year axis from the years and margins the SVG carries, and lights from it the
  // programmes near their peak in the year pointed at; strands it lights are moved into `plift`,
  // over the bands and cores and under the labels
  const frame = `data-years="${RIVER.years.join(" ")}" data-margins="${RIVER.margin.left} ${RIGHT}" data-near="${g.near}"`;
  const part = (k: "back" | "core" | "labels") => bandParts.map((b) => b[k]).join(""), under = `${strands.join("")}${weak.join("")}`;
  const layers = `${split ? `${part("back")}${under}` : `${under}${part("back")}${over.join("")}`}${part("core")}<g class="plift"></g>${part("labels")}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="priver" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" data-lens="${g.lens}" data-heights="${g.scale}" ${frame}><g class="pzoom">${axis}${hits}${threads.join("")}${hidden.join("")}${layers}${marks.join("")}${links.join("")}${works.join("")}</g><defs>${defs.join("")}</defs></svg>`;
}
