// Dataset schema, validation and the linked in-memory model.
//
// The JSON files are the source of truth for the records, and the Markdown under `src/data/paradigms/`
// and `src/data/people/` for their prose (`prose.ts`). `loadModel()` validates the JSON with zod and
// links relationships to paradigm objects, so everything downstream can rely on
// well-formed, cross-referenced data without further checks.

import { z } from "zod";
import { CONFIG, CATEGORIES, type Category } from "./config";
import paradigmsJson from "../data/paradigms.json";
import relationshipsJson from "../data/relationships.json";
import peopleJson from "../data/people.json";
import entriesJson from "../data/entries.json";
import worksJson from "../data/works.json";

export const RELATIONSHIP_TYPES = ["Foundation", "Evolution", "Application", "Synthesis", "Critique"] as const;
export type RelationshipType = (typeof RELATIONSHIP_TYPES)[number];

// A programme is a research programme with a peak and an end; a discipline is a whole
// field (statistical mechanics, control theory) the programmes drew on, which is not measured
const PARADIGM_KINDS = ["programme", "discipline"] as const;
export type ParadigmKind = (typeof PARADIGM_KINDS)[number];

const WORK_TYPES = ["paper", "book", "event", "software"] as const;
export type WorkType = (typeof WORK_TYPES)[number];

const year = z.number().int().min(CONFIG.years.first).max(CONFIG.years.ongoing);

const rawParadigmSchema = z
  .object({
    id: z.number().int().nonnegative(),
    name: z.string().min(1),
    category: z.enum(CATEGORIES),
    kind: z.enum(PARADIGM_KINDS).default("programme"),
    start_year: year,
    // why start_year departs from the measured emergence (WORK/importance/composite/dates.py); kept in the data, never shown
    start_note: z.string().min(1).optional(),
    // null means the paradigm is still active
    end_year: year.nullable(),
    // why end_year departs from the measured end (docs/data-review.md); kept in the data, never shown
    end_note: z.string().min(1).optional(),
    peak_start: year,
    peak_end: year,
    // why the peak departs from the measured peak (dates.py); kept in the data, never shown
    peak_note: z.string().min(1).optional(),
    peak_significance: z.number().min(0).max(10),
    key_concepts: z.array(z.string()).default([]),
  })
  .check((ctx) => {
    const p = ctx.value;
    const end = p.end_year ?? CONFIG.years.ongoing;
    if (p.start_year > end) ctx.issues.push({ code: "custom", input: p, message: `${p.name}: start_year is after end_year` });
    if (p.peak_start > p.peak_end) ctx.issues.push({ code: "custom", input: p, message: `${p.name}: peak_start is after peak_end` });
    if (p.peak_start < p.start_year || p.peak_end > end)
      ctx.issues.push({ code: "custom", input: p, message: `${p.name}: peak period lies outside the paradigm's years` });
  });

const rawRelationshipSchema = z
  .object({
    id: z.number().int().nonnegative(),
    source_id: z.number().int(),
    target_id: z.number().int(),
    strength: z.number().min(0).max(10),
    type: z.enum(RELATIONSHIP_TYPES),
    // Year the source's ideas took hold in the target, which may precede the target's start
    year: year.optional(),
    year_note: z.string().optional(),
  })
  .check((ctx) => {
    const r = ctx.value;
    if (r.source_id === r.target_id) ctx.issues.push({ code: "custom", input: r, message: `relationship ${r.id}: source and target are the same` });
  });

// A name as a link token and a prose file's name: "Réka Albert" -> "reka-albert"
export const slugOf = (name: string): string =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// A landmark paper, book, event or piece of software, anchored on the paradigm it is most associated with
const rawWorkSchema = z.object({
  id: z.number().int().nonnegative(),
  type: z.enum(WORK_TYPES),
  title: z.string().min(1),
  // The map label of an event (host and name) or software (its name); a paper or book is
  // named by its authors and year
  short: z.string().min(1).max(28).optional(),
  authors: z.array(z.string()).default([]),
  year,
  // Only events span years
  end_year: year.optional(),
  paradigm_id: z.number().int(),
  // The other paradigms it shaped
  touches: z.array(z.number().int()).default([]),
  note: z.string().min(1),
});

