// Computes how every paradigm and influence should look for a selection, a hover and the category filter, and applies it. The page owns the state; this
// owns the classes and opacities, so nothing goes stale.

import type { Selected } from "./selection";
import type { ViewContext, ViewParadigm } from "./types";

interface HighlightInput {
  selected: Selected;
  // Hovered paradigm, influence, person and work
  hovered: number | null;
  hoveredInfluence: number | null;
  hoveredPerson?: number | null;
  hoveredWork?: number | null;
  // The year the reader points at on the river's axis, and the programmes it lights (those near their
  // own peak of generativity then, `generative.ts`): lit as a hovered group, everything else stepping
  // back even when it lights none. The page leaves `yearLit` out while anything is selected or hovered
  year?: number | null;
  yearLit?: ReadonlySet<number> | null;
  // Paradigms failing this are hidden: faded and inert, with their influences
  matches: (p: ViewParadigm) => boolean;
  // Paradigms failing this are in a hidden category, which a view of panels leaves out (search
  // only fades); without it, every hidden paradigm counts as left out
  shown?: (p: ViewParadigm) => boolean;
}

interface ParadigmState {
  opacity: number;
  hidden: boolean;
  // In a hidden category (hidden too)
  off: boolean;
  focus: boolean;
  // Hovered, or a direct neighbour of the hovered paradigm: drawn more saturated
  lit: boolean;
  // The hovered paradigm itself
  hovered: boolean;
  // The paradigm a selection or a hover centres on: the selected one, else the hovered one, which
  // the river draws with more emphasis than the rest of the group
  centre: boolean;
}

interface InfluenceState {
  opacity: number;
  hidden: boolean;
  focus: boolean;
  lit: boolean;
}

interface PersonState {
  opacity: number;
  // Every one of their paradigms is hidden
  hidden: boolean;
  focus: boolean;
  // Hovered or selected, or one of their paradigms is
  lit: boolean;
  // The hovered person
  hovered: boolean;
}

export interface Highlight {
  paradigms: Map<number, ParadigmState>;
  influences: Map<number, InfluenceState>;
  people: Map<number, PersonState>;
  // The hovered work, if any
  work: number | null;
  // What is selected, for a view that draws a selected paradigm on its own
  selected: Selected;
  // The year pointed at on the river's axis, and whether its programmes light
  year: number | null;
  byYear: boolean;
  // With nothing selected and a paradigm, an influence or a person hovered: how the map would look
  // were it selected (its opacities by influence distance), for a view that previews a hover as a
  // selection (the river); null otherwise
  preview: Highlight | null;
}

// Opacity of a paradigm or influence `d` steps from the selected paradigm, from two steps on: the
// selection is at full strength and its direct neighbours at DIRECT (their influences at full
// strength), then the lineage falls on to a floor still above the unconnected
const byDistance = (d: number) => [0.42, 0.3][d - 2] ?? 0.24;
export const DIRECT = 0.68;
const UNCONNECTED = 0.16;
const HIDDEN = 0.1;
export const INFLUENCE_REST = 0.72;
export const INFLUENCE_UNCONNECTED = 0.06;
// While something is hovered, everything outside its neighbourhood steps back by this
// factor so the hovered group comes forward, and the group itself is at least this
export const HOVER_BACKDROP = 0.7;
const LIT_MIN = 0.9;

