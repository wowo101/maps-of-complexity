import { describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import entries from "../../src/data/entries.json";
import people from "../../src/data/people.json";
import paradigms from "../../src/data/paradigms.json";

const pass = JSON.parse(readFileSync("WORK/people/people-pass.json", "utf8")) as {
  affiliations: { person: string; paradigm_id: number; first_year: number | null; works: number }[];
};
const start = new Map(paradigms.map((p) => [p.id, p.start_year]));
const noteYear = (note: string) => {
  const ys = [...note.matchAll(/\b(1[6-9]\d\d|20[0-2]\d)\b/g)].map((m) => Number(m[1]));
  return ys.length ? Math.min(...ys) : null;
};

describe("entries.json", () => {
  it("equals its derivation", () => {
    const run = spawnSync("python3", ["-I", "WORK/people/entries.py", "--json"], { encoding: "utf8", maxBuffer: 1 << 26 });
    expect(run.status, run.stderr).toBe(0);
    expect(JSON.parse(run.stdout)).toEqual(entries);
  });

  it("has no entry before its paradigm's start", () => {
    for (const r of entries) expect(r.year, `${r.person} ${r.paradigm_id}`).toBeGreaterThanOrEqual(start.get(r.paradigm_id)!);
  });

  it("names an affiliation in every entry, once", () => {
    const have = new Set(people.flatMap((p) => p.affiliations.map((a) => `${p.name}|${a.paradigm_id}`)));
    const seen = new Set<string>();
    for (const r of entries) {
      const k = `${r.person}|${r.paradigm_id}`;
      expect(have.has(k), k).toBe(true);
      expect(seen.has(k), k).toBe(false);
      seen.add(k);
    }
  });

  it("measures an entry as the pass's first year", () => {
    const wiener = entries.find((r) => r.person === "Norbert Wiener" && r.paradigm_id === 1)!;
    const m = pass.affiliations.find((a) => a.person === "Norbert Wiener" && a.paradigm_id === 1)!;
    expect(wiener.source).toBe("measured");
    expect(wiener.year).toBe(Math.max(m.first_year!, start.get(1)!));
  });

  it("gives no entry to an affiliation with no year", () => {
    const measured = new Map(pass.affiliations.map((a) => [`${a.person}|${a.paradigm_id}`, a.works > 0 ? a.first_year : null]));
    let n = 0;
    for (const p of people)
      for (const a of p.affiliations) if (measured.get(`${p.name}|${a.paradigm_id}`) || noteYear(a.note) !== null) n++;
    expect(entries.length).toBe(n);
  });
});
