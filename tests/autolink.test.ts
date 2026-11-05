import { describe, expect, test } from "vitest";
import { autolink, linkIndex, linksIn, plainOf, shortName } from "../src/lib/autolink";
import { loadModel } from "../src/lib/model";
import { loadProse } from "../src/lib/prose";
import { buildViewData } from "../src/lib/view/data";

const index = linkIndex(
  [
    { id: 1, name: "Cybernetics" },
    { id: 13, name: "Second-order Cybernetics" },
    { id: 17, name: "Dissipative Structures & Synergetics", aliases: ["synergetics"] },
    { id: 20, name: "Dynamical Systems" },
    { id: 63, name: "Ecological Economics" },
  ],
  [
    { name: "Norbert Wiener", slug: "norbert-wiener" },
    { name: "Gregory Bateson", slug: "gregory-bateson" },
    { name: "J. Doyne Farmer", slug: "j-doyne-farmer", paradigms: [20] },
    { name: "J. Kevin O'Regan", slug: "j-kevin-oregan", paradigms: [1] },
    { name: "David L. Harvey", slug: "david-l-harvey", paradigms: [63] },
    { name: "David M. Harvey", slug: "david-m-harvey", paradigms: [63] },
  ],
);
const link = (text: string, ...self: string[]) => autolink(text, index, new Set(self));
const about = (text: string, ...paradigms: number[]) => autolink(text, index, new Set(), new Set(paradigms));

describe("autolink", () => {
  test("links a person by full name and a paradigm in any case, the first mention only", () => {
    expect(link("Norbert Wiener named cybernetics; Wiener and Cybernetics again.")).toBe("[[q-norbert-wiener|Norbert Wiener]] named [[p1|cybernetics]]; Wiener and Cybernetics again.");
  });
  test("prefers the longest name, and links an alias as its paradigm", () => {
    expect(link("into second-order cybernetics and Haken's synergetics")).toBe("into [[p13|second-order cybernetics]] and Haken's [[p17|synergetics]]");
  });
  test("leaves titles, quoted titles, the text's own subject and a person's name in the wrong case alone", () => {
    expect(link("*Cybernetics* (1948) and “Ritual, sanctity, and cybernetics”")).toBe("*Cybernetics* (1948) and “Ritual, sanctity, and cybernetics”");
    expect(link("cybernetics and norbert wiener", "p1")).toBe("cybernetics and norbert wiener");
  });
  test("leaves a paradigm's name inside a proper name alone", () => {
    expect(link("the Dynamical Systems Collective at Santa Cruz")).toBe("the Dynamical Systems Collective at Santa Cruz");
    expect(link("director of the Beijer Institute of Ecological Economics")).toBe("director of the Beijer Institute of Ecological Economics");
    expect(link("Hinton & Sejnowski 1985, Ecological Economics 9:147")).toBe("Hinton & Sejnowski 1985, Ecological Economics 9:147");
    expect(link("Snowden drew on Gregory Bateson for Cybernetics.")).toBe("Snowden drew on [[q-gregory-bateson|Gregory Bateson]] for [[p1|Cybernetics]].");
  });
  test("follows the writer's marks: a forced link, a stopped one, and a target that names nothing", () => {
    expect(link("[[Dynamical Systems|the dynamics]] and [[!cybernetics]], then cybernetics")).toBe("[[p20|the dynamics]] and cybernetics, then [[p1|cybernetics]]");
    expect(link("[[Norbert Wiener]] and [[ecological economics|its economics]]")).toBe("[[q-norbert-wiener|Norbert Wiener]] and [[p63|its economics]]");
    expect(() => link("[[Nonesuch Theory]]")).toThrow("Nonesuch Theory");
    expect(plainOf("[[Dynamical Systems|the dynamics]], [[!cybernetics]] and [[Norbert Wiener]]")).toBe("the dynamics, cybernetics and Norbert Wiener");
  });
  test("links a person's name without its initials only in a text about their paradigms, and no short form two people share", () => {
    expect(shortName("J. Doyne Farmer")).toBe("Doyne Farmer");
    expect(shortName("Plamen Ch. Ivanov")).toBe("Plamen Ivanov");
    expect(shortName("Norbert Wiener")).toBe("Norbert Wiener");
    expect(about("Doyne Farmer and J. Doyne Farmer", 20)).toBe("[[q-j-doyne-farmer|Doyne Farmer]] and J. Doyne Farmer");
    expect(about("Doyne Farmer and J. Doyne Farmer", 1)).toBe("Doyne Farmer and [[q-j-doyne-farmer|J. Doyne Farmer]]");
    expect(about("David Harvey", 63)).toBe("David Harvey");
  });
  test("counts a straight and a curly apostrophe as one", () => {
    expect(link("J. Kevin O’Regan")).toBe("[[q-j-kevin-oregan|J. Kevin O’Regan]]");
    expect(link("[[J. Kevin O’Regan|O’Regan]]")).toBe("[[q-j-kevin-oregan|O’Regan]]");
  });
  test("refuses a link that cannot show: in a title, or set in italics", () => {
    expect(() => link("*A [[Cybernetics]] book*")).toThrow("inside a title");
    expect(() => link("[[Cybernetics|*Cybernetics*]]")).toThrow("italics");
  });
  test("refuses an alias that names two paradigms", () => {
    expect(() => linkIndex([{ id: 1, name: "A" }, { id: 2, name: "B", aliases: ["a"] }], [])).toThrow("two paradigms");
  });
});

