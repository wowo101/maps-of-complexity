import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { arrange, columnSize, FIT_GAP, FIT_MAX, FIT_MIN, FIT_RATIO, FITS, GROUPS, LIFECYCLES_FIGURES, lifecyclesFile, linePath, rowSize, SCALES, scaleSeries, SORTS, sortKeys, WORKS_TICK, worksAt, worksHeight, worksText, worksTop, type Indices, type Programme } from "../src/lib/lifecycles";
import { loadModel } from "../src/lib/model";
import { loadImportance } from "../src/lib/river/importance";

const CATS = ["A", "B", "C"];
const prog = (id: number, name: string, category: string, startYear: number): Programme => ({ id, name, category, startYear });

// four years, 2000 to 2003, the last measured 2002: the value after it is left out everywhere
const indices: Indices = {
  years: [2000, 2003],
  last: 2002,
  programmes: {
    "1": { I: [1, 4, 2, null], G: [3, 1, 0, null], U: [10, 40, 20, null], T: [2, 5, 1, null] },
    "2": { I: [0, 2, 2, null], G: [0, 0, 4, 99], U: [0, 8, 16, 500], T: [0, 2, 4, 99] },
  },
};
const zero = [0, 0, 0, null];

describe("the defaults", () => {
  // storedChoice falls back to the first value of each
  it("are the panels grouped by category, one column each, sorted by first year, each line relative to its own peak", () => {
    expect([GROUPS[0], SORTS[0], FITS[0], SCALES[0]]).toEqual(["category", "start", "columns", "peak"]);
  });
  it("offer two scales, relative to peak and works per million", () => {
    expect(SCALES).toEqual(["peak", "works"]);
  });
});

describe("scaleSeries", () => {
  it("draws uptake and generativity relative to peak, each over its own maximum up to the last measured year", () => {
    const s = scaleSeries(indices, "peak");
    expect(s.get(1)).toEqual({ solid: [0.25, 1, 0.5], dashed: [1, 1 / 3, 0] });
    expect(s.get(2)).toEqual({ solid: [0, 1, 1], dashed: [0, 0, 1] });
  });
  it("draws a line that is zero throughout as zero, on both scales", () => {
    const flat: Indices = { ...indices, programmes: { "3": { I: zero, G: zero, U: zero, T: zero } } };
    expect(scaleSeries(flat, "peak").get(3)).toEqual({ solid: [0, 0, 0], dashed: [0, 0, 0] });
    expect(scaleSeries(flat, "works").get(3)).toEqual({ solid: [0, 0, 0], dashed: [0, 0, 0] });
  });
  it("draws all works and top works in works per million on one square-root axis per panel, topped by all works' maximum", () => {
    const s = scaleSeries(indices, "works");
    const near = (got: (number | null)[], want: number[]) => {
      expect(got).toHaveLength(want.length);
      want.forEach((v, i) => expect(got[i]).toBeCloseTo(v, 12));
    };
    // programme 1: all works' maximum, 40, tops the axis; 10, a quarter of it, sits at half the
    // height, and top works' 5, an eighth, at the square root of an eighth
    near(s.get(1)!.solid, [0.5, 1, Math.SQRT1_2]);
    near(s.get(1)!.dashed, [Math.sqrt(0.05), Math.sqrt(0.125), Math.sqrt(0.025)]);
    // programme 2: 16 in 2002 tops it; the 500 and 99 after the last measured year are left out
    near(s.get(2)!.solid, [0, Math.SQRT1_2, 1]);
    near(s.get(2)!.dashed, [0, Math.sqrt(0.125), 0.5]);
  });
  it("keeps relative to peak linear", () => {
    // programme 1's uptake: 1, 4 and 2 over 4, not their square roots
    expect(scaleSeries(indices, "peak").get(1)!.solid).toEqual([0.25, 1, 0.5]);
  });
  it("reads neither uptake nor generativity in works per million, nor the counts relative to peak", () => {
    const swapped: Indices = { ...indices, programmes: { "1": { ...indices.programmes["1"]!, I: [9, 9, 1, null], G: [1, 9, 9, null] } } };
    expect(scaleSeries(swapped, "works").get(1)).toEqual(scaleSeries(indices, "works").get(1));
    const counted: Indices = { ...indices, programmes: { "1": { ...indices.programmes["1"]!, U: [1, 1, 400, null], T: [300, 1, 1, null] } } };
    expect(scaleSeries(counted, "peak").get(1)).toEqual(scaleSeries(indices, "peak").get(1));
  });
  it("keeps every value of the dataset between 0 and 1 on both scales, and in works per million all works reach each panel's top", () => {
    const imp = loadImportance();
    for (const scale of SCALES)
      for (const { solid, dashed } of scaleSeries(imp, scale).values()) {
        expect(solid).toHaveLength(imp.last - imp.years[0] + 1);
        for (const v of [...solid, ...dashed]) if (v !== null) expect(v >= 0 && v <= 1, scale).toBe(true);
      }
    for (const { solid, dashed } of scaleSeries(imp, "works").values()) {
      expect(Math.max(...solid.filter((v) => v !== null))).toBe(1);
      expect(Math.max(...dashed.filter((v) => v !== null))).toBeLessThan(1);
    }
  });
});

