// Which influences a selection draws as the counter-river
import { describe, expect, it } from "vitest";
import { buildViewData } from "../../src/lib/view/data";
import { counterOf } from "../../src/lib/view/counter";
import type { Highlight } from "../../src/lib/view/highlight";
import type { Selected } from "../../src/lib/view/selection";

const data = buildViewData();
const kind = new Map(data.paradigms.map((p) => [p.id, p.kind]));
const fromDisciplines = data.relationships.filter((r) => kind.get(r.sourceId) === "discipline" && kind.get(r.targetId) === "programme");
const h = (selected: Selected, off: number[] = []) => ({ selected, paradigms: new Map(data.paradigms.map((p) => [p.id, { off: off.includes(p.id) }])) }) as unknown as Highlight;
const ids = (list: { id: number }[]) => list.map((i) => i.id).sort((a, b) => a - b);

describe("the counter-river's influences", () => {
  it("are a selected discipline's into programmes", () => {
    expect(ids(counterOf(h({ kind: "paradigm", id: 21 }), data, { disciplineInfluences: false }))).toEqual(ids(fromDisciplines.filter((r) => r.sourceId === 21)));
  });
  it("are none for a programme with the switch off", () => {
    expect(counterOf(h({ kind: "paradigm", id: 17 }), data, { disciplineInfluences: false })).toEqual([]);
  });
  it("are a programme's from disciplines with the switch on", () => {
    expect(ids(counterOf(h({ kind: "paradigm", id: 17 }), data, { disciplineInfluences: true }))).toEqual(ids(fromDisciplines.filter((r) => r.targetId === 17)));
  });
  it("are the one influence selected from a discipline", () => {
    const r = fromDisciplines[0]!;
    expect(counterOf(h({ kind: "relationship", id: r.id }), data, { disciplineInfluences: false }).map((i) => i.id)).toEqual([r.id]);
  });
  it("are none for an influence between programmes", () => {
    const r = data.relationships.find((q) => kind.get(q.sourceId) === "programme" && kind.get(q.targetId) === "programme")!;
    expect(counterOf(h({ kind: "relationship", id: r.id }), data, { disciplineInfluences: true })).toEqual([]);
  });
  it("leave out a programme whose category is hidden", () => {
    expect(counterOf(h({ kind: "paradigm", id: 21 }, [63]), data, { disciplineInfluences: false }).some((i) => i.target === 63)).toBe(false);
  });
  it("are none with nothing selected", () => {
    expect(counterOf(h(null), data, { disciplineInfluences: true })).toEqual([]);
  });
  it("carry the influence's year and strength", () => {
    const r = fromDisciplines.find((q) => q.sourceId === 21 && q.targetId === 17)!;
    expect(counterOf(h({ kind: "paradigm", id: 21 }), data, { disciplineInfluences: false }).find((i) => i.id === r.id)).toEqual({ id: r.id, source: 21, target: 17, year: r.year, strength: r.strength });
  });
});
