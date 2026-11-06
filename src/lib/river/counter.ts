// The disciplines' counter-river: a selected discipline's influences into programmes (or a programme's from
// disciplines) drawn as one band at the river's left edge that dissolves into a wedge per influence, each
// landing on its band's edges at the influence's year (docs/superpowers/specs/2026-11-06-discipline-
// counter-river-design.md, which gives the rules and why each is so)

import type { Lens } from "./config";
import { xOf } from "./config";
import type { FieldBand, RiverField } from "./field";
import { widthWeight } from "../influence-width";

export type Pt2 = [number, number];

export interface CounterInfluence {
  id: number;
  source: number;
  target: number;
  year: number;
  strength: number;
}

export interface CounterTube {
  id: number;
  source: number;
  target: number;
  year: number;
  strength: number;
  // where it lands: the band's top and bottom (its share when tubes share a landing), on its thread, or
  // moved to the band's first body column when the band had not begun
  entry: { x: number; top: number; bot: number; thread: boolean; moved: boolean };
  width: number;
  // the stretch over which it turns to the river's flow, where its colour starts rising, and that flow (a slope)
  funnel: number;
  // where it starts to narrow to its band's thickness: COUNTER.taper of its departure before its entry
  narrowFrom: number;
  riseFrom: number;
  flow: number;
  // the tube's edges and lines per column, the entry last; how far it has left the band, per point
  upper: Pt2[];
  lower: Pt2[];
  lines: Pt2[][];
  detached: number[];
}

export interface CounterRiver {
  tubes: CounterTube[];
  // influences entering within COUNTER.leftEdge of the canvas's left edge, not drawn
  skipped: number[];
  total: number;
  // each source's stretch of the band at the left edge, for its name
  names: { source: number; y0: number; y1: number }[];
}

export const COUNTER = {
  step: 3,
  maxWidth: 120,
  lineGap: 14,
  leftEdge: 60,
  share: 3,
  funnelAngle: 2.2,
  funnelMin: 60,
  funnelMax: 420,
  departSlope: 0.4,
  departMin: 300,
  flowColumns: 6,
  flowSigma: 55,
  flowTarget: 6,
  centreColumns: 5,
  pull: 1e6,
  after: 400,
  smoothColumns: 6,
  keepColumns: 10,
  join: 0.02,
  taper: 0.8,
} as const;


const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

// a weighted isotonic fit (pool adjacent violators): the nearest non-decreasing sequence
function isotonic(v: number[], w: number[]): number[] {
  const blocks: { s: number; w: number; n: number }[] = [];
  for (let i = 0; i < v.length; i++) {
    blocks.push({ s: v[i]! * w[i]!, w: w[i]!, n: 1 });
    while (blocks.length > 1) {
      const a = blocks[blocks.length - 2]!, b = blocks[blocks.length - 1]!;
      if (a.s / a.w <= b.s / b.w) break;
      blocks.splice(-2, 2, { s: a.s + b.s, w: a.w + b.w, n: a.n + b.n });
    }
  }
  return blocks.flatMap((b) => Array<number>(b.n).fill(b.s / b.w));
}

// a value of a column array at x, between columns linearly (NaN outside it)
const atColumn = (a: ArrayLike<number>, x: number, step: number) => {
  const kf = Math.max(0, Math.min(a.length - 1.001, x / step)), k = Math.floor(kf);
  return lerp(a[k]!, a[k + 1]!, kf - k);
};

// a band's top and bottom at x: its body's, or its thread's before the body (the core's with the halo); from
// its exact first x to its first column, the first column's
function edgesAt(b: FieldBand, x: number, step: number, core: boolean): { top: number; bot: number; thread: boolean } | null {
  const kf = Math.max(0, x / step - b.k0), last = b.centre.length - 1;
  if (x < b.x0 - 1e-6 || kf > last) return null;
  const i = Math.min(Math.floor(kf), last - 1), f = kf - i, half = core && b.core ? b.core : b.half;
  const c = lerp(b.centre[i]!, b.centre[i + 1]!, f), h = lerp(half[i]!, half[i + 1]!, f);
  return { top: c - h, bot: c + h, thread: b.k0 < b.body && x < b.body * step };
}

