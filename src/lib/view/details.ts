// Builds the reading view of a paradigm or an influence as DOM. Buttons carry `data-select` ("p12", "r3" or "none") for the host to act on
// and `data-rel` so hovering a row can light its connection.

import { categoryVar } from "../palette";
import { citationNode } from "./cite";
import type { ViewContext, ViewData, ViewParadigm, ViewPerson, ViewRelationship, ViewWork } from "./types";
import { viewSpec, type ViewKind } from "./registry";
import { linkPhrase, typeLabel } from "./words";
import { NEAR_PEAK, type NearPeak } from "../generative";
import { arrivalsOf, departuresOf, pathOf, type Arrival, type Placed } from "../people";

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls?: string, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

// Prose from the data, where `*…*` marks a title set in italics: "Wiener's *Cybernetics* (1948)"
export function emphasisRuns(text: string): { text: string; em: boolean }[] {
  return text.split(/\*([^*]+)\*/).map((t, i) => ({ text: t, em: i % 2 === 1 })).filter((r) => r.text);
}

// A person or paradigm the build linked (`autolink.ts`): `[[p12|cybernetics]]`, `[[q-reka-albert|Réka Albert]]`
const LINK = /\[\[([pq][^|\]]*)\|([^\]]+)\]\]/;

// The same text without its marks, for a native tooltip, which cannot set italics
export const plainText = (text: string): string => emphasisRuns(text).map((r) => r.text).join("");

// A paragraph with its titles in italics and its links as links to what they name, which the panel
// selects in place (`wireDetailButtons`); a person's is their name alone until the people have
// arrived (`later.ts`), as in `peopleList`
export function prose(cls: string, text: string, ctx?: ViewContext): HTMLParagraphElement {
  const p = el("p", cls);
  const parts = text.split(new RegExp(LINK, "g"));
  const slugs = ctx && new Set([...ctx.people.values()].map((q) => q.slug));
  for (let i = 0; i < parts.length; i += 3) {
    for (const r of emphasisRuns(parts[i]!)) p.append(r.em ? el("em", undefined, r.text) : r.text);
    const token = parts[i + 1], shown = parts[i + 2];
    if (token === undefined || shown === undefined) continue;
    const ready = ctx && (token.startsWith("p") ? ctx.paradigms.has(Number(token.slice(1))) : slugs!.has(token.slice(2)));
    if (!ready) {
      p.append(shown);
      continue;
    }
    const a = el("a", "link", shown);
    a.href = `#${token}`;
    a.dataset.select = token;
    p.append(a);
  }
  return p;
}

const yearsOf = (p: ViewParadigm) => (p.ongoing ? `since ${p.startYear}` : `${p.startYear}–${p.endYear}`);

export function selectButton(label: string, select: string, cls = "text"): HTMLButtonElement {
  const b = el("button", cls, label);
  b.type = "button";
  b.dataset.select = select;
  return b;
}

function linkButton(p: ViewParadigm, meta: string | (string | Node)[], relId?: number): HTMLButtonElement {
  const b = el("button");
  b.type = "button";
  b.dataset.select = `p${p.id}`;
  if (relId !== undefined) b.dataset.rel = String(relId);
  const bar = el("span", "bar");
  bar.style.background = categoryVar(p.category);
  const m = el("span", "meta");
  m.append(...(typeof meta === "string" ? [meta] : meta));
  b.append(bar, el("span", "paradigm-name", p.name), m);
  return b;
}

function influenceList(ctx: ViewContext, edges: { id: number; sourceId: number; targetId: number }[], other: (e: { sourceId: number; targetId: number }) => number): HTMLUListElement {
  const ul = el("ul", "panel-links");
  const rows = edges
    .map((e) => ({ r: ctx.relationships.get(e.id)!, p: ctx.paradigms.get(other(e))! }))
    .sort((a, b) => (a.r.year ?? 0) - (b.r.year ?? 0));
  for (const { r, p } of rows) {
    const li = el("li");
    li.append(linkButton(p, `${r.year ?? ""} ${r.type.toLowerCase()}`.trim(), r.id));
    ul.append(li);
  }
  return ul;
}