describe("the dataset's links", () => {
  const data = buildViewData();
  const model = loadModel();
  const name = new Map<string, string>([...model.paradigms.map((p) => [`p${p.id}`, p.name] as const), ...model.people.map((q) => [`q-${q.slug}`, q.name] as const)]);
  const texts: [string, string][] = [
    ...data.paradigms.map((p) => [`description of ${p.name}`, p.description] as [string, string]),
    ...data.people.flatMap((q) => [...(q.bio ? [[`biography of ${q.name}`, q.bio] as [string, string]] : []), ...q.affiliations.map((a) => [`note on ${q.name} in ${name.get(`p${a.paradigmId}`)}`, a.note] as [string, string])]),
    ...data.relationships.flatMap((r) => (r.yearNote ? [[`note on influence ${r.id}`, r.yearNote] as [string, string]] : [])),
  ];
  test("name only people and paradigms the map has", () => {
    for (const [, t] of texts) for (const l of linksIn(t)) expect(name.has(l.token), l.token).toBe(true);
  });
  test("leave every text as written once the marks are gone", () => {
    const { descriptions, bios } = loadProse();
    const unlinked = (t: string) => t.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1");
    for (const p of data.paradigms) expect(unlinked(p.description)).toBe(plainOf(descriptions.get(p.id)?.description ?? ""));
    for (const q of data.people) {
      const m = model.people.find((r) => r.name === q.name)!;
      if (q.bio) expect(unlinked(q.bio)).toBe(plainOf(bios.get(q.name)!.bio));
      q.affiliations.forEach((a, i) => expect(unlinked(a.note)).toBe(plainOf(m.affiliations[i]!.note)));
    }
    for (const r of data.relationships) if (r.yearNote) expect(unlinked(r.yearNote)).toBe(plainOf(model.relationships.find((s) => s.id === r.id)!.yearNote!));
  });
  // Every link with the words before it, so a new or a wrong one shows in review; accept a change with `vitest -u`
  test("are the ones reviewed", async () => {
    const rows = texts.flatMap(([where, t]) =>
      [...t.matchAll(/\[\[([pq][^|\]]*)\|([^\]]+)\]\]/g)].map((m) => `${where}: …${plainOf(t.slice(0, m.index)).slice(-40).replace(/^\S*\s/, "")}[${m[2]}] → ${name.get(m[1]!)}`),
    );
    expect(rows.length).toBeGreaterThan(500);
    await expect(rows.join("\n") + "\n").toMatchFileSnapshot("__snapshots__/autolinks.txt");
  });
});
