// The river's two heights, both stacked: the pinned order at every year, no overlap and the least gap
// between neighbours, the floor kept, `scale` giving the bands the eased bands' area on one factor and
// `total` drawing in the to-scale river's outline with the eased heights; every one of the four files
// rendered in bounded time and memory on a bounded canvas
import { describe, expect, test } from "vitest";
import * as d3 from "d3";
import { loadModel } from "../../src/lib/model";
import { RIVER, xOf, YEARS } from "../../src/lib/river/config";
import { makeHeights } from "../../src/lib/river/heights";
import { loadImportance } from "../../src/lib/river/importance";
import { RIVER_FILES } from "../../src/lib/river/lens";
import { PINNED_RIVER } from "../../src/lib/river/pinned";
import { renderRiver, riverBasis } from "../../src/lib/river/render";
import { searchUp, yearFactor } from "../../src/lib/river/stack";
import { riverData } from "../../src/lib/river/strands";

const model = loadModel();
const { programmes } = riverData(model);
const byId = new Map(programmes.map((p) => [p.id, p]));
const eased = makeHeights(programmes, loadImportance(), new Set());
// how far the true total's outline as drawn may leave the to-scale river's at a whole year, px (1.14
// now: what a factor smooth over the kernel's years cannot follow, which more stackings do not close),
// and the most a year's bands clear of the floor may differ in their height over their weight, as a
// ratio (1.01 now)
const OUTLINE_PX = 1.2, PROPORTION = 1.02;

describe("searchUp", () => {
  test("finds where a rising function reaches a value", () => {
    expect(searchUp((x) => 3 * x, 12)).toBeCloseTo(4, 9);
  });
  test("gives up, in bounded steps, where it never does", () => {
    let calls = 0;
    expect(searchUp(() => { calls++; return 1; }, 2)).toBeNull();
    expect(calls).toBeLessThan(100);
  });
});

describe("yearFactor", () => {
  test("finds the factor that fills a year's outline", () => {
    expect(yearFactor((c) => 40 + 10 * c, 100, 1980)).toBeCloseTo(6, 6);
  });
  test("throws, naming the year, where the floors and gaps alone overfill it", () => {
    expect(() => yearFactor((c) => 120 + 10 * c, 100, 1980)).toThrow(/1980.*120\.0 px.*100\.0/);
  });
});