describe("lifecyclesFile, what the view fetches", () => {
  const imp = loadImportance();
  const file = lifecyclesFile(imp);
  it("carries the years, the last measured year and, per programme, only I, G, U and T", () => {
    expect([file.years, file.last]).toEqual([imp.years, imp.last]);
    expect(Object.keys(file.programmes)).toEqual(Object.keys(imp.programmes));
    for (const p of Object.values(file.programmes)) expect(Object.keys(p)).toEqual(["I", "G", "U", "T"]);
  });
  it("derives every value from importance.json, rounded to its significant figures", () => {
    for (const [id, p] of Object.entries(file.programmes))
      for (const k of ["I", "G", "U", "T"] as const) {
        const full = imp.programmes[id]![k];
        expect(p[k]).toHaveLength(full.length);
        p[k].forEach((v, i) => {
          const w = full[i]!;
          if (w === null) expect(v).toBeNull();
          else expect(Math.abs(v! - w), `${id} ${k} ${i}`).toBeLessThanOrEqual(Math.abs(w) * 10 ** (1 - LIFECYCLES_FIGURES));
        });
      }
  });
  it("gives every readout and sort key that the full values give", () => {
    const pct = (v: number | null) => (v === null ? null : Math.round(v * 100));
    for (const scale of SCALES) {
      const a = scaleSeries(imp, scale), b = scaleSeries(file, scale);
      for (const [id, lines] of a) {
        const ours = b.get(id)!;
        if (scale === "peak") expect([ours.solid.map(pct), ours.dashed.map(pct)], String(id)).toEqual([lines.solid.map(pct), lines.dashed.map(pct)]);
      }
    }
    for (const [id, p] of Object.entries(file.programmes))
      for (const k of ["U", "T"] as const) expect(p[k].map(worksText), `${id} ${k}`).toEqual(imp.programmes[id]![k].map(worksText));
    const programmes = loadModel().paradigms.filter((p) => p.kind === "programme" && imp.programmes[String(p.id)]).map((p) => prog(p.id, p.name, p.category, p.startYear));
    const keys = (m: Map<number, { kept: number }>) => [...m].map(([id, k]) => [id, { ...k, kept: Math.round(k.kept * 100) }]);
    expect(keys(sortKeys(file, programmes))).toEqual(keys(sortKeys(imp, programmes)));
    for (const id of Object.keys(file.programmes)) expect(worksText(worksTop(file, Number(id)))).toBe(worksText(worksTop(imp, Number(id))));
  });
});