export function computeHighlight(ctx: ViewContext, input: HighlightInput): Highlight {
  const { graph, paradigms, relationships } = ctx;
  const { selected, hovered, matches } = input;
  const lineage = selected?.kind === "paradigm" ? graph.lineage(selected.id) : null;
  const rel = selected?.kind === "relationship" ? relationships.get(selected.id)! : null;
  const people = ctx.people;
  const paradigmsOf = (id: number) => people.get(id)!.affiliations.map((a) => a.paradigmId);
  // A selected person lights their paradigms and nothing between them
  const personParadigms = new Set<number>(selected?.kind === "person" ? paradigmsOf(selected.id) : []);
  const hoverInfluences = new Set<number>(hovered === null ? [] : [...graph.sources(hovered), ...graph.targets(hovered)].map((e) => e.id));
  if (input.hoveredInfluence !== null) hoverInfluences.add(input.hoveredInfluence);
  // A selected paradigm lights like a hover: itself, its direct neighbours and the
  // influences that touch it
  const selectedParadigms = new Set<number>(lineage ? [selected!.id, ...lineage.direct] : rel ? [rel.sourceId, rel.targetId] : personParadigms);
  const selectedInfluences = new Set<number>(lineage ? [...graph.sources(selected!.id), ...graph.targets(selected!.id)].map((e) => e.id) : rel ? [rel.id] : []);
  const hoverParadigms = new Set<number>();
  if (hovered !== null) {
    hoverParadigms.add(hovered);
    for (const id of graph.lineage(hovered).direct) hoverParadigms.add(id);
  }
  if (input.hoveredInfluence !== null) {
    const r = relationships.get(input.hoveredInfluence)!;
    hoverParadigms.add(r.sourceId);
    hoverParadigms.add(r.targetId);
  }
  if (input.hoveredPerson != null) for (const id of paradigmsOf(input.hoveredPerson)) hoverParadigms.add(id);
  const work = input.hoveredWork != null ? ctx.data.works.find((w) => w.id === input.hoveredWork) : undefined;
  if (work) for (const id of [work.anchorId, ...work.touches]) hoverParadigms.add(id);
  const byYear = input.yearLit != null;
  for (const id of input.yearLit ?? []) hoverParadigms.add(id);
  const hovering = hoverParadigms.size > 0 || byYear;

  const paradigmStates = new Map<number, ParadigmState>();
  for (const p of paradigms.values()) {
    const id = p.id;
    let focus = false;
    let opacity = 1;
    if (lineage) {
      const d = lineage.distance.get(id);
      focus = d === 0;
      opacity = d === undefined ? UNCONNECTED : d === 0 ? 1 : d === 1 ? DIRECT : byDistance(d);
    } else if (rel) {
      focus = id === rel.sourceId || id === rel.targetId;
      opacity = focus ? 1 : UNCONNECTED;
    } else if (personParadigms.size) {
      focus = personParadigms.has(id);
      opacity = focus ? 1 : UNCONNECTED;
    }
    const lit = hoverParadigms.has(id) || selectedParadigms.has(id);
    if (hovering && !hoverParadigms.has(id) && !focus) opacity *= HOVER_BACKDROP;
    // a hovered group comes forward; a selection's neighbours keep their distance's opacity
    if (hoverParadigms.has(id)) opacity = Math.max(opacity, LIT_MIN);
    const hidden = !matches(p);
    if (hidden) opacity = Math.min(opacity, HIDDEN);
    const centre = selected?.kind === "paradigm" ? selected.id === id : !selected && id === hovered;
    paradigmStates.set(id, { opacity, hidden, off: hidden && (input.shown ? !input.shown(p) : true), focus, lit, hovered: id === hovered, centre });
  }

  const influenceStates = new Map<number, InfluenceState>();
  for (const r of relationships.values()) {
    const id = r.id;
    let focus = false;
    let opacity = INFLUENCE_REST;
    if (lineage) {
      const d = lineage.edgeDistance.get(id);
      opacity = d === undefined ? INFLUENCE_UNCONNECTED : d <= 1 ? 1 : byDistance(d);
    } else if (rel) {
      focus = id === rel.id;
      opacity = focus ? 1 : INFLUENCE_UNCONNECTED;
    } else if (personParadigms.size) {
      opacity = INFLUENCE_UNCONNECTED;
    }
    const lit = hoverInfluences.has(id) || selectedInfluences.has(id);
    if (lit) opacity = Math.max(opacity, 1);
    if (hovering && !hoverInfluences.has(id)) opacity *= HOVER_BACKDROP;
    const hidden = !matches(paradigms.get(r.sourceId)!) || !matches(paradigms.get(r.targetId)!);
    if (hidden) opacity = Math.min(opacity, HIDDEN / 2);
    influenceStates.set(id, { opacity, hidden, focus, lit });
  }
  // A person follows their brightest paradigm, and is lit with any of them
  const peopleStates = new Map<number, PersonState>();
  for (const person of people.values()) {
    const ids = paradigmsOf(person.id);
    const own = ids.map((id) => paradigmStates.get(id)!);
    const focus = selected?.kind === "person" && selected.id === person.id;
    const lit = focus || input.hoveredPerson === person.id || (selected?.kind === "paradigm" && ids.includes(selected.id)) || (hovered !== null && ids.includes(hovered));
    const hidden = own.every((b) => b.hidden);
    const opacity = focus || lit ? 1 : Math.max(...own.map((b) => b.opacity));
    peopleStates.set(person.id, { opacity, hidden, focus, lit, hovered: input.hoveredPerson === person.id });
  }
  // the hover previewed as the selection it would be: the hovered paradigm, else the influence, else
  // the person, with no hover of its own
  const asSelected: Selected = selected ? null : hovered !== null ? { kind: "paradigm", id: hovered } : input.hoveredInfluence !== null ? { kind: "relationship", id: input.hoveredInfluence } : input.hoveredPerson != null ? { kind: "person", id: input.hoveredPerson } : null;
  const preview = asSelected ? computeHighlight(ctx, { selected: asSelected, hovered: null, hoveredInfluence: null, matches, shown: input.shown }) : null;
  return { paradigms: paradigmStates, influences: influenceStates, people: peopleStates, work: work?.id ?? null, selected, year: input.year ?? null, byYear, preview };
}

// Writes the paradigms' states onto a view's marks, each a paradigm's id and its element (a view
// may draw several elements for one id): `--o` for opacity, classes for the rest, and on a focusable one its
// pressed state and tab stop
export function applyMarks(marks: Iterable<readonly [number, Element]>, h: Highlight): void {
  for (const [id, node] of marks) {
    const s = h.paradigms.get(id);
    if (!s) continue;
    // written only when it changes, so an apply touches only what moved
    const style = (node as HTMLElement | SVGElement).style, o = String(s.opacity);
    if (style.getPropertyValue("--o") !== o) style.setProperty("--o", o);
    node.classList.toggle("is-hidden", s.hidden);
    node.classList.toggle("is-focus", s.focus);
    node.classList.toggle("is-lit", s.lit);
    node.classList.toggle("is-centre", s.centre);
    if (!node.hasAttribute("tabindex")) continue;
    node.setAttribute("aria-pressed", String(s.focus));
    node.setAttribute("tabindex", s.hidden ? "-1" : "0");
  }
}

// Writes a highlight onto a view of panels, one element per paradigm: a hidden category hides its
// panel, and a search that leaves a panel out fades it to the opacity it gives the paradigm (`--o`) and
// takes it out of the tab order; nothing else fades a panel
export function applyPanels(panels: Iterable<readonly [number, HTMLElement]>, h: Highlight): void {
  for (const [id, node] of panels) {
    const s = h.paradigms.get(id);
    if (!s) continue;
    node.hidden = s.off;
    node.style.setProperty("--o", String(s.hidden ? s.opacity : 1));
    node.classList.toggle("is-hidden", s.hidden);
    node.tabIndex = s.hidden ? -1 : 0;
  }
}
