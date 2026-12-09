// The river drawn as geometry: every band's body (its polygon and the closed windows round its
// junctions), core, thread, label line and labels; every strand's ribbon, casing and full-length
// copy beneath other bands; colours as mixes of a category's colour into the surface, so the SVG
// writer (svg.ts) can theme them. Computed at build time from the model, the measured indices and
// the pin.
import { createHash } from "node:crypto";
import * as d3 from "d3";
import { loadModel, type Model, type Paradigm } from "../model";
import { categoryIndex } from "../palette";
import { computeAudit, type Audit } from "./audit";
import { closedShape, type ClosingStats } from "./closing";
import { PX_PER_YEAR, RIVER, smooth, xOf as X, yearAt, YEARS as years, type Lens } from "./config";
import type { HeightScale } from "./lens";
import { bandAlong, clipEnds, lineY, polyPath, slopeAt, spline, stubField, verticalOutlineOf, type Outline, type Pt } from "./geometry";
import { encodeNear, nearPeakYears } from "../generative";
import { buildField, type RiverField } from "./field";
import { makeHeights } from "./heights";
import { loadImportance } from "./importance";
import { placeLabels, type Label, type LabelSpan } from "./labels";
import { flat, overSurface, SURFACE, type Mix } from "./mix";
import { PINNED_RIVER, type PinnedRiver } from "./pinned";
import { buildStrands, foundedWidth, founderRamp, riverData, strandPx, type Strand } from "./strands";
import { placeWorks, type WorkMark } from "./works";
import { crossingSide, gradientAt, intensity } from "./layering";
import { middleLine, stackRiver, type Stack, type StackInput } from "./stack";

type HeightOf = (p: Paradigm, t: number) => number;

interface Stop { offset: number; color: Mix; opacity: number }
export interface Gradient { x1: number; x2: number; stops: Stop[] }

export interface BandGeometry {
  id: number;
  name: string;
  cat: number;
  // the band's polygon, then its closed windows (filled evenodd)
  body: string[];
  bodyOpacity: number;
  // the shade along the band; null: the plain category colour (the halo)
  shade: Gradient | null;
  core: string | null;
  // with the halo, a threaded band's core fading in after its start (else the plain colour)
  coreFade: Gradient | null;
  // its ancestral thread up to where the body takes it over (empty when it begins there), and its
  // colour
  thread: { d: string; fill: Gradient } | null;
  // the line the labels run along, and the labels
  mid: string;
  labels: Label[];
  ancestors: { x: number; y: number; year: number; title: string }[];
  // its works and events (works.ts)
  works: WorkMark[];
}
// where a strand runs inside another band: the x-range, whether the strand is drawn over the band
// there (layering.ts; never with the halo), and the share of their overlap where it is the more
// intense
interface Crossing { band: number; x0: number; x1: number; over: boolean; share: number }
export interface StrandGeometry {
  id: number;
  type: string;
  strength: number;
  source: number;
  target: number;
  ribbon: string;
  // null for an evolution, which grows out of its parent's body (at an end with a stub)
  casing: string | null;
  casingOpacity: number;
  opacity: number;
  fill: Gradient;
  casingFade: Gradient;
  // its full length beneath the other bands it crosses, shown only inside them, and `crossings`
  hidden: { ribbon: string; casing: string; fill: Gradient; beneath: number[]; crossings: Crossing[] } | null;
}
// an influence drawn as no strand (weaker than the threshold, or with no room to leave its
// source): a line in the strands' colours and casing, thinner than the thinnest strand, which
// the page shows only while it is lit
interface WeakGeometry {
  id: number;
  type: string;
  source: number;
  target: number;
  from: Pt;
  to: Pt;
  d: string;
  width: number;
  opacity: number;
  fill: Gradient;
}

export interface RiverGeometry {
  width: number;
  height: number;
  lens: Lens;
  scale: HeightScale;
  bands: BandGeometry[];
  strands: StrandGeometry[];
  weak: WeakGeometry[];
  // strands in drawing order: a group's casings go first, then its fills (one band's founders merge)
  strandOrder: number[][];
  audit: Audit;
  // the programmes near their peak of generativity in each measured year (`generative.ts`)
  near: string;
  // for the tests: a band's centreline, half-height by year and border (side 1 below, -1 above);
  // the stack the centrelines follow
  // every band's centre and half per column, for the disciplines' counter-river (field.ts)
  field: RiverField;
  debug: { stack: Stack; bandAt(id: number): { line: Pt[]; half: (tf: number) => number; core: ((tf: number) => number) | null; edge: (side: number, x: number) => number }; threadAt(id: number): { x0: number; half: (x: number) => number } | null; labelsAt(id: number): LabelSpan[] };
}

export type { Audit };

// How a river is drawn: `pinned`, the page's pin unless another is given,
// whose order at each year the stack keeps; `heights`, the bands' heights, stacked in that order in
// the outline of their measured total, eased or to scale (stack.ts), the centrelines following from
// the stack. The strands keep the structure the pin was made on (which are strands, their splits);
// everything drawn from the centrelines, the strands' paths and widths, the weak lines, the works
// and the labels, follows the centrelines and bands drawn
export interface RenderOptions {
  pinned?: PinnedRiver;
  heights?: HeightScale;
}

// a digest of the measured indices, once per object
const digests = new WeakMap<object, string>();
const digestOf = (o: object): string => digests.get(o) ?? (digests.set(o, createHash("sha1").update(JSON.stringify(o)).digest("hex")), digests.get(o)!);

