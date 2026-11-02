// A programme's height per year on the river, from the measured indices: uptake on an S-curve (a
// logistic on log10 of the index, centred on the median programme's peak) until its recorded end,
// after it in proportion to uptake from its height at the end (its afterlife, never above the
// S-curve), opened at emergence, never thinner than the floor until the band's last year (the end
// extended while the indices hold), tapered after it: the eased band, which the pin makes the band order
// out on and by which the default heights (Readable) share their outline. `bandOn` shapes a band the
// same way from any height per year, which both heights draw (stack.ts). The core's share of the band in core and halo is min(1, (T/U) / 0.25)
// (RIVER.core).
import type { Paradigm } from "../model";
import { RIVER, smooth } from "./config";
import type { Importance, ProgrammeIndex } from "./importance";

interface Heights {
  // the band: the uptake envelope, drawn in both readings and solved on
  band(p: Paradigm, t: number): number;
  // the height `band` is shaped on: uptake on the S-curve, then the afterlife, units
  eased(p: Paradigm, t: number): number;
  // a band shaped as `band` is (the floor, the thread, the opening and the taper) on another height per year, units
  bandOn(h: (p: Paradigm, t: number) => number): (p: Paradigm, t: number) => number;
  // uptake at a (fractional) year, linear between years
  uptake(p: Paradigm, t: number): number;
  // generativity's share of its maximum
  genRel(p: Paradigm, t: number): number;
  // the core's share of the band: min(1, (T/U) / 0.25) (RIVER.core), T and U the core top-decile and all matched works
  // per million works of the home fields; 0 where neither counts a work, 1 where only T does
  coreShare(p: Paradigm, t: number): number;
  // the last year drawn before the taper (the end year, extended while the indices hold)
  endOf(p: Paradigm): number;
  // the earliest ancestor from 1925, older than the seed, or none
  ancestorStart(p: Paradigm): number | null;
  life(p: Paradigm): ProgrammeIndex["lifecycle"];
  // a band's taper after its last year (1 before it, and for bands ongoing at the end)
  tailFade(p: Paradigm, t: number): number;
}

