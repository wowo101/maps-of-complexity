import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, expect, test } from "vitest";

// Within a measured paradigm the key people are the affiliated people with the most citations, as many as it
// has (docs/data-review.md, “Key status”). The rule lives in WORK/people/rulings.py alone: `rulings.py --json`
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
  people.flatMap((p) => p.affiliations.filter((a) => String(a.paradigm_id) in r).map((a) => ({ person: p.name, ...a, place: r[String(a.paradigm_id)].order.indexOf(p.name) })));
const kOf = (r: Rule, a: { paradigm_id: number }) => r[String(a.paradigm_id)].k;
const keyOutsideRule = (people: Person[], r: Rule) =>
  rows(people, r).filter((a) => a.key && a.place >= kOf(r, a) && !a.key_note).map((a) => `${a.person} in ${a.paradigm_id}`);
const pass = JSON.parse(readFileSync("WORK/people/people-pass.json", "utf8")).affiliations as { person: string; paradigm_id: number; rank_judged: number | null }[];
const judged = new Map(pass.map((r) => [`${r.person}|${r.paradigm_id}`, r.rank_judged ?? 99]));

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

test("ranks run 1…k, note-kept people at their judged rank and the rest in the rule's order", () => {
  for (const [pid, { k, order }] of Object.entries(measured)) {
    const keys = rows(people, measured).filter((a) => String(a.paradigm_id) === pid && a.key);
    expect(keys.length, `key people of ${pid}`).toBe(k);
    // a note-kept person takes their judged rank, at most k, the next free rank below where it is taken
    const expected = new Map<string, number>();
    const taken = new Set<number>();
    const noted = keys.filter((a) => a.place >= k).sort((a, b) => (judged.get(`${a.person}|${pid}`)! - judged.get(`${b.person}|${pid}`)!) || a.person.localeCompare(b.person));
    for (const a of noted) {
      let r = Math.min(judged.get(`${a.person}|${pid}`)!, k);
      while (taken.has(r)) r--;
      taken.add(r);
      expected.set(a.person, r);
    }
    const free = [...Array(k).keys()].map((i) => i + 1).filter((r) => !taken.has(r));
    for (const person of order.filter((p) => keys.some((a) => a.person === p && a.place < k))) expected.set(person, free.shift()!);
    expect(Object.fromEntries(keys.map((a) => [a.person, a.rank])), `ranks of ${pid}`).toEqual(Object.fromEntries(expected));
  }
  expect(rows(people, measured).filter((a) => !a.key && a.rank !== undefined).map((a) => a.person)).toEqual([]);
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
  expect(keyOutsideRule(copy, rule(flipped)).length).toBeGreaterThan(0);
});
