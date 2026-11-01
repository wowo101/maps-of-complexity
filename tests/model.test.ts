import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { buildModel, loadModel } from "../src/lib/model";
import { CATEGORIES, CONFIG } from "../src/lib/config";
import wikipedia from "../src/data/wikipedia.json";
import descriptions from "../src/data/descriptions.json";
import relationshipsJson from "../src/data/relationships.json";
import worksJson from "../src/data/works.json";
import peopleJson from "../src/data/people.json";

const paradigm = (over: Record<string, unknown> = {}) => ({
  id: 1,
  name: "Cybernetics",
  category: "Cybernetics & Systems",
  start_year: 1940,
  end_year: 1980,
  peak_start: 1948,
  peak_end: 1960,
  peak_significance: 8.5,
  key_concepts: ["Feedback"],
  ...over,
});

const relationship = (over: Record<string, unknown> = {}) => ({
  id: 1,
  source_id: 1,
  target_id: 2,
  strength: 7,
  type: "Foundation",
  ...over,
});

describe("bundled dataset", () => {
  test("validates and links", () => {
    const model = loadModel();
    expect(model.paradigms.length).toBeGreaterThan(0);
    expect(model.relationships.length).toBeGreaterThan(0);
    for (const r of model.relationships) {
      expect(model.paradigmMap.get(r.source.id)).toBe(r.source);
      expect(model.paradigmMap.get(r.target.id)).toBe(r.target);
    }
  });
});

describe("dataset conventions", () => {
  test("no paradigm has more than seven parents, as the method page says", () => {
    const model = loadModel();
    const parents = new Map<number, number>();
    for (const r of model.relationships) parents.set(r.target.id, (parents.get(r.target.id) ?? 0) + 1);
    expect([...parents].filter(([, n]) => n > 7)).toEqual([]);
    expect(readFileSync("src/pages/method.astro", "utf8").replace(/\s+/g, " ")).toContain("No paradigm has more than seven sources.");
  });
  test("authors are people, never an abbreviation of the rest", () => {
    expect(worksJson.flatMap((w) => w.authors.filter((a) => /\bet al\b/.test(a)).map((a) => `${w.id}: ${a}`))).toEqual([]);
  });
  test("an influence's note names its year, since the panel shows the year only there", () => {
    expect(relationshipsJson.filter((r) => r.year !== undefined && !(r.year_note ?? "").includes(String(r.year))).map((r) => r.id)).toEqual([]);
  });
  test("shown text says nothing about how the map draws it", () => {
    const shown = [...relationshipsJson.map((r) => [`r${r.id}`, r.year_note ?? ""]), ...worksJson.map((w) => [`w${w.id}`, w.note]), ...peopleJson.flatMap((p) => p.affiliations.map((a) => [`${p.name} in ${a.paradigm_id}`, a.note]))];
    expect(shown.filter(([, t]) => /\bthe bar\b|target start|in-lifetime/i.test(t!)).map(([id]) => id)).toEqual([]);
  });
  test("every title marked in prose is well formed", () => {
    const texts = [...Object.entries(descriptions).flatMap(([id, d]) => [[`p${id}`, d.summary], [`p${id}`, d.description]]), ...relationshipsJson.map((r) => [`r${r.id}`, r.year_note ?? ""]), ...worksJson.map((w) => [`w${w.id}`, w.note]), ...peopleJson.flatMap((p) => p.affiliations.map((a) => [`${p.name} in ${a.paradigm_id}`, a.note])), ...peopleJson.flatMap((p) => ("bio" in p && p.bio ? [[p.name, p.bio]] : []))];
    // Well-formed marks open and close on a non-space; anything left over is malformed
    expect(texts.filter(([, t]) => t!.replace(/\*[^*\s](?:[^*]*[^*\s])?\*/g, "").includes("*")).map(([id]) => id)).toEqual([]);
  });
});