export function paradigmDetails(ctx: ViewContext, p: ViewParadigm): DocumentFragment {
  const f = document.createDocumentFragment();
  const cat = el("p", "panel-cat", p.category);
  cat.style.color = categoryVar(p.category);
  f.append(cat, el("h2", undefined, p.name));
  const years = p.kind === "discipline" ? `A discipline, ${yearsOf(p)}.` : `Active ${yearsOf(p)}, at its peak ${p.peakStart}–${p.peakEnd}.`;
  if (p.summary) f.append(prose("panel-summary", p.summary));
  f.append(el("p", "panel-years", years));
  for (const para of p.description.split("\n\n")) if (para) f.append(prose("panel-desc", para, ctx));
  if (p.keyProponents.length || p.otherPeople.length) f.append(el("h3", undefined, "People"), peopleList(ctx, p.keyProponents));
  // The others fold away behind a count, since some paradigms have a dozen or more
  if (p.otherPeople.length) {
    const more = el("details", "panel-more");
    more.append(el("summary", undefined, `${p.otherPeople.length} more`), peopleList(ctx, p.otherPeople));
    f.append(more);
  }
  if (ctx.people.size) {
    const walkers = [...ctx.people.values()].map((q) => ({ id: q.id, entries: entriesOf(q) }));
    const placed = placedOf(ctx);
    const came = arrivalsOf(p.id, walkers, placed), went = departuresOf(p.id, walkers, placed);
    if (came.length) f.append(el("h3", undefined, "Came from"), movesList(ctx, came, "from"));
    if (went.length) f.append(el("h3", undefined, "Went on to"), movesList(ctx, went, "to"));
  }
  if (p.keyConcepts.length) f.append(el("h3", undefined, "Ideas"), namedList(p.keyConcepts, ctx.data.wikipedia));
  const { anchored, touching } = worksOf(ctx.data, p.id);
  if (anchored.length) f.append(el("h3", undefined, "Key works and events"), workList(anchored));
  if (touching.length) f.append(el("h3", undefined, "Also shaped by"), workList(touching, "panel-works is-secondary"));
  const sources = ctx.graph.sources(p.id);
  const targets = ctx.graph.targets(p.id);
  f.append(el("h3", undefined, sources.length ? `Fed by ${sources.length}` : "Fed by nothing on this map"));
  if (sources.length) f.append(influenceList(ctx, sources, (e) => e.sourceId));
  f.append(el("h3", undefined, targets.length ? `Fed into ${targets.length}` : "Fed into nothing on this map"));
  if (targets.length) f.append(influenceList(ctx, targets, (e) => e.targetId));
  return f;
}

// A paradigm's own works by year, then the works anchored elsewhere that shaped it
export function worksOf(data: ViewData, id: number): { anchored: ViewWork[]; touching: ViewWork[] } {
  const byYear = (a: ViewWork, b: ViewWork) => a.year - b.year;
  return {
    anchored: data.works.filter((w) => w.anchorId === id).sort(byYear),
    touching: data.works.filter((w) => w.touches.includes(id)).sort(byYear),
  };
}

function workList(works: ViewWork[], cls = "panel-works"): HTMLUListElement {
  const ul = el("ul", cls);
  for (const w of works) {
    const li = el("li");
    li.title = plainText(w.note);
    li.append(citationNode(w), el("span", "meta", w.type));
    ul.append(li);
  }
  return ul;
}

