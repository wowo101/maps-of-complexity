// Builds what the page embeds: the validated model with its drafted summaries and
// descriptions and the biographies (`prose.ts`), the people and paradigms the descriptions, the
// biographies and the notes on affiliations and influences name linked (`autolink.ts`), the palette, and the years the indices measure; and the network's layout, which
// the network view fetches as `/data/network.json`.

import { autolink, linkIndex, plainOf } from "../autolink";
import { CATEGORIES, CONFIG } from "../config";
import { loadModel } from "../model";
import { loadProse } from "../prose";
import { loadImportance } from "../river/importance";
import type { NetworkLayout, ViewData, ViewDetails, ViewParadigm, ViewPerson, ViewRelationship, ViewWork } from "./types";
import { layout3d, layoutPeople } from "./layout3d";
import wikipediaJson from "../../data/wikipedia.json";

export function buildViewData(): ViewData {
  const model = loadModel();
  const { descriptions, bios } = loadProse();
  const index = linkIndex(
    model.paradigms.map((p) => ({ ...p, aliases: descriptions.get(p.id)?.aliases })),
    model.people.map((q) => ({ ...q, paradigms: q.affiliations.map((a) => a.paradigm.id) })),
  );
  // a text with its links, none to the tokens it is about itself, a person's short form only where it is about their paradigms
  const link = (text: string, about: number[], ...self: string[]) => autolink(text, index, new Set(self), new Set(about));
  const paradigms: ViewParadigm[] = model.paradigms.map((p) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      kind: p.kind,
      startYear: p.startYear,
      endYear: p.endYear,
      ongoing: p.ongoing,
      peakStart: p.peakStart,
      peakEnd: p.peakEnd,
      significance: p.significance,
      keyProponents: p.keyProponents,
      otherPeople: p.otherPeople,
      keyConcepts: p.keyConcepts,
      summary: plainOf(descriptions.get(p.id)?.summary ?? ""),
      description: link(descriptions.get(p.id)?.description ?? "", [p.id], `p${p.id}`),
  }));
  const relationships: ViewRelationship[] = model.relationships.map((r) => ({
      id: r.id,
      sourceId: r.source.id,
      targetId: r.target.id,
      strength: r.strength,
      type: r.type,
      ...(r.year !== undefined ? { year: r.year } : {}),
      ...(r.yearNote !== undefined ? { yearNote: link(r.yearNote, [r.source.id, r.target.id], `p${r.source.id}`, `p${r.target.id}`) } : {}),
  }));
  const works: ViewWork[] = model.works.map((w) => ({
    id: w.id,
    type: w.type,
    title: w.title,
    short: w.short,
    authors: w.authors,
    year: w.year,
    ...(w.endYear !== undefined ? { endYear: w.endYear } : {}),
    anchorId: w.anchor.id,
    touches: w.touches.map((t) => t.id),
    note: plainOf(w.note),
  }));
  const people: ViewPerson[] = model.people.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    ...withBio(bios.get(p.name), (bio) => link(bio, p.affiliations.map((a) => a.paradigm.id), `q-${p.slug}`)),
    affiliations: p.affiliations.map((a) => ({ paradigmId: a.paradigm.id, key: a.key, note: link(a.note, [a.paradigm.id], `q-${p.slug}`, `p${a.paradigm.id}`), ...(a.entry ? { entry: a.entry } : {}) })),
  }));
  return {
    paradigms,
    relationships,
    works,
    people,
    wikipedia: Object.fromEntries(Object.entries(wikipediaJson as Record<string, string | null>).filter((e): e is [string, string] => e[1] !== null)),
    colors: { light: CONFIG.colors.categories, dark: CONFIG.colors.categoriesDark },
    categories: [...CATEGORIES],
    measured: measuredYears(),
  };
}

// A biography, if there is one, with its text linked
function withBio<T extends { bio: string }>(b: T | undefined, link: (text: string) => string): T | Record<string, never> {
  return b ? { ...b, bio: link(b.bio) } : {};
}

// The network's paradigms and people placed, positions to a tenth of a unit (the cube is about a
// thousand across) and radii and widths to a hundredth
export function buildNetworkLayout(data: ViewData): NetworkLayout {
  const graph = layout3d(data.paradigms, data.relationships);
  const people = layoutPeople(graph.nodes, new Map(data.paradigms.map((p) => [p.id, p.kind])), data.people);
  const at = (v: number, per: number) => Math.round(v * per) / per;
  const place = <T extends { x: number; y: number; z: number; r: number }>(n: T): T => ({ ...n, x: at(n.x, 10), y: at(n.y, 10), z: at(n.z, 10), r: at(n.r, 100) });
  return {
    graph: { nodes: graph.nodes.map((n) => ({ ...place(n), core: at(n.core, 100) })), links: graph.links.map((l) => ({ ...l, w: at(l.w, 100) })) },
    people: { nodes: people.nodes.map(place) },
  };
}

// the first year of the indices and the last measured one
function measuredYears(): [number, number] {
  const imp = loadImportance();
  return [imp.years[0], imp.last];
}

// What the page embeds, its works, people and Wikipedia titles left empty, and what it fetches
// after its first view is drawn (`/data/details.json`, `later.ts`), which only the panel, the
// river's work labels and tooltips, the Lifecycles view's works and the network's people read
export function splitViewData(d: ViewData): { page: ViewData; details: ViewDetails } {
  const { works, people, wikipedia, ...rest } = d;
  return { page: { ...rest, works: [], people: [], wikipedia: {} }, details: { works, people, wikipedia } };
}

// Serialised for a <script type="application/json"> block
export function embed(data: ViewData): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