export function counterRiver(field: RiverField, influences: CounterInfluence[], lens: Lens): CounterRiver {
  const C = COUNTER, step = field.step, ncol = Math.ceil(field.width / step) + 2, core = lens === "halo";
  const bands = new Map(field.bands.map((b) => [b.id, b]));
  // each band's body centre per column, averaged over its own body five columns either side, for the flow
  const centres = new Map(field.bands.map((b) => {
    const raw = new Float64Array(ncol).fill(NaN), sm = new Float64Array(ncol).fill(NaN);
    for (let i = b.body - b.k0; i < b.centre.length; i++) raw[b.k0 + i] = b.centre[i]!;
    for (let k = 0; k < ncol; k++) {
      if (!Number.isFinite(raw[k]!)) continue;
      let s = 0, n = 0;
      for (let d = -C.centreColumns; d <= C.centreColumns; d++) { const v = raw[k + d]; if (v !== undefined && Number.isFinite(v)) { s += v; n++; } }
      sm[k] = s / n;
    }
    return [b.id, sm] as const;
  }));
  // the river's outline (its bodies' outermost edges), carried back to the left edge and smoothed by four passes of
  // an 81-column box
  const top0 = new Float64Array(ncol).fill(NaN), bot0 = new Float64Array(ncol).fill(NaN);
  for (const b of field.bands) for (let i = b.body - b.k0; i < b.centre.length; i++) {
    const k = b.k0 + i, t = b.centre[i]! - b.half[i]!, bo = b.centre[i]! + b.half[i]!;
    top0[k] = Number.isFinite(top0[k]!) ? Math.min(top0[k]!, t) : t;
    bot0[k] = Number.isFinite(bot0[k]!) ? Math.max(bot0[k]!, bo) : bo;
  }
  const firstK = top0.findIndex(Number.isFinite);
  let lt = NaN, lb = NaN;
  let outTop: Float64Array<ArrayBuffer> = new Float64Array(ncol), outBot: Float64Array<ArrayBuffer> = new Float64Array(ncol);
  for (let k = 0; k < ncol; k++) { const kk = Math.max(k, firstK); if (Number.isFinite(top0[kk]!)) { lt = top0[kk]!; lb = bot0[kk]!; } outTop[k] = lt; outBot[k] = lb; }
  const box = (m: Float64Array<ArrayBuffer>): Float64Array<ArrayBuffer> => { for (let p = 0; p < 4; p++) { const o = new Float64Array(ncol); for (let k = 0; k < ncol; k++) { let s = 0; for (let d = -40; d <= 40; d++) s += m[Math.min(ncol - 1, Math.max(0, k + d))]!; o[k] = s / 81; } m = o; } return m; };
  outTop = box(outTop);
  outBot = box(outBot);

  // the entries: the band's edges at the influence's year, on its thread before its body, or at its first body
  // column where it had not begun; those too near the left edge are not drawn
  const skipped: number[] = [];
  type Tube = CounterTube & { yc: number; k: number; s: number; k0: number; L: number; D: number; slot: number; y0: number; delta: number; m1: number; det: number[] };
  const tubes: Tube[] = [];
  for (const f of influences) {
    const b = bands.get(f.target);
    if (!b) continue;
    let x = xOf(f.year), e = edgesAt(b, x, step, core), moved = false;
    if (!e) { x = Math.max(b.x0, b.body * step); e = edgesAt(b, x, step, core)!; moved = true; }
    if (x < C.leftEdge) { skipped.push(f.id); continue; }
    const width = C.maxWidth * (0.2 + 0.8 * widthWeight(f.strength));
    tubes.push({ ...f, entry: { x, top: e.top, bot: e.bot, thread: e.thread, moved }, width, funnel: 0, narrowFrom: 0, riseFrom: 0, flow: 0, upper: [], lower: [], lines: [], detached: [], yc: (e.top + e.bot) / 2, k: Math.max(2, Math.round(width / C.lineGap)), s: 0, k0: Math.floor(x / step), L: 0, D: 0, slot: 0, y0: 0, delta: 0, m1: 0, det: [] });
  }
  const total = tubes.reduce((s, t) => s + t.width, 0);
  if (!tubes.length) return { tubes: [], skipped, total: 0, names: [] };
  // tubes landing on one band within COUNTER.share px share its thickness, by width, in source order
  const sharing = new Map<string, Tube[]>();
  for (const t of tubes) { const key = `${t.target}:${Math.round(t.entry.x / C.share)}`; (sharing.get(key) ?? sharing.set(key, []).get(key)!).push(t); }
  for (const list of sharing.values()) {
    const sum = list.reduce((s, t) => s + t.width, 0), top = list[0]!.entry.top, bot = list[0]!.entry.bot;
    let c = 0;
    for (const t of list.sort((a, b) => a.source - b.source)) { t.entry.top = lerp(top, bot, c / sum); c += t.width; t.entry.bot = lerp(top, bot, c / sum); t.yc = (t.entry.top + t.entry.bot) / 2; }
  }
  // the outline, at least as tall as the band, gives each tube its relative place at its entry; one order for the
  // whole way, by that place; the band is level at the left, stacked in that order on the river's middle there
  const env = (x: number) => { let t = atColumn(outTop, x, step), b = atColumn(outBot, x, step); if (b - t < total) { const m = (t + b) / 2; t = m - total / 2; b = m + total / 2; } return [t, b] as const; };
  for (const t of tubes) {
    const [et, eb] = env(t.entry.x);
    t.s = (t.yc - et) / (eb - et);
    const thick = t.entry.bot - t.entry.top;
    t.funnel = Math.min(Math.max(C.funnelMin, C.funnelAngle * (t.width - thick)), C.funnelMax, t.entry.x - 20);
    t.L = Math.min(Math.max(1.2 * t.funnel, 200), t.entry.x - 20);
    t.riseFrom = t.entry.x - t.L;
  }
  tubes.sort((a, b) => a.s - b.s || a.yc - b.yc);
  let cum = 0;
  for (const t of tubes) { t.slot = cum + t.width / 2; cum += t.width; }
  const M0 = (atColumn(outTop, 0, step) + atColumn(outBot, 0, step)) / 2;
  for (const t of tubes) {
    // the river's flow at the entry: the slopes of the bands' centres over six columns either side, weighted by
    // nearness, the target band six times
    let sw = 0, sd = 0;
    for (const [id, cs] of centres) for (let j = t.k0 - C.flowColumns; j <= t.k0 + C.flowColumns; j++) {
      const a = cs[j], b = cs[j + 1];
      if (a === undefined || b === undefined || !Number.isFinite(a) || !Number.isFinite(b)) continue;
      const w = Math.exp(-(((a - t.yc) / C.flowSigma) ** 2)) * (id === t.target ? C.flowTarget : 1);
      sw += w; sd += (w * (b - a)) / step;
    }
    t.flow = sw > 1e-3 ? sd / sw : 0;
    t.y0 = M0 - total / 2 + t.slot;
    t.delta = t.yc - t.y0;
    t.D = Math.min(Math.max(Math.abs(t.delta) / C.departSlope, C.departMin, 2 * t.funnel), t.entry.x - 30);
    t.m1 = Math.sign(t.flow) === Math.sign(t.delta) ? Math.sign(t.flow) * Math.min(Math.abs(t.flow), (3 * Math.abs(t.delta)) / t.D) : 0;
  }
  // each tube's course: from flat at its slot to slope m1 at its entry (a cubic Hermite curve), plus the rest of
  // the turn to the flow over its funnel
  const pathOf = (t: Tube, x: number) => {
    const u = Math.max(0, Math.min(1, (x - (t.entry.x - t.D)) / t.D)), h01 = u * u * (3 - 2 * u), h11 = u * u * (u - 1);
    const turn = (t.flow - t.m1) * (x - t.entry.x) * smooth((x - (t.entry.x - t.funnel)) / t.funnel);
    return t.y0 + t.delta * h01 + t.m1 * t.D * h11 + turn;
  };
  const detachedAt = (t: Tube, x: number) => smooth((x - (t.entry.x - t.D)) / t.D);
  // a wedge narrows to its band's thickness over the last COUNTER.taper of its departure, eased in and out (smootherstep)
  for (const t of tubes) t.narrowFrom = t.entry.x - C.taper * t.D;
  const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (u * (6 * u - 15) + 10));
  const heightAt = (t: Tube, x: number) => lerp(t.width, t.entry.bot - t.entry.top, ease((x - t.narrowFrom) / (t.entry.x - t.narrowFrom)));
  const xEnd = Math.max(...tubes.map((t) => t.entry.x)), K = Math.floor(xEnd / step) + 1;
  // one fit over every column, among the tubes that have begun to leave the band: a tube still in it takes no part,
  // so a detached wedge may pass over it; a tube joins when it begins to leave, at the place it holds then among
  // those already out, and keeps that order, so no two detached wedges cross. It takes room as far as it has left,
  // its pull growing towards its entry and dying away after it over COUNTER.after px, on one curve of distance;
  // whole tubes move, never their edges apart
  const fitAll = (want: (t: Tube, k: number, x: number) => number) => {
    const cen = new Map(tubes.map((t) => [t, new Float64Array(K + 1).fill(NaN)]));
    const order: Tube[] = [], last = new Map<Tube, number>();
    for (let k = 0; k <= K; k++) {
      const x = Math.min(k * step, xEnd);
      for (const t of tubes) {
        if (x >= t.entry.x || order.includes(t)) continue;
        const w = want(t, k, x);
        if (detachedAt(t, x) < C.join) { cen.get(t)![k] = w; continue; }
        const at = order.findIndex((o) => (last.get(o) ?? o.yc) > w);
        order.splice(at < 0 ? order.length : at, 0, t);
      }
      const alive: { t: Tube; want: number; h: number; d: number; wt: number; live: boolean; off: number }[] = [];
      for (const t of [...order]) {
        if (x < t.entry.x) alive.push({ t, want: want(t, k, x), h: heightAt(t, x), d: detachedAt(t, x), wt: 1 + C.pull / (1 + t.entry.x - x) ** 2, live: true, off: 0 });
        else {
          const r = smooth((x - t.entry.x) / C.after);
          if (r < 1) alive.push({ t, want: t.yc, h: (t.entry.bot - t.entry.top) * (1 - r), d: 1, wt: (1 + C.pull / (1 + x - t.entry.x) ** 2) * (1 - r) ** 4 + 1e-6, live: false, off: 0 });
          else order.splice(order.indexOf(t), 1);
        }
      }
      // two neighbours keep apart by their half-heights in proportion to the less detached of them, so a tube that
      // has just begun to leave the band may still lie over its neighbour and moves clear of it as it leaves
      let off = 0;
      alive.forEach((a, i) => { if (i) { const b = alive[i - 1]!; off += ((a.h + b.h) / 2) * Math.min(a.d, b.d); } a.off = off; });
      const fit = isotonic(alive.map((a) => a.want - a.off), alive.map((a) => a.wt));
      alive.forEach((a, i) => { last.set(a.t, fit[i]! + a.off); if (a.live) cen.get(a.t)![k] = fit[i]! + a.off; });
    }
    return cen;
  };
  const first = fitAll((t, _k, x) => pathOf(t, x));
  // a tube pushed the way it is heading keeps that gain until its own course catches up, never past its entry's
  // height and never in its funnel
  for (const t of tubes) {
    const c = first.get(t)!, sg = Math.sign(t.delta);
    if (Math.abs(t.delta) < 4) continue;
    let held = c[0]!;
    for (let k = 1; k < c.length && k * step < t.entry.x - t.funnel; k++) {
      if (!Number.isFinite(c[k]!)) break;
      held = sg > 0 ? Math.min(Math.max(held, c[k]!), t.yc) : Math.max(Math.min(held, c[k]!), t.yc);
      c[k] = held;
    }
  }
  // the first fit averaged over six columns either side is what each tube wants in a second, its own course kept
  // over its last ten columns: corners come off where tubes meet, and they still never overlap
  const averaged = new Map(tubes.map((t) => {
    const c = first.get(t)!, s = new Float64Array(c.length).fill(NaN);
    for (let k = 0; k < c.length; k++) {
      if (!Number.isFinite(c[k]!)) continue;
      let sum = 0, n = 0;
      for (let d = -C.smoothColumns; d <= C.smoothColumns; d++) { const v = c[k + d]; if (v !== undefined && Number.isFinite(v)) { sum += v; n++; } }
      s[k] = sum / n;
    }
    return [t, s] as const;
  }));
  const second = fitAll((t, k, x) => lerp(pathOf(t, x), averaged.get(t)![k]!, smooth((t.k0 - k) / C.keepColumns)));
  for (let k = 0; k <= K; k++) {
    const x = Math.min(k * step, xEnd);
    for (const t of tubes) {
      if (x >= t.entry.x) continue;
      const h = heightAt(t, x), c = second.get(t)![k]!;
      t.upper.push([x, c - h / 2]);
      t.lower.push([x, c + h / 2]);
      t.detached.push(detachedAt(t, x));
    }
  }
  for (const t of tubes) {
    t.upper.push([t.entry.x, t.entry.top]);
    t.lower.push([t.entry.x, t.entry.bot]);
    t.detached.push(1);
    t.lines = Array.from({ length: t.k }, (_, m) => t.upper.map(([x, u], i) => [x, lerp(u, t.lower[i]![1], (m + 0.5) / t.k)] as Pt2));
  }
  const sources = [...new Set(tubes.map((t) => t.source))];
  const names = sources.map((s) => { const own = tubes.filter((t) => t.source === s); return { source: s, y0: Math.min(...own.map((t) => t.upper[0]![1])), y1: Math.max(...own.map((t) => t.lower[0]![1])) }; });
  const out: CounterTube[] = tubes.map(({ id, source, target, year, strength, entry, width, funnel, narrowFrom, riseFrom, flow, upper, lower, lines, detached }) => ({ id, source, target, year, strength, entry, width, funnel, narrowFrom, riseFrom, flow, upper, lower, lines, detached }));
  return { tubes: out, skipped, total, names };
}
