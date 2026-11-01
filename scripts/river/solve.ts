// The river's layout, solved: the braid order (bands and strands per decade), the lane order (one
// band order for all time), and every band's centreline per year from a quadratic programme
// (scripts/river/layout.py). Run through scripts/river-solve.ts; it needs Python 3 with numpy and
// scipy, and takes about five minutes.
import * as d3 from "d3";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Model, Paradigm, Relationship } from "../../src/lib/model";
import { PX_PER_YEAR, RIVER, xOf as X, YEARS as years } from "../../src/lib/river/config";
import { lineY, outlineOf, spline, type Pt } from "../../src/lib/river/geometry";
import { loadImportance } from "../../src/lib/river/importance";
import { makeHeights } from "../../src/lib/river/heights";
import { PINNED_RIVER, solveInputs, type PinnedRiver } from "../../src/lib/river/pinned";
import { keptOrder, seedOrder } from "./order";
import { laneCost, meanRankStart, searchLanes, type LaneProblem, type LaneSearch } from "./lanes";
import { buildStrands, foundedWidth, founderRamp, riverData, strandPx, type Built, type Strand } from "../../src/lib/river/strands";

const CACHE = join(process.cwd(), "node_modules/.cache/complexity-paradigms/river");
const H = RIVER.height, MT = RIVER.margin.top, MB = RIVER.margin.bottom;
const CENTRE = (H + MT - MB) / 2;
const yi = (t: number) => Math.max(0, Math.min(years.length - 1, Math.round(t - RIVER.years[0])));
// The solve's settings, the agreed ones (WORK/river/README.md lists what each was measured
// against): annealing steps for the braid and the lane order; the lane order's prices for a hub
// away from its region's median and a region spread out, for each band a strand crosses, for kin
// apart and for an Evolution child away from its parent; the QP's passes, the least and the
// preferred gap (px, before the fit), and its weights; the most a slope may thicken a band, and
// the years either side it looks. `early`: a strand that reaches its target at its start pays
// 1 + `extra` times its strength for each band between them, falling linearly to 1 over `years`
// after the start, since an early source shaped its target more than a later one did; a founder's
// year is its target's start (strands.ts), so every founder pays the full 1 + `extra`
const SOLVE = {
  steps: 120000, lsteps: 60000,
  hub: 3, region: 1, strand: 1, kin: 0.15, evo: 30, early: { extra: 2, years: 10 },
  passes: 5, prefgap: 9,
  weights: { curve: 60, slope: 1, compact: 10, repel: 1, link: 0.02, flow: 8 },
  slopeCap: 2.5, slopeSpan: 1,
};
const SLOPE_CAP = SOLVE.slopeCap, SLOPE_SPAN = SOLVE.slopeSpan;
// The fresh lane order's search (scripts/river/lanes.ts): a fifth of the steps move a block, the
// Evolution charge ramps from 0.02 of its weight to all of it over the first 60 % of each run, and
// the best of four seeds is kept
export const LANE_SEARCH: LaneSearch = { steps: SOLVE.lsteps, seeds: [3, 4, 5, 6], blockMoves: 0.2, ramp: { from: 0.02, until: 0.6 } };
interface Solved { y: Map<number, (number | null)[]>; k: number; info: Record<string, unknown> }
const LAYER = 10;
const layers = d3.range(1920, 2030, LAYER);
const layerOf = (t: number) => Math.min(2020, Math.floor(t / LAYER) * LAYER);
// a strand's charge per band between its ends, as a multiple of its strength (SOLVE.early)
const earliness = (s: Strand) => 1 + SOLVE.early.extra * Math.max(0, 1 - Math.max(0, s.year - s.r.target.startYear) / SOLVE.early.years);
type Key = string;
type Order = Map<number, Key[]>;
const tKey = (p: Paradigm) => `p${p.id}`, sKey = (s: Strand) => `s${s.r.id}`;

// The braid's and the lane search's annealing steps; tests pass fewer
export interface SolveSteps { braid: number; lanes: number }
const STEPS: SolveSteps = { braid: SOLVE.steps, lanes: SOLVE.lsteps };