describe("worksHeight and worksAt", () => {
  it("put 0 at the baseline, the top at the top, and a count at the square root of its share of the top", () => {
    expect(worksHeight(0, 4219)).toBe(0);
    expect(worksHeight(4219, 4219)).toBe(1);
    expect(worksHeight(100, 400)).toBe(0.5);
    expect(worksHeight(1, 16)).toBe(0.25);
  });
  it("put the quarter tick at a quarter of the height, its value a sixteenth of the top", () => {
    expect(WORKS_TICK).toBe(0.25);
    expect(worksAt(WORKS_TICK, 4219)).toBeCloseTo(4219 / 16, 12);
    expect(worksAt(WORKS_TICK, 16)).toBe(1);
    expect(worksAt(1, 4219)).toBe(4219);
  });
  it("are each other's inverse", () => {
    for (const v of [0, 0.014, 3.4, 263.7, 18144]) expect(worksAt(worksHeight(v, 18144), 18144)).toBeCloseTo(v, 9);
  });
});

describe("the method page's figures for the square-root axis", () => {
  it("hold for the dataset: top works peak at about a twentieth of all works' peak in the median programme, lifted to just under a quarter of the height", () => {
    const imp = loadImportance();
    const ratios = Object.values(imp.programmes)
      .map((p) => Math.max(...p.T.slice(0, imp.last - imp.years[0] + 1).map((v) => v ?? 0)) / Math.max(...p.U.slice(0, imp.last - imp.years[0] + 1).map((v) => v ?? 0)))
      .sort((a, b) => a - b);
    const median = (ratios[(ratios.length - 1) >> 1]! + ratios[ratios.length >> 1]!) / 2;
    expect(median).toBeGreaterThan(0.04);
    expect(median).toBeLessThan(0.0625);
    expect(Math.sqrt(median)).toBeGreaterThan(0.2);
    expect(Math.sqrt(median)).toBeLessThan(0.25);
    const page = readFileSync(new URL("../src/pages/method.astro", import.meta.url), "utf8").replace(/\s+/g, " ");
    expect(page).toContain("In the median programme, top core works peak at a twentieth of all works’ peak, which the square root draws at just under a quarter of the height.");
  });
});

describe("worksTop", () => {
  it("is the larger of all works' and top works' maxima up to the last measured year", () => {
    expect(worksTop(indices, 1)).toBe(40);
    expect(worksTop(indices, 2)).toBe(16);
    // top works above all works in some year (a few early programme-years have it) still fit under the top
    expect(worksTop({ ...indices, programmes: { "3": { I: zero, G: zero, U: [1, 2, 3, null], T: [6, 0, 0, null] } } }, 3)).toBe(6);
  });
  it("is 1 for a programme whose lines are zero throughout, or that has none", () => {
    expect(worksTop({ ...indices, programmes: { "3": { I: zero, G: zero, U: [0, 0, 0, 5], T: zero } } }, 3)).toBe(1);
    expect(worksTop(indices, 9)).toBe(1);
  });
  it("tops each panel of the dataset at all works' own maximum, so panels differ in scale", () => {
    const imp = loadImportance();
    const cut = (s: (number | null)[]) => Math.max(...s.slice(0, imp.last - imp.years[0] + 1).filter((v): v is number => v !== null));
    const tops = Object.entries(imp.programmes).map(([id, p]) => {
      const top = worksTop(imp, Number(id));
      expect(top).toBe(cut(p.U));
      expect(cut(p.T)).toBeLessThan(top);
      return top;
    });
    expect(Math.max(...tops) / Math.min(...tops)).toBeGreaterThan(100);
  });
});

describe("worksText", () => {
  it("writes whole numbers from 10 up, thousands separated", () => {
    expect(worksText(17820.4)).toBe("17,820");
    expect(worksText(227.5)).toBe("228");
    expect(worksText(10)).toBe("10");
    // 9.96 would round to “10.0” at one decimal
    expect(worksText(9.96)).toBe("10");
  });
  it("writes one decimal from 1 to 10, and two significant figures below 1", () => {
    expect(worksText(9.94)).toBe("9.9");
    expect(worksText(1.44)).toBe("1.4");
    expect(worksText(1)).toBe("1.0");
    expect(worksText(0.42)).toBe("0.42");
    expect(worksText(0.0137)).toBe("0.014");
  });
  it("writes zero as 0 and a missing value as a dash", () => {
    expect(worksText(0)).toBe("0");
    expect(worksText(null)).toBe("–");
    expect(worksText(undefined)).toBe("–");
  });
});

