// The counter-river in every drawing and every selection that shows one: each discipline with its
// influences into programmes, each programme with the influences into it from disciplines (52)
import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { xOf } from "../../src/lib/river/config";
import { counterRiver, type CounterInfluence } from "../../src/lib/river/counter";
import { renderRiver } from "../../src/lib/river/render";
import { RIVER_FILES } from "../../src/lib/river/lens";
import { auditCounter } from "./counter-audit";

const model = loadModel();
const inflows: CounterInfluence[] = model.relationships
  .filter((r) => r.source.kind === "discipline" && r.target.kind === "programme")
  .map((r) => ({ id: r.id, source: r.source.id, target: r.target.id, year: r.year ?? r.target.startYear, strength: r.strength }));
const selections = [
  ...[...new Set(inflows.map((f) => f.source))].map((d) => ({ name: `discipline ${d}`, influences: inflows.filter((f) => f.source === d) })),
  ...[...new Set(inflows.map((f) => f.target))].map((p) => ({ name: `programme ${p}`, influences: inflows.filter((f) => f.target === p) })),
];

// faults local to an entry the build accepts, by drawing (`<selection>: <fault>`); never a reversal,
// squeeze, overlap or detachment
const ALLOWED: Record<string, string[]> = {
  "shade": [
    "discipline 3: split and rejoin: 1",
    "discipline 21: kink 21->70 (2014) of 1.2 at x=984",
    "discipline 57: split and rejoin: 1",
    "programme 6: split and rejoin: 1",
    "programme 17: kink 20->17 (1971) of 1.6 at x=798",
    "programme 12: entry angle 3->12 (2006): -0.31 against the flow's -0.10",
    "programme 43: split and rejoin: 1",
    "programme 71: jump 21->71 (1993) at x=1305",
  ],
  "shade-scale": [
    "discipline 59: entry angle 59->67 (1991): 0.59 against the flow's -0.25",
    "discipline 59: entry angle 59->29 (1991): -1.10 against the flow's -0.21",
    "discipline 57: split and rejoin: 1",
    "programme 6: split and rejoin: 1",
    "programme 17: split and rejoin: 1",
    "programme 12: entry angle 3->12 (2006): -0.32 against the flow's -0.10",
    "programme 71: jump 21->71 (1993) at x=1305",
  ],
  "halo": [
    "discipline 3: split and rejoin: 1",
    "discipline 21: kink 21->70 (2014) of 1.2 at x=984",
    "discipline 57: split and rejoin: 1",
    "programme 17: kink 20->17 (1971) of 1.6 at x=798",
    "programme 12: entry angle 3->12 (2006): -0.26 against the flow's -0.10",
    "programme 43: split and rejoin: 1",
    "programme 71: jump 21->71 (1993) at x=1305",
  ],
  "halo-scale": [
    "discipline 59: entry angle 59->67 (1991): 0.10 against the flow's -0.25",
    "discipline 59: entry angle 59->29 (1991): -0.61 against the flow's -0.21",
    "discipline 57: split and rejoin: 1",
    "programme 17: split and rejoin: 1",
    "programme 12: entry angle 3->12 (2006): -0.26 against the flow's -0.10",
    "programme 71: jump 21->71 (1993) at x=1305",
  ],
};

test("covers the 52 selections", () => expect(selections.length).toBe(52));

describe.each(RIVER_FILES)("the counter-river in $file", ({ lens, heights, file }) => {
  const field = renderRiver(lens, undefined, { heights }).field;
  test("draws every selection cleanly", () => {
    const faults = selections.flatMap((s) => auditCounter(counterRiver(field, s.influences, lens)).map((m) => `${s.name}: ${m}`));
    expect(faults.filter((f) => !ALLOWED[file]!.includes(f))).toEqual([]);
  });
  test("lands on the entry", () => {
    for (const s of selections) for (const t of counterRiver(field, s.influences, lens).tubes) {
      expect(t.upper.at(-1)).toEqual([t.entry.x, t.entry.top]);
      expect(t.lower.at(-1)).toEqual([t.entry.x, t.entry.bot]);
      if (!t.entry.moved) expect(t.entry.x).toBeCloseTo(xOf(t.year), 6);
    }
  });
  test("lands on a thread only where its band has one", () => {
    const band = new Map(field.bands.map((b) => [b.id, b]));
    const wrong = selections.flatMap((s) => counterRiver(field, s.influences, lens).tubes.filter((t) => t.entry.thread && !(band.get(t.target)!.k0 < band.get(t.target)!.body)).map((t) => t.id));
    expect([...new Set(wrong)]).toEqual([]);
  });
  test("skips the left edge", () => {
    expect(counterRiver(field, inflows.filter((f) => f.source === 21), lens).skipped).toContain(inflows.find((f) => f.source === 21 && f.target === 22)!.id);
  });
  test("keeps a strong early influence wide", () => {
    const t = counterRiver(field, inflows.filter((f) => f.target === 8), lens).tubes.find((q) => q.source === 20)!;
    const x = t.entry.x - t.funnel - 300, i = t.upper.findIndex(([q]) => q >= x);
    expect(t.lower[i]![1] - t.upper[i]![1]).toBeCloseTo(t.width, 0);
  });
  test("draws nothing for no influences", () => {
    expect(counterRiver(field, [], lens)).toMatchObject({ tubes: [], total: 0 });
  });
});

test("gives Statistical Mechanics and Dynamical Systems no fault but those allowed in shape and shade", () => {
  const field = renderRiver("shade").field;
  for (const d of [20, 21]) expect(auditCounter(counterRiver(field, inflows.filter((f) => f.source === d), "shade")).filter((m) => !ALLOWED.shade!.includes(`discipline ${d}: ${m}`))).toEqual([]);
}, 120000);
