import { describe, expect, it } from "vitest";
import type { ViewContext } from "../../src/lib/view/types";
import { Graph } from "../../src/lib/view/graph";
import { applyPanels, computeHighlight } from "../../src/lib/view/highlight";

// A chain 1 → 2 → 3 → 4 → 5, a side edge 2 → 6, and 7 unconnected
const paradigms = new Map([1, 2, 3, 4, 5, 6, 7].map((id) => [id, { id, category: "c" }]));
const edges = [
  { id: 12, sourceId: 1, targetId: 2 },
  { id: 23, sourceId: 2, targetId: 3 },
  { id: 34, sourceId: 3, targetId: 4 },
  { id: 45, sourceId: 4, targetId: 5 },
  { id: 26, sourceId: 2, targetId: 6 },
];
const ctx = { graph: new Graph(edges), paradigms, relationships: new Map(edges.map((e) => [e.id, e])), people: new Map() } as unknown as ViewContext;
const select = (id: number) => computeHighlight(ctx, { selected: { kind: "paradigm", id }, hovered: null, hoveredInfluence: null, matches: () => true });

describe("a selected paradigm", () => {
  const h = select(2);
  it("lights itself at full opacity and its direct neighbours a step below, so the selection stands out", () => {
    expect(h.paradigms.get(2)).toMatchObject({ opacity: 1, lit: true, focus: true });
    for (const id of [1, 3, 6]) expect(h.paradigms.get(id)).toMatchObject({ opacity: 0.68, lit: true });
  });
  it("lights the connections that touch it", () => {
    for (const id of [12, 23, 26]) expect(h.influences.get(id)).toMatchObject({ opacity: 1, lit: true });
    expect(h.influences.get(34)!.lit).toBe(false);
  });
  it("fades two steps away below the neighbours, and further steps below that", () => {
    expect(h.paradigms.get(4)!.opacity).toBeCloseTo(0.42);
    expect(h.paradigms.get(5)!.opacity).toBeLessThan(0.42);
    expect(h.paradigms.get(5)!.opacity).toBeGreaterThan(h.paradigms.get(7)!.opacity);
  });
});

describe("people", () => {
  // Person 0 bridges 1 and 3; person 1 belongs to 7 only
  const people = new Map([
    [0, { id: 0, name: "Bridge", affiliations: [{ paradigmId: 1 }, { paradigmId: 3 }] }],
    [1, { id: 1, name: "Loner", affiliations: [{ paradigmId: 7 }] }],
  ]);
  const withPeople = { ...ctx, people } as unknown as ViewContext;
  const run = (over: object) => computeHighlight(withPeople, { selected: null, hovered: null, hoveredInfluence: null, matches: () => true, ...over });

  it("a selected person lights their paradigms and fades the rest", () => {
    const h = run({ selected: { kind: "person", id: 0 } });
    for (const id of [1, 3]) expect(h.paradigms.get(id)).toMatchObject({ opacity: 1, lit: true, focus: true });
    for (const id of [2, 4, 7]) expect(h.paradigms.get(id)!.opacity).toBeLessThan(0.2);
    expect(h.people.get(0)).toMatchObject({ focus: true, lit: true, opacity: 1 });
    expect(h.people.get(1)!.opacity).toBeLessThan(0.2);
  });
  it("hovering another bar leaves a selected person's paradigms at full strength", () => {
    const h = run({ selected: { kind: "person", id: 0 }, hovered: 5 });
    for (const id of [1, 3]) expect(h.paradigms.get(id)!.opacity).toBe(1);
  });
  it("a selected person fades every influence", () => {
    const h = run({ selected: { kind: "person", id: 0 } });
    for (const id of [12, 23, 34]) expect(h.influences.get(id)!.opacity).toBeLessThan(0.1);
  });
  it("a selected paradigm lights its people and fades the others with their paradigms", () => {
    const h = run({ selected: { kind: "paradigm", id: 3 } });
    expect(h.people.get(0)).toMatchObject({ lit: true, opacity: 1 });
    expect(h.people.get(1)!.lit).toBe(false);
    expect(h.people.get(1)!.opacity).toBe(h.paradigms.get(7)!.opacity);
  });
  it("a hovered person lights their paradigms", () => {
    const h = run({ hoveredPerson: 1 });
    expect(h.paradigms.get(7)!.lit).toBe(true);
    expect(h.people.get(1)!.lit).toBe(true);
    expect(h.paradigms.get(1)!.lit).toBe(false);
  });
  it("hides a person whose paradigms are all hidden", () => {
    const h = run({ matches: (p: { id: number }) => p.id !== 7 });
    expect(h.people.get(1)!.hidden).toBe(true);
    expect(h.people.get(0)!.hidden).toBe(false);
  });
});