describe("sortKeys", () => {
  const keys = sortKeys(indices, [prog(1, "One", "A", 1990), prog(2, "Two", "A", 1980)]);
  it("finds the years of the generative and the uptake peaks", () => {
    expect(keys.get(1)).toMatchObject({ generative: 2000, uptake: 2001 });
    expect(keys.get(2)).toMatchObject({ generative: 2002, uptake: 2001 });
  });
  it("measures the uptake kept as its last measured value over its maximum", () => {
    expect(keys.get(1)!.kept).toBe(0.5);
    expect(keys.get(2)!.kept).toBe(1);
  });
  it("takes the first year from the programme", () => {
    expect(keys.get(2)!.start).toBe(1980);
  });
});

describe("arrange", () => {
  const programmes = [prog(1, "Delta", "B", 1972), prog(2, "Alpha", "A", 1990), prog(3, "Gamma", "A", 1955), prog(4, "Beta", "A", 1955), prog(5, "Epsilon", "C", 1961)];
  const keys = new Map([
    [1, { start: 1972, generative: 1980, uptake: 1990, kept: 0.2 }],
    [2, { start: 1990, generative: 2000, uptake: 2005, kept: 0.9 }],
    [3, { start: 1955, generative: 1965, uptake: 1975, kept: 0.9 }],
    [4, { start: 1955, generative: 1960, uptake: 1985, kept: 0.5 }],
    [5, { start: 1961, generative: 1970, uptake: 1970, kept: 0.7 }],
  ]);
  const ids = (groups: ReturnType<typeof arrange>) => groups.map((g) => [g.heading, g.ids]);
  it("groups by category in the categories' order, by first year within, ties by name", () => {
    expect(ids(arrange(programmes, keys, CATS, "category", "start"))).toEqual([
      ["A", [4, 3, 2]],
      ["B", [1]],
      ["C", [5]],
    ]);
  });
  it("leaves out a category with no programme", () => {
    expect(arrange(programmes.filter((p) => p.category !== "B"), keys, CATS, "category", "start").map((g) => g.heading)).toEqual(["A", "C"]);
  });
  it("puts everything in one group without a heading", () => {
    expect(ids(arrange(programmes, keys, CATS, "none", "start"))).toEqual([[null, [4, 3, 5, 1, 2]]]);
  });
  it("groups by the decade of the first year, earliest first", () => {
    expect(ids(arrange(programmes, keys, CATS, "decade", "start"))).toEqual([
      ["1950s", [4, 3]],
      ["1960s", [5]],
      ["1970s", [1]],
      ["1990s", [2]],
    ]);
  });
  it("sorts by the generative and the uptake peak, earliest first", () => {
    expect(ids(arrange(programmes, keys, CATS, "none", "generative"))).toEqual([[null, [4, 3, 5, 1, 2]]]);
    expect(ids(arrange(programmes, keys, CATS, "none", "uptake"))).toEqual([[null, [5, 3, 4, 1, 2]]]);
  });
  it("sorts by the uptake kept today, highest first, ties by name", () => {
    expect(ids(arrange(programmes, keys, CATS, "none", "kept"))).toEqual([[null, [2, 3, 5, 4, 1]]]);
  });
  it("sorts by name", () => {
    expect(ids(arrange(programmes, keys, CATS, "none", "name"))).toEqual([[null, [2, 4, 1, 5, 3]]]);
  });
  it("arranges every programme of the dataset exactly once, whatever the choice", () => {
    const model = loadModel();
    const imp = loadImportance();
    const ps = model.paradigms.filter((p) => p.kind === "programme").map((p) => prog(p.id, p.name, p.category, p.startYear));
    const k = sortKeys(imp, ps);
    for (const group of ["category", "none", "decade"] as const)
      for (const sort of ["start", "generative", "uptake", "kept", "name"] as const) {
        const all = arrange(ps, k, [...new Set(ps.map((p) => p.category))], group, sort).flatMap((g) => g.ids);
        expect(all.toSorted((a, b) => a - b), `${group} ${sort}`).toEqual(ps.map((p) => p.id).toSorted((a, b) => a - b));
      }
  });
});