// What the braid and the lane order read: the programmes and their influences, the heights, the
// strands, each programme's region, and the braid's anneal from the band order `start`
function prepare(model: Model, start: readonly number[], braidSteps: number) {
  const { programmes: paradigms, relationships } = riverData(model);
  mkdirSync(CACHE, { recursive: true });
  const byId = new Map(paradigms.map((p) => [p.id, p]));
  const imp = loadImportance();
  const heights0 = makeHeights(paradigms, imp, new Set());
  // the braid starts from the band order `start`, and a founder's first flight grows with the
  // distance between its trunks in it, for a gentler slope in the braid order
  const rankOf = new Map(start.map((id, i) => [id, i]));
  const rankGap = (r: Relationship) => Math.abs(rankOf.get(r.source.id)! - rankOf.get(r.target.id)!);
  const built = buildStrands(paradigms, relationships, heights0.band, heights0.endOf, (r, founding) => (founding ? Math.min(10, RIVER.founderFlight + Math.round(1.5 * rankGap(r))) : RIVER.before + RIVER.after));
  const heights = makeHeights(paradigms, imp, built.founded);
  const founded = built.founded;
  // the bands are solved on the height they are drawn with, uptake
  const band = heights.band, endOf = heights.endOf;
  const founderStackPx = (b: Built, p: Paradigm, k: number) => d3.sum(b.founders(p), (s) => strandPx(s, k, band, b));

  // ---- the braid order: bands and strands per decade --------------------------------------------
  // An order per decade of the bands and the strands in flight, annealed for strands beside their
  // trunks, few crossings between decades and hubs amid their regions. It is used only to time the
  // strands (reflight) and to seed the lane order.

  // A programme's region of influence: the programmes it fed directly (weight 1) and their own
  // targets (weight 0.5)
  const outgoing = new Map<number, number[]>(paradigms.map((p) => [p.id, relationships.filter((r) => r.source.id === p.id).map((r) => r.target.id)]));
  const region = new Map<number, Map<number, number>>(paradigms.map((p) => {
    const m = new Map<number, number>();
    for (const t of outgoing.get(p.id)!) { m.set(t, 1); for (const u of outgoing.get(t) ?? []) if (u !== p.id && !m.has(u)) m.set(u, 0.5); }
    return [p.id, m];
  }));
  const HUB = SOLVE.hub, REGION = SOLVE.region;
  function order(b: Built): Order {
    const steps = braidSteps;
    const strandOf = new Map(b.strands.map((s) => [sKey(s), s]));
    const inLayer = (k: Key, L: number) => {
      const span = d3.range(L, Math.min(L + LAYER, RIVER.years[1] + 1));
      if (k[0] === "p") return span.some((t) => band(byId.get(Number(k.slice(1)))!, t) > 0);
      const s = strandOf.get(k)!;
      return span.some((t) => t >= s.split && t <= s.merge);
    };
    const nodes = new Map(layers.map((L) => [L, new Set([...paradigms.map(tKey), ...b.strands.map(sKey)].filter((k) => inLayer(k, L)))]));
    const weight = (k: Key) => (k[0] === "p" ? 2.5 : strandOf.get(k)!.r.strength / 10);
    const firstLayer = new Map<Key, number>(), lastLayer = new Map<Key, number>();
    for (const s of b.strands) { const ls = layers.filter((L) => nodes.get(L)!.has(sKey(s))); if (ls.length) { firstLayer.set(sKey(s), ls[0]); lastLayer.set(sKey(s), ls[ls.length - 1]); } }
    const base = start.map((id) => `p${id}`);
    const o: Order = new Map();
    for (const L of layers) {
      const ids = base.filter((k) => nodes.get(L)!.has(k));
      for (const s of b.strands) {
        const k = sKey(s);
        if (!nodes.get(L)!.has(k)) continue;
        const anchor = ids.includes(tKey(s.r.source)) ? tKey(s.r.source) : tKey(s.r.target);
        const partner = anchor === tKey(s.r.source) ? tKey(s.r.target) : tKey(s.r.source);
        const i = ids.indexOf(anchor), j = ids.indexOf(partner);
        if (i < 0) ids.push(k); else ids.splice(j > i ? i + 1 : i, 0, k);
      }
      o.set(L, ids);
    }
    const rnd = d3.randomLcg(1);
    const attached = (k: Key, trunk: Key) => { const s = strandOf.get(k); return !!s && (tKey(s.r.source) === trunk || tKey(s.r.target) === trunk); };
    const distT = (ids: Key[], k: Key, trunk: Key) => {
      const i = ids.indexOf(k), j = ids.indexOf(trunk);
      if (i < 0 || j < 0) return 0;
      let n = 0;
      for (let q = Math.min(i, j) + 1; q < Math.max(i, j); q++) if (!attached(ids[q], trunk)) n++;
      return n;
    };
    const owner = (s: Strand, t: number) => (t < s.year ? s.r.source : s.r.target);
    const layerCost = (L: number) => {
      const ids = o.get(L)!;
      let c = 0;
      for (const s of b.strands) {
        const k = sKey(s);
        if (!nodes.get(L)!.has(k)) continue;
        if (firstLayer.get(k) === L) c += 4 * s.r.strength * distT(ids, k, tKey(s.r.source));
        if (lastLayer.get(k) === L) c += 4 * s.r.strength * distT(ids, k, tKey(s.r.target));
        c += 0.3 * s.r.strength * distT(ids, k, tKey(owner(s, L + LAYER / 2)));
      }
      // a hub sits near the weighted median of its region, which is kept together
      const trunks = ids.filter((k) => k[0] === "p"), rank = new Map(trunks.map((k, i) => [k, i]));
      for (const p of paradigms) {
        const h = rank.get(tKey(p));
        if (h === undefined) continue;
        const mem = [...region.get(p.id)!].map(([id, w]) => [rank.get(`p${id}`), w] as [number | undefined, number]).filter((x): x is [number, number] => x[0] !== undefined);
        if (mem.length < 2) continue;
        mem.sort((a, c) => a[0] - c[0]);
        const tot = d3.sum(mem, (x) => x[1]);
        let acc = 0, med = mem[0][0];
        for (const [r, w] of mem) { acc += w; if (acc >= tot / 2) { med = r; break; } }
        c += HUB * outgoing.get(p.id)!.length * Math.abs(h - med);
        c += REGION * Math.max(0, mem[mem.length - 1][0] - mem[0][0] + 1 - (mem.length + 1));
      }
      return c;
    };
    const DRIFT = 6;
    const crossCost = (a: Key[], c: Key[]) => {
      const ra = new Map(a.map((k, i) => [k, i]));
      const shared = c.filter((k) => ra.has(k));
      let w = 0;
      for (let p = 0; p < shared.length; p++) for (let q = p + 1; q < shared.length; q++) if (ra.get(shared[p])! > ra.get(shared[q])!) w += weight(shared[p]) * weight(shared[q]);
      for (let p = 0; p < shared.length; p++) w += DRIFT * weight(shared[p]) * Math.abs(ra.get(shared[p])! / Math.max(1, a.length - 1) - c.indexOf(shared[p]) / Math.max(1, c.length - 1));
      return w;
    };
    const PEN = 6;
    const costs = layers.map(layerCost);
    const crosses = layers.map((L, i) => (i ? crossCost(o.get(layers[i - 1])!, o.get(L)!) : 0));
    let cost = d3.sum(costs) + PEN * d3.sum(crosses);
    for (let i = 0; i < steps; i++) {
      const T = 40 * Math.pow(0.05 / 40, i / steps);
      const li = Math.floor(rnd() * layers.length);
      const ids0 = o.get(layers[li])!;
      if (ids0.length < 2) continue;
      const k = ids0[Math.floor(rnd() * ids0.length)];
      const span = k[0] === "s" || rnd() < 0.5 ? layers.filter((L) => nodes.get(L)!.has(k) && (k[0] === "s" || L >= layers[li])) : [layers[li]];
      const shift = Math.round((rnd() - 0.5) * 8) || 1;
      const saved = new Map(span.map((L) => [L, o.get(L)!.slice()]));
      for (const L of span) { const ids = o.get(L)!; const from = ids.indexOf(k); if (from < 0) continue; ids.splice(from, 1); ids.splice(Math.max(0, Math.min(ids.length, from + shift)), 0, k); }
      const touched = new Set<number>();
      for (const L of span) { const j = layers.indexOf(L); touched.add(j); if (j + 1 < layers.length) touched.add(j + 1); }
      const nc = new Map<number, number>(), nx = new Map<number, number>();
      for (const j of touched) { if (span.includes(layers[j])) nc.set(j, layerCost(layers[j])); if (j) nx.set(j, crossCost(o.get(layers[j - 1])!, o.get(layers[j])!)); }
      let next = cost;
      for (const [j, c] of nc) next += c - costs[j];
      for (const [j, w] of nx) next += PEN * (w - crosses[j]);
      if (next <= cost || rnd() < Math.exp((cost - next) / T)) { cost = next; for (const [j, c] of nc) costs[j] = c; for (const [j, w] of nx) crosses[j] = w; }
      else for (const [L, ids] of saved) o.set(L, ids);
    }
    let strandX = 0, trunkX = 0;
    layers.forEach((L, i) => {
      if (!i) return;
      const a = o.get(layers[i - 1])!, c = o.get(L)!, ra = new Map(a.map((k, j) => [k, j]));
      const shared = c.filter((k) => ra.has(k));
      for (let p = 0; p < shared.length; p++) for (let q = p + 1; q < shared.length; q++) if (ra.get(shared[p])! > ra.get(shared[q])!) { if (shared[p][0] === "p" && shared[q][0] === "p") trunkX++; else strandX++; }
    });
    const unmet = b.strands.filter((s) => { const k = sKey(s), L1 = firstLayer.get(k), L2 = lastLayer.get(k); return (L1 !== undefined && distT(o.get(L1)!, k, tKey(s.r.source)) > 0) || (L2 !== undefined && distT(o.get(L2)!, k, tKey(s.r.target)) > 0); }).length;
    console.log(`  order: ${strandX} crossings with a strand, ${trunkX} trunk on trunk, ${unmet}/${b.strands.length} strands not beside their trunk`);
    return o;
  }

  // ---- lane order: one order of the bands for all time ----------------------------------------
  // Each decade lists the bands alive in it in the one order. Cost, summed over the decades: every
  // strand pays its strength for each band between its source and its target in the decade of its
  // influence year (the bands it must cross), more the nearer that year lies to its target's start
  // (SOLVE.early); a hub pays its outgoing count times its distance from
  // the weighted median of its region, and the region its spread beyond contiguous; linked
  // programmes pay for the bands between them (W_KIN); an Evolution child pays W_EVO for each band
  // between it and its parent in the decade it starts and the next, so it can be drawn as a fork.
  const lanes: LaneProblem = {
    layers: layers.map((L) => {
      const span = d3.range(L, Math.min(L + LAYER, RIVER.years[1] + 1));
      return {
        alive: paradigms.filter((p) => span.some((t) => band(p, t) > 0)).map((p) => p.id),
        flows: built.strands.filter((s) => layerOf(s.founding ? s.r.target.startYear : s.year) === L).map((s) => [s.r.source.id, s.r.target.id, s.r.strength * earliness(s)] as [number, number, number]),
      };
    }),
    hubs: paradigms.map((p) => ({ id: p.id, out: outgoing.get(p.id)!.length, region: [...region.get(p.id)!] })),
    kin: relationships.map((r) => [r.source.id, r.target.id, r.strength]),
    evolutions: relationships.filter((r) => r.type === "Evolution").map((r) => [r.source.id, r.target.id, r.strength, layers.indexOf(layerOf(r.target.startYear))]),
    weights: { strand: SOLVE.strand, hub: SOLVE.hub, region: SOLVE.region, kin: SOLVE.kin, evo: SOLVE.evo },
  };
  // the lane search's start: the bands by their mean rank in the braid
  const laneStart = (o: Order) => meanRankStart(paradigms.map((p) => p.id), layers.map((L) => o.get(L)!.filter((k) => k[0] === "p").map((k) => Number(k.slice(1)))));
  return { paradigms, relationships, byId, heights, built, founded, band, endOf, founderStackPx, order, lanes, laneStart };
}
type Prepared = ReturnType<typeof prepare>;