// A person and every paradigm they had a documented part in; `key` marks the names the
// panel shows first for that paradigm, in `rank` order; `key_note` says why a flag departs from the
// citation rule (WORK/people/rulings.py, tests/key-status.test.ts). A biography is in `src/data/people/`
const rawPersonSchema = z.object({
  name: z.string().min(1),
  affiliations: z.array(z.object({ paradigm_id: z.number().int(), key: z.boolean(), rank: z.number().int().positive().optional(), note: z.string().min(1), key_note: z.string().min(1).optional() })).min(1),
});

// The year a person entered a paradigm, derived by WORK/people/entries.py
const rawEntrySchema = z.object({
  person: z.string().min(1),
  paradigm_id: z.number().int(),
  year: z.number().int(),
  source: z.enum(["measured", "note"]),
});

const datasetSchema = z
  .object({
    paradigms: z.array(rawParadigmSchema),
    relationships: z.array(rawRelationshipSchema),
    works: z.array(rawWorkSchema).default([]),
    people: z.array(rawPersonSchema).default([]),
    entries: z.array(rawEntrySchema).default([]),
  })
  .check((ctx) => {
    const { paradigms, relationships, works, people, entries } = ctx.value;
    const ids = new Set<number>();
    for (const p of paradigms) {
      if (ids.has(p.id)) ctx.issues.push({ code: "custom", input: p, message: `duplicate paradigm id ${p.id}` });
      ids.add(p.id);
    }
    const byId = new Map(paradigms.map((p) => [p.id, p]));
    const relIds = new Set<number>();
    const pairs = new Set<string>();
    for (const r of relationships) {
      if (relIds.has(r.id)) ctx.issues.push({ code: "custom", input: r, message: `duplicate relationship id ${r.id}` });
      relIds.add(r.id);
      for (const ref of [r.source_id, r.target_id]) {
        if (!ids.has(ref)) ctx.issues.push({ code: "custom", input: r, message: `relationship ${r.id} references unknown paradigm ${ref}` });
      }
      const pair = `${r.source_id}->${r.target_id}`;
      if (pairs.has(pair)) ctx.issues.push({ code: "custom", input: r, message: `relationship ${r.id} duplicates ${pair}` });
      pairs.add(pair);
      // The influence year lies no earlier than the source's start and no later than the
      // target's end. It may precede the target's start, since a transmission can come before
      // the programme it shaped, and follow the source's end, since ideas outlive their programmes
      const source = byId.get(r.source_id);
      const target = byId.get(r.target_id);
      if (r.year !== undefined && source && r.year < source.start_year)
        ctx.issues.push({ code: "custom", input: r, message: `relationship ${r.id}: year ${r.year} lies before ${source.name} began (${source.start_year})` });
      const targetEnd = target?.end_year ?? CONFIG.years.ongoing;
      if (r.year !== undefined && target && r.year > targetEnd)
        ctx.issues.push({ code: "custom", input: r, message: `relationship ${r.id}: year ${r.year} lies after ${target.name} ended (${targetEnd})` });
    }
    const names = new Set<string>();
    const slugs = new Map<string, string>();
    for (const person of people) {
      if (names.has(person.name)) ctx.issues.push({ code: "custom", input: person, message: `duplicate person ${person.name}` });
      names.add(person.name);
      const slug = slugOf(person.name);
      const other = slugs.get(slug);
      if (other !== undefined && other !== person.name) ctx.issues.push({ code: "custom", input: person, message: `${person.name} and ${other} would share the same link, ${slug}` });
      slugs.set(slug, person.name);
      const seen = new Set<number>();
      for (const a of person.affiliations) {
        if (!ids.has(a.paradigm_id)) ctx.issues.push({ code: "custom", input: person, message: `${person.name} references unknown paradigm ${a.paradigm_id}` });
        if (seen.has(a.paradigm_id)) ctx.issues.push({ code: "custom", input: person, message: `${person.name} is affiliated to paradigm ${a.paradigm_id} twice` });
        seen.add(a.paradigm_id);
      }
    }
    const affiliated = new Set(people.flatMap((p) => p.affiliations.map((a) => `${p.name}|${a.paradigm_id}`)));
    const entered = new Set<string>();
    for (const e of entries) {
      const k = `${e.person}|${e.paradigm_id}`;
      if (!affiliated.has(k)) ctx.issues.push({ code: "custom", input: e, message: `entries: ${e.person} has no affiliation to paradigm ${e.paradigm_id}` });
      if (entered.has(k)) ctx.issues.push({ code: "custom", input: e, message: `entries: ${e.person} enters paradigm ${e.paradigm_id} twice` });
      entered.add(k);
    }
    const workIds = new Set<number>();
    for (const w of works) {
      if (workIds.has(w.id)) ctx.issues.push({ code: "custom", input: w, message: `duplicate work id ${w.id}` });
      workIds.add(w.id);
      for (const ref of [w.paradigm_id, ...w.touches]) {
        if (!ids.has(ref)) ctx.issues.push({ code: "custom", input: w, message: `work ${w.id} references unknown paradigm ${ref}` });
      }
      if (w.touches.includes(w.paradigm_id)) ctx.issues.push({ code: "custom", input: w, message: `work ${w.id}: its anchor is repeated in touches` });
      const labelled = w.type === "event" || w.type === "software";
      if (labelled && w.short === undefined) ctx.issues.push({ code: "custom", input: w, message: `work ${w.id}: ${w.type === "event" ? "an event" : "software"} needs a label (short)` });
      if (!labelled && w.short !== undefined) ctx.issues.push({ code: "custom", input: w, message: `work ${w.id}: a ${w.type} is named by its authors and year, so it takes no short label` });
      if (w.end_year !== undefined && w.type !== "event") ctx.issues.push({ code: "custom", input: w, message: `work ${w.id}: only events have an end_year` });
      if (w.end_year !== undefined && w.end_year < w.year) ctx.issues.push({ code: "custom", input: w, message: `work ${w.id}: end_year is before year` });
      // A work reaches another paradigm only while both exist, so its line can be vertical;
      // an event reaches it anywhere in its span
      for (const t of w.touches) {
        const p = byId.get(t);
        if (!p) continue;
        const end = p.end_year ?? CONFIG.years.ongoing;
        if ((w.end_year ?? w.year) < p.start_year || w.year > end) ctx.issues.push({ code: "custom", input: w, message: `work ${w.id}: ${w.end_year ? `${w.year}–${w.end_year}` : w.year} lies outside ${p.name} (${p.start_year}–${end}), which it touches` });
      }
      const anchor = byId.get(w.paradigm_id);
      if (anchor) {
        const end = anchor.end_year ?? CONFIG.years.ongoing;
        if (w.year < anchor.start_year || w.year > end) ctx.issues.push({ code: "custom", input: w, message: `work ${w.id}: year ${w.year} lies outside ${anchor.name} (${anchor.start_year}–${end})` });
      }
    }
    // Influences may close a loop where ideas cross-pollinated; a pair that runs both ways may
    // not include a critique
    const byPair = new Map(relationships.map((r) => [`${r.source_id}->${r.target_id}`, r]));
    for (const r of relationships) {
      const back = byPair.get(`${r.target_id}->${r.source_id}`);
      if (back && r.id < back.id && (r.type === "Critique" || back.type === "Critique"))
        ctx.issues.push({ code: "custom", input: r, message: `relationships ${r.id} and ${back.id} run both ways and one is a critique` });
    }
  });

