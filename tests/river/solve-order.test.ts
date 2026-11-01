import { describe, expect, test } from "vitest";
import { buildModel, loadModel } from "../../src/lib/model";
import { keptOrder, seedOrder } from "../../scripts/river/order";
import { PINNED_RIVER } from "../../src/lib/river/pinned";
import { riverData } from "../../src/lib/river/strands";
import paradigmsJson from "../../src/data/paradigms.json";
import relationshipsJson from "../../src/data/relationships.json";
import peopleJson from "../../src/data/people.json";
import worksJson from "../../src/data/works.json";

describe("the river's band order across re-solves", () => {
  test("is kept when the pin lists exactly the programmes", () => {
    expect(keptOrder([3, 1, 2], [1, 2, 3])).toEqual([3, 1, 2]);
  });
  test("is solved afresh when a programme is added or removed", () => {
    expect(keptOrder([3, 1, 2], [1, 2, 3, 4])).toBeNull();
    expect(keptOrder([3, 1, 2], [1, 2])).toBeNull();
  });
});

describe("the braid's start", () => {
  test("is the pinned band order while the programmes are the same", () => {
    const { programmes, relationships } = riverData(loadModel());
    expect(seedOrder(PINNED_RIVER.perm, programmes, relationships)).toEqual(PINNED_RIVER.perm);
  });

  test("leaves out a programme no longer drawn, and puts a new one after its strongest partner, or last", () => {
    // two ongoing programmes as partners, so an influence in 2020 lies within both
    const [weak, strong] = paradigmsJson.filter((p) => (p.kind ?? "programme") === "programme" && p.end_year === null).slice(0, 2);
    const added = { ...weak!, id: 998, name: "Linked Programme", start_year: 2010, peak_start: 2015, peak_end: 2020, end_year: null };
    const extra = [added, { ...added, id: 999, name: "Unlinked Programme" }];
    const links = [
      { id: 998, source_id: weak!.id, target_id: 998, strength: 4, type: "Foundation", year: 2020 },
      { id: 999, source_id: 998, target_id: strong!.id, strength: 7, type: "Application", year: 2020 },
    ];
    const model = buildModel({ paradigms: [...paradigmsJson, ...extra], relationships: [...relationshipsJson, ...links], works: worksJson, people: peopleJson });
    const { programmes, relationships } = riverData(model);
    const pinned = PINNED_RIVER.perm, at = pinned.indexOf(strong!.id) + 1;
    expect(seedOrder([...pinned, 997], programmes, relationships)).toEqual([...pinned.slice(0, at), 998, ...pinned.slice(at), 999]);
  });

  test("puts several new programmes on one partner by their link's strength, then id, each followed by its own", () => {
    const partner = paradigmsJson.find((p) => (p.kind ?? "programme") === "programme" && p.end_year === null)!;
    const base = { ...partner, peak_start: 2016, peak_end: 2020, end_year: null };
    const extra = [
      { ...base, id: 997, name: "Strong Early", start_year: 2008 },
      { ...base, id: 996, name: "Weak Late", start_year: 2012 },
      { ...base, id: 995, name: "Weak Late Too", start_year: 2012 },
      { ...base, id: 994, name: "Child of Strong Early", start_year: 2015 },
    ];
    const link = (id: number, source: number, target: number, strength: number) => ({ id, source_id: source, target_id: target, strength, type: "Foundation", year: 2020 });
    const links = [link(997, partner.id, 997, 8), link(996, partner.id, 996, 5), link(995, partner.id, 995, 5), link(994, 997, 994, 6)];
    const model = buildModel({ paradigms: [...paradigmsJson, ...extra], relationships: [...relationshipsJson, ...links], works: worksJson, people: peopleJson });
    const { programmes, relationships } = riverData(model);
    const pinned = PINNED_RIVER.perm, at = pinned.indexOf(partner.id) + 1;
    const want = [...pinned.slice(0, at), 997, 994, 995, 996, ...pinned.slice(at)];
    expect(seedOrder(pinned, programmes, relationships)).toEqual(want);
    // the data's order does not matter
    expect(seedOrder(pinned, [...programmes].reverse(), [...relationships].reverse())).toEqual(want);
  });
});
