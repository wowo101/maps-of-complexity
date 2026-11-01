import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { deriveImportance, loadImportance, parseImportance } from "../../src/lib/river/importance";
import json from "../../src/data/importance.json";

describe("importance data", () => {
  const imp = loadImportance();
  const model = loadModel();
  const composite = () => JSON.parse(readFileSync("WORK/importance/composite/index.json", "utf8"));
  test("covers every programme and nothing else", () => {
    const programmes = model.paradigms.filter((p) => p.kind === "programme").map((p) => String(p.id)).sort();
    expect(Object.keys(imp.programmes).sort()).toEqual(programmes);
  });
  test("has one value per year and none after the last settled year", () => {
    const n = imp.years[1] - imp.years[0] + 1;
    const at = imp.last - imp.years[0];
    for (const p of Object.values(imp.programmes))
      for (const s of [p.I, p.G, p.U, p.T]) {
        expect(s).toHaveLength(n);
        expect(s[at]).not.toBeNull();
        expect(s[at + 1]).toBeNull();
      }
  });
  test("prints every measured range within the programme's start and the last settled year", () => {
    const start = new Map(model.paradigms.map((p) => [String(p.id), p.startYear]));
    const outside = Object.entries(imp.programmes).flatMap(([id, p]) =>
      Object.entries(p.lifecycle.ranges).filter(([, r]) => r && (r[0] < start.get(id)! || r[1] > imp.last || r[0] > r[1])).map(([k, r]) => ({ id, k, r })));
    expect(outside).toEqual([]);
  });
  test("is exactly what the composite derives", () => {
    expect(deriveImportance(composite())).toEqual(json);
  });
  test("refuses a series that does not cover the years", () => {
    for (const k of ["I", "G", "U", "T", "genRel"] as const) {
      const short = structuredClone(imp);
      short.programmes["10"]![k].pop();
      expect(() => parseImportance(short), k).toThrow(/programme 10: .* has 101 values for 102 years/);
    }
    const src = composite();
    src.programmes["10"].gen_rel.push(null);
    expect(() => deriveImportance(src)).toThrow(/programme 10: genRel has 103 values for 102 years/);
  });
  test("refuses a composite whose fields were renamed", () => {
    const src = composite();
    src.programmes["10"].genRel = src.programmes["10"].gen_rel;
    delete src.programmes["10"].gen_rel;
    expect(() => deriveImportance(src)).toThrow(/gen_rel/);
  });
});

// The method page's figures for the canon years' part of generativity, from the composite: G is
// 0.7 Gt plus 0.3 Gc (each scaled) smoothed over ±4 years with a triangular kernel, so the canon
// years' part is 0.3 Gc smoothed alone
describe("the method page's canon-years figures", () => {
  const composite = JSON.parse(readFileSync("WORK/importance/composite/index.json", "utf8"));
  const method = readFileSync("src/pages/method.astro", "utf8").replace(/\s+/g, " ");
  const smooth = (xs: (number | null)[]) =>
    xs.map((x, i) => {
      if (x === null) return null;
      let num = 0, den = 0;
      for (let d = -4; d <= 4; d++) {
        const v = xs[i + d];
        if (v !== undefined && v !== null) (num += (5 - Math.abs(d)) * v), (den += 5 - Math.abs(d));
      }
      return num / den;
    });
  const years = (composite.years[1] as number) - composite.years[0] + 1, measured = composite.last - composite.years[0] + 1;
  const programmes = Object.values(composite.programmes) as { name: string; G: (number | null)[]; Gt: number[]; Gc: number[]; canon_years: number[] }[];
  test("give the programmes whose generativity is more than half canon years at its maximum", () => {
    let mostly = 0;
    for (const p of programmes) {
      const part = (k: "Gt" | "Gc", w: number) => smooth(p[k].map((v, i) => (i < measured ? w * v : null)));
      const gt = part("Gt", 0.7), gc = part("Gc", 0.3), g = p.G.slice(0, measured) as number[];
      expect(p.G).toHaveLength(years);
      g.forEach((v, i) => expect(Math.abs(v - gt[i]! - gc[i]!)).toBeLessThan(1e-9));
      const peak = g.indexOf(Math.max(...g));
      if (gc[peak]! > 0.5 * g[peak]!) mostly++;
    }
    expect(method).toContain(`For ${mostly} of the ${programmes.length} programmes, the canon years give more than half of generativity at its highest value.`);
  });
  test("give the range of canon works counted from each programme's own years, and the one programme below it", () => {
    const [fewest, next, ...rest] = [...programmes].sort((a, b) => a.canon_years.length - b.canon_years.length);
    expect(next!.canon_years.length).toBeGreaterThan(fewest!.canon_years.length);
    expect(method).toContain(`Every programme but one has ${next!.canon_years.length} to ${rest.at(-1)!.canon_years.length} canon works from its own years`);
    expect(method).toContain(`${fewest!.name} has ${fewest!.canon_years.length}, because`);
  });
});
