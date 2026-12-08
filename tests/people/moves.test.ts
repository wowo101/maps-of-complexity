import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { loadModel } from "../../src/lib/model";
import {
  GAP, arrivalsOf, departuresOf, pairsOf, pathOf, riverPath, sharedTies, tieWidth,
  type Entry, type Placed,
} from "../../src/lib/people";

const e = (paradigmId: number, year: number): Entry => ({ paradigmId, year, source: "measured" });
const world = (...rows: ([number, number] | [number, number, "programme" | "discipline"])[]) =>
  new Map<number, Placed>(rows.map(([id, startYear, kind]) => [id, { id, startYear, kind: kind ?? "programme" }]));

describe("pairs and paths", () => {
  it("a pair 3 years apart is directed, 2 is not", () => {
    const ps = world([1, 1950], [2, 1950]);
    expect(GAP).toBe(3);
    expect(pairsOf([e(1, 1960), e(2, 1963)], ps)[0]).toEqual({ a: 1, b: 2, fromYear: 1960, toYear: 1963, directed: true });
    expect(pairsOf([e(1, 1960), e(2, 1962)], ps)[0].directed).toBe(false);
  });

  it("same-year entries order by start then id", () => {
    const ps = world([9, 1970], [30, 1960]);
    expect(pathOf([e(9, 1990), e(30, 1990)], ps).map((x) => x.paradigmId)).toEqual([30, 9]);
  });

  it("pairsOf gives n(n-1)/2 pairs", () => {
    const ps = world([1, 1900], [2, 1900], [3, 1900], [4, 1900]);
    expect(pairsOf([e(1, 1950), e(2, 1960), e(3, 1970), e(4, 1980)], ps)).toHaveLength(6);
  });

  it("riverPath skips disciplines", () => {
    const ps = world([1, 1900], [2, 1900, "discipline"], [3, 1900]);
    expect(riverPath([e(1, 1960), e(2, 1965), e(3, 1975)], ps).map((x) => x.paradigmId)).toEqual([1, 3]);
  });

  it("riverPath of a discipline-only person is empty", () => {
    expect(riverPath([e(2, 1965)], world([2, 1900, "discipline"]))).toEqual([]);
  });
});

describe("arrivals, departures and ties", () => {
  const ps = world([1, 1900], [2, 1900], [3, 1900]);
  it("lists who came from and went on to", () => {
    const people = [{ id: 7, entries: [e(1, 1950), e(2, 1960)] }, { id: 8, entries: [e(2, 1955), e(3, 1970)] }];
    expect(arrivalsOf(2, people, ps)).toEqual([{ person: 7, other: 1, year: 1960, otherYear: 1950 }]);
    expect(departuresOf(2, people, ps)).toEqual([{ person: 8, other: 3, year: 1955, otherYear: 1970 }]);
  });

  it("a tie points only where every person moved one way", () => {
    const mixed = sharedTies([
      { id: 1, entries: [e(1, 1950), e(2, 1960)] },
      { id: 2, entries: [e(1, 1950), e(2, 1960)] },
      { id: 3, entries: [e(1, 1960), e(2, 1961)] },
    ], ps);
    expect(mixed).toEqual([{ a: 1, b: 2, people: [1, 2, 3], toward: null }]);
    const clean = sharedTies([
      { id: 1, entries: [e(1, 1950), e(2, 1960)] },
      { id: 2, entries: [e(1, 1950), e(2, 1970)] },
    ], ps);
    expect(clean[0].toward).toBe(2);
    const opposed = sharedTies([
      { id: 1, entries: [e(1, 1950), e(2, 1960)] },
      { id: 2, entries: [e(2, 1950), e(1, 1960)] },
    ], ps);
    expect(opposed[0].toward).toBeNull();
  });
});

describe("tieWidth", () => {
  it("grows from thin to the strength-6 width", () => {
    const w = 3;
    expect(tieWidth(1, 6, w)).toBeLessThan(tieWidth(6, 6, w));
    expect(tieWidth(6, 6, w)).toBe(w);
    expect(tieWidth(1, 6, w)).toBeCloseTo(0.25 * w);
    for (let n = 1; n < 6; n++) expect(tieWidth(n, 6, w)).toBeLessThan(tieWidth(n + 1, 6, w));
  });
});

describe("the data", () => {
  it("the directed pairs match the pass", () => {
    const model = loadModel();
    const ps = new Map<number, Placed>(model.paradigms.map((p) => [p.id, { id: p.id, startYear: p.startYear, kind: p.kind }]));
    const found = new Map<string, number>();
    for (const p of model.people) {
      const entries = p.affiliations.flatMap((a) => (a.entry ? [{ paradigmId: a.paradigm.id, year: a.entry.year, source: a.entry.source }] : []));
      for (const pr of pairsOf(entries, ps)) if (pr.directed) {
        const k = `${pr.a}>${pr.b}`;
        found.set(k, (found.get(k) ?? 0) + 1);
      }
    }
    const pass = JSON.parse(readFileSync("WORK/people/patterns.json", "utf8")) as { pairs: { a: number; b: number; carry: unknown[] }[] };
    const want = new Map(pass.pairs.filter((p) => p.carry.length).map((p) => [`${p.a}>${p.b}`, p.carry.length]));
    expect(want.size).toBe(186);
    expect(found).toEqual(want);
    expect([...found.values()].reduce((s, n) => s + n, 0)).toBe(249);
  });
});