describe.each(["total", "scale"] as const)("the river stacked to %s", { timeout: 60000 }, (heights) => {
  const g = renderRiver("shade", model, { heights });
  const st = g.debug.stack!;
  // each band drawn at a whole year, with its edges as drawn (straight above and below its line)
  const drawnAt = (i: number) => {
    const t = YEARS[i]!;
    return PINNED_RIVER.perm.flatMap((id) => {
      const y = st.y.get(id)?.[i], p = byId.get(id)!, b = g.debug.bandAt(id);
      if (y == null || !b.line || t < p.startYear + 0.5 || b.half(t) <= 0.3) return [];
      return [{ id, top: b.edge(-1, xOf(t)), bot: b.edge(1, xOf(t)) }];
    });
  };
  const sample = YEARS.map((_, i) => i);

  test("keeps the pinned band order at every year", () => {
    const off = YEARS.flatMap((t, i) => {
      const ids = [...st.y.keys()].filter((id) => st.y.get(id)![i] != null);
      const pinned = PINNED_RIVER.perm.filter((id) => ids.includes(id)), stacked = [...ids].sort((a, b) => st.y.get(a)![i]! - st.y.get(b)![i]!);
      return JSON.stringify(pinned) === JSON.stringify(stacked) ? [] : [t];
    });
    expect(off).toEqual([]);
  });
  test("sits in a canvas as high as its own extent and RIVER.frameMargin above and below it", () => {
    let top = Infinity, bottom = -Infinity;
    for (const [id, ys] of st.y) ys.forEach((c, i) => {
      if (c == null) return;
      const t = YEARS[i]!, p = byId.get(id)!, h = t < p.startYear ? RIVER.threadPx / 2 : g.debug.bandAt(id).half(t);
      top = Math.min(top, c - h); bottom = Math.max(bottom, c + h);
    });
    expect(top).toBeCloseTo(RIVER.frameMargin, 0);
    expect(g.height - bottom).toBeGreaterThanOrEqual(RIVER.frameMargin - 1.5);
    expect(g.height - bottom).toBeLessThanOrEqual(RIVER.frameMargin + 2.5);
    expect(g.height).toBeLessThan(RIVER.height);
  });
  test("draws each programme from its earliest ancestor, or its start, to the end of its taper, or the river's last year", () => {
    const drawn = riverBasis(model).heights, Y0 = YEARS[0]!, Y1 = YEARS[YEARS.length - 1]!;
    const off = [...st.y].flatMap(([id, ys]) => {
      const p = byId.get(id)!, end = drawn.endOf(p);
      const first = Math.max(Y0, drawn.ancestorStart(p) ?? p.startYear), last = end >= Y1 ? Y1 : end + RIVER.tail - 1;
      return ys.every((v, i) => (v != null) === (YEARS[i]! >= first && YEARS[i]! <= last)) ? [] : [`${p.name} (${first}–${last})`];
    });
    expect(st.y.size).toBe(programmes.length);
    expect(off).toEqual([]);
  });
  test("leaves no overlap, and neighbours at the least gap", () => {
    const gaps = sample.flatMap((i) => { const d = drawnAt(i); return d.slice(1).map((b, j) => b.top - d[j]!.bot); });
    expect(gaps.length).toBeGreaterThan(1000);
    expect(d3.min(gaps)!).toBeGreaterThanOrEqual(RIVER.gap - 1e-6);
    expect(d3.median(gaps)!).toBeLessThanOrEqual(RIVER.gap + 1);
  });
  test("keeps the floor from five years after emergence to the end", () => {
    const thin = programmes.flatMap((p) => {
      const from = Math.max(p.startYear, eased.life(p).emergence ?? p.startYear) + RIVER.taper;
      return d3.range(from, Math.min(eased.endOf(p), RIVER.years[1]) + 1).filter((t) => st.band(p, t) < RIVER.floor - 1e-9).map((t) => `${p.name} ${t}`);
    });
    expect(thin).toEqual([]);
  });
  test("settles: every gap drawn at the least gap, the true total's shortfall falling at every stacking", () => {
    const s = st.settle;
    expect(s.settled).toBe(true);
    if (heights === "scale") expect(s.shortfalls).toEqual([]);
    else {
      expect(s.shortfalls.length).toBe(16);
      expect(s.shortfalls.every((x, i) => i === 0 || x <= s.shortfalls[i - 1]!)).toBe(true);
      expect(s.shortfalls.at(-1)!).toBeLessThan(s.shortfalls[0]! / 5);
    }
  });
  if (heights === "total") {
    test("draws its bands in the outline the river to scale draws, at every year, on its canvas", () => {
      const scaled = renderRiver("shade", model, { heights: "scale" });
      expect(st.height).toBe(scaled.debug.stack!.height);
      // the outermost bands' edges as drawn, at a whole year
      const outline = (r: ReturnType<typeof renderRiver>, x: number) => {
        const es = r.bands.flatMap((b) => { const d = r.debug.bandAt(b.id); return !d.line || x < d.line[0]![0] || x > d.line[d.line.length - 1]![0] ? [] : [[d.edge(-1, x), d.edge(1, x)] as const]; });
        return es.length ? { top: d3.min(es, (e) => e[0])!, bottom: d3.max(es, (e) => e[1])! } : null;
      };
      const off = YEARS.flatMap((t) => {
        const a = outline(g, xOf(t)), b = outline(scaled, xOf(t));
        if (!a || !b) return a === b ? [] : [`${t}: one river is empty`];
        return Math.abs(a.top - b.top) > OUTLINE_PX || Math.abs(a.bottom - b.bottom) > OUTLINE_PX ? [`${t}: ${a.top.toFixed(1)}–${a.bottom.toFixed(1)} against ${b.top.toFixed(1)}–${b.bottom.toFixed(1)}`] : [];
      });
      expect(off).toEqual([]);
    });
    test("weighs each band by its eased height, through the kernel", () => {
      // (within a tenth and a tenth of a unit of it, every fifth year of a band's body, where it is no
      // longer opening; the kernel averages across a band's steep rise)
      const off = programmes.flatMap((p) => d3.range(Math.max(p.startYear, eased.life(p).emergence ?? p.startYear) + RIVER.taper + 5, Math.min(eased.endOf(p), 2024) + 1, 5).filter((t) => Math.abs(st.weight(p, t) - eased.eased(p, t)) > 0.1 * eased.eased(p, t) + 0.1).map((t) => `${p.name} ${t}: ${st.weight(p, t).toFixed(2)} against ${eased.eased(p, t).toFixed(2)}`));
      expect(off).toEqual([]);
    });
    test("draws each band clear of its floor in proportion to its weight, by one factor a year", () => {
      // (a band's height over its weight, for every band in its body and well clear of the floor)
      const spread = d3.range(1960, 2025, 5).flatMap((t) => {
        const r = programmes.filter((p) => t >= Math.max(p.startYear, eased.life(p).emergence ?? p.startYear) + RIVER.taper && t <= eased.endOf(p) && st.band(p, t) > RIVER.floor + 2).map((p) => st.band(p, t) / st.weight(p, t));
        return r.length >= 2 && d3.max(r)! / d3.min(r)! > PROPORTION ? [`${t}: ${d3.min(r)!.toFixed(3)}–${d3.max(r)!.toFixed(3)} over ${r.length} bands`] : [];
      });
      expect(spread).toEqual([]);
    });
  }
  if (heights === "scale")
    test("gives the bands the eased bands' area, on one factor", () => {
      const area = (band: (p: (typeof programmes)[number], t: number) => number) => d3.sum(programmes, (p) => d3.sum(YEARS, (t) => band(p, t)));
      expect(st.factor).toBeGreaterThan(0);
      expect(Math.abs(area(st.band) / area(st.eased) - 1)).toBeLessThan(1e-6);
    });
});