// What the drawing builds before its stack, from the data and the pin: the programmes and influences,
// the heights, the strands on their pinned splits, the scale and a band's half and slot as drawn, and
// the stack's input with the key its cache takes (the pin keys the cache it lies in, this the rest)
export function riverBasis(model: Model, pinned: PinnedRiver = PINNED_RIVER) {
  const { programmes: paradigms, relationships } = riverData(model);
  const byId = new Map(paradigms.map((p) => [p.id, p]));
  const imp = loadImportance();
  const heights0 = makeHeights(paradigms, imp, new Set());
  const b = buildStrands(paradigms, relationships, heights0.band, heights0.endOf);
  const heights = makeHeights(paradigms, imp, b.founded);
  const splits = new Map(pinned.splits.map(([id, split]) => [id, split]));
  for (const s of b.strands) {
    const split = splits.get(s.r.id);
    if (split === undefined) throw new Error(`influence ${s.r.id} has no pinned strand; run pnpm river-pin`);
    s.split = split;
  }
  const k = pinned.k, sy = (v: number) => v * k;
  const halfOf = (band: HeightOf) => (p: Paradigm) => (tf: number) => sy(band(p, tf)) / 2;
  // a band's half as drawn on a band: at least half its founders' stack at its start, a founded
  // band's front rounding over the 0.6 years its founders run into it, so they cover it
  const widthsOf = (band: HeightOf) => new Map<Strand, number>(b.strands.map((s) => [s, strandPx(s, k, band, b)]));
  const FRONT = 0.6, front = (p: Paradigm, tf: number) => { const u = Math.min(1, Math.max(0, (tf - p.startYear) / FRONT)); return Math.sqrt(u * (2 - u)); };
  const halfDOf = (band: HeightOf, widths = widthsOf(band)) => (p: Paradigm) => { const h = halfOf(band)(p), st = d3.sum(b.founders(p), (s) => widths.get(s)!); return (tf: number) => (b.founded.has(p.id) ? (front(p, tf) * foundedWidth(p, tf, 2 * h(tf), st)) / 2 : Math.max(h(tf), (founderRamp(p, tf) * st) / 2)); };
  // a band's slot in a stack at a year, px: a thread's lane before its start,
  // a founded band its founders' stack (no less than a thread), any other at least half its founders'
  const slotOf = (band: HeightOf) => { const widths = widthsOf(band); return (p: Paradigm) => { const st = d3.sum(b.founders(p), (s) => widths.get(s)!); return (t: number) => (t < p.startYear ? RIVER.threadPx : b.founded.has(p.id) ? Math.max(RIVER.threadPx, foundedWidth(p, t, k * band(p, t), st)) : Math.max(k * band(p, t), founderRamp(p, t) * st)); }; };
  // (a stack reads the programmes and influences, the indices and the pin, never the reading, so one
  // made for either reading serves both; the pin keys the cache it lies in, the rest this key)
  const stackKey = JSON.stringify([paradigms.map((p) => [p.id, p.startYear, p.endYear]), relationships.map((r) => [r.id, r.source.id, r.target.id, r.strength, r.year ?? null, r.type]), digestOf(imp)]);
  const input: StackInput = { programmes: paradigms, pinned, eased: heights.band, easedHeight: heights.eased, bandOn: heights.bandOn, uptake: heights.uptake, halfOf: (band) => halfDOf(band), slotOf, ancestorStart: heights.ancestorStart };
  return { paradigms, relationships, byId, imp, heights, b, k, sy, halfOf, halfDOf, slotOf, widthsOf, FRONT, front, input, stackKey };
}

// The line the stack to scale is centred on, derived for a pin (stack.ts, middleLine)
export const riverMiddle = (model: Model, pinned: PinnedRiver) => middleLine(riverBasis(model, pinned).input);

