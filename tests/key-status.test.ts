import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, expect, test } from "vitest";

// Within a measured paradigm the key people are the affiliated people with the most citations, as many as it
// has (docs/data-review.md, section 6, “Key status”). The rule lives in WORK/people/rulings.py alone: `rulings.py --json`
// gives each measured paradigm's key count and its affiliated people in the rule's order. A key person outside
// the rule's top k, and a person in it who is not key, departs from the rule and says why in `key_note`.
const SCRIPT = "WORK/people/rulings.py";
const PEOPLE = "src/data/people.json";
interface Affiliation { paradigm_id: number; key: boolean; rank?: number; note: string; key_note?: string }
interface Person { name: string; affiliations: Affiliation[] }
type Rule = Record<string, { k: number; order: string[] }>;
const rule = (people = PEOPLE): Rule => {
  const r = spawnSync("python3", ["-I", SCRIPT, "--json", `--people=${people}`], { encoding: "utf8", maxBuffer: 1 << 24 });
  if (r.status !== 0) throw new Error(r.stderr);
  return JSON.parse(r.stdout).paradigms;
};
const load = (file = PEOPLE) => JSON.parse(readFileSync(file, "utf8")) as Person[];
// every affiliation of a measured paradigm with its person and its place in the rule's order
const rows = (people: Person[], r: Rule) =>
  people.flatMap((p) => p.affiliations.filter((a) => String(a.paradigm_id) in r).map((a) => {
    const place = r[String(a.paradigm_id)].order.indexOf(p.name);
    if (place < 0) throw new Error(`${p.name} in ${a.paradigm_id} is not in the pass`);
    return { person: p.name, ...a, place };
  }));
const kOf = (r: Rule, a: { paradigm_id: number }) => r[String(a.paradigm_id)].k;
const keyOutsideRule = (people: Person[], r: Rule) =>
  rows(people, r).filter((a) => a.key && a.place >= kOf(r, a) && !a.key_note).map((a) => `${a.person} in ${a.paradigm_id}`);
// the pass records each affiliation's key flag and judged rank before the rulings (equal to src/data/people.json at 7dae2d3)
const pass = JSON.parse(readFileSync("WORK/people/people-pass.json", "utf8")).affiliations as { person: string; paradigm_id: number; key: boolean; rank_judged: number | null }[];
const judged = new Map(pass.map((r) => [`${r.person}|${r.paradigm_id}`, r.rank_judged ?? 99]));
const wasKey = new Set(pass.filter((r) => r.key).map((r) => `${r.person}|${r.paradigm_id}`));
// each measured paradigm's key count is the judged one
const COUNT = new Map<string, number>();
for (const r of pass) COUNT.set(String(r.paradigm_id), (COUNT.get(String(r.paradigm_id)) ?? 0) + (r.key ? 1 : 0));
const countFailures = (r: Rule) => Object.entries(r).filter(([pid, { k }]) => k !== COUNT.get(pid)).map(([pid]) => pid);