type RawParadigm = z.infer<typeof rawParadigmSchema>;

export interface Paradigm {
  id: number;
  name: string;
  category: Category;
  kind: ParadigmKind;
  startYear: number;
  // Effective end year; CONFIG.years.ongoing when the paradigm is ongoing
  endYear: number;
  ongoing: boolean;
  peakStart: number;
  peakEnd: number;
  significance: number;
  keyProponents: string[];
  // Everyone else with a documented part in it
  otherPeople: string[];
  keyConcepts: string[];
}

export interface Relationship {
  id: number;
  source: Paradigm;
  target: Paradigm;
  strength: number;
  type: RelationshipType;
  // Year the influence took hold, when known; it may precede the target's start
  year?: number;
  yearNote?: string;
}

export interface Work {
  id: number;
  type: WorkType;
  title: string;
  // The map label of an event or software; empty for a paper or book
  short: string;
  authors: string[];
  year: number;
  endYear?: number;
  anchor: Paradigm;
  touches: Paradigm[];
  note: string;
}

interface Affiliation {
  paradigm: Paradigm;
  key: boolean;
  note: string;
  // The year the person entered the paradigm, where one was found
  entry?: { year: number; source: "measured" | "note" };
}

export interface Person {
  // Position in people.json
  id: number;
  name: string;
  // The name as a link token, stable while the name is
  slug: string;
  affiliations: Affiliation[];
}

