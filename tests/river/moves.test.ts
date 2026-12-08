// A person's moves on each drawing's field: a dot on the band's centreline at the entry year, a curve between dots
import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { riverPath, type Entry, type Placed } from "../../src/lib/people";
import { xOf } from "../../src/lib/river/config";
import { renderRiver } from "../../src/lib/river/render";
import { RIVER_FILES } from "../../src/lib/river/lens";
import { centreAt, moveDots, moveLine } from "../../src/lib/river/moves";

const model = loadModel();
const placed = new Map<number, Placed>(model.paradigms.map((p) => [p.id, { id: p.id, startYear: p.startYear, kind: p.kind }]));
const walkers = model.people.map((p, id) => ({
  id,
  path: riverPath(p.affiliations.flatMap((a) => (a.entry ? [{ paradigmId: a.paradigm.id, year: a.entry.year, source: a.entry.source } as Entry] : [])), placed),
})).filter((w) => w.path.length > 0);

describe.each(RIVER_FILES)("the $file moves", ({ lens, heights }) => {
  const f = renderRiver(lens, undefined, { heights }).field;
  const band = (id: number) => f.bands.find((b) => b.id === id);
  const all = walkers.map((w) => ({ w, dots: moveDots(f, w.id, w.path) }));

  test("a dot lies on its band's centreline at its year", () => {
    let n = 0;
    for (const { w, dots } of all) {
      for (const d of dots) {
        const b = band(d.paradigmId)!;
        const x = Math.min(Math.max(xOf(d.year), b.k0 * f.step), (b.k0 + b.centre.length - 1) * f.step);
        const c = centreAt(b, f.step, x)!;
        expect(Math.abs(d.y - c), `person ${w.id} paradigm ${d.paradigmId}`).toBeLessThanOrEqual(0.5);
        n++;
      }
    }
    expect(n).toBeGreaterThan(0);
  });
  test("a year before the band's drawn start takes its first column", () => {
    const b = f.bands.find((b) => b.body > b.k0)!;
    const dots = moveDots(f, 0, [{ paradigmId: b.id, year: 1000 }]);
    expect(dots[0]!.x).toBe(b.k0 * f.step);
    expect(dots[0]!.y).toBeCloseTo(b.centre[0]!, 9);
  });
  test("a year after the band's last column takes its last", () => {
    const b = f.bands[0]!;
    const dots = moveDots(f, 0, [{ paradigmId: b.id, year: 3000 }]);
    expect(dots[0]!.x).toBe((b.k0 + b.centre.length - 1) * f.step);
  });
  test("a programme with no band gets no dot", () => {
    expect(moveDots(f, 0, [{ paradigmId: -1, year: 1980 }])).toEqual([]);
  });
  test("centreAt is null off the band and interpolates between columns", () => {
    const b = f.bands[0]!;
    expect(centreAt(b, f.step, b.k0 * f.step - 1)).toBeNull();
    expect(centreAt(b, f.step, (b.k0 + b.centre.length) * f.step)).toBeNull();
    const mid = centreAt(b, f.step, (b.k0 + 0.5) * f.step)!;
    expect(mid).toBeCloseTo((b.centre[0]! + b.centre[1]!) / 2, 9);
  });
  test("a line starts and ends on its dots, with no NaN", () => {
    let n = 0;
    for (const { dots } of all) {
      for (let i = 1; i < dots.length; i++) {
        const l = moveLine(dots[i - 1]!, dots[i]!);
        expect(l.d).not.toMatch(/NaN|undefined/);
        const nums = l.d.match(/-?\d+(\.\d+)?/g)!.map(Number);
        expect(nums.slice(0, 2)).toEqual([l.from.x, l.from.y].map((v) => Number(v.toFixed(2))));
        expect(nums.slice(-2)).toEqual([l.to.x, l.to.y].map((v) => Number(v.toFixed(2))));
        n++;
      }
    }
    expect(n).toBeGreaterThan(0);
  });
  test("a short run bends vertically", () => {
    const a = { person: 0, paradigmId: 1, year: 1, x: 10, y: 0 }, b = { ...a, paradigmId: 2, x: 15, y: 90 };
    expect(moveLine(a, b).d).toBe("M10 0C10 30 15 60 15 90");
  });
});
