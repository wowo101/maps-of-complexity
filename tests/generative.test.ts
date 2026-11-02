import { describe, expect, test } from "vitest";
import { decodeNear, encodeNear, nearIn, nearPeakYears } from "../src/lib/generative";
import { loadModel } from "../src/lib/model";
import { loadImportance } from "../src/lib/river/importance";
import { cachedRiverSvg } from "../src/lib/river/cache";

const imp = loadImportance();
const model = loadModel();
const programmes = model.paradigms.filter((p) => p.kind === "programme");
const starts = new Map(programmes.map((p) => [p.id, p.startYear]));
const years = Array.from({ length: imp.last - imp.years[0] + 1 }, (_, i) => imp.years[0] + i);
const near = nearPeakYears(imp, programmes);

// the programmes at 60 % or more of their own peak in `y` (Wolfgang's threshold, written out so the
// code's constant is checked against it), from importance.json's gen_rel
const wanted = (y: number) =>
  Object.entries(imp.programmes)
    .filter(([id, p]) => (p.genRel[y - imp.years[0]] ?? 0) >= 0.6 && y >= (starts.get(Number(id)) ?? Infinity))
    .map(([id]) => Number(id))
    .sort((a, b) => a - b);

describe("the programmes near their own peak of generativity", () => {
  test("are, in every measured year, those at 60 % or more of the composite's gen_rel, strongest first", () => {
    for (const y of years) {
      const got = nearIn(near, y);
      expect(got.map((r) => r.id).sort((a, b) => a - b), String(y)).toEqual(wanted(y));
      expect(got.every((r, i) => i === 0 || got[i - 1]!.pct >= r.pct), String(y)).toBe(true);
      for (const r of got) expect(r.pct).toBe(Math.round(imp.programmes[String(r.id)]!.genRel[y - imp.years[0]]! * 100));
    }
  });
  test("are none outside the measured years", () => {
    expect(nearIn(near, imp.years[0] - 1)).toEqual([]);
    expect(nearIn(near, imp.last + 1)).toEqual([]);
  });
  test("survive the encoding the river SVG carries, in both readings", () => {
    expect(decodeNear(encodeNear(near))).toEqual(near);
    for (const lens of ["shade", "halo"] as const) {
      const attr = /data-near="([^"]*)"/.exec(cachedRiverSvg(lens))?.[1];
      expect(attr, lens).toBeDefined();
      expect(decodeNear(attr!), lens).toEqual(near);
    }
  }, 120_000);
  test("cost under 6 KiB in the SVG, before compression", () => {
    expect(encodeNear(near).length).toBeLessThan(6144);
  });
});