export function renderRiver(lens: Lens, model = loadModel(), { pinned = PINNED_RIVER, heights: scale = "total" }: RenderOptions = {}): RiverGeometry {
  const { paradigms, byId, imp, heights, b, halfDOf, widthsOf, FRONT, input, stackKey } = riverBasis(model, pinned);
  const stack = stackRiver(scale, input, stackKey);
  const { endOf, life, genRel, tailFade } = heights;
  const y = new Map(stack.y), bandH = stack.band;
  const Y1 = RIVER.years[1], OP = RIVER.opacity, HALO = RIVER.halo;
  const W = RIVER.width, H = stack.height;
  const cat = (p: Paradigm) => categoryIndex(p.category);
  const color = (p: Paradigm): Mix => ({ cat: cat(p), f: 1 });

  // colour of a band at a year as drawn: saturation by generativity relative to its peak (before
  // its emergence, as at its emergence), fading out at the tail; the shade follows that share
  // raised to `gamma`
  const satOf = (p: Paradigm, t: number) => {
    const Lf = life(p), emerged = Lf.emergence ?? p.startYear, g = genRel(p, Math.min(imp.last, Math.round(Math.max(t, emerged))));
    return (0.15 + 0.85 * Math.pow(g, RIVER.gamma)) * tailFade(p, t);
  };
  const colourAt = (p: Paradigm, t: number): Mix => ({ cat: cat(p), f: lens === "halo" ? HALO * (satOf(p, t) / Math.max(1e-6, satOf(p, Math.min(t, endOf(p))))) : satOf(p, t) });
  const STRAND_OP = lens === "halo" ? HALO : OP;

  // each band's centreline from its seed, and its ancestral thread's up to the seed: one spline
  // through the solved points, split at the seed
  const lines = new Map<number, Pt[]>(), threadLines = new Map<number, Pt[]>();
  for (const p of paradigms) {
    const ys = y.get(p.id);
    if (!ys) continue;
    const pts: Pt[] = years.map((t, i) => [X(t), ys[i]] as [number, number | null]).filter((q): q is Pt => q[1] != null);
    if (pts.length < 2) continue;
    const c = spline(pts), xs = X(p.startYear);
    lines.set(p.id, c.filter(([x]) => x >= xs - 1e-6));
    if (c[0]![0] < xs - 1e-6) threadLines.set(p.id, c.filter(([x]) => x <= xs + 1e-6));
  }
  // strand widths, then each band's drawn half
  const wpx = widthsOf(bandH);
  const halfD = halfDOf(bandH, wpx);
  // the core's half-width with the halo: the drawn band's times the share of new core work of note
  const coreD = (p: Paradigm) => { const h = halfD(p); return (tf: number) => h(tf) * heights.coreShare(p, tf); };
  const outlines = new Map<number, Outline>();
  // cut square at the band's first and last x, so a sloping band leaves no corner beyond its ends (a
  // band's thickness is vertical, as the stack took it)
  const squared = (cl: Pt[], half: (tf: number) => number) => clipEnds(verticalOutlineOf(cl, half), cl[0]![0], cl[cl.length - 1]![0]);
  for (const [id, cl] of lines) outlines.set(id, squared(cl, halfD(byId.get(id)!)));
  // the drawn edge of a band on a side (+1 lower, -1 upper) and its slope there
  const edgeY = (p: Paradigm, side: number, x: number) => lineY(side > 0 ? outlines.get(p.id)!.bot : outlines.get(p.id)!.top, x);
  const edgeSlope = (p: Paradigm, side: number, x: number) => slopeAt(side > 0 ? outlines.get(p.id)!.bot : outlines.get(p.id)!.top, x);
  // the line a band's labels run along: its centreline and, for a band still running at the right
  // edge, its last direction on into the margin, so a late band's label may run past the edge
  const labelLine = (p: Paradigm): Pt[] => {
    const cl = lines.get(p.id)!;
    if (endOf(p) < Y1 || cl.length < 2) return cl;
    const [xa, ya] = cl[cl.length - 2]!, [xb, yb] = cl[cl.length - 1]!, m = (yb - ya) / Math.max(1e-6, xb - xa), MR = RIVER.margin.right;
    return [...cl, ...d3.range(1, 11).map((i) => [xb + (i * (MR - 10)) / 10, yb + (m * (i * (MR - 10))) / 10] as Pt)];
  };
  // a band's colour at x exactly as its gradient draws it (linear between yearly stops)
  const bandColourAt = (p: Paradigm, x: number): Mix => { const t = Math.max(p.startYear, yearAt(x)), fl = Math.floor(t); return { of: [colourAt(p, fl), colourAt(p, fl + 1)], f: t - fl }; };

  // ancestors: a thread along its own lane of the stack, from the earliest ancestor to the band's
  // start, tapering towards the ancestor; a mark at each ancestor's year
  const threadOf = new Map<number, { pts: Pt[]; x0: number; w: number; tw: (tf: number) => number }>();
  const ancestorsOf = new Map<number, BandGeometry["ancestors"]>();
  for (const p of paradigms) {
    const seen = imp.programmes[String(p.id)]!.ancestors.filter((a) => a.year >= RIVER.years[0] && a.year < p.startYear), tl = threadLines.get(p.id);
    if (!seen.length || !lines.has(p.id) || !tl) continue;
    const first = Math.min(...seen.map((a) => a.year)), at = (x: number) => lineY(tl, x);
    const span = Math.max(1, X(p.startYear) - X(first));
    // half-width from 0.6 px at the earliest ancestor to the band's own at its start
    const endHalf = Math.max(0.6, halfD(p)(p.startYear + 0.05)), tw = (tf: number) => 0.6 + (endHalf - 0.6) * ((X(tf) - X(first)) / span);
    threadOf.set(p.id, { pts: tl, x0: X(first), w: 2 * tw(p.startYear), tw });
    ancestorsOf.set(p.id, seen.map((a) => ({ x: X(a.year), y: Number(at(X(a.year)).toFixed(1)), year: a.year, title: a.title })));
  }
  const polys = new Map<number, string>();
  // whether a point lies within a band, widened by a margin
  const inside = (p: Paradigm, [x, yy]: Pt, margin = 0) => { const c = lines.get(p.id)!; return x >= c[0]![0] && x <= c[c.length - 1]![0] && Math.abs(yy - lineY(c, x)) < halfD(p)(yearAt(x)) + margin; };
  const bandOrder = [...paradigms].sort((a, c) => a.startYear - c.startYear).filter((p) => lines.has(p.id));
  const shades = new Map<number, Gradient>();
  for (const p of bandOrder) {
    const cl = lines.get(p.id)!;
    const t0 = Math.max(p.startYear, yearAt(cl[0]![0])), t1 = yearAt(cl[cl.length - 1]![0]);
    shades.set(p.id, { x1: X(t0), x2: X(t1), stops: d3.range(Math.ceil(t0), Math.floor(t1) + 1).map((t) => ({ offset: Number(((X(t) - X(t0)) / Math.max(1, X(t1) - X(t0))).toFixed(4)), color: colourAt(p, t), opacity: 1 })) });
    polys.set(p.id, polyPath(outlines.get(p.id)!));
  }
  // the signed distance to a band's drawn outline down the column at x, measured across its edges
  // (beyond the band's ends, the distance to its end column: a flat end, so the field has no jumps)
  const bandCol = (p: Paradigm) => (x: number) => {
    const cl = lines.get(p.id)!, xa = cl[0]![0], xb = cl[cl.length - 1]![0], xe = Math.max(xa, Math.min(xb, x)), past = Math.max(xa - x, x - xb);
    const top = edgeY(p, -1, xe), bot = edgeY(p, 1, xe), ctop = 1 / Math.hypot(1, edgeSlope(p, -1, xe)), cbot = 1 / Math.hypot(1, edgeSlope(p, 1, xe));
    return (yy: number) => Math.max((top - yy) * ctop, (yy - bot) * cbot, past);
  };

  // strands: a cubic Bézier that leaves the source tangent to its drawn edge on the side facing
  // the target at the split, and arrives tangent to the target's drawn edge facing the source at
  // the influence year; a founder flows into the target's start, stacked by where it comes from,
  // and ends inside it
  const curves = new Map<Strand, { pts: Pt[]; w: number; xa: number; xb: number; side: number }>();
  const founderSlot = new Map<Strand, number>();
  for (const p of paradigms) {
    const fs = b.founders(p).filter((s) => lines.has(s.r.source.id) && lines.has(p.id)).sort((a, c) => lineY(lines.get(a.r.source.id)!, X(a.split)) - lineY(lines.get(c.r.source.id)!, X(c.split)));
    const tot = d3.sum(fs, (s) => wpx.get(s)!);
    let off = -tot / 2;
    for (const s of fs) { founderSlot.set(s, off + wpx.get(s)! / 2); off += wpx.get(s)!; }
  }
  // a strand as the bodies see it: its centreline, width and fillet radius; srcHi is where its stub
  // in the source's body ends, tgtLo where its stub in the target's body begins (for a founder up
  // to 1.5 years before the seed), and Rs, Rt their closing radii; frontLo, where a founded band's
  // first founder stub begins; stubS and stubT, whether the source's and the target's bodies hold
  // a stub (not where it would meet another band, below)
  type Join = { s: Strand | null; pts: Pt[]; w: number; x0: number; x1: number; cosAt: (x: number) => number; srcHi: number; tgtLo: number; Rs: number; Rt: number; stubS: boolean; stubT: boolean };
  const FOUNDER_STUB = 1.5 * PX_PER_YEAR;
  const frontLo = new Map<number, number>();
  const joins: Join[] = [];
  const strands: StrandGeometry[] = [];
  const geometryOf = new Map<Strand, StrandGeometry>();
  for (const s of b.strands) {
    const src = s.r.source, tgt = s.r.target, cs = lines.get(src.id), ct = lines.get(tgt.id);
    if (!cs || !ct) continue;
    const w = wpx.get(s)!, tA = s.split, tB = s.founding ? tgt.startYear + FRONT : Math.max(tgt.startYear + 1, Math.min(s.year, s.merge));
    const x0 = X(tA), x1 = X(tB);
    if (x1 <= x0 + 2) continue;
    // the side of the source facing the target, compared where it arrives (the source may slide
    // past the target's position in the meantime; the band order is the same at every year)
    const xc = Math.min(x1, cs[cs.length - 1]![0]), side = lineY(ct, xc) >= lineY(cs, xc) ? 1 : -1;
    // peel-off: it starts inside the source, its outer edge INSET inside the edge facing the
    // target and running along it, and ends inside the target the same way
    const INSET = 0.8, vert = (m: number) => (w / 2) * Math.hypot(1, m);
    let m0 = edgeSlope(src, side, x0);
    const y0 = edgeY(src, side, x0) - side * (vert(m0) + INSET);
    let y1: number, m1: number;
    if (s.founding) { y1 = lineY(ct, x1) + founderSlot.get(s)!; m1 = slopeAt(ct, x1); }
    else { m1 = edgeSlope(tgt, -side, x1); y1 = edgeY(tgt, -side, x1) + side * (vert(m1) + INSET); }
    // an end's direction never opposes the way the strand travels (it would go up and down)
    const dirY = Math.sign(y1 - y0) || side;
    if (m0 * dirY < 0) m0 = 0;
    if (m1 * dirY < 0) m1 = 0;
    const kx = (x1 - x0) * 0.42, n = 40, pts: Pt[] = [];
    const P = [[x0, y0], [x0 + kx, y0 + m0 * kx], [x1 - kx, y1 - m1 * kx], [x1, y1]] as Pt[];
    const us = [0, 0.004, ...d3.range(1, n).map((i) => i / n), 0.996, 1];
    for (const u of us) { const a = (1 - u) ** 3, b2 = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3; pts.push([a * P[0]![0] + b2 * P[1]![0] + c * P[2]![0] + d * P[3]![0], a * P[0]![1] + b2 * P[1]![1] + c * P[2]![1] + d * P[3]![1]]); }
    const evo = s.r.type === "Evolution", appl = s.r.type === "Application";
    const r = (evo ? 2.5 : 1) * (RIVER.fillet * w + 2);
    const cosAt = (x: number) => 1 / Math.hypot(1, (lineY(pts, x + 1) - lineY(pts, x - 1)) / 2);
    // the stubs: in the source's body up to where its centre is w + 2r clear of the source, in the
    // target's body from where it comes within w + 2r of it (a founder's from 1.5 years before the
    // seed, but in its last 60 % and past the bands it crosses); at least min(1.5 years, a third of its run) of ribbon stays
    // between them, so its colour can change; an end that meets another band first has none (below)
    const fS = bandCol(src), fT = bandCol(tgt), mid = (x0 + x1) / 2, clear = (f: typeof fS, q: Pt) => f(q[0])(q[1]) > w + 2 * r;
    const farS = pts.find((q) => clear(fS, q)), farT = [...pts].reverse().find((q) => clear(fT, q));
    // between neighbours too close for it to cross their gap (its ends less than its width and the
    // gap apart), a strand that never comes clear of its source or of its target has no room to
    // fly: it would be a sliver in the gutter, so it is drawn as a weak line
    if (!s.founding && (!farS || !farT) && Math.abs(y1 - y0) < w + RIVER.gap) continue;
    // a founder's stub begins once it has left every other band it passes on its way in, so the
    // front's closing never fills the gutter round a crossing
    // the centreline every 2 px and at the curve's own points, so a crossing's last pixels count
    const xsT = X(tgt.startYear);
    let passed: number | undefined;
    if (s.founding) {
      const others = paradigms.filter((o) => o.id !== src.id && o.id !== tgt.id && lines.has(o.id));
      // (to one sample past the target's start, so a crossing entered as it starts counts)
      const probe = [...d3.range(x0, Math.min(xsT + 2, x1), 2), ...pts.map(([x]) => x).filter((x) => x < xsT + 2)].map((x) => [x, lineY(pts, x)] as Pt);
      passed = d3.max(probe.filter((q) => others.some((o) => inside(o, q, w / 2))), (q) => q[0]);
    }
    let srcHi = Math.min(mid, farS ? farS[0] : mid), tgtLo = s.founding ? Math.min(xsT, Math.max(x0 + 0.4 * (x1 - x0), xsT - FOUNDER_STUB, passed ?? -Infinity)) : Math.max(mid, farT ? farT[0] : mid);
    const minGap = Math.min(FOUNDER_STUB, (x1 - x0) / 3);
    if (tgtLo - srcHi < minGap) { const c = (srcHi + tgtLo) / 2; srcHi = Math.max(x0, c - minGap / 2); tgtLo = Math.min(x1, c + minGap / 2); }
    // a stub that, once its centre is outside its own band and before it is clear, comes within its
    // half-width, its closing radius and the least gap of another band is no stub (outside, so a
    // neighbour across the edge it starts inside does not count): the body would fill part of that gap and end in it with a
    // blunt edge. The ribbon starts (ribA) where its outer edge leaves the body, or ends (ribB) where
    // its far edge enters it, cut along the body's edge (below), so it crosses the gap in its own
    // shape; its colour keeps to the stubs' ends (srcHi, tgtLo), following the body's shade from ribA
    // and into the target's to ribB. A founder's target stub is the front's and stays
    const near = (q: Pt, own: number) => paradigms.some((o) => o.id !== own && lines.has(o.id) && inside(o, q, w / 2 + r + RIVER.gap));
    const blockedS = pts.some((q) => q[0] >= x0 && q[0] < srcHi && fS(q[0])(q[1]) > 0 && near(q, src.id));
    const blockedT = !s.founding && pts.some((q) => q[0] > tgtLo && q[0] <= x1 && fT(q[0])(q[1]) > 0 && near(q, tgt.id));
    const ribA = blockedS ? Math.max(x0, Math.min(srcHi, pts.find((q) => fS(q[0])(q[1]) > -w / 2)?.[0] ?? srcHi)) : srcHi;
    const ribB = blockedT ? Math.min(x1, Math.max(tgtLo, [...pts].reverse().find((q) => fT(q[0])(q[1]) > -w / 2)?.[0] ?? tgtLo)) : tgtLo;
    curves.set(s, { pts, w, xa: srcHi, xb: tgtLo, side });
    if (s.founding) frontLo.set(tgt.id, Math.min(frontLo.get(tgt.id) ?? Infinity, tgtLo));
    const stack = d3.sum(b.founders(tgt), (f) => wpx.get(f)!);
    joins.push({ s, pts, w, x0, x1, cosAt, srcHi, tgtLo, Rs: r, Rt: s.founding ? Math.max(r, RIVER.frontR * stack) : r, stubS: !blockedS, stubT: !blockedT });
    // its colour runs from the source's at srcHi to the target's at tgtLo, matching the bodies
    // there (with the halo, the category colours); it fades in over 2 px from its start and out
    // over 2 px to its end, under the stubs, so its ends leave no edge beneath the translucent
    // bodies; an application lightens to 0.6 beyond its stubs; its casing fades in and out over fadeIn
    const sp = (x: number) => Number(Math.max(0, Math.min(1, (x - (ribA - 2)) / Math.max(1, ribB + 2 - (ribA - 2)))).toFixed(4));
    const cA = lens === "halo" ? color(src) : bandColourAt(src, srcHi), cB = lens === "halo" ? color(tgt) : bandColourAt(tgt, tgtLo), fadeIn = Math.min(1.5 * PX_PER_YEAR, (tgtLo - srcHi) / 3);
    const cA0 = lens === "halo" || ribA >= srcHi ? cA : bandColourAt(src, ribA), cB0 = lens === "halo" || ribB <= tgtLo ? cB : bandColourAt(tgt, ribB);
    const cMid = (x: number): Mix => ({ of: [cA, cB], f: Math.max(0, Math.min(1, (x - srcHi) / Math.max(1, tgtLo - srcHi))) });
    // with the halo a strand keeps its source's colour until fadeIn before its target, so two
    // categories' colours blend only where it merges (a blend across its length greys out midway
    // between complementary colours)
    const midStops: [number, Mix, number][] = appl ? [[srcHi + fadeIn, cMid(srcHi + fadeIn), 0.6], [tgtLo - fadeIn, cMid(tgtLo - fadeIn), 0.6]] : lens === "halo" ? [[tgtLo - fadeIn, cA, 1]] : [];
    // the stops from its start to its end, at full opacity: the body's shade from ribA to srcHi, the
    // middle, and into the target's from tgtLo to ribB
    const along: [number, Mix, number][] = [[ribA, cA0, 1], ...(ribA < srcHi ? [[srcHi, cA, 1] as [number, Mix, number]] : []), ...midStops, ...(ribB > tgtLo ? [[tgtLo, cB, 1] as [number, Mix, number]] : []), [ribB, cB0, 1]];
    const fill: Gradient = { x1: ribA - 2, x2: ribB + 2, stops: [{ offset: 0, color: cA0, opacity: 0 }, ...along.map(([x, c, o]) => ({ offset: sp(x), color: c, opacity: o })), { offset: 1, color: cB0, opacity: 0 }] };
    const casingFade: Gradient = { x1: ribA - 2, x2: ribB + 2, stops: [{ offset: sp(srcHi), color: SURFACE, opacity: 0 }, { offset: sp(srcHi + fadeIn), color: SURFACE, opacity: 1 }, { offset: sp(tgtLo - fadeIn), color: SURFACE, opacity: 1 }, { offset: sp(tgtLo), color: SURFACE, opacity: 0 }] };
    // the ribbon between the stubs, 2 px into each (or from the body's edge at an end with none), offset vertically so it cannot fold; its
    // casing is the same ribbon 0.8 px wider in the surface colour. With `cut`, only its part outside
    // the body it leaves with no stub and the one it joins with none, sampled every 2 px near those
    // ends so the cut follows the body's edge
    const xm = (ribA + ribB) / 2, csEnd = cs[cs.length - 1]![0], ctStart = ct[0]![0], reach = 3 * (w + 2 * r) + 20;
    const ribbon = (hw: number, xs: number, xe: number, cut = false) => {
      const dense = cut ? [...(blockedS ? d3.range(xs, Math.min(xm, xs + reach), 2) : []), ...(blockedT ? d3.range(xe, Math.max(xm, xe - reach), -2) : [])] : [];
      const at = [...new Set([xs, ...pts.map(([x]) => x), ...dense].filter((x) => x > xs && x < xe)), xe].sort((a, c) => a - c);
      const up: Pt[] = [], lo: Pt[] = [];
      for (const x of [xs, ...at]) {
        const yy = lineY(pts, x), h = hw / cosAt(x);
        let a = yy - h, z = yy + h;
        // the body below the strand (its top edge) or above it (its bottom edge) takes its part away,
        // the cut overlapping the body by 0.5 px so their shared edge shows no seam
        const cutBy = (p: Paradigm, below: boolean) => { if (below) { z = Math.min(z, edgeY(p, -1, x) + 0.5); a = Math.min(a, z); } else { a = Math.max(a, edgeY(p, 1, x) - 0.5); z = Math.max(z, a); } };
        if (cut && blockedS && x <= xm && x <= csEnd) cutBy(src, side < 0);
        if (cut && blockedT && x >= xm && x >= ctStart) cutBy(tgt, side > 0);
        up.push([x, a]); lo.push([x, z]);
      }
      return "M" + [...up, ...lo.reverse()].map(([x, yy]) => `${x.toFixed(1)},${yy.toFixed(1)}`).join("L") + "Z";
    };
    // its full length inside the other bands it passes beneath, so it does not break off where a
    // stub was cut from its body
    const crossed = paradigms.filter((q) => q.id !== src.id && q.id !== tgt.id && lines.has(q.id) && pts.some((pt) => inside(q, pt, w / 2)));
    const hiddenFill: Gradient = { x1: x0, x2: x1, stops: ([[x0, cA0, 1], ...along, [x1, cB0, 1]] as [number, Mix, number][]).map(([x, c, o]) => ({ offset: Number(((x - x0) / Math.max(1, x1 - x0)).toFixed(4)), color: c, opacity: o })) };
    // each crossing's x-range, from every 2 px and the curve's own points where the strand runs
    // inside the band (a graze can fall between two samples; `crossed` found one of the points), and,
    // in shape and shade, its side (layering.ts): at the 2 px samples, or at the points for a graze,
    // the two intensities there and the area where they overlap
    const crossings: Crossing[] = crossed.map((q) => {
      const at = (x: number) => inside(q, [x, lineY(pts, x)], w / 2), grid = d3.range(x0, x1 + 1, 2).filter(at);
      const all = [...grid, ...pts.map(([x]) => x).filter(at)], xs = grid.length ? grid : all;
      const side = lens === "halo" ? { over: false, share: 0 } : crossingSide(xs.map((x) => {
        const yy = lineY(pts, x), hw = w / 2 / cosAt(x), at = gradientAt(hiddenFill, x);
        const area = Math.max(0, Math.min(edgeY(q, 1, x), yy + hw) - Math.max(edgeY(q, -1, x), yy - hw));
        return { i: intensity(at.color, at.opacity * STRAND_OP), j: intensity(gradientAt(shades.get(q.id)!, x).color, OP), area };
      }));
      return { band: q.id, x0: Math.max(x0, d3.min(all)! - 2), x1: Math.min(x1, d3.max(all)! + 2), ...side };
    });
    const hidden = crossed.length ? { ribbon: ribbon(w / 2, x0, x1), casing: ribbon(w / 2 + 0.8, x0, x1), beneath: crossed.map((q) => q.id), crossings, fill: hiddenFill } : null;
    // with the halo a strand is drawn solid in the colours it shows over the surface at the halo's
    // opacity, so where strands overlap (a band's founders merge) they do not darken
    const solid = (gr: Gradient): Gradient => ({ ...gr, stops: gr.stops.map((st) => ({ ...st, color: overSurface(st.color, STRAND_OP * (st.opacity || 1)), opacity: st.opacity > 0 ? 1 : 0 })) });
    const halo = lens === "halo";
    const g: StrandGeometry = { id: s.r.id, type: s.r.type, strength: s.r.strength, source: src.id, target: tgt.id, ribbon: ribbon(w / 2, ribA - 2, ribB + 2, true), casing: evo ? null : ribbon(w / 2 + 0.8, ribA - 2, ribB + 2, true), casingOpacity: appl ? 0.6 : 1, opacity: halo ? 1 : STRAND_OP, fill: halo ? solid(fill) : fill, casingFade, hidden: halo && hidden ? { ...hidden, fill: solid(hidden.fill) } : hidden };
    strands.push(g);
    geometryOf.set(s, g);
  }
  // crossing strands are drawn casing and fill one at a time, so the upper one's casing cuts the
  // lower cleanly; the founders of one band merge, so all their casings go first, then their fills
  const strandOrder = [...b.strands.filter((s) => geometryOf.has(s) && !s.founding).map((s) => [s.r.id]), ...[...d3.group(b.strands.filter((s) => s.founding && geometryOf.has(s)), (s) => s.r.target.id).values()].map((g) => g.map((s) => s.r.id))];

  // each band's body: the band and the stubs of its strands (see Join), closed in windows round
  // the junctions with the largest radius in the window (a strand's fillet radius r, a founded
  // band's front `frontR` of its founders' stack). The pieces are opaque inside one group at the
  // band opacity, so none shows through another. An ancestral thread's stub (its last THREAD_STUB
  // px, for a founded band from where its first founder's stub begins, at most FOUNDER_STUB before
  // its start)
  // belongs to the band's body, so the band grows out of it; the thread itself is drawn only up to
  // there, and its colour eases on a smoothstep in intensity from its category's at 0.8 at the
  // earliest ancestor into the colour the band shows at its start, which it reaches there
  const THREAD_STUB = 0.5 * PX_PER_YEAR;
  // the colour a band's body shows over the surface at its start, as a mix drawn at the river's
  // opacity: its shade there, or the halo's colour (a threaded band's core fades in after its start)
  const startColour = (p: Paradigm, xs: number): Mix => (lens === "halo" ? { cat: cat(p), f: HALO / OP } : bandColourAt(p, xs));
  // with the halo, a threaded band's core fades in over CORE_FADE years from its start, so the thread
  // runs into the halo and the core grows out of it
  const CORE_FADE = 2;
  const stats: ClosingStats = { cutByBox: 0 };
  const bands: BandGeometry[] = [];
  for (const p of bandOrder) {
    const fB = bandCol(p);
    const stubs: { j: Join; R: number; lo: number; hi: number }[] = [];
    for (const j of joins) {
      if (j.s!.r.source.id === p.id && j.stubS) stubs.push({ j, R: j.Rs, lo: j.x0, hi: j.srcHi });
      if (j.s!.r.target.id === p.id && j.stubT) stubs.push({ j, R: j.Rt, lo: j.tgtLo, hi: j.x1 });
    }
    const th = threadOf.get(p.id);
    let thread: BandGeometry["thread"] = null;
    if (th) {
      const xs = X(p.startYear), pts = th.pts, cosAt = (x: number) => 1 / Math.hypot(1, (lineY(pts, x + 1) - lineY(pts, x - 1)) / 2);
      const j: Join = { s: null, pts, w: th.w, x0: pts[0]![0], x1: xs, cosAt, srcHi: xs, tgtLo: xs, Rs: RIVER.threadR, Rt: RIVER.threadR, stubS: true, stubT: true };
      const x00 = pts[0]![0], covered = Math.max(x00, b.founded.has(p.id) ? (frontLo.get(p.id) ?? xs - FOUNDER_STUB) : xs - THREAD_STUB);
      // on a founded front the thread closes with the founders' radius: the thread's own, larger,
      // would fill the gutter between it and founders arriving from either side
      const tR = b.founded.has(p.id) ? (d3.max(stubs.filter((st) => st.j.s?.founding), (st) => st.R) ?? RIVER.threadR) : RIVER.threadR;
      stubs.push({ j, R: tR, lo: Math.max(x00, xs - THREAD_STUB), hi: xs });
      // a founded band's body also holds the thread from where its founders' stubs begin, as wide as
      // the thread is there (the closing smooths the step to its own stub)
      if (covered < xs - THREAD_STUB) stubs.push({ j: { ...j, w: 2 * th.tw(yearAt(covered)) }, R: tR, lo: covered, hi: xs });
      // eased in intensity (layering.ts), so the change is as even to the eye as the smoothstep
      const x0 = Math.min(th.x0, covered - 1), to = flat(startColour(p, xs)) as { cat: number; f: number }, i0 = intensity({ cat: cat(p), f: Math.min(1, 0.8 / OP) }, OP), i1 = intensity(to, OP);
      const shareFor = (target: number) => { let lo = 0, hi = 1; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (intensity({ cat: cat(p), f: m }, OP) < target) lo = m; else hi = m; } return Number(((lo + hi) / 2).toFixed(4)); };
      const eased = d3.range(7).map((i) => ({ offset: Number((((covered - x0) * i) / 6 / (xs - x0)).toFixed(4)), color: { cat: cat(p), f: shareFor(i0 + (i1 - i0) * smooth(i / 6)) } as Mix, opacity: 1 }));
      // the thread fades out over its last 1.5 px, inside its body, which would otherwise show it
      // through (an overlap shows as a line through the halo, an edge as a seam)
      const end = covered + 1.5, cut: Pt[] = [...pts.filter(([x]) => x < end), [end, lineY(pts, end)]];
      thread = { d: end - x00 >= 2 ? bandAlong(cut, th.tw) : "", fill: { x1: x0, x2: xs, stops: [...eased, { offset: Number(((end - x0) / (xs - x0)).toFixed(4)), color: to, opacity: 0 }] } };
    }
    // a stub's distance field, with round ends (continuous, so the closing's gradient is not misled)
    const stubCol = (st: (typeof stubs)[number]) => stubField(st.j.pts, st.j.w, st.j.cosAt, st.lo, st.hi);
    // windows round the junctions, merged where they overlap
    const wins = stubs.map((st) => ({ lo: st.lo - 3 * st.R - 2, hi: st.hi + 3 * st.R + 2, st: [st] })).sort((a, c) => a.lo - c.lo);
    const merged: typeof wins = [];
    for (const wn of wins) { const last = merged[merged.length - 1]; if (last && wn.lo <= last.hi) { last.hi = Math.max(last.hi, wn.hi); last.st.push(...wn.st); } else merged.push({ ...wn, st: [...wn.st] }); }
    const shapes = merged.map((wn) => {
      // one radius for the window: a closing grows and shrinks by the same radius, or leaves lumps
      const Rmax = d3.max(wn.st, (st) => st.R)!, cols = wn.st.map(stubCol);
      const g = (x: number) => { const a = fB(x), cs2 = cols.map((c) => c(x)); return (yy: number) => { let v = a(yy); for (const c of cs2) v = Math.min(v, c(yy)); return v; }; };
      const xs = d3.range(Math.max(0, wn.lo), Math.min(W, wn.hi), 2), o = outlines.get(p.id)!;
      const ys = [...xs.flatMap((x) => (x >= o.top[0]![0] && x <= o.top[o.top.length - 1]![0] ? [lineY(o.top, x), lineY(o.bot, x)] : [])), ...wn.st.flatMap((st) => [...d3.range(st.lo, st.hi, 2), st.hi].flatMap((x) => { const yy = lineY(st.j.pts, x), h = st.j.w / 2 / st.j.cosAt(x); return [yy - h, yy + h]; }))];
      if (!ys.length) return "";
      // edges sampled every 2 px can miss a few pixels where they are steep
      const pad = 2 * Rmax + 8;
      const box: [number, number, number, number] = [Math.max(0, wn.lo - 2 * Rmax), Math.max(0, d3.min(ys)! - pad), Math.min(W, wn.hi + 2 * Rmax), Math.min(H, d3.max(ys)! + pad)];
      // the body stops where another band lies over or under it (its own stubs pass beneath that
      // band as ribbons, so a stub drawn over it would flip to under it where the stub ends); only
      // the parts of the band itself are kept wherever they are
      const others = bandOrder.filter((q) => q.id !== p.id && outlines.get(q.id)!.top.some(([x, yy], i) => x >= box[0] && x <= box[2] && yy <= box[3] && outlines.get(q.id)!.bot[i]![1] >= box[1])).map(bandCol);
      const xCol = (x: number) => { const a = fB(x), os = others.map((c) => c(x)); return (yy: number) => { let v = 1e3; for (const c of os) v = Math.min(v, c(yy)); return Math.max(v, -a(yy)); }; };
      return closedShape(box, g, Rmax, [wn.lo, wn.hi], xCol, stats, 0.5, H);
    });
    bands.push({
      id: p.id,
      name: p.name,
      cat: cat(p),
      body: [polys.get(p.id)!, ...shapes.filter(Boolean)],
      // with the halo the body is the category colour at the halo's opacity, so what passes
      // beneath shows through it
      bodyOpacity: lens === "halo" ? HALO : OP,
      shade: lens === "halo" ? null : shades.get(p.id)!,
      core: lens === "halo" ? polyPath(squared(lines.get(p.id)!, coreD(p))) : null,
      coreFade: lens === "halo" && thread ? { x1: X(p.startYear), x2: X(p.startYear + CORE_FADE), stops: [{ offset: 0, color: color(p), opacity: 0 }, { offset: 1, color: color(p), opacity: 1 }] } : null,
      thread,
      mid: "M" + labelLine(p).map(([x, yy]) => `${x.toFixed(1)},${yy.toFixed(1)}`).join("L"),
      labels: [],
      ancestors: ancestorsOf.get(p.id) ?? [],
      works: [],
    });
  }

  // labels: the ink against what lies under the text, the core where it is at least 0.6 of the
  // type size thick (with the halo), else the band's colour
  const placement = placeLabels({
    programmes: paradigms.filter((q) => lines.has(q.id)),
    byId,
    labelLine,
    halfD,
    endOf,
    background: (p, t, size) => (lens === "halo" && 2 * coreD(p)(t + 4) >= 0.6 * size ? color(p) : colourAt(p, Math.round(t + 4))),
  });
  for (const band of bands) band.labels = placement.labels.get(band.id) ?? [];
  const works = placeWorks({ works: model.works, lens, lines, halfD, labels: placement.spans });
  for (const band of bands) band.works = works.get(band.id) ?? [];

  const audit = computeAudit({ programmes: paradigms, byId, perm: pinned.perm, band: bandH, lines, outlines, polys, curves, halfD, edgeY, endOf, life, founded: b.founded, stats, unlabelled: placement.unlabelled });
  // weak lines: from the source's border three years before the influence's year (later, down to half
  // a year, where a neighbour's edge bends across the way; at least 30 px before its end) to the
  // target's border at the year, each on the side that faces the other band,
  // both held inside their bands' extent; each end leaves along its band's edge, so the line meets the
  // bands at their borders (tests/river/works.test.ts bounds how far it may dip into one)
  const drawnAsStrand = new Set(strands.map((s) => s.id));
  const weakWidth = Number((0.7 * d3.min([...wpx.values()])!).toFixed(2));
  // the deepest a weak line may run inside a band, px: half a pixel, less what writing its points to a
  // tenth of a pixel may move it
  const DIP = 0.4;
  const within = (c: Pt[], x: number) => Math.min(c[c.length - 1]![0], Math.max(c[0]![0], x));
  const weak: WeakGeometry[] = model.relationships.filter((r) => lines.has(r.source.id) && lines.has(r.target.id) && !drawnAsStrand.has(r.id)).map((r) => {
    const cs = lines.get(r.source.id)!, ct = lines.get(r.target.id)!, year = r.year ?? r.target.startYear;
    // the line leaving `back` years before the influence's year: its ends, its side and the longest
    // handles, from 0.42 of the span down, whose curve keeps out of both bands, and failing that the
    // handles pushed out into the gap between the bands, least first (an edge that bends away under a
    // long handle, or bulges towards the other band, would let the curve dip into its band); null
    // where every curve dips
    const lineFor = (back: number) => {
      let x1 = within(ct, X(Math.max(year, r.target.startYear)));
      const x0 = within(cs, Math.min(X(year - back), x1 - 30));
      if (x1 <= x0) x1 = Math.max(x0 + 1, within(ct, x0 + 30));
      // the target lies below the source (side 1) or above it (-1), compared where it arrives, as a
      // strand's side is (the bands may slide past each other on the way)
      const xc = Math.min(x1, cs[cs.length - 1]![0]), side = lineY(ct, xc) >= lineY(cs, xc) ? 1 : -1;
      const y0 = edgeY(r.source, side, x0), y1 = edgeY(r.target, -side, x1);
      // each end follows its band's edge, unless that would turn it against the way the line travels
      const dirY = Math.sign(y1 - y0) || side;
      let m0 = edgeSlope(r.source, side, x0), m1 = edgeSlope(r.target, -side, x1);
      if (m0 * dirY < 0) m0 = 0;
      if (m1 * dirY < 0) m1 = 0;
      const handles = (f: number, lift = 0): [Pt, Pt] => { const kx = (x1 - x0) * f; return [[x0 + kx, y0 + m0 * kx + side * lift], [x1 - kx, y1 - m1 * kx - side * lift]]; };
      const dips = ([c1, c2]: [Pt, Pt]) => d3.range(1, 50).some((i) => {
        const u = i / 50, a = (1 - u) ** 3, bb = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3;
        const x = a * x0 + bb * c1[0] + c * c2[0] + d * x1, yy = a * y0 + bb * c1[1] + c * c2[1] + d * y1;
        return [r.source, r.target].some((p) => { const cl = lines.get(p.id)!; return x >= cl[0]![0] && x <= cl[cl.length - 1]![0] && Math.min(yy - edgeY(p, -1, x), edgeY(p, 1, x) - yy) > DIP; });
      });
      const ok = [0, 3, 6, 12, 24].flatMap((lift) => [0.42, 0.3, 0.2, 0.1, 0].map((f) => handles(f, lift))).find((h) => !dips(h));
      return { x0, y0, x1, y1, c: ok ?? handles(0), ok: !!ok };
    };
    // three years before the influence's year, or later where a neighbour's edge bends across the way
    const { x0, y0, x1, y1, c: [c1, c2] } = [3, 2, 1, 0.5].map(lineFor).find((l) => l.ok) ?? lineFor(3);
    // the strands' colours: with the halo the categories' own, kept from the source until the
    // last fifth and drawn solid over the surface; else the bands' colours where it leaves and joins
    const halo = lens === "halo", cA = halo ? color(r.source) : bandColourAt(r.source, x0), cB = halo ? color(r.target) : bandColourAt(r.target, x1);
    const stops = [{ offset: 0, color: cA, opacity: 1 }, ...(halo ? [{ offset: 0.8, color: cA, opacity: 1 }] : []), { offset: 1, color: cB, opacity: 1 }];
    const fill: Gradient = { x1: x0, x2: x1, stops: halo ? stops.map((st) => ({ ...st, color: overSurface(st.color, STRAND_OP) })) : stops };
    return { id: r.id, type: r.type, source: r.source.id, target: r.target.id, from: [x0, y0], to: [x1, y1], d: `M${x0.toFixed(1)} ${y0.toFixed(1)}C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`, width: weakWidth, opacity: halo ? 1 : STRAND_OP, fill };
  });
  const threadAt = (id: number) => { const th = threadOf.get(id); return th ? { x0: th.x0, half: (x: number) => th.tw(yearAt(x)), line: th.pts } : null; };
  const field = buildField(W, H, paradigms.filter((p) => lines.has(p.id)).map((p) => ({ id: p.id, cat: cat(p), body: lines.get(p.id)!, edge: (side: -1 | 1, x: number) => edgeY(p, side, x), core: lens === "halo" ? (x: number) => coreD(p)(yearAt(x)) : null, thread: threadAt(p.id) })));
  return { width: W, height: H, lens, scale, bands, strands, weak, strandOrder, audit, near: encodeNear(nearPeakYears(imp, paradigms)), field, debug: { stack, bandAt: (id) => ({ line: lines.get(id)!, half: halfD(byId.get(id)!), core: lens === "halo" ? coreD(byId.get(id)!) : null, edge: (side, x) => edgeY(byId.get(id)!, side, x) }), threadAt, labelsAt: (id) => placement.spans.get(id) ?? [] } };
}
