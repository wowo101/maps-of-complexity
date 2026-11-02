// The river's bands stacked in the pinned band order at every year, each band's thickness taken
// vertically as a streamgraph's (render.ts draws its outline straight above and below its centreline,
// so a band's slot at a year is its thickness there, whatever its slope). `scale` takes one factor on
// uptake for all years, set so the bands' area equals that of the eased bands, and centres the stack
// on the pinned middle line (`middleLine` derives it for a new pin), the canvas grown where it needs
// the room: the outline of the bands' measured total.
// `total`, the default, draws its bands in that outline as the to-scale river draws them (the
// outermost bands' edges), filled with the bands' eased heights (the S-curve with the afterlife) on a
// factor smooth in time and corrected each pass by the smoothed shortfall (a capped Newton step), so
// the small programmes stay enlarged within the true total. Every input is smooth before it is
// stacked, so the edges and centrelines summed from it are smooth too: uptake is read through a
// Gaussian kernel of SIGMA years; the floor is met by a smooth maximum, with no corner where a band
// reaches it; each lane's slot series is raised to a smooth cover at or above it, so a lane that
// widens at once (a thread becoming its band, a founded band's front) takes its room over the years
// before; and every lane carries half the least gap (RIVER.gap) on either side on a ramp that rises
// over the ENTRY_YEARS before it first appears and falls over as many after it last does, its slot
// with it, so two neighbours stay a gap apart whatever lane comes between them and an entry or exit
// moves the others over those years. No solve: the centres follow from the order, the slots and the
// gaps, year by year, and the drawing runs splines through them. Where a gap between two years still
// comes out short on the splines drawn, room is added to it, spread by the kernel, a bounded amount
// over a bounded number of passes. Every search is bounded: a target out of reach, a year whose floors
// and gaps alone overfill its outline, or a canvas over MAX_HEIGHT times the river's, throws.
import * as d3 from "d3";
import type { Paradigm } from "../model";
import { RIVER, xOf as X, YEARS as years } from "./config";
import { lineY, spline, verticalOutlineOf } from "./geometry";
import type { HeightScale } from "./lens";
import type { PinnedRiver } from "./pinned";

type HeightOf = (p: Paradigm, t: number) => number;

export interface StackInput {
  programmes: Paradigm[];
  pinned: PinnedRiver;
  // the eased band, units, the height it is shaped on, and a band shaped as it is on another height
  // per year (heights.ts)
  eased: HeightOf;
  easedHeight: HeightOf;
  bandOn(h: HeightOf): HeightOf;
  uptake(p: Paradigm, t: number): number;
  // a band's half as drawn, px, and its slot in a stack at a year, px (render.ts)
  halfOf(band: HeightOf): (p: Paradigm) => (tf: number) => number;
  slotOf(band: HeightOf): (p: Paradigm) => (t: number) => number;
  // the year of a programme's earliest ancestor, whose thread runs to its start (heights.ts)
  ancestorStart(p: Paradigm): number | null;
}

export interface Stack {
  band: HeightOf;
  // what each band's height is in proportion to above the floor, units: its uptake to scale, its eased
  // height in the true total, each through the kernel
  weight: HeightOf;
  // the eased band it was measured against
  eased: HeightOf;
  // each band's centre per year (null where it is not drawn)
  y: Map<number, (number | null)[]>;
  // the canvas's height: the river's, or more where the stack to scale needs it
  height: number;
  // `scale`'s factor on uptake, units per index point; null for `total`
  factor: number | null;
  // the stack's own span per year, px: from the top of its first lane's gap to the bottom of its last lane
  span: ({ top: number; bottom: number } | null)[];
  // its bands' outline as drawn per year, px: the outermost bands' edges, threads and bands under 0.3 px
  // left out (what `total` matches to the stack to scale's)
  drawn: ({ top: number; bottom: number } | null)[];
  // how the passes ended: the stackings taken, whether every gap drawn came out at the least gap, and,
  // for `total`, the shortfall each stacking left (the largest smoothed log ratio of the to-scale
  // outline's height to its own), the last measured and not corrected
  settle: { passes: number; settled: boolean; shortfalls: number[] };
}