const people = load();
const measured = rule();
const scratch = mkdtempSync(join(tmpdir(), "key-status-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

test("every key person of a measured paradigm is in the rule's top k or carries a key_note", () => {
  expect(Object.keys(measured).length).toBeGreaterThan(40);
  expect(keyOutsideRule(people, measured)).toEqual([]);
});

test("every person in the rule's top k is key or carries a key_note", () => {
  expect(rows(people, measured).filter((a) => a.place < kOf(measured, a) && !a.key && !a.key_note).map((a) => `${a.person} in ${a.paradigm_id}`)).toEqual([]);
});

test("no key_note where the flag follows the rule", () => {
  expect(rows(people, measured).filter((a) => a.key_note && a.key === a.place < kOf(measured, a)).map((a) => `${a.person} in ${a.paradigm_id}`)).toEqual([]);
});

test("the key count of each measured paradigm is the judged one", () => {
  expect(countFailures(measured)).toEqual([]);
});

test("ranks run 1…k, the people key before in their old order and those made key after them in the rule's order", () => {
  for (const [pid, { order }] of Object.entries(measured)) {
    const keys = rows(people, measured).filter((a) => String(a.paradigm_id) === pid && a.key).map((a) => a.person);
    const old = keys.filter((p) => wasKey.has(`${p}|${pid}`)).sort((a, b) => (judged.get(`${a}|${pid}`)! - judged.get(`${b}|${pid}`)!) || a.localeCompare(b));
    const added = order.filter((p) => keys.includes(p) && !wasKey.has(`${p}|${pid}`));
    const byRank = rows(people, measured).filter((a) => String(a.paradigm_id) === pid && a.key).sort((a, b) => a.rank! - b.rank!);
    expect(byRank.map((a) => a.rank), `ranks of ${pid}`).toEqual(keys.map((_, i) => i + 1));
    expect(byRank.map((a) => a.person), `order of ${pid}`).toEqual([...old, ...added]);
  }
  expect(rows(people, measured).filter((a) => !a.key && a.rank !== undefined).map((a) => a.person)).toEqual([]);
});

const FORMS = [
  /^Named editorially for specific contributions relevant to the shape of the field\.$/,
  /^Kept out to hold the count: .+ keeps? the place\.$/,
  /^Kept out as a (precursor|critic), by the affiliation's note\.$/,
  /^Kept key by editorial judgement \(Wolfgang, 2026-12-09\)\.$/,
  /^Kept out by editorial judgement \(Wolfgang, 2026-12-09\); .+ keeps the place\.$/,
  /^Takes the place left by .+, kept out by (its note|their notes)\.$/,
];
const REASONS = ["No work of theirs in its literature uses its words", "The affiliation's note gives a founding or organising part"];

test("every key_note is one of the allowed texts", () => {
  // a key kept for reasons other than being named gives one or both of REASONS, joined by "; "
  const reasons = (t: string) => t.endsWith(".") && t.slice(0, -1).split("; ").every((x) => REASONS.some((r) => r.toLowerCase() === x.toLowerCase()));
  const bad = rows(people, measured).filter((a) => a.key_note && !FORMS.some((f) => f.test(a.key_note!)) && !(a.key && reasons(a.key_note)));
  expect(bad.map((a) => `${a.person} in ${a.paradigm_id}: ${a.key_note}`)).toEqual([]);
});

test("a count note names exactly the key people outside the rule's top k", () => {
  for (const a of rows(people, measured).filter((a) => a.key_note?.startsWith("Kept out to hold the count: "))) {
    const outside = rows(people, measured).filter((b) => b.paradigm_id === a.paradigm_id && b.key && b.place >= kOf(measured, b)).map((b) => b.person);
    const names = a.key_note!.slice("Kept out to hold the count: ".length).replace(/ keeps? the place\.$/, "").split(/, | and /);
    expect(names.toSorted(), `${a.person} in ${a.paradigm_id}`).toEqual(outside.toSorted());
  }
});

test("the unmeasured disciplines keep their judged keys and carry no key_note", () => {
  const rest = people.flatMap((p) => p.affiliations).filter((a) => !(String(a.paradigm_id) in measured));
  expect(rest.filter((a) => a.key_note)).toEqual([]);
  // 82 key flags, as judged, in the paradigms with no measured literature
  expect(rest.filter((a) => a.key).length).toBe(82);
});

test("a key flag flipped off the rule fails the check", () => {
  // a person below the top k (counting the new key) with no note, made key in a scratch copy, is a key outside the rule
  const copy = load();
  const target = rows(copy, measured).find((a) => !a.key && a.place > kOf(measured, a))!;
  copy.find((p) => p.name === target.person)!.affiliations.find((a) => a.paradigm_id === target.paradigm_id)!.key = true;
  const flipped = join(scratch, "people.json");
  writeFileSync(flipped, JSON.stringify(copy));
  expect(keyOutsideRule(copy, rule(flipped))).toContain(`${target.person} in ${target.paradigm_id}`);
  expect(countFailures(rule(flipped))).toContain(String(target.paradigm_id));
});

test("a key flag flipped at the margin fails the count", () => {
  // Mesarovic is the first person outside General Systems Theory's top five: made key, the file's own k grows to six
  const copy = load();
  copy.find((p) => p.name === "Mihajlo D. Mesarovic")!.affiliations.find((a) => a.paradigm_id === 4)!.key = true;
  const flipped = join(scratch, "margin.json");
  writeFileSync(flipped, JSON.stringify(copy));
  expect(rule(flipped)["4"].k).toBe(measured["4"].k + 1);
  expect(countFailures(rule(flipped))).toEqual(["4"]);
});