// Flight years from the number of trunks between source and target in the braid order at the
// influence year: a founder 4 + 0.8 per trunk (up to 12), any other 6 + 0.5 per trunk before its
// year (up to 10) and 3 after; the source dwells three years first. Strands leaving one source
// towards the same side nest: one that crosses more trunks leaves before one that crosses fewer
// whose flight it overlaps, so the nearer peels off inside it and the two never cross where they
// leave (Dissipative Structures' strands to the Dynamic Systems Approach and to Complex Thought)
function reflight(b: Built, o: Order, endOf: (p: Paradigm) => number) {
  const way = new Map<Strand, { dir: number; gap: number }>();
  for (const s of b.strands) {
    const ids = o.get(layerOf(s.year))!.filter((k) => k[0] === "p");
    let i = ids.indexOf(tKey(s.r.source)), j = ids.indexOf(tKey(s.r.target));
    if (i < 0 || j < 0) { const L = layerOf(s.merge), alt = o.get(L)!.filter((k) => k[0] === "p"); i = alt.indexOf(tKey(s.r.source)); j = alt.indexOf(tKey(s.r.target)); }
    const gap = i >= 0 && j >= 0 ? Math.max(0, Math.abs(i - j) - 1) : 0;
    const flight = s.founding ? Math.min(12, Math.round(RIVER.founderFlight + 0.8 * gap)) : Math.min(10, Math.round(RIVER.before + 0.5 * gap)) + RIVER.after;
    let split = Math.max(s.r.source.startYear + RIVER.dwell, Math.min(s.merge - flight, endOf(s.r.source) - 1));
    if (split > s.merge - 2) split = s.merge - 2;
    s.split = split;
    way.set(s, { dir: i >= 0 && j >= 0 ? Math.sign(j - i) : 0, gap });
  }
  // nearest first, repeated until nothing moves, since a strand moved earlier can come to overlap
  // one it was checked against; a strand whose ends the braid does not place takes no part
  const order = [...b.strands].filter((x) => way.get(x)!.dir !== 0).sort((x, y) => way.get(x)!.gap - way.get(y)!.gap || x.r.id - y.r.id);
  for (let moved = true, rounds = 0; moved && rounds < 20; rounds++) {
    moved = false;
    for (const far of order) {
      const f = way.get(far)!;
      for (const near of order) {
        const n = way.get(near)!;
        if (near === far || near.r.source !== far.r.source || n.dir !== f.dir || n.gap >= f.gap) continue;
        // overlapping flights in which the farther strand leaves at or after the nearer one; at the
        // source's dwell it can leave no earlier, and the two leave together
        if (far.split >= near.split && far.split < near.merge) {
          const to = Math.max(far.r.source.startYear + RIVER.dwell, near.split - 1);
          if (to < far.split) { far.split = to; moved = true; }
        }
      }
    }
  }
}

