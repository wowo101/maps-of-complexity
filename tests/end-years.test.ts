import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, expect, test } from "vitest";

// A programme's end year follows the measured end of its generative phase (docs/data-review.md, section 1).
// The rule lives in WORK/importance/composite/ends.py alone: `ends.py --json` gives, for every programme, its
// end_year, the rule's choice for it and whether it carries an end_note. An end that departs from the rule
// says why in `end_note`.
const SCRIPT = "WORK/importance/composite/ends.py";
const PARADIGMS = "src/data/paradigms.json";
interface Row { id: number; name: string; end_year: number | null; measured: boolean; rule: number | null; end_note: boolean }
const ends = (paradigms = PARADIGMS): Row[] => {
  const r = spawnSync("python3", ["-I", SCRIPT, "--json", `--paradigms=${paradigms}`], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(r.stderr);
  return JSON.parse(r.stdout).programmes;
};
const departures = (rows: Row[]) => rows.filter((p) => p.measured && p.rule !== p.end_year);
const rows = ends();
const scratch = mkdtempSync(join(tmpdir(), "end-years-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

test("every programme has a measured end", () => {
  expect(rows.length).toBeGreaterThan(40);
  expect(rows.filter((p) => !p.measured).map((p) => p.name)).toEqual([]);
});

test("every end year follows the rule or carries a note", () => {
  expect(departures(rows).filter((d) => !d.end_note).map((d) => ({ name: d.name, recorded: d.end_year, rule: d.rule }))).toEqual([]);
});

test("no end year that follows the rule carries a note", () => {
  const noted = rows.filter((p) => p.end_note).map((p) => p.name);
  expect(noted.toSorted()).toEqual(departures(rows).map((d) => d.name).toSorted());
});

test("an end moved out of its measured range is a departure", () => {
  // Cybernetics ends in 1975, inside its range of 1973–2011; 2015 lies outside it
  const data = JSON.parse(readFileSync(PARADIGMS, "utf8")) as { id: number; end_year: number | null }[];
  data.find((p) => p.id === 1)!.end_year = 2015;
  const moved = join(scratch, "paradigms.json");
  writeFileSync(moved, JSON.stringify(data));
  const d = departures(ends(moved)).find((p) => p.id === 1);
  expect(d).toMatchObject({ end_year: 2015, end_note: false });
  expect(d!.rule).not.toBe(2015);
});

test("an end range is recorded exactly where the rule ends the record", () => {
  // the ranges of importance.json (composite.py); Complex Adaptive Systems is ongoing, though an eighth of its redraws end
  const imp = JSON.parse(readFileSync("src/data/importance.json", "utf8")) as { programmes: Record<string, { lifecycle: { ranges: { end: number[] | null } } }> };
  const printed = (p: Row) => imp.programmes[String(p.id)].lifecycle.ranges.end !== null;
  expect(rows.filter((p) => printed(p) !== (p.rule !== null)).map((p) => ({ name: p.name, rule: p.rule }))).toEqual([]);
  expect(printed(rows.find((p) => p.id === 9)!)).toBe(false);
});
