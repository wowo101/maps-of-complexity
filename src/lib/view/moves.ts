// People's moves in the river's SVG: which a highlight shows, and their drawing (the geometry is
// src/lib/river/moves.ts). A selected person's path, else, while People's moves is on, a selected programme's
// directed pairs into and out of it, else a hovered person's path; nothing at rest, and no discipline, which has no
// band. Lines are `.pmove` (with a wide transparent `.pmove-hit` for the pointer), dots `.pmove-dot`, in ink, each
// carrying its person, which interact.ts reports and selects; every id the drawing adds starts with `river-moves-`
import { pairsOf, riverPath } from "../people";
import type { RiverField } from "../river/field";
import { moveDots, moveLine } from "../river/moves";
import { entriesOf, placedOf } from "./entries";
import type { Highlight } from "./highlight";
import type { DisplayState, ViewData } from "./types";

const NS = "http://www.w3.org/2000/svg";

export interface MoveSet {
  people: number[];
  paths: { person: number; path: { paradigmId: number; year: number }[] }[];
  // the programmes at the far ends of a selected programme's moves (none for a person's path)
  farEnds: Set<number>;
}

const hoveredPerson = (h: Highlight): number | null => [...h.people].find(([, s]) => s.hovered)?.[0] ?? null;

// What the highlight shows: a selected person's path, a selected programme's moves under the switch, or a hovered
// person's path with nothing selected; null when nothing shows. An entry in a hidden category drops out, and the
// lines to it with it
export function movesOf(h: Highlight, data: ViewData, display: Pick<DisplayState, "peopleMoves">): MoveSet | null {
  const s = h.selected, placed = placedOf(data.paradigms);
  const shown = (id: number) => placed.get(id)?.kind === "programme" && !h.paradigms.get(id)?.off;
  const personId = s?.kind === "person" ? s.id : s ? null : hoveredPerson(h);
  if (personId !== null) {
    const person = data.people.find((q) => q.id === personId);
    if (!person) return null;
    // the path cut where an entry is hidden, so no line joins two entries that were not consecutive
    const runs: { paradigmId: number; year: number }[][] = [[]];
    for (const e of riverPath(entriesOf(person), placed)) {
      if (shown(e.paradigmId)) runs[runs.length - 1]!.push({ paradigmId: e.paradigmId, year: e.year });
      else if (runs[runs.length - 1]!.length) runs.push([]);
    }
    const paths = runs.filter((r) => r.length).map((path) => ({ person: personId, path }));
    return paths.length ? { people: [personId], paths, farEnds: new Set() } : null;
  }
  if (s?.kind !== "paradigm" || !display.peopleMoves || !shown(s.id)) return null;
  const paths: MoveSet["paths"] = [], farEnds = new Set<number>(), people = new Set<number>();
  for (const person of data.people) {
    for (const p of pairsOf(entriesOf(person), placed)) {
      if (!p.directed || (p.a !== s.id && p.b !== s.id)) continue;
      const [other, otherYear, year] = p.a === s.id ? [p.b, p.toYear, p.fromYear] : [p.a, p.fromYear, p.toYear];
      if (!shown(other)) continue;
      // each line from the person's dot on the other programme to their dot on this one
      paths.push({ person: person.id, path: [{ paradigmId: other, year: otherYear }, { paradigmId: s.id, year }] });
      farEnds.add(other);
      people.add(person.id);
    }
  }
  return paths.length ? { people: [...people], paths, farEnds } : null;
}

function el<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>, parent: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent.append(e);
  return e;
}

// Draws the moves into the river's SVG, over the counter-river and under the lifted strands and the labels (the
// lines first, the dots over them), in place of any drawn before
export function drawMoves(svg: SVGSVGElement, set: MoveSet, field: RiverField): void {
  svg.querySelector(".pmoves")?.remove();
  const root = el("g", { class: "pmoves", id: "river-moves-layer" }, svg);
  svg.querySelector(".plift")!.before(root);
  const lines = el("g", { class: "pmoves-lines" }, root), dots = el("g", { class: "pmoves-dots" }, root);
  for (const { person, path } of set.paths) {
    const placed = moveDots(field, person, path);
    for (let i = 1; i < placed.length; i++) {
      const { from, to, d } = moveLine(placed[i - 1]!, placed[i]!);
      const attrs = { "data-person": person, "data-from": from.paradigmId, "data-to": to.paradigmId, "data-years": `${from.year} ${to.year}` };
      el("path", { class: "pmove-hit", d, ...attrs }, lines);
      el("path", { class: "pmove", d, ...attrs }, lines);
    }
    for (const dot of placed) el("circle", { class: "pmove-dot", cx: dot.x.toFixed(2), cy: dot.y.toFixed(2), r: 2.5, "data-person": person, "data-paradigm": dot.paradigmId, "data-year": dot.year }, dots);
  }
}

// The highlight on the drawn moves: a hovered person's marks hot, a move with an end the search fades hidden (faded,
// taking no pointer)
export function applyMoves(svg: SVGSVGElement, h: Highlight): void {
  const hot = hoveredPerson(h), faded = (id: string | undefined) => h.paradigms.get(Number(id))?.hidden ?? false;
  for (const m of svg.querySelectorAll<SVGElement>(".pmoves [data-person]")) {
    m.classList.toggle("is-hot", Number(m.dataset.person) === hot);
    m.classList.toggle("is-hidden", m.dataset.paradigm !== undefined ? faded(m.dataset.paradigm) : faded(m.dataset.from) || faded(m.dataset.to));
  }
}

// What the tooltip says of a move: the person, and “A 1990 → B 1995” for a line in the order of the years, or
// “A since 1990” for a dot
export function moveTip(mark: SVGElement, data: ViewData): HTMLElement {
  const name = (id: string | number | undefined) => data.paradigms.find((p) => p.id === Number(id))?.name ?? "";
  const box = document.createElement("span");
  box.className = "move-tip";
  const head = document.createElement("strong");
  head.textContent = data.people.find((q) => q.id === Number(mark.dataset.person))?.name ?? "";
  const facts = document.createElement("span");
  if (mark.dataset.paradigm !== undefined) facts.textContent = `${name(mark.dataset.paradigm)} since ${mark.dataset.year}`;
  else {
    const [a, b] = mark.dataset.years!.split(" ").map(Number) as [number, number];
    const ends = [{ id: mark.dataset.from, year: a }, { id: mark.dataset.to, year: b }];
    if (b < a) ends.reverse();
    facts.textContent = ends.map((e) => `${name(e.id)} ${e.year}`).join(" → ");
  }
  box.append(head, facts);
  return box;
}