export interface Model {
  paradigms: Paradigm[];
  relationships: Relationship[];
  paradigmMap: Map<number, Paradigm>;
  works: Work[];
  people: Person[];
}

// Validates a raw dataset and links it; throws with every issue listed if invalid
export function buildModel(raw: unknown): Model {
  const result = datasetSchema.safeParse(raw);
  if (!result.success) {
    throw new Error(`Dataset validation failed:\n${z.prettifyError(result.error)}`);
  }
  // Key people by rank, and the others in people.json order
  const key = new Map<number, { name: string; rank: number }[]>(result.data.paradigms.map((p) => [p.id, []]));
  const others = new Map<number, string[]>(result.data.paradigms.map((p) => [p.id, []]));
  for (const person of result.data.people)
    for (const a of person.affiliations) {
      if (a.key) key.get(a.paradigm_id)!.push({ name: person.name, rank: a.rank ?? Number.MAX_SAFE_INTEGER });
      else others.get(a.paradigm_id)!.push(person.name);
    }
  const paradigms = result.data.paradigms.map((p) =>
    toParadigm(
      p,
      key.get(p.id)!.sort((x, y) => x.rank - y.rank).map((e) => e.name),
      others.get(p.id)!,
    ),
  );
  const paradigmMap = new Map(paradigms.map((p) => [p.id, p]));
  const relationships = result.data.relationships.map((r) => ({
    id: r.id,
    source: paradigmMap.get(r.source_id)!,
    target: paradigmMap.get(r.target_id)!,
    strength: r.strength,
    type: r.type,
    ...(r.year !== undefined ? { year: r.year } : {}),
    ...(r.year_note !== undefined ? { yearNote: r.year_note } : {}),
  }));
  const works = result.data.works.map((w) => ({
    id: w.id,
    type: w.type,
    title: w.title,
    short: w.short ?? "",
    authors: w.authors,
    year: w.year,
    ...(w.end_year !== undefined ? { endYear: w.end_year } : {}),
    anchor: paradigmMap.get(w.paradigm_id)!,
    touches: w.touches.map((id) => paradigmMap.get(id)!),
    note: w.note,
  }));
  const entryOf = new Map(result.data.entries.map((e) => [`${e.person}|${e.paradigm_id}`, { year: e.year, source: e.source }]));
  const people = result.data.people.map((person, id) => ({
    id,
    name: person.name,
    slug: slugOf(person.name),
    affiliations: person.affiliations.map((a) => {
      const entry = entryOf.get(`${person.name}|${a.paradigm_id}`);
      return { paradigm: paradigmMap.get(a.paradigm_id)!, key: a.key, note: a.note, ...(entry ? { entry } : {}) };
    }),
  }));
  return { paradigms, relationships, paradigmMap, works, people };
}

function toParadigm(p: RawParadigm, keyProponents: string[], otherPeople: string[]): Paradigm {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    kind: p.kind,
    startYear: p.start_year,
    endYear: p.end_year ?? CONFIG.years.ongoing,
    ongoing: p.end_year === null,
    peakStart: p.peak_start,
    peakEnd: p.peak_end,
    significance: p.peak_significance,
    keyProponents,
    otherPeople,
    keyConcepts: p.key_concepts,
  };
}

// The bundled dataset, validated and linked
export function loadModel(): Model {
  return buildModel({ paradigms: paradigmsJson, relationships: relationshipsJson, works: worksJson, people: peopleJson, entries: entriesJson });
}