// The band order a solve draws, and the braid from it with every strand's split timed: the given
// order (`perm`), else the pinned one while it lists the programmes and `reorder` is off, else the
// lane search's from a braid seeded by the pinned order (seedOrder). The braid and the splits are
// prepared again from the order drawn, so a re-solve of unchanged data reproduces them, and a
// given order's solve depends on the data and that order alone. For tests, `pinned` stands in for
// the page's pin and `steps` shortens the anneals.
interface SolveOptions { reorder?: boolean; perm?: number[]; pinned?: readonly number[]; steps?: SolveSteps }
export function planRiver(model: Model, { reorder = false, perm: given, pinned = PINNED_RIVER.perm, steps = STEPS }: SolveOptions = {}): { perm: number[]; prepared: Prepared } {
  const { programmes, relationships } = riverData(model);
  const ids = programmes.map((p) => p.id);
  if (given && !keptOrder(given, ids)) throw new Error("the given band order does not list the river's programmes exactly once");
  // the pinned band order while the programmes are the same (Wolfgang, 2026-10-15), else a new one
  const kept = given ? [...given] : reorder ? null : keptOrder(pinned, ids);
  let perm: number[];
  if (kept) {
    console.log(given ? "  lane order: given" : "  lane order: kept from the pin (the programmes are unchanged)");
    perm = kept;
  } else {
    const seeded = prepare(model, seedOrder(pinned, programmes, relationships), steps.braid);
    const start = seeded.laneStart(seeded.order(seeded.built)), found = searchLanes(seeded.lanes, start, { ...LANE_SEARCH, steps: steps.lanes });
    console.log(`  lane order: cost ${laneCost(seeded.lanes, start).toFixed(0)} -> ${found.cost.toFixed(0)} (seeds ${found.runs.map((r) => `${r.seed}: ${r.cost.toFixed(0)}`).join(", ")})`);
    perm = found.perm;
  }
  const prepared = prepare(model, perm, steps.braid);
  if (kept) console.log(`  lane order: cost ${laneCost(prepared.lanes, perm).toFixed(0)}`);
  reflight(prepared.built, prepared.order(prepared.built), prepared.endOf);
  return { perm, prepared };
}

