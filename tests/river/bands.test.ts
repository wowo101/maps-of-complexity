// What a band's size and its core mean: the halo is as high as the band in shape and shade (uptake
// in both readings), and the core's share of it is core top-decile works over all matched works
// (T/U) over 0.25, capped at 1, so it never leaves the halo
import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { RIVER } from "../../src/lib/river/config";
import { loadImportance } from "../../src/lib/river/importance";
import { renderRiver } from "../../src/lib/river/render";
import { riverData } from "../../src/lib/river/strands";
import { HEIGHTS } from "../../src/lib/river/lens";

const model = loadModel();
const imp = loadImportance();
const { programmes } = riverData(model);
describe.each(HEIGHTS)("heights %s", { timeout: 60000 }, (heights) => {
  const shade = renderRiver("shade", model, { heights }), halo = renderRiver("halo", model, { heights });

  // every programme every third year from its start to the last measured year, where its band is drawn
  const points = programmes.flatMap((p) => {
    const band = halo.debug.bandAt(p.id);
    if (!band.line) return [];
    const out: { p: typeof p; t: number }[] = [];
    for (let t = p.startYear + 1; t <= imp.last; t += 3) if (band.half(t) > 0.5) out.push({ p, t });
    return out;
  });
  // the share of the halo the core should fill at a measured year: min(1, (T/U) / 0.25); none where
  // neither counts a work, all of it where only T does
  const expected = (id: number, t: number) => {
    const s = imp.programmes[String(id)]!, U = s.U[t - imp.years[0]] ?? 0, T = s.T[t - imp.years[0]] ?? 0;
    return U > 0 ? Math.min(1, T / U / 0.25) : T > 0 ? 1 : 0;
  };

  describe("a band in core and halo", () => {
    test("samples enough of the river", () => {
      expect(points.length).toBeGreaterThan(300);
      expect(new Set(points.map((q) => q.p.id)).size).toBe(programmes.length);
    });
    test("is as high as in shape and shade", () => {
      const off = points.map(({ p, t }) => ({ name: p.name, t, halo: halo.debug.bandAt(p.id).half(t), shade: shade.debug.bandAt(p.id).half(t) })).filter((q) => Math.abs(q.halo - q.shade) > 1e-9);
      expect(off.slice(0, 5)).toEqual([]);
    });
    test("has a core whose share of it is min(1, (T/U) / 0.25)", () => {
      const off = points
        .map(({ p, t }) => { const b = halo.debug.bandAt(p.id); return { name: p.name, t, ratio: b.core!(t) / b.half(t), want: expected(p.id, t) }; })
        .filter((q) => Math.abs(q.ratio - q.want) > 1e-9);
      expect(off.slice(0, 5)).toEqual([]);
    });
    test("never has a core wider than the halo", () => {
      const over: { name: string; t: number; core: number; half: number }[] = [];
      for (const p of programmes) {
        const b = halo.debug.bandAt(p.id);
        if (!b.line) continue;
        for (let t = p.startYear; t <= RIVER.years[1]; t += 0.25) if (b.core!(t) > b.half(t) + 1e-9) over.push({ name: p.name, t, core: b.core!(t), half: b.half(t) });
      }
      expect(over.slice(0, 5)).toEqual([]);
    });
  });
});
