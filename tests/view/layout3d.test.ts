import { describe, expect, it } from "vitest";
import { CONFIG } from "../../src/lib/config";
import { buildNetworkLayout, buildViewData } from "../../src/lib/view/data";
import { layout3d } from "../../src/lib/view/layout3d";

const data = buildViewData();
const run = () => layout3d(data.paradigms, data.relationships);
const served = buildNetworkLayout(data);
const graph = run();

describe("3d layout", () => {
  it("places everything", () => {
    expect(graph.nodes.length).toBe(data.paradigms.length);
    expect(graph.links.length).toBe(data.relationships.length);
  });
  it("is the same on every run", () => {
    expect(run()).toEqual(run());
  });
  it("stays inside the cube", () => {
    const b = CONFIG.graph.bound;
    for (const n of run().nodes) for (const v of [n.x, n.y, n.z]) expect(Math.abs(v)).toBeLessThanOrEqual(b);
  });
  it("keeps the cleared radii apart", () => {
    const kinds = new Map(data.paradigms.map((p) => [p.id, p.kind]));
    const clear = (n: { id: number; r: number }) => (kinds.get(n.id) === "discipline" ? CONFIG.graph.disciplineCollideRadius : n.r);
    const nodes = run().nodes;
    const overlaps: string[] = [];
    for (let i = 0; i < nodes.length; i++)
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const c = nodes[j];
        const d = Math.hypot(a.x - c.x, a.y - c.y, a.z - c.z);
        if (d < clear(a) + clear(c)) overlaps.push(`${a.id}/${c.id}: ${d.toFixed(1)} < ${(clear(a) + clear(c)).toFixed(1)}`);
      }
    expect(overlaps).toEqual([]);
  });
  it("draws disciplines as balloons around a core a little wider than their influences", () => {
    const kinds = new Map(data.paradigms.map((p) => [p.id, p.kind]));
    for (const n of run().nodes) {
      if (kinds.get(n.id) === "discipline") {
        expect(n.core).toBe(CONFIG.graph.disciplineCoreRadius);
        expect(n.core * 2).toBeGreaterThan(CONFIG.graph.disciplineEdgeWidth);
        expect(n.core * 2).toBeLessThan(CONFIG.graph.disciplineEdgeWidth * 2);
        expect(n.r).toBeGreaterThan(CONFIG.graph.radiusRange[1] * 2);
      } else expect(n.core).toBe(n.r);
    }
  });
  it("uses a real third dimension", () => {
    const zs = run().nodes.map((n) => n.z);
    expect(Math.max(...zs) - Math.min(...zs)).toBeGreaterThan(100);
  });
});

import { layoutPeople } from "../../src/lib/view/layout3d";