// `founded`: programmes whose start is formed by founders
export function makeHeights(programmes: Paradigm[], imp: Importance, founded: ReadonlySet<number>): Heights {
  const [Y0, Y1] = RIVER.years;
  const IY0 = imp.years[0], LAST = imp.last;
  const idx = (p: Paradigm) => imp.programmes[String(p.id)]!;
  // a series at a (fractional) year, linear between years
  const interp = (sr: (number | null)[], t: number) => { const tt = Math.min(LAST, t), a = Math.floor(tt), u = tt - a; const va = sr[a - IY0] ?? 0, vb = sr[Math.min(LAST, a + 1) - IY0] ?? va; return va * (1 - u) + vb * u; };
  const Iat = (p: Paradigm, t: number) => interp(idx(p).I, t);
  const Gat = (p: Paradigm, t: number) => interp(idx(p).G, t);
  // (after the last measured year, as in it)
  const coreShare = (p: Paradigm, t: number) => { const U = interp(idx(p).U, t), T = interp(idx(p).T, t); return U > 0 ? Math.min(1, T / U / RIVER.core.ref) ** RIVER.core.power : T > 0 ? 1 : 0; };
  const maxOf = (k: "I" | "G") => new Map(programmes.map((p) => [p.id, Math.max(...idx(p)[k].filter((v): v is number => v != null))]));
  const IMAX = maxOf("I"), GMAX = maxOf("G");
  const genRel = (p: Paradigm, t: number) => idx(p).genRel[Math.min(LAST, t) - IY0] ?? 0;
  const life = (p: Paradigm) => idx(p).lifecycle;
  // the last year of the extension: the index at 15 % of its maximum or more after the end year
  const extEnd = (p: Paradigm) => {
    if (p.ongoing) return Y1;
    const from = life(p).decline ?? p.endYear;
    let last = Math.min(from, p.endYear);
    for (let t = last; t <= LAST; t++) if (Iat(p, t) >= 0.15 * IMAX.get(p.id)! || Gat(p, t) >= 0.15 * GMAX.get(p.id)!) last = t;
    return last >= LAST ? Y1 : last;
  };
  const EXT = new Map<number, number>();
  const endOf = (p: Paradigm) => EXT.get(p.id) ?? (EXT.set(p.id, extEnd(p)), EXT.get(p.id)!);
  const ANCESTOR_START = new Map(programmes.map((p) => {
    const a = idx(p).ancestors.map((x) => x.year).filter((y) => y >= Y0 && y < p.startYear);
    return [p.id, a.length ? Math.min(...a) : null] as [number, number | null];
  }));
  const tailFade = (p: Paradigm, t: number) => (t > endOf(p) && endOf(p) < Y1 ? 1 - smooth((t - endOf(p)) / RIVER.tail) : 1);
  const sCurve = (maxima: Map<number, number>) => {
    const all = Math.max(...maxima.values()), logs = [...maxima.values()].filter((v) => v > 0).map((v) => Math.log10(v / all)).sort((a, c) => a - c);
    const z0 = logs[Math.floor(logs.length / 2)]!, L = (u: number) => 1 / (1 + Math.exp(-u)), top = L(-z0 / RIVER.sWidth);
    return (v: number) => (v <= 0 ? 0 : (10 * L((Math.log10(v / all) - z0) / RIVER.sWidth)) / top);
  };
  const sI = sCurve(IMAX);
  // the band on a height per year
  const bandOn = (h: (p: Paradigm, t: number) => number) => {
    const band = (p: Paradigm, t: number): number => {
      const end = endOf(p), L = life(p);
      if (t < p.startYear) return 0;
      if (t > end) return end >= Y1 || t > end + RIVER.tail ? 0 : band(p, end) * (1 - smooth((t - end) / RIVER.tail));
      const isFounded = founded.has(p.id);
      const emerged = isFounded ? p.startYear : L.emergence ?? p.startYear;
      if (t < emerged) return Math.max(RIVER.thread, Math.min(h(p, t), RIVER.thread * 2));
      // a rounded nose: the half-width opens as a quarter ellipse over `taper` years; a band that was
      // a thread before it emerged, or that an ancestral thread runs into, widens from the thread on
      // an S-curve instead, so the two meet without a corner (the ellipse starts vertical)
      const u = Math.max(0, (t - emerged) / RIVER.taper);
      const full = Math.max(RIVER.floor, h(p, t));
      const threaded = emerged > p.startYear || ANCESTOR_START.get(p.id) != null;
      // (from the thread's own thickness at emergence, so the band does not narrow there)
      const base = Math.max(RIVER.thread, Math.min(h(p, emerged), RIVER.thread * 2));
      if (!isFounded && threaded && u < 1) return Math.max(RIVER.thread, base + (full - base) * smooth(u));
      const open = isFounded || u >= 1 ? 1 : Math.sqrt(u * (2 - u));
      return Math.max(RIVER.thread, full * open);
    };
    return band;
  };
  // after a programme's recorded end its height follows uptake in proportion from its height at the
  // end, never above the S-curve, so an afterlife thins as its uptake falls
  const eased = (p: Paradigm, t: number) => {
    const h = sI(Iat(p, t));
    if (p.ongoing || t <= p.endYear) return h;
    const atEnd = Iat(p, p.endYear);
    return atEnd > 0 ? Math.min(h, (sI(atEnd) * Iat(p, t)) / atEnd) : h;
  };
  const band = bandOn(eased);
  return { band, eased, bandOn, uptake: Iat, genRel, coreShare, endOf, ancestorStart: (p) => ANCESTOR_START.get(p.id) ?? null, life, tailFade };
}
