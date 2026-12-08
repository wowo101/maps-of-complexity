// People's moves in the river's SVG: which a highlight shows, and their drawing (the geometry is
// src/lib/river/moves.ts). A selected person's path, or, while People's moves is on, a selected programme's directed
// moves into and out of it, and over either a hovered person's path; nothing at rest, and no discipline, which has
// no band. Lines are `.pmove` (with a wide transparent `.pmove-hit` for the pointer), rings `.pmove-dot`, in ink, each
// carrying its person, which interact.ts reports and selects; every id the drawing adds starts with `river-moves-`
import { arrivalsOf, departuresOf, riverPath } from "../people";
import type { RiverField } from "../river/field";
import { moveDots, moveLine } from "../river/moves";
import { entriesOf, placedOf } from "./entries";
import type { Highlight } from "./highlight";
import type { DisplayState, ViewData } from "./types";

const NS = "http://www.w3.org/2000/svg";

export interface MoveSet {
  people: number[];
  // the selection's moves, and a hovered person's path drawn over them
  paths: { person: number; path: { paradigmId: number; year: number }[] }[];
  hovered: { person: number; path: { paradigmId: number; year: number }[] }[];
  // the programmes at the far ends of a selected programme's moves (none for a person's path)
  farEnds: Set<number>;
}

const hoveredPerson = (h: Highlight): number | null => [...h.people].find(([, s]) => s.hovered)?.[0] ?? null;

// What the highlight shows: a selected person's path, or a selected programme's moves under the switch, and over
// either a hovered person's path; null when nothing shows. An entry in a hidden category drops out, and the lines
// to it with it
export function movesOf(h: Highlight, data: ViewData, display: Pick<DisplayState, "peopleMoves">): MoveSet | null {
  const s = h.selected, placed = placedOf(data.paradigms);
  const shown = (id: number) => placed.get(id)?.kind === "programme" && !h.paradigms.get(id)?.off;
  // a person's path, cut where an entry is hidden, so no line joins two entries that were not consecutive
  const pathOf = (personId: number): MoveSet["paths"] => {
    const person = data.people.find((q) => q.id === personId);
    if (!person) return [];
    const runs: { paradigmId: number; year: number }[][] = [[]];
    for (const e of riverPath(entriesOf(person), placed)) {
      if (shown(e.paradigmId)) runs[runs.length - 1]!.push({ paradigmId: e.paradigmId, year: e.year });
      else if (runs[runs.length - 1]!.length) runs.push([]);
    }
    return runs.filter((r) => r.length).map((path) => ({ person: personId, path }));
  };
  const paths: MoveSet["paths"] = [], farEnds = new Set<number>(), people = new Set<number>();
  if (s?.kind === "person") paths.push(...pathOf(s.id));
  else if (s?.kind === "paradigm" && display.peopleMoves && shown(s.id)) {
    // the directed moves the panel lists as Came from and Went on to, each a line from the person's ring on the other
    // programme to their ring on this one
    const walkers = data.people.map((q) => ({ id: q.id, entries: entriesOf(q) }));
    for (const m of [...arrivalsOf(s.id, walkers, placed), ...departuresOf(s.id, walkers, placed)]) {
      if (!shown(m.other)) continue;
      paths.push({ person: m.person, path: [{ paradigmId: m.other, year: m.otherYear }, { paradigmId: s.id, year: m.year }] });
      farEnds.add(m.other);
    }
  }
  const hovered = hoveredPerson(h);
  const over = hovered !== null && !(s?.kind === "person" && s.id === hovered) ? pathOf(hovered) : [];
  for (const p of [...paths, ...over]) people.add(p.person);
  return paths.length || over.length ? { people: [...people], paths, hovered: over, farEnds } : null;
}

function el<K extends keyof SVGElementTagNameMap>(name: K, attrs: Record<string, string | number>, parent: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent.append(e);
  return e;
}

// Draws the moves into the river's SVG, over the counter-river and the lifted strands and under the labels and the
// works: the selection's in one group and a hovered person's path over them in another, each with its lines first
// and its rings over them, and each redrawn only when what it holds changes, so a mark under the pointer stays
export function drawMoves(svg: SVGSVGElement, set: MoveSet, field: RiverField): void {
  let root = svg.querySelector<SVGGElement>(".pmoves");
  if (!root) {
    root = el("g", { class: "pmoves", id: "river-moves-layer" }, svg);
    svg.querySelector(".plift")!.after(root);
    el("g", { class: "pmoves-base" }, root);
    el("g", { class: "pmoves-hover" }, root);
  }
  for (const [group, paths] of [[root.querySelector<SVGGElement>(".pmoves-base")!, set.paths], [root.querySelector<SVGGElement>(".pmoves-hover")!, set.hovered]] as const) {
    const key = JSON.stringify(paths);
    if (group.dataset.key === key) continue;
    group.dataset.key = key;
    group.replaceChildren();
    const lines = el("g", {}, group), dots = el("g", {}, group);
    for (const { person, path } of paths) {
      const placed = moveDots(field, person, path);
      for (let i = 1; i < placed.length; i++) {
        const { from, to, d } = moveLine(placed[i - 1]!, placed[i]!);
        const attrs = { "data-person": person, "data-from": from.paradigmId, "data-to": to.paradigmId, "data-years": `${from.year} ${to.year}` };
        el("path", { class: "pmove-hit", d, ...attrs }, lines);
        el("path", { class: "pmove", d, ...attrs }, lines);
      }
      for (const dot of placed) el("circle", { class: "pmove-dot", cx: dot.x.toFixed(2), cy: dot.y.toFixed(2), r: 3.5, "data-person": person, "data-paradigm": dot.paradigmId, "data-year": dot.year }, dots);
    }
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
// “A since 1990” for a ring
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