// smooth: each band's edges, sampled every half year from five years past its emergence to its end,
// bend no more than fixed bounds a little above what the stacks measure now (largest second
// difference 1.00 and 1.15 px Readable and to scale, median 0.47 and 0.48), and its centrelines turn
// back (by 0.5 px or more) at most so often (85 and 86 now), in both readings
describe("the river's smoothness", { timeout: 120000 }, () => {
  const smoothness = (g: ReturnType<typeof renderRiver>) => {
    let reversals = 0;
    const d2: number[] = [];
    for (const band of g.bands) {
      const d = g.debug.bandAt(band.id), p = byId.get(band.id)!;
      if (!d.line || d.line.length < 3) continue;
      let dir = 0, acc = 0;
      for (let i = 1; i < d.line.length; i++) { acc += d.line[i]![1] - d.line[i - 1]![1]; if (Math.abs(acc) >= 0.5) { const sg = Math.sign(acc); if (dir && sg !== dir) reversals++; dir = sg; acc = 0; } }
      const x0 = d.line[0]![0], x1 = d.line[d.line.length - 1]![0];
      let most = 0;
      for (const side of [-1, 1]) {
        const ys = d3.range(Math.max(p.startYear, eased.life(p).emergence ?? p.startYear) + RIVER.taper, Math.min(eased.endOf(p), RIVER.years[1]) + 1e-9, 0.5).map(xOf).filter((x) => x >= x0 && x <= x1).map((x) => d.edge(side, x));
        for (let i = 1; i + 1 < ys.length; i++) most = Math.max(most, Math.abs(ys[i + 1]! - 2 * ys[i]! + ys[i - 1]!));
      }
      d2.push(most);
    }
    return { reversals, max: d3.max(d2)!, median: d3.median(d2)! };
  };
  const BOUND = { total: { max: 1.05, median: 0.52, reversals: 90 }, scale: { max: 1.25, median: 0.55, reversals: 95 } };
  test.each(RIVER_FILES)("$file", ({ lens, heights }) => {
    const m = smoothness(renderRiver(lens, model, { heights })), b = BOUND[heights as "total" | "scale"];
    expect({ max: m.max <= b.max, median: m.median <= b.median, reversals: m.reversals <= b.reversals, measured: m }).toEqual({ max: true, median: true, reversals: true, measured: m });
  });
});

// every file in bounded time, on a canvas at most three times the river's, its centres finite
describe("each of the four river files", () => {
  test.each(RIVER_FILES)("$file renders in under 30 s on a bounded canvas", { timeout: 60000 }, ({ lens, heights }) => {
    const t0 = performance.now();
    const g = renderRiver(lens, model, { heights });
    expect(performance.now() - t0).toBeLessThan(30000);
    expect(g.height).toBeLessThanOrEqual(3 * RIVER.height);
    expect(g.bands.flatMap((b) => g.debug.bandAt(b.id).line ?? []).every(([x, y]) => Number.isFinite(x) && Number.isFinite(y) && y >= 0 && y <= g.height)).toBe(true);
  });
});