describe("biographies", () => {
  const bios = peopleJson.flatMap((p) => ("bio" in p && p.bio ? [[p.name, p.bio] as const] : []));
  // (a sentence ends at a full stop that follows more than an initial)
  test("are two or three sentences of at most 80 words", () => {
    expect(bios.filter(([, b]) => b.split(/\s+/).length > 80 || (b.match(/(?<!\b[A-Z])[.!?](?=\s+[A-Z“*]|$)/g) ?? []).length > 3).map(([n]) => n)).toEqual([]);
  });
  test("use no em dash, straight quotes or promotional words", () => {
    expect(bios.filter(([, b]) => /—|"|\b(pioneering|visionary|groundbreaking|renowned|legendary)\b/i.test(b)).map(([n]) => n)).toEqual([]);
  });
  test("each has a page to read more on", () => {
    expect(peopleJson.filter((p) => "bio" in p && p.bio && !("more" in p && p.more)).map((p) => p.name)).toEqual([]);
  });
});

describe("descriptions", () => {
  const texts = descriptions as Record<string, { summary?: string; description?: string }>;
  const ids = loadModel().paradigms.map((p) => String(p.id));
  test("every paradigm has a summary and a description", () => {
    expect(ids.filter((id) => !texts[id]?.summary?.trim() || !texts[id]?.description?.trim())).toEqual([]);
  });
  test("no entry is left over from a paradigm the data no longer has", () => {
    expect(Object.keys(texts).filter((id) => !ids.includes(id))).toEqual([]);
  });
});

describe("Wikipedia links", () => {
  const articles = wikipedia as Record<string, string | null>;
  const model = loadModel();
  const names = new Set([...model.people.map((p) => p.name), ...model.paradigms.flatMap((p) => p.keyConcepts)]);
  test("every person and idea has a reviewed entry, a title or null", () => {
    expect([...names].filter((n) => !(n in articles))).toEqual([]);
  });
  test("no entry is left over from a name the data no longer has", () => {
    expect(Object.keys(articles).filter((n) => !names.has(n))).toEqual([]);
  });
  test("titles are written with spaces, as Wikipedia shows them", () => {
    expect(Object.values(articles).filter((t) => t !== null && (t.includes("_") || !t.trim()))).toEqual([]);
  });
});

describe("buildModel", () => {
  test("links relationships to paradigm objects and derives fields", () => {
    const model = buildModel({
      paradigms: [paradigm(), paradigm({ id: 2, name: "Ongoing", start_year: 1960, end_year: null, peak_start: 1970, peak_end: 1980 })],
      relationships: [relationship()],
    });
    const [a, b] = model.paradigms;
    expect(a!.endYear).toBe(1980);
    expect(a!.ongoing).toBe(false);
    expect(b!.endYear).toBe(CONFIG.years.ongoing);
    expect(b!.ongoing).toBe(true);
    expect(a!.kind).toBe("programme");
    expect(model.relationships[0]!.source).toBe(a);
    expect(model.relationships[0]!.target).toBe(b);
  });

  test("accepts an influence year before the target began, and keeps it", () => {
    const model = buildModel({
      paradigms: [paradigm(), paradigm({ id: 2, name: "Target", start_year: 1960, peak_start: 1960 })],
      relationships: [relationship({ year: 1950 })],
    });
    expect(model.relationships[0]!.year).toBe(1950);
  });

  test("accepts a Critique relationship between the new categories", () => {
    const model = buildModel({
      paradigms: [paradigm({ category: "Mind & Cognition" }), paradigm({ id: 2, name: "Relational", category: "Symbiosis & Relational Ontologies", start_year: 1945, end_year: null })],
      relationships: [relationship({ type: "Critique", year: 1960 })],
    });
    expect(model.relationships[0]!.type).toBe("Critique");
  });

  test.each([
    ["unknown category", { paradigms: [paradigm({ category: "Alchemy" })], relationships: [] }, /Invalid option/],
    ["start after end", { paradigms: [paradigm({ start_year: 1990 })], relationships: [] }, /start_year is after end_year/],
    ["peak outside years", { paradigms: [paradigm({ peak_end: 1990 })], relationships: [] }, /peak period lies outside/],
    ["significance out of range", { paradigms: [paradigm({ peak_significance: 11 })], relationships: [] }, /peak_significance/],
    ["peak start after peak end", { paradigms: [paradigm({ peak_start: 1965, peak_end: 1960 })], relationships: [] }, /peak_start is after peak_end/],
    ["year outside the axis", { paradigms: [paradigm({ start_year: 1700, peak_start: 1700 })], relationships: [] }, /start_year/],
    ["duplicate paradigm id", { paradigms: [paradigm(), paradigm()], relationships: [] }, /duplicate paradigm id 1/],
    [
      "duplicate relationship id",
      { paradigms: [paradigm(), paradigm({ id: 2 }), paradigm({ id: 3 })], relationships: [relationship(), relationship({ target_id: 3 })] },
      /duplicate relationship id 1/,
    ],
    ["unknown relationship target", { paradigms: [paradigm()], relationships: [relationship({ target_id: 99 })] }, /unknown paradigm 99/],
    ["self link", { paradigms: [paradigm()], relationships: [relationship({ target_id: 1 })] }, /source and target are the same/],
    ["influence year after the target ended", { paradigms: [paradigm(), paradigm({ id: 2, name: "Target" })], relationships: [relationship({ year: 1990 })] }, /year 1990 lies after Target ended \(1980\)/],
    [
      "influence year before the source began",
      { paradigms: [paradigm({ start_year: 1950, peak_start: 1950 }), paradigm({ id: 2, name: "Target" })], relationships: [relationship({ year: 1945 })] },
      /year 1945 lies before Cybernetics began \(1950\)/,
    ],
    [
      "a pair that runs both ways with a critique",
      { paradigms: [paradigm(), paradigm({ id: 2 })], relationships: [relationship(), relationship({ id: 2, source_id: 2, target_id: 1, type: "Critique" })] },
      /run both ways and one is a critique/,
    ],
    ["unknown relationship type", { paradigms: [paradigm(), paradigm({ id: 2 })], relationships: [relationship({ type: "Rivalry" })] }, /type/],
    ["unknown kind", { paradigms: [paradigm({ kind: "school" })], relationships: [] }, /kind/],
    [
      "duplicate pair",
      { paradigms: [paradigm(), paradigm({ id: 2 })], relationships: [relationship(), relationship({ id: 2 })] },
      /duplicates 1->2/,
    ],
  ])("rejects %s", (_label, raw, message) => {
    expect(() => buildModel(raw)).toThrow(message);
  });
});

const person = (over: Record<string, unknown> = {}) => ({ name: "Norbert Wiener", affiliations: [{ paradigm_id: 1, key: true, note: "x" }], ...over });
const work = (over: Record<string, unknown> = {}) => ({ id: 1, type: "book", title: "Cybernetics", authors: ["Norbert Wiener"], year: 1948, paradigm_id: 1, touches: [], note: "x", ...over });
const two = () => [paradigm(), paradigm({ id: 2, name: "Control Theory" })];

describe("people", () => {
  test("derive key proponents and the other people apart", () => {
    const m = buildModel({ paradigms: two(), relationships: [], people: [person({ name: "B", affiliations: [{ paradigm_id: 1, key: false, note: "x" }] }), person({ name: "A" })] });
    expect(m.paradigmMap.get(1)!.keyProponents).toEqual(["A"]);
    expect(m.paradigmMap.get(1)!.otherPeople).toEqual(["B"]);
    expect(m.people.map((p) => [p.id, p.name, p.affiliations[0]!.paradigm.id])).toEqual([[0, "B", 1], [1, "A", 1]]);
  });
  test("order key people by rank", () => {
    const m = buildModel({ paradigms: two(), relationships: [], people: [person({ name: "A", affiliations: [{ paradigm_id: 1, key: true, rank: 2, note: "x" }] }), person({ name: "B", affiliations: [{ paradigm_id: 1, key: true, rank: 1, note: "x" }] })] });
    expect(m.paradigmMap.get(1)!.keyProponents).toEqual(["B", "A"]);
  });
  test("give each person a slug for links", () => {
    const m = buildModel({ paradigms: two(), relationships: [], people: [person({ name: "Réka Albert" }), person({ name: "W. Ross Ashby" })] });
    expect(m.people.map((p) => p.slug)).toEqual(["reka-albert", "w-ross-ashby"]);
  });
  test("reject two names with one slug", () => {
    expect(() => buildModel({ paradigms: two(), relationships: [], people: [person({ name: "Ann Lee" }), person({ name: "Ann-Lee" })] })).toThrow(/same link/);
  });
  test("reject an unknown paradigm", () => {
    expect(() => buildModel({ paradigms: two(), relationships: [], people: [person({ affiliations: [{ paradigm_id: 9, key: true, note: "x" }] })] })).toThrow(/unknown paradigm 9/);
  });
  test("reject a duplicate name and a repeated affiliation", () => {
    expect(() => buildModel({ paradigms: two(), relationships: [], people: [person(), person()] })).toThrow(/duplicate person/);
    const twice = [{ paradigm_id: 1, key: true, note: "x" }, { paradigm_id: 1, key: false, note: "y" }];
    expect(() => buildModel({ paradigms: two(), relationships: [], people: [person({ affiliations: twice })] })).toThrow(/twice/);
  });
  test("bundled: every paradigm has a key person", () => {
    const m = loadModel();
    expect(m.paradigms.filter((p) => !m.people.some((q) => q.affiliations.some((a) => a.key && a.paradigm === p))).map((p) => p.name)).toEqual([]);
  });
});

describe("works", () => {
  const withWorks = (works: unknown[]) => buildModel({ paradigms: two(), relationships: [], works, people: [person()] });
  test("link anchor and touches", () => {
    const w = withWorks([work({ touches: [2] })]).works[0]!;
    expect([w.anchor.id, w.touches.map((t) => t.id)]).toEqual([1, [2]]);
  });
  test("accept software as a work type", () => {
    expect(withWorks([work({ type: "software", title: "NetLogo", short: "NetLogo" })]).works[0]!.type).toBe("software");
  });
  test("reject a year outside the anchor", () => expect(() => withWorks([work({ year: 1990 })])).toThrow(/outside Cybernetics/));
  test("reject an unknown touched paradigm", () => expect(() => withWorks([work({ touches: [7] })])).toThrow(/unknown paradigm 7/));
  test("reject touching a paradigm the work predates or outlives", () => {
    // Paradigm 2 runs 1940-1980 in the fixture; a 1948 work may touch it, a 1990 one not
    const three = [...two(), paradigm({ id: 3, name: "Later", start_year: 1960, end_year: 1990, peak_start: 1965, peak_end: 1970 })];
    const build = (w: object) => buildModel({ paradigms: three, relationships: [], works: [w], people: [person()] });
    expect(() => build(work({ touches: [3] }))).toThrow(/lies outside Later/);
    expect(build(work({ touches: [2] })).works[0]!.touches.map((t) => t.id)).toEqual([2]);
  });
  test("let an event touch a paradigm its span reaches", () => {
    const three = [...two(), paradigm({ id: 3, name: "Later", start_year: 1960, end_year: 1990, peak_start: 1965, peak_end: 1970 })];
    const w = buildModel({ paradigms: three, relationships: [], works: [work({ type: "event", short: "Host: event", year: 1950, end_year: 1965, touches: [3] })], people: [person()] }).works[0]!;
    expect(w.touches.map((t) => t.id)).toEqual([3]);
  });
  test("reject the anchor among touches", () => expect(() => withWorks([work({ touches: [1] })])).toThrow(/anchor/));
  test("reject end_year on a paper, and one before year", () => {
    expect(() => withWorks([work({ type: "paper", end_year: 1950 })])).toThrow(/only events/);
    expect(() => withWorks([work({ type: "event", short: "E", end_year: 1945 })])).toThrow(/before/);
  });
  test("require a label for an event or software, and none for a paper or book", () => {
    expect(() => withWorks([work({ type: "event", short: undefined })])).toThrow(/needs a label/);
    expect(() => withWorks([work({ type: "paper", short: "Cybernetics" })])).toThrow(/named by its authors/);
    expect(withWorks([work({ short: undefined })]).works[0]!.short).toBe("");
  });
  test("reject a duplicate id and a short label over 28 characters", () => {
    expect(() => withWorks([work({ short: undefined }), work({ short: undefined })])).toThrow(/duplicate work id/);
    expect(() => withWorks([work({ type: "event", short: "x".repeat(29) })])).toThrow();
  });
});

test("the families are in the order of their programmes' earliest start", () => {
  const programmes = loadModel().paradigms.filter((p) => p.kind === "programme");
  const first = (c: string) => Math.min(...programmes.filter((p) => p.category === c).map((p) => p.startYear));
  expect([...CATEGORIES]).toEqual([...CATEGORIES].sort((a, b) => first(a) - first(b)));
});
