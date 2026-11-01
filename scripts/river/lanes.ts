// The river's lane order: one order of the bands for all time, scored per decade over the bands
// alive in it, and the annealing search for it. Pure: scripts/river/solve.ts builds the problem
// from the data. The search moves one band by up to four places, and with `blockMoves` also a run
// of bands past the run after it, or a fragment of strongly linked bands next to a strong partner;
// with `ramp` the Evolution charge rises from a share of its weight to all of it over the first
// part of each run, so linked bands can pass one another while the search is hot. It runs once per
// seed and keeps the lowest cost at full charge; deterministic for given seeds.
import * as d3 from "d3";

// Per decade: the bands alive in it and the strands charged in it as [source, target, charge], the
// charge the strand's strength times its earliness weight (solve.ts, SOLVE.early).
// Hubs: each band's outgoing count and its region (targets at 1, their targets at 0.5). Kin: every
// influence as [source, target, strength]. Evolutions: [parent, child, strength, the decade index
// the child starts in]; charged in that decade and the next.
export interface LaneProblem {
  layers: { alive: number[]; flows: [number, number, number][] }[];
  hubs: { id: number; out: number; region: [number, number][] }[];
  kin: [number, number, number][];
  evolutions: [number, number, number, number][];
  weights: { strand: number; hub: number; region: number; kin: number; evo: number };
}

// `blockMoves`: the share of steps that move a block; `ramp`: the Evolution charge starts at
// `from` of its weight and reaches all of it at `until` of the steps; `seeds`: one run each
export interface LaneSearch { steps: number; seeds: number[]; blockMoves: number; ramp?: { from: number; until: number } }

interface LaneTerms { strand: number; hub: number; region: number; kin: number; evo: number; total: number }

// The longest run a block move shifts
const MAX_RUN = 6;

// The cost of an order, with the Evolution charge times `evo`, summed decade by decade in a fixed
// order of terms (strands, hubs and regions, kin, Evolution), so a cost is reproducible to the bit
export function laneCost(pb: LaneProblem, perm: readonly number[], evo = 1): number {
  const pos = posOf(perm);
  let c = 0;
  for (let L = 0; L < pb.layers.length; L++) c += layerCost(pb, L, pos, evo);
  return c;
}

// The cost split by term, for reports
export function laneTerms(pb: LaneProblem, perm: readonly number[]): LaneTerms {
  const pos = posOf(perm), t = { strand: 0, hub: 0, region: 0, kin: 0, evo: 0, total: 0 };
  for (let L = 0; L < pb.layers.length; L++) {
    const parts = layerParts(pb, L, pos);
    for (const k of ["strand", "hub", "region", "kin", "evo"] as const) t[k] += parts[k];
  }
  t.total = t.strand + t.hub + t.region + t.kin + t.evo;
  return t;
}

const posOf = (perm: readonly number[]) => new Map(perm.map((id, i) => [id, i]));

// The rank of each alive band in a decade, in the order's sequence
function ranks(pb: LaneProblem, L: number, pos: Map<number, number>): Map<number, number> {
  const ids = pb.layers[L].alive.filter((id) => pos.has(id)).sort((a, b) => pos.get(a)! - pos.get(b)!);
  return new Map(ids.map((id, i) => [id, i]));
}

function hubTerms(pb: LaneProblem, rank: Map<number, number>, h: number, hub: LaneProblem["hubs"][number]): [number, number] | null {
  const mem = hub.region.map(([id, w]) => [rank.get(id), w] as [number | undefined, number]).filter((x): x is [number, number] => x[0] !== undefined);
  if (mem.length < 2) return null;
  mem.sort((x, y) => x[0] - y[0]);
  const tot = d3.sum(mem, (x) => x[1]);
  let acc = 0, med = mem[0][0];
  for (const [r, w] of mem) { acc += w; if (acc >= tot / 2) { med = r; break; } }
  return [pb.weights.hub * hub.out * Math.abs(h - med), pb.weights.region * Math.max(0, mem[mem.length - 1][0] - mem[0][0] + 1 - (mem.length + 1))];
}

const between = (rank: Map<number, number>, a: number, z: number) => {
  const ra = rank.get(a), rz = rank.get(z);
  return ra === undefined || rz === undefined ? undefined : Math.max(0, Math.abs(ra - rz) - 1);
};

