import { describe, expect, test } from "vitest";
import { closedShape } from "../../src/lib/river/closing";
import { clipEnds, lineY, outlineOf, simplify, spline, stubField, type Pt } from "../../src/lib/river/geometry";

describe("geometry", () => {
  test("the spline passes through its points", () => {
    const pts: Pt[] = [[0, 0], [10, 5], [20, 0], [30, 8]];
    const c = spline(pts);
    for (const [x, y] of pts) expect(lineY(c, x)).toBeCloseTo(y, 6);
  });
  test("an outline lies the half-thickness either side of a level line", () => {
    const o = outlineOf([[0, 50], [10, 50], [20, 50]], () => 4, (x) => x);
    expect(o.top.map((p) => p[1])).toEqual([46, 46, 46]);
    expect(o.bot.map((p) => p[1])).toEqual([54, 54, 54]);
  });
  test("simplify keeps the ends and drops collinear points", () => {
    expect(simplify([[0, 0], [1, 0], [2, 0], [3, 0]], 0.3)).toEqual([[0, 0], [3, 0]]);
  });
  test("closing a rectangle leaves it a rectangle", () => {
    // signed distance to the rectangle 20..80 by 20..60, negative inside
    const rect = (x: number) => (y: number) => Math.max(20 - x, x - 80, 20 - y, y - 60);
    const stats = { cutByBox: 0 };
    const d = closedShape([0, 0, 100, 80], rect, 4, [0, 100], () => () => 1e3, stats);
    const pts = [...d.matchAll(/[ML]([\d.]+),([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(Math.min(...pts.map((p) => p[1]))).toBeGreaterThan(19);
    expect(Math.max(...pts.map((p) => p[1]))).toBeLessThan(61);
    expect(Math.min(...pts.map((p) => p[0]))).toBeGreaterThan(19);
    expect(stats.cutByBox).toBe(0);
  });
  test("a box past the closing's cell budget throws before it allocates", () => {
    const rect = (x: number) => (y: number) => Math.max(20 - x, x - 80, 20 - y, y - 60);
    expect(() => closedShape([0, 0, 2340, 1e6], rect, 4, [0, 2340], () => () => 1e3, { cutByBox: 0 })).toThrow(/grid cells, over/);
    expect(() => closedShape([0, 0, 100, Infinity], rect, 4, [0, 100], () => () => 1e3, { cutByBox: 0 })).toThrow(/grid cells, over/);
  });
});

describe("band ends", () => {
  test("a sloping band's outline ends square to the time axis", () => {
    // a band rising at 45°, 10 px thick: its outline starts and ends at the line's own x
    const c: Pt[] = [[0, 100], [10, 90], [20, 80], [30, 70]];
    const o = clipEnds(outlineOf(c, () => 5, (x) => x), 0, 30);
    for (const edge of [o.top, o.bot]) {
      expect(edge[0]![0]).toBeCloseTo(0, 6);
      expect(edge[edge.length - 1]![0]).toBeCloseTo(30, 6);
    }
    // and keeps its thickness across the line there (5 × √2 vertically at 45°)
    expect(o.bot[0]![1] - o.top[0]![1]).toBeCloseTo(10 * Math.SQRT2, 1);
  });
});

describe("a stub's distance field", () => {
  test("ends in a round cap, so a closing beside its end rounds off", () => {
    // a level stub 4 px wide from x 10 to 20 along y 50
    const f = stubField([[0, 50], [40, 50]], 4, () => 1, 10, 20);
    expect(f(15)(50)).toBe(-2);
    expect(f(15)(55)).toBe(3);
    // beyond its end and beside it: the distance to the cap's corner, not to the end's line
    expect(f(23)(56)).toBeCloseTo(5, 6);
    expect(f(23)(50)).toBeCloseTo(3, 6);
  });
});