describe("linePath", () => {
  const x = (i: number) => i * 10;
  const y = (v: number) => 100 - v * 100;
  it("draws a line through every value", () => {
    expect(linePath([0, 0.5, 1], x, y)).toBe("M0,100L10,50L20,0");
  });
  it("leaves a gap where a value is null, and starts again after it", () => {
    expect(linePath([null, 0.5, 1, null, 0, 0.25], x, y)).toBe("M10,50L20,0M40,100L50,75");
  });
  it("draws nothing for a series with no values", () => {
    expect(linePath([null, null], x, y)).toBe("");
  });
});

describe("rowSize", () => {
  it("fits the fullest row to the width, with the gaps between its panels", () => {
    // seven panels and six gaps of FIT_GAP in 1084 px
    const w = Math.floor((1084 - 6 * FIT_GAP) / 7);
    expect(rowSize([5, 7, 3], 1084)).toMatchObject({ width: w, span: 7 * w + 6 * FIT_GAP });
    expect(rowSize([5, 7, 3], 1084).span).toBeLessThanOrEqual(1084);
  });
  it("widens every panel when the fullest row goes", () => {
    expect(rowSize([5, 3], 1084).width).toBeGreaterThan(rowSize([5, 7, 3], 1084).width);
    expect(rowSize([5, 3], 1084).width).toBe(Math.floor((1084 - 4 * FIT_GAP) / 5));
  });
  it("keeps the minimum width below it, the fullest row then wider than the space", () => {
    const s = rowSize([8], 600);
    expect(s.width).toBe(FIT_MIN);
    expect(s.span).toBe(8 * FIT_MIN + 7 * FIT_GAP);
    expect(s.span).toBeGreaterThan(600);
  });
  it("draws no panel wider than the maximum, however few", () => {
    expect(rowSize([1], 1084).width).toBe(FIT_MAX);
    expect(rowSize([], 1084).width).toBe(FIT_MAX);
  });
  it("keeps the panels' proportions", () => {
    for (const counts of [[7], [8], [2], [30]]) {
      const s = rowSize(counts, 1084);
      expect(s.height).toBe(Math.round(s.width * FIT_RATIO));
    }
    expect(rowSize([4], 1084).height).toBeGreaterThan(rowSize([7], 1084).height);
  });
});

describe("columnSize", () => {
  it("gives every column one width, the columns and the gaps between them filling the width", () => {
    const w = Math.floor((1084 - 6 * FIT_GAP) / 7);
    expect(columnSize(7, 1084)).toMatchObject({ width: w, span: 7 * w + 6 * FIT_GAP });
    expect(columnSize(7, 1084).span).toBeLessThanOrEqual(1084);
  });
  it("takes its width from the number of columns, and widens when one goes", () => {
    expect(columnSize(6, 1084).width).toBe(Math.floor((1084 - 5 * FIT_GAP) / 6));
    expect(columnSize(6, 1084).width).toBeGreaterThan(columnSize(7, 1084).width);
  });
  it("keeps the minimum width below it, the columns then wider than the space", () => {
    const s = columnSize(8, 600);
    expect(s.width).toBe(FIT_MIN);
    expect(s.span).toBe(8 * FIT_MIN + 7 * FIT_GAP);
    expect(s.span).toBeGreaterThan(600);
  });
  it("draws no column wider than the maximum, however few", () => {
    expect(columnSize(1, 1084).width).toBe(FIT_MAX);
    expect(columnSize(0, 1084).width).toBe(FIT_MAX);
  });
  it("keeps the panels' proportions, as rows whose fullest holds as many panels", () => {
    for (const n of [2, 7, 8, 30]) {
      const s = columnSize(n, 1084);
      expect(s.height).toBe(Math.round(s.width * FIT_RATIO));
      expect(s).toEqual(rowSize([1, n], 1084));
    }
  });
});