function layerCost(pb: LaneProblem, L: number, pos: Map<number, number>, evo: number): number {
  const rank = ranks(pb, L, pos), w = pb.weights;
  let c = 0;
  // a founder's target is born this decade: its place in the order is where it will be
  for (const [a, z, st] of pb.layers[L].flows) { const n = between(rank, a, z); if (n !== undefined) c += w.strand * st * n; }
  for (const hub of pb.hubs) {
    const h = rank.get(hub.id); if (h === undefined) continue;
    const t = hubTerms(pb, rank, h, hub); if (t) c += t[0] + t[1];
  }
  for (const [a, z, st] of pb.kin) { const n = between(rank, a, z); if (n !== undefined) c += w.kin * st * n; }
  const we = evo * w.evo;
  if (we > 0) for (const [a, z, st, at] of pb.evolutions) { if (L !== at && L !== at + 1) continue; const n = between(rank, a, z); if (n !== undefined) c += we * st * n; }
  return c;
}

function layerParts(pb: LaneProblem, L: number, pos: Map<number, number>) {
  const rank = ranks(pb, L, pos), w = pb.weights, t = { strand: 0, hub: 0, region: 0, kin: 0, evo: 0 };
  for (const [a, z, st] of pb.layers[L].flows) t.strand += w.strand * st * (between(rank, a, z) ?? 0);
  for (const hub of pb.hubs) { const h = rank.get(hub.id); const x = h === undefined ? null : hubTerms(pb, rank, h, hub); if (x) { t.hub += x[0]; t.region += x[1]; } }
  for (const [a, z, st] of pb.kin) t.kin += w.kin * st * (between(rank, a, z) ?? 0);
  for (const [a, z, st, at] of pb.evolutions) if (L === at || L === at + 1) t.evo += w.evo * st * (between(rank, a, z) ?? 0);
  return t;
}

// Steps of the ramp: the charge rises in this many equal steps, so the current order is re-costed
// only when it rises
export const RAMP_LEVELS = 50;

// The Evolution charge's factor at step i of n: `from` at the first, rising in RAMP_LEVELS equal
// steps to 1 at `until` of the steps and 1 after; 1 throughout without a ramp
export function rampFactor(ramp: LaneSearch["ramp"], i: number, n: number): number {
  if (!ramp) return 1;
  const end = ramp.until * n;
  return i >= end ? 1 : ramp.from + ((1 - ramp.from) * Math.floor((RAMP_LEVELS * i) / end)) / RAMP_LEVELS;
}

// The pairs of bands joined by a strong influence: a strand or an Evolution
export function strongPartners(pb: LaneProblem): Map<number, Set<number>> {
  const m = new Map<number, Set<number>>();
  const add = (a: number, z: number) => { if (a === z) return; for (const [x, y] of [[a, z], [z, a]]) { if (!m.has(x)) m.set(x, new Set()); m.get(x)!.add(y); } };
  for (const l of pb.layers) for (const [a, z] of l.flows) add(a, z);
  for (const [a, z] of pb.evolutions) add(a, z);
  return m;
}

// Moves a run of `a` bands from `i` past the `b` bands after it, in place
export function swapRuns(perm: number[], i: number, a: number, b: number): boolean {
  if (a < 1 || b < 1 || i < 0 || i + a + b > perm.length) return false;
  const run = perm.splice(i, a);
  perm.splice(i + b, 0, ...run);
  return true;
}

// A fragment around the band at `at`: the unbroken run of bands about it, grown one neighbour at a
// time while the neighbour has a strong link into the fragment, up to `size` bands; `up` picks the
// side to try first at each step. Returns [first index, length].
export function fragmentAt(perm: readonly number[], at: number, size: number, partners: Map<number, Set<number>>, up: () => boolean): [number, number] {
  let lo = at, hi = at;
  const inside = (id: number) => { for (let q = lo; q <= hi; q++) if (partners.get(id)?.has(perm[q])) return true; return false; };
  while (hi - lo + 1 < size) {
    const sides = up() ? [lo - 1, hi + 1] : [hi + 1, lo - 1];
    const next = sides.find((q) => q >= 0 && q < perm.length && inside(perm[q]));
    if (next === undefined) break;
    if (next < lo) lo = next; else hi = next;
  }
  return [lo, hi - lo + 1];
}

// Moves the fragment [lo, lo + n) directly above (`below` false) or below a band outside it, in
// place, keeping the fragment's own order; false when the order would not change
export function placeFragment(perm: number[], lo: number, n: number, anchor: number, below: boolean): boolean {
  const frag = perm.slice(lo, lo + n);
  if (frag.includes(anchor)) return false;
  const rest = [...perm.slice(0, lo), ...perm.slice(lo + n)];
  const at = rest.indexOf(anchor) + (below ? 1 : 0);
  const next = [...rest.slice(0, at), ...frag, ...rest.slice(at)];
  if (next.every((id, i) => id === perm[i])) return false;
  perm.splice(0, perm.length, ...next);
  return true;
}