describe("people layout", () => {
  const kinds = new Map(data.paradigms.map((p) => [p.id, p.kind]));
  const place = () => layoutPeople(graph.nodes, kinds, data.people);
  const people = place();
  const at = new Map(people.nodes.map((n) => [n.id, n]));
  const paradigm = new Map(graph.nodes.map((n) => [n.id, n]));
  const dist = (a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);

  // lays the people out twice, which runs past five seconds on a loaded machine
  it("places every person, the same on every run", { timeout: 20_000 }, () => {
    expect(people.nodes.length).toBe(data.people.length);
    expect(place()).toEqual(people);
  });
  it("leaves the paradigms where they are", () => {
    expect(run().nodes).toEqual(graph.nodes);
  });
  it("is served rounded to a tenth of a unit, everyone in place", () => {
    const near = (a: { x: number; y: number; z: number; r: number }, b: typeof a) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.z - b.z)) <= 0.05 + 1e-9 && Math.abs(a.r - b.r) <= 0.005 + 1e-9;
    expect(served.graph.nodes.map((n) => n.id)).toEqual(graph.nodes.map((n) => n.id));
    expect(served.graph.nodes.every((n, i) => near(n, graph.nodes[i]!))).toBe(true);
    expect(served.people.nodes.every((n, i) => n.id === people.nodes[i]!.id && near(n, people.nodes[i]!))).toBe(true);
    expect(served.graph.links.map((l) => l.id)).toEqual(graph.links.map((l) => l.id));
    expect(JSON.stringify(served).match(/\.\d{3,}/)).toBeNull();
  });
  it("stays inside the cube", () => {
    const b = CONFIG.graph.bound;
    for (const n of people.nodes) for (const v of [n.x, n.y, n.z]) expect(Math.abs(v)).toBeLessThanOrEqual(b);
  });
  // the cube is wide enough when few people are pressed against its faces and no paradigm is:
  // past 5 % of the people, or with a paradigm on a face, CONFIG.graph.bound is to grow
  it("presses under 5 % of the people and no paradigm against the cube's faces", () => {
    const b = CONFIG.graph.bound;
    const onFace = (n: { x: number; y: number; z: number }) => Math.max(Math.abs(n.x), Math.abs(n.y), Math.abs(n.z)) >= b - 0.5;
    const share = people.nodes.filter(onFace).length / people.nodes.length;
    expect(share).toBeLessThan(0.05);
    expect(graph.nodes.filter(onFace).map((n) => n.id)).toEqual([]);
  });
  it("grows a person with every paradigm they belong to, the most connected largest", () => {
    const counts = [...new Set(data.people.map((p) => p.affiliations.length))].sort((a, b) => a - b);
    const rs = counts.map((n) => at.get(data.people.find((p) => p.affiliations.length === n)!.id)!.r);
    expect(new Set(rs).size).toBe(counts.length);
    expect(rs).toEqual([...rs].sort((a, b) => a - b));
    expect([rs[0], rs[rs.length - 1]]).toEqual([...CONFIG.graph.people.radius]);
  });
  it("keeps people off the programme spheres", () => {
    const hits: string[] = [];
    for (const n of people.nodes)
      for (const p of graph.nodes)
        if (kinds.get(p.id) === "programme" && dist(n, p) < n.r + p.r) hits.push(`${data.people[n.id]!.name} in ${p.id}`);
    expect(hits).toEqual([]);
  });
  it("puts a person of disciplines only outside the balloon", () => {
    const inside: string[] = [];
    for (const person of data.people) {
      if (!person.affiliations.every((a) => kinds.get(a.paradigmId) === "discipline")) continue;
      for (const a of person.affiliations) if (dist(at.get(person.id)!, paradigm.get(a.paradigmId)!) < CONFIG.graph.disciplineRadius * 0.9) inside.push(`${person.name} in ${a.paradigmId}`);
    }
    expect(inside).toEqual([]);
  });
  it("keeps every discipline's balloon inside the cube", () => {
    const b = CONFIG.graph.bound - CONFIG.graph.disciplineRadius;
    for (const n of graph.nodes) if (kinds.get(n.id) === "discipline") for (const v of [n.x, n.y, n.z]) expect(Math.abs(v)).toBeLessThanOrEqual(b);
  });
  // two overlapping balloons pressed into a corner of the cube, their people starting near their
  // centres: the clamp to the cube must not hold anyone inside them (with the balloons reaching
  // past the faces and no move out of them, it held one of these people at a centre; either
  // guard alone keeps them all out)
  it("keeps a person of disciplines only outside their balloons in a corner of the cube", () => {
    const g = CONFIG.graph;
    const b = g.bound - g.disciplineRadius;
    const corner = [
      { id: 0, x: b, y: b, z: b, r: g.disciplineRadius, core: g.disciplineCoreRadius },
      { id: 1, x: b - 60, y: b, z: b, r: g.disciplineRadius, core: g.disciplineCoreRadius },
      { id: 2, x: b - 200, y: b - 100, z: b, r: 12, core: 12 },
    ];
    const k = new Map<number, "discipline" | "programme">([[0, "discipline"], [1, "discipline"], [2, "programme"]]);
    const person = (id: number, ps: number[]) => ({ id, name: `p${id}`, slug: `p${id}`, affiliations: ps.map((paradigmId) => ({ paradigmId, key: true, note: "" })) });
    // a crowd, so that some start out towards the corner, where the cube stops them
    const groups = [...Array(150).fill([0]), ...Array(8).fill([1]), ...Array(30).fill([0, 1]), [0, 2]] as number[][];
    const folk = groups.map((ps, i) => person(i, ps));
    const placed = layoutPeople(corner, k, folk);
    const inside: string[] = [];
    for (const p of folk.filter((f) => f.affiliations.every((a) => k.get(a.paradigmId) === "discipline")))
      for (const a of p.affiliations) {
        const d = dist(placed.nodes[p.id]!, corner[a.paradigmId]!);
        if (d < g.disciplineRadius * 0.9) inside.push(`${p.name} in ${a.paradigmId}: ${d.toFixed(1)}`);
      }
    expect(inside).toEqual([]);
    for (const n of placed.nodes) for (const v of [n.x, n.y, n.z]) expect(Math.abs(v)).toBeLessThanOrEqual(g.bound);
  });
  it("keeps a single-paradigm person near their paradigm", () => {
    const far: string[] = [];
    for (const person of data.people) {
      if (person.affiliations.length !== 1) continue;
      const p = paradigm.get(person.affiliations[0]!.paradigmId)!;
      const limit = (kinds.get(p.id) === "discipline" ? CONFIG.graph.disciplineRadius : p.r) + 3 * CONFIG.graph.people.linkDistance;
      if (dist(at.get(person.id)!, p) > limit) far.push(person.name);
    }
    expect(far).toEqual([]);
  });
});