// the gap, px, between lanes in the eased layout the middle line is read from; the passes (each correcting `total`'s factor and adding the room the gaps drawn want); the most room a
// gap may add in one pass and in all, px; the tallest canvas a stack may take, as a multiple of the
// river's; the kernel's width, years; the years a lane's ramp takes; the smooth maximum's softness at
// the floor, units; the width, years, of the kernel the stack to scale is centred through
export const STACK = { layoutGap: 7, passes: 6, maxRoom: 12, maxHeight: 3, sigma: 2.5, entryYears: 8, soft: 0.6, middleSigma: 8 } as const;
const { layoutGap: LAYOUT_GAP, passes: PASSES, maxRoom: MAX_ROOM, maxHeight: MAX_HEIGHT, sigma: SIGMA, entryYears: ENTRY_YEARS, soft: SOFT, middleSigma: MIDDLE_SIGMA } = STACK;
const ROOM_STEP = RIVER.gap;
const REACH = Math.ceil(3 * SIGMA);
// the stackings `total` takes, its factor corrected between them, and the most its Newton step may
// multiply a shortfall by. The shortfall falls steadily (0.47 after the first, 0.060 after the 16th,
// as the largest smoothed log ratio of the outlines' heights), and the drawn outlines are within
// 1.14 px at a whole year after 16, 1.22 after 24 and 1.28 after 48: what is left is what a factor
// smooth over the kernel's years cannot follow, so more stackings buy nothing
const TOTAL_PASSES = 16, GAIN = 2.5;
const kernel = (d: number) => Math.exp(-(d * d) / (2 * SIGMA * SIGMA));
// a ramp from 0 to 1 whose first and second derivatives vanish at both ends
const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (u * (6 * u - 15) + 10));
// the larger of a height and the floor, without a corner where they meet
const aboveFloor = (h: number) => (h + RIVER.floor + Math.sqrt((h - RIVER.floor) ** 2 + SOFT * SOFT)) / 2;
// a series by year (NaN where it has no value) at any time, as its kernel-weighted mean over the years
// that have one
const at = (v: ArrayLike<number>, i: number): number => {
  const a = Math.round(i);
  let sum = 0, w = 0;
  for (let j = Math.max(0, a - REACH); j <= Math.min(v.length - 1, a + REACH); j++) { const x = v[j]!; if (Number.isNaN(x)) continue; const wt = kernel(i - j); sum += wt * x; w += wt; }
  return w > 0 ? sum / w : NaN;
};
// a series smoothed by the kernel where it has values
const blur = (v: Float64Array): Float64Array => v.map((x, i) => (Number.isNaN(x) ? NaN : at(v, i)));
// a series made smooth and no lower: blurred, then lifted, four times, by a smooth cover of what it still
// lacks (that lack blurred, raised to it, again), so a smooth stretch stays as it was and a step is met
// by a rise over the years before it; LIFT_MARGIN px over, so what a blur shaves off a peak is covered
const LIFT_MARGIN = 0.05;
const envelope = (v: Float64Array): Float64Array => {
  let r: Float64Array = blur(v);
  for (let round = 0; round < 4; round++) {
    const lack = v.map((x, i) => (Number.isNaN(x) ? NaN : Math.max(0, x + LIFT_MARGIN - r[i]!)));
    if (!lack.some((x) => x > 1e-3)) break;
    let e: Float64Array = lack;
    for (let it = 0; it < 8; it++) e = blur(e.map((x, i) => (Number.isNaN(x) ? NaN : Math.max(x, lack[i]!))));
    r = r.map((x, i) => x + e[i]!);
  }
  return r;
};