// One annealing run from `start`: temperature 30 to 0.02, geometrically. Each step picks a random
// decade and a band alive in it (by its rank there) and moves that band by -4 to +4 places; with `blockMoves`, that
// share of steps instead swaps two runs of up to MAX_RUN bands or gathers a fragment of strongly
// linked bands next to a strong partner of it. Returns the lowest-cost order at full charge
// (reached once the ramp is done), its cost and the cost of the order the run ended on.
export function annealLanes(pb: LaneProblem, start: readonly number[], steps: number, seed: number, blockMoves = 0, ramp?: LaneSearch["ramp"]): { perm: number[]; cost: number; final: number } {
  const perm = [...start];
  const partners = strongPartners(pb);
  const rnd = d3.randomLcg(seed);
  let f = rampFactor(ramp, 0, steps);
  let cost = laneCost(pb, perm, f);
  let best = f === 1 ? { perm: [...perm], cost } : { perm: [...perm], cost: laneCost(pb, perm) };
  for (let i = 0; i < steps; i++) {
    const T = 30 * Math.pow(0.02 / 30, i / steps);
    const fi = rampFactor(ramp, i, steps);
    if (fi !== f) { f = fi; cost = laneCost(pb, perm, f); }
    const li = Math.floor(rnd() * pb.layers.length), pos = posOf(perm);
    const ids0 = pb.layers[li].alive.filter((id) => pos.has(id)).sort((a, b) => pos.get(a)! - pos.get(b)!);
    if (ids0.length < 2) continue;
    const saved = perm.slice();
    let moved: boolean;
    if (blockMoves > 0 && rnd() < blockMoves) moved = blockMove(perm, ids0, partners, rnd);
    else {
      const k = ids0[Math.floor(rnd() * ids0.length)], shift = Math.round((rnd() - 0.5) * 8) || 1;
      const from = perm.indexOf(k); perm.splice(from, 1); perm.splice(Math.max(0, Math.min(perm.length, from + shift)), 0, k);
      moved = true;
    }
    if (!moved) continue;
    const next = laneCost(pb, perm, f), d = next - cost;
    if (d <= 0 || rnd() < Math.exp(-d / T)) {
      cost = next;
      if (f === 1 && cost < best.cost) best = { perm: perm.slice(), cost };
    } else perm.splice(0, perm.length, ...saved);
  }
  return { ...best, final: laneCost(pb, perm) };
}

// Half the block moves swap a run with the run after it (two single bands are left to the single
// moves); the other half gather a fragment of strongly linked bands about a band alive in the
// picked decade next to a strong partner outside it
function blockMove(perm: number[], alive: readonly number[], partners: Map<number, Set<number>>, rnd: () => number): boolean {
  if (rnd() < 0.5) {
    const a = 1 + Math.floor(rnd() * MAX_RUN), b = 1 + Math.floor(rnd() * MAX_RUN);
    if (a + b < 3 || a + b > perm.length) return false;
    return swapRuns(perm, Math.floor(rnd() * (perm.length - a - b + 1)), a, b);
  }
  const k = alive[Math.floor(rnd() * alive.length)], size = 1 + Math.floor(rnd() * MAX_RUN);
  const [lo, n] = fragmentAt(perm, perm.indexOf(k), size, partners, () => rnd() < 0.5);
  const out = [...new Set(perm.slice(lo, lo + n).flatMap((id) => [...(partners.get(id) ?? [])]))].filter((id) => !perm.slice(lo, lo + n).includes(id));
  if (!out.length) return false;
  return placeFragment(perm, lo, n, out[Math.floor(rnd() * out.length)], rnd() < 0.5);
}

// The search: one run per seed from `start`, the lowest cost at full charge kept
export function searchLanes(pb: LaneProblem, start: readonly number[], s: LaneSearch): { perm: number[]; cost: number; runs: { seed: number; cost: number }[] } {
  let best: { perm: number[]; cost: number } | null = null;
  const runs: { seed: number; cost: number }[] = [];
  for (const seed of s.seeds) {
    const r = annealLanes(pb, start, s.steps, seed, s.blockMoves, s.ramp);
    runs.push({ seed, cost: r.cost });
    if (!best || r.cost < best.cost) best = r;
  }
  if (!best) throw new Error("river lane search: no seeds");
  return { ...best, runs };
}

// The order the search starts from: the bands by their mean relative rank over the decades of an
// order per decade (the braid), ties kept in `ids`' order
export function meanRankStart(ids: readonly number[], decades: readonly (readonly number[])[]): number[] {
  const m = (id: number) => d3.mean(decades.filter((o) => o.includes(id)), (o) => o.indexOf(id) / o.length)!;
  return ids.filter((id) => decades.some((o) => o.includes(id))).sort((a, c) => m(a) - m(c));
}