// A person: their name, their biography where there is one, a link to read more (their own page,
// else their Wikipedia article), and their part in each paradigm
export function personDetails(ctx: ViewContext, person: ViewPerson): DocumentFragment {
  const f = document.createDocumentFragment();
  f.append(el("p", "panel-cat", "Person"), el("h2", undefined, person.name));
  if (person.bio) f.append(prose("panel-bio", person.bio, ctx));
  const title = ctx.data.wikipedia[person.name];
  const more = person.more ?? (title ? { label: "Wikipedia", url: wikiUrl(title) } : undefined);
  if (more) {
    const a = el("a", undefined, `More on ${more.label}`) as HTMLAnchorElement;
    a.href = more.url;
    a.target = "_blank";
    a.rel = "noopener";
    const p = el("p", "panel-more");
    p.append(a);
    f.append(p);
  }
  const n = person.affiliations.length;
  f.append(el("h3", undefined, n === 1 ? "Part of one paradigm" : `Part of ${n} paradigms`));
  const ul = el("ul", "panel-links");
  for (const a of inPathOrder(ctx, person)) {
    const p = ctx.paradigms.get(a.paradigmId)!;
    const li = el("li");
    const meta: (string | Node)[] = [];
    if (a.key) meta.push("key figure");
    if (a.entry) {
      const since = el("span", "panel-since", `since ${a.entry.year}`);
      if (a.entry.source === "note") since.title = "dated by its note";
      meta.push(...(a.key ? [", "] : []), since);
    }
    li.append(linkButton(p, meta), prose("panel-note", a.note, ctx));
    ul.append(li);
  }
  f.append(ul);
  return f;
}

const placedOf = (ctx: ViewContext): Map<number, Placed> =>
  new Map([...ctx.paradigms.values()].map((p) => [p.id, { id: p.id, startYear: p.startYear, kind: p.kind }]));

const entriesOf = (q: ViewPerson) => q.affiliations.flatMap((a) => (a.entry ? [{ paradigmId: a.paradigmId, ...a.entry }] : []));

// A person's affiliations by year of entry, those with no entry after them in their own order
function inPathOrder(ctx: ViewContext, person: ViewPerson): ViewPerson["affiliations"] {
  const byId = new Map(person.affiliations.map((a) => [a.paradigmId, a]));
  const dated = pathOf(entriesOf(person), placedOf(ctx)).map((e) => byId.get(e.paradigmId)!);
  return [...dated, ...person.affiliations.filter((a) => !a.entry)];
}

// The people who came from, or went on to, another paradigm, in groups of that paradigm, the newest arrival first;
// each is dated by the year they arrived, in this paradigm for “from” and in the other for “to”
function movesList(ctx: ViewContext, moves: Arrival[], attr: "from" | "to"): HTMLUListElement {
  const arrived = (m: Arrival) => (attr === "from" ? m.year : m.otherYear);
  const groups = new Map<number, Arrival[]>();
  for (const m of moves) groups.set(m.other, [...(groups.get(m.other) ?? []), m]);
  const newest = (g: Arrival[]) => Math.max(...g.map(arrived));
  const ul = el("ul", "panel-moves");
  for (const [other, group] of [...groups].sort((a, b) => newest(b[1]) - newest(a[1]) || a[0] - b[0])) {
    const li = el("li");
    li.dataset[attr] = String(other);
    const head = el("p", "move-head");
    head.append(selectButton(ctx.paradigms.get(other)!.name, `p${other}`));
    const people = el("p", "move-people");
    const rows = group.map((m) => ({ m, q: ctx.people.get(m.person)! })).sort((a, b) => arrived(a.m) - arrived(b.m) || a.q.name.localeCompare(b.q.name));
    for (const { m, q } of rows) {
      const b = selectButton("", `q-${q.slug}`, "name");
      b.append(el("span", undefined, q.name), el("span", "meta", String(arrived(m))));
      people.append(b);
    }
    li.append(head, people);
    ul.append(li);
  }
  return ul;
}

// The English Wikipedia URL of an article title, which may carry a "#Section"
export function wikiUrl(title: string): string {
  const [page, section] = title.split("#");
  const part = (s: string) => encodeURIComponent(s.replace(/ /g, "_"));
  return `https://en.wikipedia.org/wiki/${part(page!)}${section ? `#${part(section)}` : ""}`;
}