// the least x at which `grows(x)` reaches `want`, by doubling from `hi` then halving, in a bounded
// number of steps; null when doubling 60 times does not reach it
export function searchUp(grows: (x: number) => number, want: number, hi = 1): number | null {
  let lo = 0;
  for (let k = 0; grows(hi) < want; k++) {
    if (k >= 60) return null;
    lo = hi;
    hi *= 2;
  }
  for (let it = 0; it < 50; it++) { const mid = (lo + hi) / 2; if (grows(mid) < want) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}

// a year's factor in the true total: the least that makes its stack, `slots(factor)`, as tall as its
// outline (`want`); throws where the floors and gaps alone (at no factor) overfill it, naming the year,
// and gives null where no factor fills it to within a pixel for another reason (a year with no uptake)
export function yearFactor(slots: (c: number) => number, want: number, year: number): number | null {
  const least = slots(0);
  if (least > want + 1) throw new Error(`stack: in ${year} the floors and gaps alone take ${least.toFixed(1)} px, more than the outline's ${want.toFixed(1)}`);
  const c = searchUp(slots, want);
  return c !== null && Math.abs(slots(c) - want) < 1 ? c : null;
}

// the stacks made, per pinned layout, by mode and the data they read (`key`), so a build or a test run
// stacks each once whatever the reading
const made = new WeakMap<PinnedRiver, Map<string, Stack>>();

export function stackRiver(mode: HeightScale, input: StackInput, key?: string): Stack {
  if (key === undefined) return makeStack(mode, input);
  const byKey = made.get(input.pinned) ?? new Map<string, Stack>();
  made.set(input.pinned, byKey);
  const id = `${mode}|${key}`;
  if (!byKey.has(id)) byKey.set(id, makeStack(mode, input, key));
  return byKey.get(id)!;
}

// The years each programme takes a lane (from its earliest ancestor's thread, or its first eased year,
// to its last eased year, every year between) and what each year holds in the pinned band order
function lanesOf(input: StackInput) {
  const { programmes, pinned, eased, ancestorStart } = input, n = years.length;
  const presence = new Map(programmes.map((p) => {
    const a = ancestorStart(p), lane = (t: number) => eased(p, t) > 0 || (a != null && t >= a && t < p.startYear);
    const first = years.findIndex(lane), last = n - 1 - [...years].reverse().findIndex(lane);
    return [p.id, years.map((_, i) => first >= 0 && i >= first && i <= last)] as const;
  }));
  const isAt = (p: Paradigm, i: number) => presence.get(p.id)![i]!;
  const byId = new Map(programmes.map((p) => [p.id, p]));
  const shown = programmes.filter((p) => presence.get(p.id)!.some(Boolean));
  // what each year holds, in the pinned band order: a band, or its ancestral thread before its start
  const ranked = pinned.perm.map((id) => byId.get(id)).filter((p): p is Paradigm => !!p && presence.get(p.id)!.some(Boolean));
  const order = years.map((_, i) => ranked.filter((p) => isAt(p, i)));
  return { presence, isAt, shown, order };
}

// The line the stack to scale is centred on, px per year: the eased bands laid out in the band order,
// each year's lanes LAYOUT_GAP apart at their eased slots, on a baseline that moves as little as the
// lanes let it (each year's shift the slot-weighted mean of the lanes' own moves, as a weighted-wiggle
// streamgraph's), the whole centred on the frame; the middle of that layout's outline (each band's
// centre plus or minus its half, a thread its lane) through a kernel of MIDDLE_SIGMA years. The pin
// keeps it (pinned.ts); `pnpm river-pin` derives it when the inputs change
export function middleLine(input: StackInput): number[] {
  const { halfOf, slotOf, eased } = input, n = years.length;
  const { order } = lanesOf(input);
  const thread = (p: Paradigm, i: number) => years[i]! < p.startYear;
  const easedHalf = halfOf(eased), easedSlot = slotOf(eased);
  const cum = years.map((t, i) => { let c = 0; const at = new Map<number, number>(); for (const p of order[i]!) { const s = easedSlot(p)(t); at.set(p.id, c + s / 2); c += s + LAYOUT_GAP; } return at; });
  const base = new Float64Array(n);
  for (let i = 1; i < n; i++) {
    let num = 0, den = 0;
    for (const p of order[i]!) { const was = cum[i - 1]!.get(p.id); if (was == null) continue; const w = easedSlot(p)(years[i]!); num += w * (cum[i]!.get(p.id)! - was); den += w; }
    base[i] = base[i - 1]! - (den ? num / den : 0);
  }
  let lo = Infinity, hi = -Infinity;
  years.forEach((t, i) => { for (const p of order[i]!) { const c = base[i]! + cum[i]!.get(p.id)!, s = easedSlot(p)(t); lo = Math.min(lo, c - s / 2); hi = Math.max(hi, c + s / 2); } });
  const shift = (RIVER.height + RIVER.margin.top - RIVER.margin.bottom) / 2 - (lo + hi) / 2;
  const tops = new Float64Array(n).fill(NaN), bottoms = new Float64Array(n).fill(NaN);
  years.forEach((t, i) => {
    if (!order[i]!.length) return;
    const ext = order[i]!.map((p) => { const c = base[i]! + cum[i]!.get(p.id)! + shift, h = thread(p, i) ? RIVER.threadPx / 2 : easedHalf(p)(t); return [c - h, c + h]; });
    tops[i] = d3.min(ext, (e) => e[0])!;
    bottoms[i] = d3.max(ext, (e) => e[1])!;
  });
  return years.map((_, i) => {
    let sum = 0, w = 0;
    tops.forEach((tp, j) => { if (Number.isNaN(tp)) return; const wt = Math.exp(-((i - j) ** 2) / (2 * MIDDLE_SIGMA * MIDDLE_SIGMA)); sum += (wt * (tp + bottoms[j]!)) / 2; w += wt; });
    return sum / w;
  });
}

function makeStack(mode: HeightScale, input: StackInput, key?: string): Stack {
  const { pinned, eased, easedHeight, bandOn, uptake, halfOf, slotOf } = input;
  const k = pinned.k, GAP = RIVER.gap, n = years.length, Y0 = years[0]!;
  // the years each programme takes a lane: from its earliest ancestor's thread, or its first eased
  // year, to its last eased year (the taper's end), every year between
  const { isAt, shown, order } = lanesOf(input);
  const thread = (p: Paradigm, i: number) => years[i]! < p.startYear;
  const index = (t: number) => t - Y0;
  // the years each lane first and last appears (a band, or its ancestral thread before it)
  const firstAt = new Map(shown.map((p) => [p.id, order.findIndex((o) => o.includes(p))]));
  const lastAt = new Map(shown.map((p) => [p.id, n - 1 - [...order].reverse().findIndex((o) => o.includes(p))]));
  // what each year's stack holds: the lanes drawn, and each lane's room for ENTRY_YEARS before it
  // appears and after it last does, at no width, in the place it takes then (after the nearest lane
  // above it that the year holds), so the room for it opens and closes over those years, not at once
  const stacked = order.map((o) => [...o]);
  const hold = (p: Paradigm, from: number, i: number) => {
    const above = order[from]!.slice(0, order[from]!.indexOf(p)).reverse(), after = above.find((q) => stacked[i]!.includes(q));
    stacked[i]!.splice(after ? stacked[i]!.indexOf(after) + 1 : 0, 0, p);
  };
  for (const p of [...shown].sort((a, b) => firstAt.get(a.id)! - firstAt.get(b.id)!)) {
    const f = firstAt.get(p.id)!;
    for (let i = Math.max(0, f - ENTRY_YEARS); i < f; i++) hold(p, f, i);
  }
  for (const p of [...shown].sort((a, b) => lastAt.get(b.id)! - lastAt.get(a.id)!)) {
    const l = lastAt.get(p.id)!;
    for (let i = l + 1; i <= Math.min(n - 1, l + ENTRY_YEARS); i++) hold(p, l, i);
  }

  // the line the stack to scale is centred on, pinned (`middleLine` derives it when the pin is refreshed)
  const middles = pinned.middle;
  if (middles.length !== n) throw new Error(`stack: the pinned middle line has ${middles.length} years, the river ${n}`);

  // what each band's height is in proportion to, through the kernel: its uptake to scale, its eased
  // height in the true total
  const series = new Map(shown.map((p) => [p.id, Float64Array.from(years, (t) => (mode === "total" ? easedHeight(p, t) : uptake(p, t)))]));
  const weight = (p: Paradigm, t: number) => at(series.get(p.id)!, index(t));
  // the outline `total` fills: the span of the stack to scale, on its canvas, which is smooth, a sum of
  // smooth slots and gaps (its outermost bands' edges would kink where another becomes outermost, and
  // a kink in the outline would bend every band through the factor)
  const scaled = mode === "total" ? stackRiver("scale", input, key) : null;
  const target = scaled ? scaled.span : null;

  // a lane's ramp: rising from nothing over the ENTRY_YEARS before it first appears, falling over as many
  // after it last does, whole between
  const entering = (p: Paradigm, i: number) => Math.min(ease((i - firstAt.get(p.id)! + ENTRY_YEARS + 1) / (ENTRY_YEARS + 1)), ease((lastAt.get(p.id)! + ENTRY_YEARS + 1 - i) / (ENTRY_YEARS + 1)));
  // the gap above a lane: half a gap from each of the two, each on its ramp, so a lane with no width
  // between two others leaves them a whole gap apart, plus the room the drawn gaps asked for (below)
  const room = new Map<number, Float64Array>(shown.map((p) => [p.id, new Float64Array(n)]));
  const gapAbove = (p: Paradigm, i: number) => {
    const above = stacked[i]![stacked[i]!.indexOf(p) - 1];
    return above ? (GAP * (entering(p, i) + entering(above, i))) / 2 + room.get(p.id)![i]! : 0;
  };
  const totalAt = (i: number, slot: (p: Paradigm) => number) => d3.sum(stacked[i]!, (p) => gapAbove(p, i) + slot(p));
  // a year's stack from its top, a centre for each lane drawn
  const stackYear = (i: number, slot: (p: Paradigm) => number, from: number, ys: Map<number, (number | null)[]>) => {
    let cursor = from;
    for (const p of stacked[i]!) {
      cursor += gapAbove(p, i);
      const s = slot(p);
      if (isAt(p, i)) ys.get(p.id)![i] = cursor + s / 2;
      cursor += s;
    }
  };

  // a year's bands as drawn, relative to the top of its stack: the outermost bands' edges, each band at
  // its own thickness about its centre (a thread, or a band too thin to count, left out); null for none
  const drawnRel = (i: number, slot: (p: Paradigm) => number, half: (p: Paradigm) => (tf: number) => number): { top: number; bottom: number } | null => {
    const t = years[i]!;
    let cursor = 0, top = Infinity, bottom = -Infinity;
    for (const p of stacked[i]!) {
      cursor += gapAbove(p, i);
      const s = slot(p);
      if (isAt(p, i) && !thread(p, i)) { const h = half(p)(t); if (h > 0.3) { top = Math.min(top, cursor + s / 2 - h); bottom = Math.max(bottom, cursor + s / 2 + h); } }
      cursor += s;
    }
    return top < bottom ? { top, bottom } : null;
  };

  // room added to the gap above a band where it came out short between years on the outlines drawn:
  // the shortfall, at most ROOM_STEP a pass and MAX_ROOM in all, spread by the kernel so it adds no kink
  const measureGaps = (ys: Map<number, (number | null)[]>, half: (p: Paradigm) => (tf: number) => number) => {
    const drawn = new Map<number, { top: [number, number][]; bot: [number, number][]; x0: number; x1: number }>();
    for (const p of shown) {
      const yv = ys.get(p.id)!, pts = years.map((t, i) => [X(t), yv[i]] as [number, number | null]).filter((q): q is [number, number] => q[1] != null);
      if (pts.length < 2) continue;
      const cl = spline(pts).filter(([x]) => x >= X(p.startYear) - 1e-6);
      if (cl.length < 2) continue;
      drawn.set(p.id, { ...verticalOutlineOf(cl, half(p)), x0: cl[0]![0], x1: cl[cl.length - 1]![0] });
    }
    let short = 0;
    for (let i = 0; i < n; i++) {
      for (const h2 of [0, 0.5]) {
        const t = years[i]! + h2, x = X(t);
        const live = order[i]!.filter((p) => { const d = drawn.get(p.id); return !!d && x >= d.x0 && x <= d.x1 && t >= p.startYear + 0.5 && half(p)(t) > 0.3; });
        for (let a = 0; a + 1 < live.length; a++) {
          const g = lineY(drawn.get(live[a + 1]!.id)!.top, x) - lineY(drawn.get(live[a]!.id)!.bot, x);
          if (g >= GAP) continue;
          short++;
          const add = Math.min(ROOM_STEP, GAP - g + 0.25), c = h2 && i + 1 < n ? i + 0.5 : i, r = room.get(live[a + 1]!.id)!;
          for (let j = Math.max(0, Math.floor(c) - REACH); j <= Math.min(n - 1, Math.ceil(c) + REACH); j++) r[j] = Math.min(MAX_ROOM, r[j]! + add * kernel(j - c));
        }
      }
    }
    return short;
  };

  // `total`: a factor on the eased height per year, first found year by year so the bands fill the outline, then
  // smooth in time (its logarithm through the kernel) and corrected each pass by the smoothed ratio of
  // the outline's height to the stack's; `scale`: one factor
  const logC = new Float64Array(n).fill(NaN);
  const factorAt = (t: number) => Math.exp(at(logC, index(t)));
  // a band on the factor as it stands now, frozen: later corrections to the factor leave it as it is,
  // so the band a stack was made with is the band it draws (and a cache keyed on it stays true)
  const bandNow = (): HeightOf => { const frozen = Float64Array.from(logC); return bandOn((p, t) => aboveFloor(Math.exp(at(frozen, index(t))) * weight(p, t))); };
  let factor: number | null = null;
  let band: HeightOf = bandNow();
  if (mode === "total") {
    // (a year the bands cannot fill, measuring no uptake or only opening, takes no factor of its own)
    const C = new Float64Array(n).fill(1);
    const yearly = bandOn((p, t) => aboveFloor(C[index(Math.round(t))]! * weight(p, t)));
    for (let i = 0; i < n; i++) {
      const o = target![i], t = years[i]!;
      if (!o || !order[i]!.some((p) => !thread(p, i) && uptake(p, t) > 0)) continue;
      const slots = (c: number) => { C[i] = c; return totalAt(i, (p) => (!isAt(p, i) ? 0 : thread(p, i) ? RIVER.threadPx : k * yearly(p, t))); };
      const c = yearFactor(slots, o.bottom - o.top, t);
      if (c !== null) logC[i] = Math.log(c);
    }
    if (logC.every((v) => Number.isNaN(v))) throw new Error("stack: no year's outline can be filled");
    // (a year with no factor of its own takes the nearest year's)
    for (let i = 1; i < n; i++) if (Number.isNaN(logC[i]!)) logC[i] = logC[i - 1]!;
    for (let i = n - 2; i >= 0; i--) if (Number.isNaN(logC[i]!)) logC[i] = logC[i + 1]!;
    logC.set(blur(logC));
  } else {
    // the eased bands' area, and the factor that gives the stacked bands the same
    const area = (b: HeightOf) => d3.sum(shown, (p) => d3.sum(years, (t) => b(p, t)));
    const want = area(eased);
    const c = searchUp((x) => area(bandOn((p, t) => aboveFloor(x * weight(p, t)))), want);
    if (c === null) throw new Error(`stack: no factor gives the bands to scale the eased bands' area (${want.toFixed(0)})`);
    factor = c;
    band = bandOn((p, t) => aboveFloor(c * weight(p, t)));
  }

  // one stacking: each lane's slot by year (a thread's lane before its start,
  // no width in the years before it appears), raised to its smooth envelope and opened and closed by
  // the ramp its gaps take; each year's stack placed; the room the gaps drawn still want added for the
  // next; and, by year, how far the stack falls short of the outline (`total`)
  let ys = new Map<number, (number | null)[]>();
  let span: ({ top: number; bottom: number } | null)[] = years.map(() => null);
  const restack = () => {
    const slotNow = slotOf(band);
    const slots = new Map(shown.map((p) => {
      const v = new Float64Array(n).fill(NaN);
      for (let i = 0; i < n; i++) if (isAt(p, i)) v[i] = thread(p, i) ? RIVER.threadPx : slotNow(p)(years[i]!);
      else if (stacked[i]!.includes(p)) v[i] = 0;
      return [p.id, envelope(v).map((e, i) => e * entering(p, i))] as const;
    }));
    const next = new Map<number, (number | null)[]>(shown.map((p) => [p.id, new Array<number | null>(n).fill(null)]));
    const half = halfOf(band);
    const ratio = new Float64Array(n).fill(NaN), response = new Float64Array(n).fill(NaN);
    const spans: ({ top: number; bottom: number } | null)[] = years.map(() => null);
    for (let i = 0; i < n; i++) {
      const o = target ? target[i] : null;
      if (!order[i]!.length || (target && !o)) continue;
      const slot = (p: Paradigm) => slots.get(p.id)![i]!, total = totalAt(i, slot);
      // `total` matches its bands' outline as drawn (the outermost bands' edges, each band drawn at its
      // own thickness, inside the slot its smooth cover gives it) to the stack to scale's: sized by the
      // ratio of the two, centred on its middle
      const t = years[i]!;
      let from = (mode === "scale" || !o ? middles[i]! : (o.top + o.bottom) / 2) - total / 2;
      if (scaled) {
        const d = drawnRel(i, slot, half), want = scaled.drawn[i];
        if (d && want) {
          if (!Number.isNaN(logC[i]!)) {
            ratio[i] = Math.log((want.bottom - want.top) / (d.bottom - d.top));
            // how the drawn height answers the factor, d log / d log: the bands' part above the floor
            // scales with it, the floors and gaps do not (a band's share in the soft floor's slope)
            const c = factorAt(t);
            response[i] = d3.sum(order[i]!, (p) => { if (thread(p, i)) return 0; const h = c * weight(p, t); return (k * h * (1 + (h - RIVER.floor) / Math.sqrt((h - RIVER.floor) ** 2 + SOFT * SOFT))) / 2; }) / (d.bottom - d.top);
          }
          from = (want.top + want.bottom) / 2 - (d.top + d.bottom) / 2;
        }
      }
      stackYear(i, slot, from, next);
      spans[i] = { top: from, bottom: from + total };
    }
    ys = next;
    span = spans;
    return { short: measureGaps(ys, halfOf(band)), ratio, response };
  };
  let settled = false, passes = 0;
  const shortfalls: number[] = [];
  if (mode === "total") {
    // a fixed number of stackings, the factor corrected between them by the smoothed shortfall over
    // how much the drawn height answers the factor (a Newton step, its gain held to GAIN, so floors and
    // gaps, which do not scale, do not slow it); the last is measured, not corrected
    for (let pass = 0; pass < TOTAL_PASSES; pass++) {
      passes++;
      band = bandNow();
      const { short, ratio, response } = restack();
      settled = short === 0;
      shortfalls.push(d3.max(blur(ratio), (x) => (Number.isNaN(x) ? 0 : Math.abs(x)))!);
      if (pass + 1 === TOTAL_PASSES) break;
      const r = blur(ratio.map((x, i) => (Number.isNaN(x) ? NaN : x * Math.min(GAIN, 1 / Math.max(1e-6, response[i]!)))));
      for (let i = 0; i < n; i++) if (!Number.isNaN(r[i]!) && !Number.isNaN(logC[i]!)) logC[i] = logC[i]! + r[i]!;
    }
  } else
    for (let pass = 0; pass < PASSES && !settled; pass++) {
      passes++;
      settled = restack().short === 0;
    }
  // then room alone, on the band last stacked, until no gap drawn comes out short
  for (let pass = 0; pass < PASSES && !settled; pass++) { passes++; settled = restack().short === 0; }

  // the canvas: the river to scale's own extent over all its years (its bands' and threads' edges) with
  // RIVER.frameMargin above and below, the stack moved to sit there; the true total takes the same
  // canvas, its outline being that river's (the scale and the middle line are read in the fixed
  // frame of RIVER.height, which the canvas no longer is)
  let height: number = RIVER.height;
  if (mode === "scale") {
    const half = halfOf(band);
    const ext = years.flatMap((t, i) => order[i]!.map((p) => { const c = ys.get(p.id)![i]!, h = thread(p, i) ? RIVER.threadPx / 2 : half(p)(t); return [c - h, c + h] as const; }));
    const top = d3.min(ext, (e) => e[0])!, bottom = d3.max(ext, (e) => e[1])!;
    const shift = RIVER.frameMargin - top;
    for (const v of ys.values()) for (let i = 0; i < n; i++) if (v[i] != null) v[i] = v[i]! + shift;
    span = span.map((e) => (e ? { top: e.top + shift, bottom: e.bottom + shift } : null));
    height = Math.ceil(bottom - top + 2 * RIVER.frameMargin);
    if (!(height <= MAX_HEIGHT * RIVER.height)) throw new Error(`stack: the river to scale would need a canvas ${height} px high, over ${MAX_HEIGHT} times the river's`);
  }
  if (scaled) height = scaled.height;
  const halfNow = halfOf(band);
  const drawn = years.map((t, i) => {
    let top = Infinity, bottom = -Infinity;
    for (const p of order[i]!) { const c = ys.get(p.id)![i]; if (c == null || thread(p, i)) continue; const h = halfNow(p)(t); if (h > 0.3) { top = Math.min(top, c - h); bottom = Math.max(bottom, c + h); } }
    return top < bottom ? { top, bottom } : null;
  });
  return { band, weight, eased, y: ys, height, factor, span, drawn, settle: { passes, settled, shortfalls } };
}
