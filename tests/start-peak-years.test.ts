import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, expect, test } from "vitest";

// A programme's start and peak follow its measured emergence and peak, each with a range from a canon
// leave-one-out and the end rule's resampling (docs/data-review.md, section 1). The rule lives in
// WORK/importance/composite/dates.py alone: `dates.py --json` gives, for every programme, its start and
// peak, the rule's choice for each and which notes it carries. A start or peak that departs from the rule
// says why in `start_note` or `peak_note`.
const SCRIPT = "WORK/importance/composite/dates.py";
const PARADIGMS = "src/data/paradigms.json";
interface Row {
  id: number; name: string; start_year: number; peak: [number, number]; measured: boolean;
  start_rule: number | null; peak_rule: [number, number] | null; start_note: boolean; peak_note: boolean;
}
const read = (paradigms = PARADIGMS): Row[] => {
  const r = spawnSync("python3", ["-I", SCRIPT, "--json", `--paradigms=${paradigms}`], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(r.stderr);
  return JSON.parse(r.stdout).programmes;
};
const startDeparts = (p: Row) => p.measured && p.start_rule !== p.start_year;
const peakDeparts = (p: Row) => p.measured && (p.peak_rule![0] !== p.peak[0] || p.peak_rule![1] !== p.peak[1]);
const rows = read();
const scratch = mkdtempSync(join(tmpdir(), "start-peak-years-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

test("every programme has a measured start and peak", () => {
  expect(rows.length).toBeGreaterThan(40);
  expect(rows.filter((p) => !p.measured).map((p) => p.name)).toEqual([]);
});

test("every start and peak follows the rule or carries a note", () => {
  expect(rows.filter((p) => startDeparts(p) && !p.start_note).map((p) => ({ name: p.name, start: p.start_year, rule: p.start_rule }))).toEqual([]);
  expect(rows.filter((p) => peakDeparts(p) && !p.peak_note).map((p) => ({ name: p.name, peak: p.peak, rule: p.peak_rule }))).toEqual([]);
});

test("no start or peak that follows the rule carries a note", () => {
  expect(rows.filter((p) => p.start_note).map((p) => p.name).toSorted()).toEqual(rows.filter(startDeparts).map((p) => p.name).toSorted());
  expect(rows.filter((p) => p.peak_note).map((p) => p.name).toSorted()).toEqual(rows.filter(peakDeparts).map((p) => p.name).toSorted());
});

test("a peak or start moved out of its measured range is a departure", () => {
  // Network Science's peak 2001–2017 lies in its ranges and its start 1998 at its emergence;
  // a peak ending in 2005 and a start in 1980 do not
  const data = JSON.parse(readFileSync(PARADIGMS, "utf8")) as { id: number; start_year: number; peak_end: number }[];
  const p = data.find((x) => x.id === 10)!;
  p.peak_end = 2005;
  p.start_year = 1980;
  const moved = join(scratch, "paradigms.json");
  writeFileSync(moved, JSON.stringify(data));
  const d = read(moved).find((x) => x.id === 10)!;
  expect(peakDeparts(d)).toBe(true);
  expect(d.peak_rule![1]).toBeGreaterThan(2005);
  expect(startDeparts(d)).toBe(true);
  expect(d.start_rule).toBeGreaterThan(1980);
  expect(rows.find((x) => x.id === 10)).toMatchObject({ start_rule: 1998, peak_rule: [2001, 2017] });
});