// A comma-separated list of people, each a button that selects the person (their names alone
// until the people have arrived, `later.ts`); their own panel links to Wikipedia
function peopleList(ctx: ViewContext, names: string[]): HTMLElement {
  const bySlug = new Map([...ctx.people.values()].map((q) => [q.name, q.slug]));
  const p = el("p", "panel-list");
  names.forEach((name, i) => {
    if (i) p.append(", ");
    const slug = bySlug.get(name);
    p.append(slug ? selectButton(name, `q-${slug}`, "name") : name);
  });
  return p;
}

// A comma-separated list of names, each linked to its Wikipedia article where it has one
function namedList(names: string[], articles: Record<string, string>): HTMLElement {
  const p = el("p", "panel-list");
  names.forEach((name, i) => {
    if (i) p.append(", ");
    const title = articles[name];
    if (!title) return p.append(name);
    const a = el("a", undefined, name) as HTMLAnchorElement;
    a.href = wikiUrl(title);
    a.target = "_blank";
    a.rel = "noopener";
    a.title = `${title} on Wikipedia`;
    p.append(a);
  });
  return p;
}

export function relationshipDetails(ctx: ViewContext, r: ViewRelationship): DocumentFragment {
  const s = ctx.paradigms.get(r.sourceId)!;
  const t = ctx.paradigms.get(r.targetId)!;
  const f = document.createDocumentFragment();
  f.append(el("p", "panel-cat", typeLabel(r.type)));
  const h = el("h2");
  h.append(el("span", undefined, s.name), el("span", "arrow", linkPhrase(r.type)), el("span", undefined, t.name));
  f.append(h);
  f.append(el("p", "panel-years", `Strength ${r.strength} of 10.`));
  if (r.yearNote) f.append(prose("panel-desc", r.yearNote, ctx));
  const ul = el("ul", "panel-links");
  for (const p of [s, t]) {
    const li = el("li");
    li.append(linkButton(p, yearsOf(p), r.id));
    ul.append(li);
  }
  f.append(el("h3", undefined, "Read about either"), ul);
  return f;
}

// A year pointed at on the river's axis: the programmes near their own peak of generativity then,
// strongest first, each with its share of that peak
export function yearDetails(ctx: ViewContext, year: number, rows: readonly NearPeak[]): DocumentFragment {
  const f = document.createDocumentFragment();
  f.append(el("p", "panel-cat", "Generativity"), el("h2", undefined, String(year)), el("p", "panel-years", yearSentence(year, rows)));
  if (rows.length) {
    const ul = el("ul", "panel-links panel-year");
    ul.append(...rows.map((r) => yearItem(ctx, r)));
    f.append(ul);
  }
  return f;
}

function yearSentence(year: number, rows: readonly NearPeak[]): string {
  const share = `${Math.round(NEAR_PEAK * 100)} %`, n = rows.length;
  if (!n) return `No programme is at ${share} or more of its own peak generativity in ${year}.`;
  return `${n === 1 ? "One programme is" : `${n} programmes are`} at ${share} or more of ${n === 1 ? "its" : "their"} own peak generativity in ${year}, strongest first.`;
}

function yearItem(ctx: ViewContext, r: NearPeak): HTMLLIElement {
  const li = el("li");
  li.append(linkButton(ctx.paradigms.get(r.id)!, `${r.pct} %`));
  return li;
}

function keyItem(svgMarkup: string, text: string): HTMLLIElement {
  const li = el("li");
  const holder = el("span");
  holder.innerHTML = svgMarkup;
  li.append(holder, el("span", undefined, text));
  return li;
}

// The panel while nothing is selected or hovered: a key for the view and how to use it
export function emptyPanel(ctx: ViewContext, view: ViewKind): HTMLElement {
  const spec = viewSpec(view);
  const wrap = el("div", "panel-empty");
  wrap.append(el("h2", undefined, spec.heading), el("p", "panel-intro", spec.intro(ctx.data.paradigms.length, ctx.data.relationships.length, ctx.data)));
  const key = el("ul", "key");
  for (const [svg, text] of spec.keys(categoryVar("Complex Systems"))) key.append(keyItem(svg, text));
  wrap.append(key, el("p", undefined, spec.how));
  return wrap;
}