// The lane order's problem and the start the search anneals from, from a braid seeded by the pinned
// order, without the QP (the braid's anneal takes about half a minute): for scoring orders and
// measuring the search
export function riverLanes(model: Model, pinned: readonly number[] = PINNED_RIVER.perm): { lanes: LaneProblem; start: number[] } {
  const { programmes, relationships } = riverData(model);
  const { built, order, lanes, laneStart } = prepare(model, seedOrder(pinned, programmes, relationships), SOLVE.steps);
  return { lanes, start: laneStart(order(built)) };
}

// What riverLanes' result depends on: the solve's inputs, the pinned band order and the earliness
// weight, the cache key of `pnpm river-lanes`
export const lanesKey = (model: Model, pinned: readonly number[] = PINNED_RIVER.perm) => `${solveInputs(model)}:${pinned.join(",")}:${JSON.stringify(SOLVE.early)}`;

export function solveRiver(model: Model, options: SolveOptions = {}): PinnedRiver {
  const { perm, prepared } = planRiver(model, options);
  const { paradigms, relationships, byId, heights, built, founded, band, founderStackPx } = prepared;

  // ---- the layout problem, solved by qp/layout.py --------------------------------------------
  const GAP = RIVER.gap, PREFGAP = SOLVE.prefgap;
  // pull of an influence on the layout by its type (Wolfgang, 2026-10-14): an evolution keeps parent and
  // child together, a critique does not pull
  const TYPE_PULL: Record<string, number> = { Evolution: 3, Foundation: 1, Synthesis: 0.9, Application: 0.6, Critique: 0 };
  const pullOf = (r: Relationship) => TYPE_PULL[r.type] ?? 1;
  // an ancestral thread runs from the earliest ancestor to the seed, a lane of its own in the solve
  const THREADPX = RIVER.threadPx;
  const inThread = (p: Paradigm, t: number) => { const a = heights.ancestorStart(p); return a != null && t >= a && t < p.startYear; };
  function solveQP(b: Built, perm: number[]): Solved {
    const alive = (p: Paradigm, t: number) => band(p, t) > 0;
    const present = (p: Paradigm, t: number) => alive(p, t) || inThread(p, t);
    const maxPacked = d3.max(years, (t) => d3.sum(paradigms, (p) => band(p, t)))!;
    const maxCount = d3.max(years, (t) => paradigms.filter((p) => alive(p, t)).length)!;
    const k = ((H - MT - MB) * 0.9 - PREFGAP * maxCount) / maxPacked;
    const meanH = d3.mean(paradigms.flatMap((p) => years.filter((t) => alive(p, t)).map((t) => k * band(p, t))))!;
    const base = paradigms.filter((p) => years.some((t) => present(p, t))).map((p) => {
      const ts = years.filter((t) => present(p, t)), a = yi(ts[0]), z = yi(ts[ts.length - 1]);
      const fs = founderStackPx(b, p, k);
      const hs = d3.range(a, z + 1).map((i) => (years[i] < p.startYear ? THREADPX : founded.has(p.id) ? Math.max(THREADPX, foundedWidth(p, years[i], k * band(p, years[i]), fs)) : Math.max(k * band(p, years[i]), founderRamp(p, years[i]) * fs)));
      return { id: p.id, a, b: z, h: hs };
    });
    const order = years.map((t) => perm.filter((id) => present(byId.get(id)!, t)));
    const links: { a: number; b: number; w: number; t0: number; t1: number }[] = [];
    for (const r of relationships) {
      const y0 = r.year!;
      const tp = pullOf(r);
      if (tp === 0) continue;
      links.push({ a: r.source.id, b: r.target.id, w: (tp * r.strength) / 10, t0: yi(y0 - 10), t1: yi(y0 + 10) });
      links.push({ a: r.source.id, b: r.target.id, w: (0.15 * tp * r.strength) / 10, t0: 0, t1: years.length - 1 });
    }
    const weights = { ...SOLVE.weights, prefgapThin: 0.5, meanH, anchor: 1e-4, gap: GAP, prefgap: PREFGAP, rho: 0.1 };
    // a band's first eight years follow the slope of its neighbours above and below; a thread follows
    // its neighbours of each year
    const flows: { a: number; n: number; t0: number; t1: number }[] = [];
    for (const bd of base) {
      const seed = yi(byId.get(bd.id)!.startYear);
      for (let t = bd.a; t < seed; t++) { const ids = order[t], i = ids.indexOf(bd.id); for (const j of [i - 1, i + 1]) if (j >= 0 && j < ids.length) flows.push({ a: bd.id, n: ids[j], t0: t, t1: t + 1 }); }
      const t0 = seed, t1 = Math.min(bd.b, seed + 8), seen = new Set<number>();
      for (let t = t0; t <= t1; t++) { const ids = order[t], i = ids.indexOf(bd.id); for (const j of [i - 1, i + 1]) if (j >= 0 && j < ids.length) seen.add(ids[j]); }
      for (const n of seen) flows.push({ a: bd.id, n, t0, t1 });
    }
    // the fit the drawing will apply: positions and thicknesses scaled together about the middle so
    // the river fills the frame. It scales heights but not years, so slopes are drawn steeper by
    // its factor; the passes measure slopes and gaps as drawn
    const fitOf = (r: { y: Record<string, (number | null)[]> }, bs: typeof base) => {
      let top = Infinity, bottom = -Infinity;
      for (const band of bs) for (let i = band.a; i <= band.b; i++) { const c = r.y[String(band.id)][i]!; top = Math.min(top, c - band.h[i - band.a] / 2); bottom = Math.max(bottom, c + band.h[i - band.a] / 2); }
      return { f: (H - MT - MB - 20) / (bottom - top), mid: (top + bottom) / 2, extent: bottom - top };
    };
    // pass 1 with each band's thickness; then again with the thickness it takes vertically on its
    // slope (a sloping band drawn at constant width across is taller), from the previous pass
    let bands = base, res: { y: Record<string, (number | null)[]>; info: Record<string, unknown> } | null = null;
    const passes = SOLVE.passes;
    // the vertical factor per band and year only grows from pass to pass, so the room it needs
    // converges instead of chasing the slope it changes
    const factor = new Map<number, number[]>(base.map((bd) => [bd.id, bd.h.map(() => 1)]));
    // room added per band and year where the drawn gap to a neighbour fell short (see below)
    const extra = new Map<number, number[]>(base.map((bd) => [bd.id, bd.h.map(() => 0)]));
    for (let pass = 0; pass < passes; pass++) {
      if (res) {
        const { f } = fitOf(res, bands);
        bands = base.map((bd) => {
          const yv = res!.y[String(bd.id)];
          const fac = factor.get(bd.id)!;
          // the slope between consecutive years, the steepest within SLOPE_SPAN years either side, as
          // the spline between yearly points can be steeper than the slope at either
          const slope = (i: number) => (i < bd.a || i >= bd.b ? 0 : (f * Math.abs(yv[i + 1]! - yv[i]!)) / PX_PER_YEAR);
          const h = bd.h.map((hh, ii) => { const i = bd.a + ii; const m = d3.max(d3.range(i - 1 - SLOPE_SPAN + 1, i + SLOPE_SPAN), slope)!; fac[ii] = Math.max(fac[ii], Math.min(SLOPE_CAP, Math.sqrt(1 + m * m)) * 1.04); return hh * fac[ii] + extra.get(bd.id)![ii]; });
          return { ...bd, h };
        });
      }
      const tag = "river";
      writeFileSync(`${CACHE}/problem-${tag}.json`, JSON.stringify({ years, bands, order, links, flows, weights, centre: CENTRE, init: res ? res.y : undefined }));
      const log = execFileSync("python3", ["-I", "scripts/river/layout.py", `${CACHE}/problem-${tag}.json`, `${CACHE}/result-${tag}.json`], { encoding: "utf8", maxBuffer: 1 << 26 });
      res = JSON.parse(readFileSync(`${CACHE}/result-${tag}.json`, "utf8"));
      console.log(`  qp pass ${pass + 1}: ${log.trim()}`);
      // the gaps as they will be drawn, from the second pass on (the first has no slope correction yet):
      // each band's outline from its centres and its thickness across the band,
      // both fitted; where neighbours come closer than GAP drawn px at a year or half year, both get
      // the shortfall, shared and in solver px, at the years about it in the next pass
      if (pass === 0) continue;
      const { f, mid } = fitOf(res!, bands);
      const outline = new Map<number, { top: Pt[]; bot: Pt[] }>();
      for (const bd of base) {
        const yv = res!.y[String(bd.id)], pts: Pt[] = d3.range(bd.a, bd.b + 1).map((i) => [X(years[i]), CENTRE + (yv[i]! - mid) * f]);
        if (pts.length < 2) continue;
        const halfAt = (tf: number) => { const u = Math.max(0, Math.min(bd.h.length - 1, tf - years[bd.a])), i0 = Math.floor(u), i1 = Math.min(bd.h.length - 1, i0 + 1); return (f * (bd.h[i0] * (1 - (u - i0)) + bd.h[i1] * (u - i0))) / 2; };
        outline.set(bd.id, outlineOf(spline(pts), halfAt));
      }
      let short = 0;
      order.forEach((ids, ti) => {
        for (const h2 of [0, 0.5]) {
          const x = X(years[ti] + h2);
          for (let a = 0; a + 1 < ids.length; a++) {
            const A = outline.get(ids[a]), C = outline.get(ids[a + 1]);
            if (!A || !C || x < A.bot[0][0] || x > A.bot[A.bot.length - 1][0] || x < C.top[0][0] || x > C.top[C.top.length - 1][0]) continue;
            const g = lineY(C.top, x) - lineY(A.bot, x);
            if (g >= GAP) continue;
            short++;
            for (const id of [ids[a], ids[a + 1]]) {
              const bd = base.find((q) => q.id === id)!, e = extra.get(id)!;
              for (const i of h2 ? [ti, ti + 1] : [ti]) if (i >= bd.a && i <= bd.b) e[i - bd.a] += (GAP - g + 0.5) / f / 2;
            }
          }
        }
      });
      console.log(`  drawn gaps below ${GAP} px after pass ${pass + 1}: ${short} half-years`);
    }
    // the fit
    const yy = new Map(Object.entries(res!.y).map(([id, v]) => [Number(id), v as (number | null)[]]));
    const { f, mid, extent } = fitOf(res!, bands);
    for (const v of yy.values()) for (let i = 0; i < v.length; i++) if (v[i] != null) v[i] = CENTRE + (v[i]! - mid) * f;
    console.log(`  fit: extent ${extent.toFixed(0)} px scaled by ${f.toFixed(2)}`);
    return { y: yy, k: k * f, info: res!.info };
  }

  const sol = solveQP(built, perm);
  return { perm, splits: built.strands.map((s) => [s.r.id, s.split, s.r.year!] as [number, number, number]), y: [...sol.y], k: sol.k, inputs: solveInputs(model) };
}