describe("hover", () => {
  const works = [{ id: 9, anchorId: 2, touches: [4] }];
  const withWorks = { ...ctx, data: { works } } as unknown as ViewContext;
  const run = (over: object) => computeHighlight(withWorks, { selected: null, hovered: null, hoveredInfluence: null, matches: () => true, ...over });
  it("marks only the hovered bar as hovered, not its lit neighbours", () => {
    const h = run({ hovered: 2 });
    expect(h.paradigms.get(2)!.hovered).toBe(true);
    expect(h.paradigms.get(1)!.lit).toBe(true);
    expect(h.paradigms.get(1)!.hovered).toBe(false);
  });
  it("a hovered work lights its anchor and the paradigms it touches, and names itself", () => {
    const h = run({ hoveredWork: 9 });
    for (const id of [2, 4]) expect(h.paradigms.get(id)).toMatchObject({ lit: true, opacity: 1 });
    expect(h.paradigms.get(3)!.lit).toBe(false);
    expect(h.work).toBe(9);
  });
  it("a hovered person is hovered, a person lit through a paradigm is not", () => {
    const people = new Map([[0, { id: 0, name: "P", affiliations: [{ paradigmId: 2 }] }]]);
    const c = { ...ctx, people, data: { works } } as unknown as ViewContext;
    const on = computeHighlight(c, { selected: null, hovered: null, hoveredInfluence: null, hoveredPerson: 0, matches: () => true });
    const via = computeHighlight(c, { selected: null, hovered: 2, hoveredInfluence: null, matches: () => true });
    expect(on.people.get(0)!.hovered).toBe(true);
    expect(via.people.get(0)).toMatchObject({ lit: true, hovered: false });
  });
});

describe("filters", () => {
  const run = (over: object) => computeHighlight(ctx, { selected: null, hovered: null, hoveredInfluence: null, matches: () => true, ...over });
  it("tells a bar in a hidden category from one the search fades", () => {
    // 1 is in a hidden category, 2 fails the search only
    const h = run({ matches: (p: { id: number }) => p.id > 2, shown: (p: { id: number }) => p.id !== 1 });
    expect(h.paradigms.get(1)).toMatchObject({ hidden: true, off: true });
    expect(h.paradigms.get(2)).toMatchObject({ hidden: true, off: false });
    expect(h.paradigms.get(3)).toMatchObject({ hidden: false, off: false });
  });
  it("counts every hidden bar as left out when the categories are not given", () => {
    expect(run({ matches: (p: { id: number }) => p.id !== 4 }).paradigms.get(4)!.off).toBe(true);
  });
  it("carries the selection", () => {
    expect(select(3).selected).toEqual({ kind: "paradigm", id: 3 });
    expect(run({}).selected).toBeNull();
  });
});

describe("panels", () => {
  // what applyPanels writes on an element, without a DOM
  const panel = () => {
    const props = new Map<string, string>(), classes = new Set<string>();
    return { hidden: false, tabIndex: 0, props, classes, style: { setProperty: (k: string, v: string) => props.set(k, v) }, classList: { toggle: (c: string, on: boolean) => (on ? classes.add(c) : classes.delete(c)) } };
  };
  it("hides a hidden category's panel, fades one the search leaves out as it fades a bar, and fades no other", () => {
    // 1 in a hidden category, 2 failing the search, 3 shown, 4 two steps from the selection
    const h = computeHighlight(ctx, { selected: { kind: "paradigm", id: 2 }, hovered: null, hoveredInfluence: null, matches: (p: { id: number }) => p.id > 2, shown: (p: { id: number }) => p.id !== 1 });
    const els = new Map([1, 2, 3, 4].map((id) => [id, panel()]));
    applyPanels([...els] as unknown as [number, HTMLElement][], h);
    expect(els.get(1)).toMatchObject({ hidden: true, tabIndex: -1 });
    expect(els.get(2)).toMatchObject({ hidden: false, tabIndex: -1 });
    expect(els.get(2)!.props.get("--o")).toBe(String(h.paradigms.get(2)!.opacity));
    expect(h.paradigms.get(2)!.opacity).toBeLessThanOrEqual(0.1);
    expect(els.get(2)!.classes.has("is-hidden")).toBe(true);
    for (const id of [3, 4]) expect(els.get(id)).toMatchObject({ hidden: false, tabIndex: 0 });
    expect(h.paradigms.get(4)!.opacity).toBeLessThan(1);
    for (const id of [3, 4]) expect(els.get(id)!.props.get("--o")).toBe("1");
  });
});
