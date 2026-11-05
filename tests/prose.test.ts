import { readdirSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { plainOf } from "../src/lib/autolink";
import { buildModel, loadModel } from "../src/lib/model";
import { buildProse, loadProse, typeset } from "../src/lib/prose";

const model = loadModel();
const { descriptions, bios } = loadProse();
// straight quotes, an em dash, a backslash escape (which smartypants turns into an entity), and
// Markdown the panel does not draw (it draws *emphasis* alone)
const OFF_STYLE = /["'—`\\]|&#|\]\(|(^|\s)_\S|^\s*(#|>|[-+*] |\d+\. |-{3,}\s*$|={3,}\s*$)/m;

test("the prose folders hold only Markdown files", () => {
  expect(["paradigms", "people"].flatMap((d) => readdirSync(`src/data/${d}`).filter((f) => !f.endsWith(".md")).map((f) => `${d}/${f}`))).toEqual([]);
});

describe("descriptions", () => {
  test("every paradigm has a summary and a description", () => {
    expect(model.paradigms.filter((p) => !descriptions.get(p.id)?.summary || !descriptions.get(p.id)?.description).map((p) => p.name)).toEqual([]);
  });
  test("are at most 170 words, with a summary of at most 27", () => {
    expect([...descriptions].filter(([, d]) => plainOf(d.description).split(/\s+/).length > 170 || d.summary.split(/\s+/).length > 27).map(([id]) => model.paradigmMap.get(id)!.name)).toEqual([]);
  });
  test("keep no straight quote once typeset, no em dash and no Markdown beyond *emphasis*", () => {
    const texts = [...descriptions].flatMap(([id, d]) => [[model.paradigmMap.get(id)!.name, d.summary], [model.paradigmMap.get(id)!.name, d.description]] as const);
    expect(texts.filter(([, t]) => OFF_STYLE.test(t)).map(([name]) => name)).toEqual([]);
  });
});

describe("biographies", () => {
  const all = [...bios].map(([name, b]) => [name, b.bio] as const);
  // (a sentence ends at a full stop that follows more than an initial)
  test("are two or three sentences of at most 80 words", () => {
    expect(all.filter(([, b]) => plainOf(b).split(/\s+/).length > 80 || (b.match(/(?<!\b[A-Z])[.!?](?=\s+[A-Z“*]|$)/g) ?? []).length > 3).map(([n]) => n)).toEqual([]);
  });
  test("keep no straight quote once typeset, no em dash, no Markdown beyond *emphasis* and no promotional words", () => {
    expect(all.filter(([, b]) => OFF_STYLE.test(b) || /\b(pioneering|visionary|groundbreaking|renowned|legendary)\b/i.test(b)).map(([n]) => n)).toEqual([]);
  });
  test("are given to everyone who worked in three or more paradigms", () => {
    expect(model.people.filter((p) => p.affiliations.length >= 3 && !bios.has(p.name)).map((p) => p.name)).toEqual([]);
  });
});

describe("typeset", () => {
  test.each([
    ["Wiener's *Cybernetics* (1948)", "Wiener’s *Cybernetics* (1948)"],
    ["*Cybernetics*'s reach, in the '90s", "*Cybernetics*’s reach, in the ’90s"],
    ['*"Order"* and \'*Order*\'', "*“Order”* and ‘*Order*’"],
    ['("Behavior, Purpose and Teleology")', "(“Behavior, Purpose and Teleology”)"],
    ["cells - clocks - that, 1946--1953...", "cells – clocks – that, 1946–1953…"],
    ["already “curly”, 1998-2004", "already “curly”, 1998-2004"],
    ["the '50s to the '70s, Beer's '72 book", "the ’50s to the ’70s, Beer’s ’72 book"],
    ["x–'y' and x—\"y\"", "x–‘y’ and x—“y”"],
    ['p < 0.05 "and" q > 1, a <em>', "p < 0.05 “and” q > 1, a <em>"],
  ])("%s", (raw, set) => expect(typeset(raw)).toBe(set));
  test("is applied to summaries, descriptions and biographies as they are read", () => {
    const p = buildProse(buildModel({ paradigms: [{ id: 1, name: "F", category: "Complex Systems", start_year: 1950, end_year: 1980, peak_start: 1960, peak_end: 1970, peak_significance: 5 }], relationships: [], people: [{ name: "Ann Lee", affiliations: [{ paradigm_id: 1, key: true, note: "x" }] }] }),
      { "x/f.md": "---\nid: 1\nsummary: Ashby's law.\n---\n\nThe \"law\" - stated.\n" },
      { "x/ann-lee.md": "---\nname: Ann Lee\nmore:\n  label: W\n  url: https://example.org/\nsources:\n  - s\n---\n\nLee's work...\n" });
    expect(p.descriptions.get(1)).toEqual({ summary: "Ashby’s law.", description: "The “law” – stated.", aliases: [] });
    expect(p.bios.get("Ann Lee")!.bio).toBe("Lee’s work…");
  });
});

describe("buildProse", () => {
  const small = buildModel({
    paradigms: [{ id: 1, name: "Réka’s Field", category: "Complex Systems", start_year: 1950, end_year: 1980, peak_start: 1960, peak_end: 1970, peak_significance: 5 }],
    relationships: [],
    people: [{ name: "Ann Lee", affiliations: [{ paradigm_id: 1, key: true, note: "x" }] }],
  });
  const paradigm = (body = "First line\nsecond line.\n\nNext paragraph.", header = "id: 1\nsummary: A field.") => `---\n${header}\n---\n\n${body}\n`;
  const more = "more:\n  label: Wikipedia\n  url: https://en.wikipedia.org/wiki/Ann_Lee\nsources:\n  - https://en.wikipedia.org/wiki/Ann_Lee";
  const person = (body = "Ann Lee was.", header = `name: Ann Lee\n${more}`) => `---\n${header}\n---\n\n${body}\n`;
  const build = (paradigms: Record<string, string>, people: Record<string, string> = {}) => () => buildProse(small, paradigms, people);

  test("reads the header, folds a paragraph's lines and keeps paragraphs apart", () => {
    const p = buildProse(small, { "x/reka-s-field.md": paradigm() }, { "x/ann-lee.md": person() });
    expect(p.descriptions.get(1)).toEqual({ summary: "A field.", description: "First line second line.\n\nNext paragraph.", aliases: [] });
    expect(p.bios.get("Ann Lee")).toEqual({ bio: "Ann Lee was.", more: { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Ann_Lee" } });
  });
  test("a file is named after its record", () => {
    expect(build({ "x/cybernetics.md": paradigm() })).toThrow(/x\/cybernetics\.md: the file for Réka’s Field is named reka-s-field\.md/);
    expect(build({}, { "x/lee.md": person() })).toThrow(/named ann-lee\.md/);
  });
  test("a header names a record the data has", () => {
    expect(build({ "x/reka-s-field.md": paradigm(undefined, "id: 9\nsummary: A field.") })).toThrow(/no paradigm has id 9/);
    expect(build({}, { "x/bo.md": person(undefined, `name: Bo\n${more}`) })).toThrow(/no person in people\.json is named Bo/);
  });
  test("a malformed or incomplete header fails with its file", () => {
    expect(build({ "x/reka-s-field.md": "No header.\n" })).toThrow(/x\/reka-s-field\.md: it does not open with a header/);
    expect(build({ "x/reka-s-field.md": paradigm(undefined, "id: 1\nsummary: Two: colons: here") })).toThrow(/x\/reka-s-field\.md/);
    expect(build({ "x/reka-s-field.md": paradigm(undefined, "id: 1\nsumary: A field.") })).toThrow(/x\/reka-s-field\.md/);
    expect(build({}, { "x/ann-lee.md": person(undefined, "name: Ann Lee") })).toThrow(/x\/ann-lee\.md/);
    expect(build({}, { "x/ann-lee.md": person(undefined, `name: Ann Lee\n${more.split("\nsources")[0]}`) })).toThrow(/x\/ann-lee\.md/);
  });
  test("a ` #` in the header, which YAML reads as a comment, fails; quoted it is text", () => {
    expect(build({ "x/reka-s-field.md": paradigm(undefined, "id: 1\nsummary: Order from noise, view #2.") })).toThrow(/x\/reka-s-field\.md: the header holds a comment/);
    expect(buildProse(small, { "x/reka-s-field.md": paradigm(undefined, 'id: 1\nsummary: "Order from noise, view #2."') }, {}).descriptions.get(1)!.summary).toBe("Order from noise, view #2.");
  });
  test("a byte-order mark, spaces after a fence and old line endings are read", () => {
    const text = "\uFEFF--- \r\nid: 1\r\nsummary: A field.\r\n---  \r\n\r\nOne.\r\n";
    expect(buildProse(small, { "x/reka-s-field.md": text }, {}).descriptions.get(1)).toEqual({ summary: "A field.", description: "One.", aliases: [] });
    expect(buildProse(small, { "x/reka-s-field.md": text.replace(/\r\n/g, "\r") }, {}).descriptions.get(1)!.description).toBe("One.");
  });
  test("a biography is one paragraph", () => {
    expect(build({}, { "x/ann-lee.md": person("One.\n\nTwo.") })).toThrow(/one paragraph, not 2/);
  });
});
