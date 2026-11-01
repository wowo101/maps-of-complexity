import { describe, expect, test } from "vitest";
import { annealLanes, fragmentAt, laneCost, laneTerms, placeFragment, rampFactor, RAMP_LEVELS, searchLanes, strongPartners, swapRuns, type LaneProblem } from "../../scripts/river/lanes";
import { LANE_SEARCH } from "../../scripts/river/solve";

// A source band Y near the top feeds A, B and C below a run of five bands P1–P5. Q–Y, A–B–C and
// P1–…–P5 are chains of Evolution pairs charged so steeply that moving any one band out of its
// chain costs more than the hottest step accepts, so only a block move brings the triple up to Y:
// from cost 6 × (5 + 6 + 7) = 108 to 6 × (0 + 1 + 2) = 18
const [Q, Y, P1, P2, P3, P4, P5, A, B, C] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const barrier: LaneProblem = {
  layers: [{ alive: [Q, Y, P1, P2, P3, P4, P5, A, B, C], flows: [[Y, A, 6], [Y, B, 6], [Y, C, 6]] }],
  hubs: [],
  kin: [],
  evolutions: [[Q, Y, 6, 0], [A, B, 6, 0], [B, C, 6, 0], [P1, P2, 6, 0], [P2, P3, 6, 0], [P3, P4, 6, 0], [P4, P5, 6, 0]],
  weights: { strand: 1, hub: 3, region: 1, kin: 0.15, evo: 300 },
};
const start = [Q, Y, P1, P2, P3, P4, P5, A, B, C];
const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);

describe("the river's lane search", () => {
  test("scores the synthetic barrier as built", () => {
    expect(laneCost(barrier, start)).toBe(108);
    expect(laneCost(barrier, [Q, Y, A, B, C, P1, P2, P3, P4, P5])).toBe(18);
    // a single band out of its chain costs at least 300 × 6 more
    expect(laneCost(barrier, [Q, Y, P1, P2, P3, P4, A, P5, B, C]) - 108).toBeGreaterThan(1000);
  });

  test("block moves keep the set of bands", () => {
    for (let i = 0; i < 4; i++) for (const [a, b] of [[1, 2], [3, 3], [5, 3], [2, 6]]) {
      const p = [...start];
      if (swapRuns(p, i, a, b)) expect(sorted(p)).toEqual(sorted(start));
    }
    const partners = strongPartners(barrier);
    for (let at = 0; at < start.length; at++) for (const size of [1, 3, 6]) {
      const [lo, n] = fragmentAt(start, at, size, partners, () => true);
      expect(n).toBeLessThanOrEqual(size);
      for (const anchor of start) {
        const p = [...start];
        placeFragment(p, lo, n, anchor, anchor % 2 === 0);
        expect(sorted(p)).toEqual(sorted(start));
      }
    }
    const r = annealLanes(barrier, start, 3000, 7, 0.5, LANE_SEARCH.ramp);
    expect(sorted(r.perm)).toEqual(sorted(start));
  });

  test("swaps a run past the run after it, and gathers a linked fragment next to a partner", () => {
    const p = [...start];
    swapRuns(p, 2, 5, 3);
    expect(p).toEqual([Q, Y, A, B, C, P1, P2, P3, P4, P5]);
    const [lo, n] = fragmentAt(start, start.indexOf(B), 3, strongPartners(barrier), () => true);
    expect(start.slice(lo, lo + n)).toEqual([A, B, C]);
    const q = [...start];
    expect(placeFragment(q, lo, n, Y, true)).toBe(true);
    expect(q).toEqual([Q, Y, A, B, C, P1, P2, P3, P4, P5]);
    expect(placeFragment([...start], lo, n, P5, true)).toBe(false);
  });

  test("ramps the Evolution charge from its share to all of it, then holds", () => {
    const ramp = { from: 0.02, until: 0.6 }, n = 1000;
    const fs = Array.from({ length: n }, (_, i) => rampFactor(ramp, i, n));
    expect(fs[0]).toBe(0.02);
    expect(fs.every((f, i) => i === 0 || f >= fs[i - 1])).toBe(true);
    expect(new Set(fs.slice(0, 600)).size).toBe(RAMP_LEVELS);
    expect(fs.slice(600).every((f) => f === 1)).toBe(true);
    expect(rampFactor(undefined, 0, n)).toBe(1);
    // the factor scales the Evolution term alone
    const broken = [Q, Y, P1, P2, P3, P4, A, P5, B, C], t = laneTerms(barrier, broken);
    expect(laneCost(barrier, broken, 0.5)).toBeCloseTo(t.total - 0.5 * t.evo);
  });

  test("is deterministic for a given seed", () => {
    const a = annealLanes(barrier, start, 2000, 11, 0.2, LANE_SEARCH.ramp);
    const b = annealLanes(barrier, start, 2000, 11, 0.2, LANE_SEARCH.ramp);
    expect(b).toEqual(a);
    const s = { steps: 1500, seeds: [3, 4], blockMoves: 0.2, ramp: LANE_SEARCH.ramp };
    expect(searchLanes(barrier, start, s)).toEqual(searchLanes(barrier, start, s));
  });

  test("shifts a block that single moves cannot", () => {
    const single = searchLanes(barrier, start, { steps: 3000, seeds: [3, 4, 5], blockMoves: 0 });
    expect(single.cost).toBe(108);
    const blocks = searchLanes(barrier, start, { steps: 3000, seeds: [3, 4, 5], blockMoves: 0.2 });
    expect(blocks.cost).toBe(18);
    const improved = searchLanes(barrier, start, { ...LANE_SEARCH, steps: 3000 });
    expect(improved.cost).toBe(18);
  });
});
