import { existsSync, readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { fillValues, methodText, methodValues, renderMethod, webpSize } from "../src/lib/method";
import { loadModel } from "../src/lib/model";

// The method page's figures for the early tail and the small programmes, from the bibliometric files, read
// in the page's rendered text
const read = (path: string) => JSON.parse(readFileSync(path, "utf8"));
const page = await renderMethod("");
const method = await methodText();
const programmes = loadModel().paradigms.filter((p) => p.kind === "programme");
const start = new Map(programmes.map((p) => [String(p.id), p.startYear]));
const name = new Map(programmes.map((p) => [String(p.id), p.name.split(" & ")[0]!]));
const series = read("WORK/importance/biblio/series.json") as { years: [number, number]; programmes: Record<string, { P_all: (number | null)[] }> };
// the early tails of the current programmes; a paradigm measured as a programme and since made a discipline keeps its record
const early = Object.fromEntries(
  Object.entries(read("WORK/importance/biblio/early.json").programmes as Record<string, { start: number; window_end: number; works: Record<string, { id: string; year: number }[]> }>).filter(([id]) => start.has(id)),
);
const excluded = read("WORK/importance/biblio/exclusions.json").programmes as Record<string, { works: { id: string; year: number; verdict: string; matched: boolean }[] }>;
const words = ["none", "one", "two", "three", "four", "five", "six"];
// matched works of programme id over [from, to), net of the exclusions
const matched = (id: string, from: number, to: number) => {
  let n = 0;
  for (let y = from; y < to; y++) n += series.programmes[id]!.P_all[y - series.years[0]] ?? 0;
  return n;
};

describe("the method page's early-tail figures", () => {
  test("judged a programme's first ten years from its start or an earlier one, never a later one", () => {
    for (const [id, p] of Object.entries(early)) expect(p.start).toBeLessThanOrEqual(start.get(id)!);
  });
  test("claim no programme whose judged years run beyond its first ten, since none does", () => {
    const longer = Object.entries(early).filter(([, p]) => p.window_end > p.start + 9);
    expect(longer.map(([id, p]) => [name.get(id), p.window_end])).toEqual([]);
    expect(method).not.toContain("judged years run on to");
  });
  test("count the matches before each programme's start from 1925: judged, excluded and kept", () => {
    let offTopic = 0, precursors = 0, kept = 0, unjudged = 0;
    for (const [id, from] of start) {
      if (from <= series.years[0]) continue;
      const before = (w: { year: number }) => w.year >= series.years[0] && w.year < from;
      const out = (excluded[id]?.works ?? []).filter((w) => w.matched && before(w));
      offTopic += out.filter((w) => w.verdict === "off-topic").length;
      precursors += out.filter((w) => w.verdict === "precursor").length;
      const ids = new Set((excluded[id]?.works ?? []).map((w) => w.id));
      // judged in the early-tail pass or listed afresh (exclusions/<id>.list.json) and not excluded: kept in the
      // counts; the matches left over are unjudged
      const judged = new Set(Object.values(early[id]?.works ?? {}).flat().filter(before).map((w) => w.id));
      const list = `WORK/importance/biblio/exclusions/${id}.list.json`;
      // a work listed only because it cites the canon (`matched: false`) is no match, kept or not
      if (existsSync(list)) for (const w of read(list).works as { id: string; year: number; matched?: boolean }[]) if (before(w) && w.matched !== false) judged.add(w.id);
      const keep = [...judged].filter((w) => !ids.has(w)).length;
      kept += keep;
      unjudged += matched(id, series.years[0], from) - keep;
    }
    expect(method).toContain(
      `All but ${words[unjudged]} matches before a programme’s start, from ${series.years[0]} on, are judged. Of these ${offTopic + precursors + kept} works, ${offTopic} are false matches and ${precursors} precursors`,
    );
    expect(method).toContain(`The other ${kept} are the programme’s own work or applications, and stay in.`);
  });
});

describe("the method page's generativity", () => {
  test("counts the programmes whose canon years give more than half of generativity at its highest value", () => {
    const index = read("WORK/importance/composite/index.json") as { years: [number, number]; last: number; programmes: Record<string, { G: (number | null)[]; Gc: number[] }> };
    const n = index.last - index.years[0] + 1;
    // the canon term as composite.py adds it to G (0.3 of the scaled canon years), smoothed as G is, over ±4 years
    const smooth = (xs: number[]) =>
      xs.map((_, i) => {
        let num = 0, den = 0;
        for (let k = -4; k <= 4; k++) if (i + k >= 0 && i + k < xs.length) (num += (5 - Math.abs(k)) * xs[i + k]!), (den += 5 - Math.abs(k));
        return num / den;
      });
    const canonLed = Object.values(index.programmes).filter((p) => {
      const G = p.G.slice(0, n).map((g) => g ?? 0);
      const peak = G.indexOf(Math.max(...G));
      return smooth(p.Gc.slice(0, n).map((c) => 0.3 * c))[peak]! / G[peak]! > 0.5;
    }).length;
    expect(Object.keys(index.programmes)).toHaveLength(programmes.length);
    expect(method).toContain(`For ${canonLed} of the ${programmes.length} programmes, the canon years give more than half of generativity at its highest value.`);
  });
});

describe("the method page's small programmes", () => {
  test("are the three with the fewest matched works since their start, with their range", () => {
    const last = read("WORK/importance/composite/index.json").last as number;
    const counts = [...start].map(([id, from]) => ({ id, n: matched(id, from, last + 1) })).sort((a, b) => a.n - b.n).slice(0, 3);
    const names = counts.map((c) => name.get(c.id)!);
    expect(method).toContain(
      `Small programmes – ${names[0]}, ${names[1]} and ${names[2]}, with ${counts[0]!.n} to ${counts[2]!.n} matched works each since their start – are measured noisily`,
    );
  });
});

describe("the method page's dating ranges", () => {
  test("count the programmes whose emergence or peak one canon work moves by three years or more", () => {
    const index = read("WORK/importance/composite/index.json") as { programmes: Record<string, { derived: { lifecycle: { dating: Record<string, { drivers?: unknown[] }> } } }> };
    const moved = Object.values(index.programmes).filter((p) => ["emergence", "peak_start", "peak_end"].some((k) => (p.derived.lifecycle.dating[k]?.drivers ?? []).length > 0)).length;
    expect(method).toContain(`peak by three years or more for ${moved} of the ${programmes.length} programmes`);
  });
});

describe("the method page's people figures", () => {
  // WORK/people/patterns.py reads the same entries and relationships in Python
  const pass = read("WORK/people/patterns.json") as { entries: Record<string, { source: string }[]>; pairs: { a: number; b: number; carry: unknown[]; influence: unknown[]; reverse_influence: unknown[] }[] };
  const family = new Map(loadModel().paradigms.map((p) => [p.id, p.category]));
  const carried = pass.pairs.filter((x) => x.carry.length);
  const bare = carried.filter((x) => !x.influence.length && !x.reverse_influence.length);
  const across = (xs: typeof carried) => xs.filter((x) => family.get(x.a) !== family.get(x.b)).length;
  test("count the entry years, the moves and the pairs they carry as the pass does", () => {
    const entries = Object.values(pass.entries).flat();
    const v = methodValues();
    expect([v.peopleEntries, v.peopleMeasured]).toEqual([entries.length, entries.filter((e) => e.source === "measured").length]);
    expect([v.peopleMoves, v.peopleCarried, v.peopleBare]).toEqual([carried.reduce((n, x) => n + x.carry.length, 0), carried.length, bare.length]);
    expect([v.peopleAcross, v.peopleBareAcross]).toEqual([across(carried), across(bare)]);
    const influenced = carried.filter((x) => !bare.includes(x));
    expect([v.peopleInfluenced, v.peopleInfluencedAcross]).toEqual([influenced.length, across(influenced)]);
  });
  test("state them in the text", () => {
    const v = methodValues();
    expect(method).toContain(`Of the ${v.peopleEntries} entry years, ${v.peopleMeasured} come from works`);
    expect(method).toContain(`The moves join ${v.peopleCarried} pairs of paradigms`);
    expect(method).toContain(`${v.peopleAcross} of the ${v.peopleCarried} join two families. Of those ${v.peopleBare}, ${v.peopleBareAcross} join two families; of the ${v.peopleInfluenced} that follow or run against an influence, ${v.peopleInfluencedAcross} do.`);
    expect(method).toContain("mostly join two families, while those that run beside an influence mostly stay within one");
    // the facts behind that sentence: most bare pairs join two families, most influenced ones do not
    expect(Number(v.peopleBareAcross) / Number(v.peopleBare)).toBeGreaterThan(0.5);
    expect(Number(v.peopleInfluencedAcross) / Number(v.peopleInfluenced)).toBeLessThan(0.5);
  });
});

describe("the method page's Markdown", () => {
  const source = readFileSync("src/data/method.md", "utf8");
  const ids = [...page.html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  const md = (body: string) => renderMethod("", `---\ntitle: t\ndescription: d\n---\n\n${body}\n`);
  test("gives every section a heading of its own, which the contents list", () => {
    expect(page.sections).toHaveLength([...source.matchAll(/^## /gm)].length);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of page.sections) expect(ids).toContain(s.id);
  });
  test("links only to sections that exist", () => {
    const fragments = [...page.html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    expect(fragments.length).toBeGreaterThan(0);
    for (const f of fragments) expect(ids).toContain(f);
  });
  test("fills every figure in braces and stops on one the data lack", () => {
    expect(page.html).not.toMatch(/\{\w+\}/);
    expect(method).toContain(`The maps show ${loadModel().paradigms.length} paradigms`);
    expect(() => fillValues("{programmes} and {nonesuch}", methodValues())).toThrow("{nonesuch}");
    expect(() => fillValues("{first-year}", methodValues())).toThrow("brace");
  });
  test("lists in its header exactly the figures it can name", () => {
    const header = source.slice(0, source.indexOf("\n---", 4));
    expect([...header.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()).toEqual(Object.keys(methodValues()).sort());
  });
  test("fills a figure that opens a paragraph as text, never a numbered list", async () => {
    expect((await md("{ended}. of them")).html.trim()).toBe(`<p>${methodValues().ended}. of them</p>`);
  });
  test("stops on a slip that would render wrong", async () => {
    await expect(md("See ![alt](timeline \"Caption\") here.")).rejects.toThrow("line of its own");
    await expect(md("Term\n\n: definition")).rejects.toThrow("no blank line");
    await expect(md("Term\n:definition")).rejects.toThrow("colon and a space");
    await expect(md("A --- B")).rejects.toThrow("em dash");
    await expect(md("A { B")).rejects.toThrow("brace");
  });
  test("sets its quotes curly and uses no em dash", () => {
    expect(method).not.toMatch(/['"—]/);
  });
  test("draws each screenshot in both themes at half its pixel size", async () => {
    const shots = [...page.html.matchAll(/<img src="\/method\/([\w-]+)-(light|dark)\.webp"[^>]* width="(\d+)" height="(\d+)"/g)];
    expect(shots.length).toBe(2 * [...source.matchAll(/^!\[/gm)].length);
    for (const [, name, theme, width, height] of shots) {
      const size = webpSize(`public/method/${name}-${theme}.webp`);
      expect([Number(width), Number(height)]).toEqual([size.width / 2, size.height / 2]);
    }
    await expect(md('![alt](nonesuch "Caption")')).rejects.toThrow("nonesuch");
  });
});
