import { describe, expect, test } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { buildModel, loadModel } from "../../src/lib/model";
import { makeHeights } from "../../src/lib/river/heights";
import { loadImportance } from "../../src/lib/river/importance";
import { checkPinned, PINNED_RIVER, solvedBands, solveInputs } from "../../src/lib/river/pinned";
import { riverData } from "../../src/lib/river/strands";
import { riverMiddle } from "../../src/lib/river/render";
import { RIVER } from "../../src/lib/river/config";
import { STACK } from "../../src/lib/river/stack";
import { fitScale } from "../../scripts/river/solve";
import paradigmsJson from "../../src/data/paradigms.json";
import relationshipsJson from "../../src/data/relationships.json";
import peopleJson from "../../src/data/people.json";
import worksJson from "../../src/data/works.json";

describe("the pinned river", () => {
  test("covers the dataset", () => {
    expect(checkPinned(loadModel())).toEqual([]);
  });
  test("orders every programme once, and nothing else", () => {
    const programmes = loadModel().paradigms.filter((p) => p.kind === "programme").map((p) => p.id);
    expect(PINNED_RIVER.perm).toHaveLength(programmes.length);
    expect(new Set(PINNED_RIVER.perm)).toEqual(new Set(programmes));
  });
  test("names a programme missing from the band order, and an id that is no programme", () => {
    const model = loadModel();
    const [first, ...rest] = PINNED_RIVER.perm;
    const name = model.paradigms.find((p) => p.id === first)!.name;
    expect(checkPinned(model, { ...PINNED_RIVER, perm: rest })).toContain(`${name} is not in the pinned band order`);
    expect(checkPinned(model, { ...PINNED_RIVER, perm: [...PINNED_RIVER.perm, 999] })).toContain("the pinned band order lists 999, which is no programme");
    expect(checkPinned(model, { ...PINNED_RIVER, perm: [first!, ...PINNED_RIVER.perm] })).toContain(`${name} is in the pinned band order twice`);
  });
  test("names a programme it lacks", () => {
    const extra = { ...paradigmsJson[0], id: 999, name: "Test Programme" };
    const model = buildModel({ paradigms: [...paradigmsJson, extra], relationships: relationshipsJson, works: worksJson, people: peopleJson });
    expect(checkPinned(model)).toContain("Test Programme is not in the pinned band order");
  });
  test("names a middle line that is not one value a year", () => {
    expect(checkPinned(loadModel(), { ...PINNED_RIVER, middle: PINNED_RIVER.middle.slice(1) })).toContain(`the pinned middle line has ${PINNED_RIVER.middle.length - 1} years, the river ${PINNED_RIVER.middle.length}`);
  });
  test("its scale and middle line are their rules' for the data", () => {
    const model = loadModel(), { perm, splits, inputs } = PINNED_RIVER;
    expect(fitScale(model, { perm, splits, inputs })).toBe(PINNED_RIVER.k);
    expect(riverMiddle(model, PINNED_RIVER)).toEqual(PINNED_RIVER.middle);
  }, 300000);
  test("names a strong influence it has no timing for", () => {
    // a new influence between two programmes no influence links yet, ten years into the target
    const progs = paradigmsJson.filter((p) => (p.kind ?? "programme") === "programme");
    const linked = new Set(relationshipsJson.map((x) => `${x.source_id}-${x.target_id}`));
    const [src, tgt] = progs.flatMap((a) => progs.map((b) => [a, b] as const)).find(([a, b]) => b.start_year > a.start_year + 10 && !linked.has(`${a.id}-${b.id}`) && !linked.has(`${b.id}-${a.id}`))!;
    const extra = { id: 9999, source_id: src.id, target_id: tgt.id, strength: 7, type: "Foundation", year: tgt.start_year + 10, year_note: "test" };
    const model = buildModel({ paradigms: paradigmsJson, relationships: [...relationshipsJson, extra], works: worksJson, people: peopleJson });
    expect(checkPinned(model).some((m) => m.startsWith("influence 9999 "))).toBe(true);
  });
  test("names an influence early in its source's life that the drawing would make a strand", () => {
    // a strength-7 influence one year after its source's start, ten years before its target's
    const progs = paradigmsJson.filter((p) => (p.kind ?? "programme") === "programme");
    const linked = new Set(relationshipsJson.map((x) => `${x.source_id}-${x.target_id}`));
    const [src, tgt] = progs.flatMap((a) => progs.map((b) => [a, b] as const)).find(([a, b]) => b.start_year > a.start_year + 12 && !linked.has(`${a.id}-${b.id}`) && !linked.has(`${b.id}-${a.id}`))!;
    const extra = { id: 9998, source_id: src.id, target_id: tgt.id, strength: 7, type: "Foundation", year: src.start_year + 1, year_note: "test" };
    const model = buildModel({ paradigms: paradigmsJson, relationships: [...relationshipsJson, extra], works: worksJson, people: peopleJson });
    expect(checkPinned(model).some((m) => m.startsWith("influence 9998 "))).toBe(true);
  });
  test("names a change to a setting the scale's or the middle line's rule reads", () => {
    const model = loadModel(), river = RIVER as { fill: number }, stack = STACK as { middleSigma: number };
    const fill = river.fill, sigma = stack.middleSigma;
    expect(checkPinned(model)).toEqual([]);
    try {
      river.fill = 0.85;
      expect(checkPinned(model).some((m) => m.includes("the settings the pin's rules read"))).toBe(true);
      river.fill = fill;
      stack.middleSigma = 9;
      expect(checkPinned(model).some((m) => m.includes("the settings the pin's rules read"))).toBe(true);
    } finally {
      river.fill = fill;
      stack.middleSigma = sigma;
    }
    expect(checkPinned(model)).toEqual([]);
  });
  test("names an influence whose year changed since the pin was made", () => {
    const r = relationshipsJson.find((x) => PINNED_RIVER.splits.some(([id]) => id === x.id))!;
    const moved = relationshipsJson.map((x) => (x.id === r.id ? { ...x, year: x.year! + 1 } : x));
    const model = buildModel({ paradigms: paradigmsJson, relationships: moved, works: worksJson, people: peopleJson });
    expect(checkPinned(model).some((m) => m.startsWith(`influence ${r.id} `))).toBe(true);
  });
  test("names data changed since the pin was made, a weak influence's strength among it", () => {
    // influence 50 is below the strands' threshold, but the lane order reads it (kin, links, regions)
    const weaker = relationshipsJson.map((x) => (x.id === 50 ? { ...x, strength: x.strength - 1 } : x));
    const model = buildModel({ paradigms: paradigmsJson, relationships: weaker, works: worksJson, people: peopleJson });
    const pinned = { ...PINNED_RIVER, inputs: solveInputs(loadModel()) };
    expect(checkPinned(loadModel(), pinned)).toEqual([]);
    expect(checkPinned(model, pinned)).toEqual(["the programmes' years, the influences, the measured indices or the bands' heights (heights.ts) or the settings the pin's rules read changed since the pin was made"]);
  });
  test("its digest covers the bands' heights the pin was made on, so a change to how heights are drawn stops the build", () => {
    const model = loadModel(), imp = loadImportance(), { programmes, relationships } = riverData(model);
    const band = solvedBands(programmes, relationships, imp);
    expect(solveInputs(model, imp, band)).toBe(PINNED_RIVER.inputs);
    // a band a hundredth of a unit thicker in one year, as an edit to heights.ts or a RIVER setting would make it
    const p0 = programmes[0]!;
    expect(solveInputs(model, imp, (p, t) => band(p, t) + (p === p0 && t === 1980 ? 0.01 : 0))).not.toBe(PINNED_RIVER.inputs);
  });
  test("its digest covers every part of the measured indices the river reads, and leaves out the works per million and the ranges", () => {
    const model = loadModel(), imp = loadImportance();
    expect(solveInputs(model, imp)).toBe(PINNED_RIVER.inputs);
    const id = Object.keys(imp.programmes)[0]!, p = imp.programmes[id]!;
    const changed = (patch: Partial<typeof p>) => solveInputs(model, { ...imp, programmes: { ...imp.programmes, [id]: { ...p, ...patch } } });
    const raised = (s: (number | null)[]) => s.map((v) => (v === null ? 0.5 : v * 1.5 + 0.01));
    // every field a programme carries, so a series added to the file is covered or named here
    expect(Object.keys(p).sort()).toEqual(["G", "I", "T", "U", "ancestors", "genRel", "lifecycle"]);
    expect(changed({ U: raised(p.U), T: raised(p.T) })).toBe(PINNED_RIVER.inputs);
    expect(Object.keys(p.lifecycle).sort()).toEqual(["decline", "emergence", "peak", "ranges", "seed"]);
    expect(changed({ lifecycle: { ...p.lifecycle, ranges: { ...p.lifecycle.ranges, emergence: [1900, 2000] } } })).toBe(PINNED_RIVER.inputs);
    expect(changed({ I: raised(p.I) })).not.toBe(PINNED_RIVER.inputs);
    expect(changed({ G: raised(p.G) })).not.toBe(PINNED_RIVER.inputs);
    expect(changed({ genRel: raised(p.genRel) })).not.toBe(PINNED_RIVER.inputs);
    expect(changed({ lifecycle: { ...p.lifecycle, emergence: (p.lifecycle.emergence ?? 1950) + 1 } })).not.toBe(PINNED_RIVER.inputs);
    expect(changed({ ancestors: [...p.ancestors, { year: 1900, title: "A new ancestor" }] })).not.toBe(PINNED_RIVER.inputs);
    expect(solveInputs(model, { ...imp, last: imp.last - 1 })).not.toBe(PINNED_RIVER.inputs);
    expect(solveInputs(model, { ...imp, years: [imp.years[0] - 1, imp.years[1]] })).not.toBe(PINNED_RIVER.inputs);
  });
  test("no code the pin is made by reads the works per million, which its digest leaves out", () => {
    // the river's modules, its page and the pin's scripts; importance.ts derives and validates U and
    // T, pinned.ts leaves them out of the digest, heights.ts reads them only for the core's share in
    // core and halo, which only the drawing calls (render.ts), never the stack the pin is fitted on
    const dirs = ["src/lib/river", "src/pages/timeline", "scripts/river"];
    const files = [...dirs.flatMap((d) => readdirSync(d).map((f) => join(d, f))), "scripts/river-index.ts", "scripts/river-pin.ts"];
    const scripts = files.filter((f) => /\.(ts|mjs)$/.test(f));
    const reading = scripts.filter((f) => /\.[UT]\b|\[["'][UT]["']\]|\b[UT]: /.test(readFileSync(f, "utf8")));
    expect(scripts.length).toBeGreaterThan(10);
    expect(reading.sort()).toEqual(["src/lib/river/heights.ts", "src/lib/river/importance.ts", "src/lib/river/pinned.ts"]);
    expect(scripts.filter((f) => /coreShare/.test(readFileSync(f, "utf8"))).sort()).toEqual(["src/lib/river/heights.ts", "src/lib/river/render.ts"]);
  });
  test("lays the bands out on heights the works per million leave alone", () => {
    const { programmes } = riverData(loadModel()), imp = loadImportance();
    const raised = (s: (number | null)[]) => s.map((v) => (v === null ? 0.5 : v * 1.5 + 0.01));
    const other = { ...imp, programmes: Object.fromEntries(Object.entries(imp.programmes).map(([id, p]) => [id, { ...p, U: raised(p.U), T: raised(p.T).reverse() }])) };
    const a = makeHeights(programmes, imp, new Set()), b = makeHeights(programmes, other, new Set());
    const at = programmes.flatMap((p) => [1950, 1980, 2010].map((t) => [p, t] as const));
    expect(at.map(([p, t]) => b.band(p, t))).toEqual(at.map(([p, t]) => a.band(p, t)));
    // and the core's share does read them (so the comparison could fail)
    expect(at.some(([p, t]) => b.coreShare(p, t) !== a.coreShare(p, t))).toBe(true);
  });
  test("names a programme whose start year changed since it was measured, with the commands that measure it again", () => {
    const moved = paradigmsJson.map((p) => (p.id === 12 ? { ...p, start_year: p.start_year - 8 } : p));
    const model = buildModel({ paradigms: moved, relationships: relationshipsJson, works: worksJson, people: peopleJson });
    const p = paradigmsJson.find((x) => x.id === 12)!;
    expect(checkPinned(model)).toEqual([`${p.name} was measured for a start in ${p.start_year}, now ${p.start_year - 8}; run python3 -I WORK/importance/composite/composite.py, then pnpm river-index`]);
  });
});
