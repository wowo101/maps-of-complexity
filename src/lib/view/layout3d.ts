// The 3D force layout, computed at build time: link, charge, collision and centring
// forces in three dimensions, seeded, positions clamped to a cube around the origin.

import { extent, randomLcg, scaleLinear, scaleSqrt } from "d3";
import { forceCollide, forceLink, forceManyBody, forceSimulation, forceX, forceY, forceZ, type Node3D } from "d3-force-3d";
import { CONFIG } from "../config";
import { widthWeight } from "../influence-width";
import type { ParadigmKind } from "../model";
import type { ViewParadigm, ViewPerson, ViewRelationship } from "./types";
import { influenceScale } from "./influence";

export interface Layout3D {
  // `r` is the drawn radius; `core` is the radius influences leave from. They differ only
  // for disciplines, whose balloon is far larger than the core at its centre.
  nodes: { id: number; x: number; y: number; z: number; r: number; core: number }[];
  // Width at the source, by relationship
  links: { id: number; w: number }[];
}

export interface PeopleLayout {
  // By person id; `r` is the drawn radius
  nodes: { id: number; x: number; y: number; z: number; r: number }[];
}

// Node radius from peak significance (disciplines fixed), influence width from strength,
// and link distance from strength, short when the source is a discipline
function graphScales(paradigms: ViewParadigm[]) {
  const g = CONFIG.graph;
  const programmes = paradigms.filter((p) => p.kind === "programme");
  const [minSig, maxSig] = extent(programmes, (p) => p.significance) as [number, number];
  const radius = scaleSqrt().domain([minSig, maxSig]).range(g.radiusRange).clamp(true);
  const edgeWidth = (strength: number) => g.edgeWidth[0] + (g.edgeWidth[1] - g.edgeWidth[0]) * widthWeight(strength);
  const linkDistance = scaleLinear().domain([1, 10]).range(g.linkDistance).clamp(true);
  return {
    radius: (p: ViewParadigm) => (p.kind === "discipline" ? g.disciplineRadius : radius(p.significance)),
    core: (p: ViewParadigm) => (p.kind === "discipline" ? g.disciplineCoreRadius : radius(p.significance)),
    // What the layout keeps clear of other nodes
    collide: (p: ViewParadigm) => (p.kind === "discipline" ? g.disciplineCollideRadius : radius(p.significance)),
    edgeWidth: (source: ViewParadigm, strength: number) => (source.kind === "discipline" ? g.disciplineEdgeWidth : edgeWidth(strength)),
    linkDistance: (source: ViewParadigm, strength: number) => (source.kind === "discipline" ? g.disciplineLinkDistance : linkDistance(strength)),
  };
}

interface N extends Node3D {
  id: number;
  r: number;
  core: number;
  collide: number;
}
interface L {
  id: number;
  source: N;
  target: N;
  distance: number;
}

export function layout3d(paradigms: ViewParadigm[], relationships: ViewRelationship[]): Layout3D {
  const g = CONFIG.graph;
  const scales = graphScales(paradigms);
  const byParadigm = new Map(paradigms.map((p) => [p.id, p]));
  // Nodes start on a spiral around the origin, lifted in z by index, in data order
  const nodes: N[] = paradigms.map((p, i) => {
    const spiral = 10 * Math.sqrt(0.5 + i);
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    return { id: p.id, r: scales.radius(p), core: scales.core(p), collide: scales.collide(p), x: spiral * Math.cos(angle), y: spiral * Math.sin(angle), z: (i - paradigms.length / 2) * 2 };
  });
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const links: L[] = relationships.map((r) => ({ id: r.id, source: byId.get(r.sourceId)!, target: byId.get(r.targetId)!, distance: scales.linkDistance(byParadigm.get(r.sourceId)!, r.strength) }));
  const sim = forceSimulation(nodes, 3)
    .randomSource(randomLcg(CONFIG.graph.seed))
    .force("link", forceLink<N, L>(links).id((n) => n.id).distance((l) => l.distance))
    .force("charge", forceManyBody<N>().strength(g.charge))
    .force("collide", forceCollide<N>().radius((n) => n.collide + g.collidePadding).iterations(2))
    .force("x", forceX<N>(0).strength(g.centring))
    .force("y", forceY<N>(0).strength(g.centring))
    .force("z", forceZ<N>(0).strength(g.centring))
    .stop();
  // a discipline's centre stays a balloon's radius inside the cube, so its whole balloon is inside it
  // and a person can always be placed on its surface (layoutPeople)
  const isDiscipline = new Set(paradigms.filter((p) => p.kind === "discipline").map((p) => p.id));
  const clampTo = (v: number, b: number) => Math.min(Math.max(v, -b), b);
  do {
    sim.tick();
    for (const n of nodes) {
      const b = isDiscipline.has(n.id) ? g.bound - g.disciplineRadius : g.bound;
      n.x = clampTo(n.x, b);
      n.y = clampTo(n.y, b);
      n.z = clampTo(n.z, b);
    }
  } while (sim.alpha() >= sim.alphaMin());
  return {
    nodes: nodes.map((n) => ({ id: n.id, x: n.x, y: n.y, z: n.z, r: n.r, core: n.core })),
    links: relationships.map((r) => ({ id: r.id, w: scales.edgeWidth(byParadigm.get(r.sourceId)!, r.strength) })),
  };
}

interface P extends Node3D {
  id: number;
  r: number;
  person: boolean;
}

// People placed around the paradigms by a second force pass in which every paradigm is
// pinned: links pull each person towards their paradigms, from a balloon's surface for a
// discipline, people repel only each other, nobody enters a programme's sphere, and a person of
// disciplines only is kept outside their balloons
export function layoutPeople(paradigms: Layout3D["nodes"], kinds: Map<number, ParadigmKind>, people: ViewPerson[]): PeopleLayout {
  const g = CONFIG.graph;
  const c = g.people;
  const random = randomLcg(CONFIG.graph.seed);
  const fixed: P[] = paradigms.map((n) => ({ id: n.id, r: kinds.get(n.id) === "discipline" ? g.disciplineCollideRadius : n.r, person: false, x: n.x, y: n.y, z: n.z, fx: n.x, fy: n.y, fz: n.z }));
  const byId = new Map(fixed.map((n) => [n.id, n]));
  const surface = (id: number) => (kinds.get(id) === "discipline" ? g.disciplineRadius : byId.get(id)!.r);
  const rank = influenceScale(people);
  const radius = (n: number) => c.radius[0] + (c.radius[1] - c.radius[0]) * rank(n);
  const nodes: P[] = people.map((person) => {
    const at = person.affiliations.map((a) => byId.get(a.paradigmId)!);
    const mean = (k: "x" | "y" | "z") => at.reduce((sum, n) => sum + n[k], 0) / at.length + (random() - 0.5) * 40;
    return { id: person.id, r: radius(person.affiliations.length), person: true, x: mean("x"), y: mean("y"), z: mean("z") };
  });
  const links = people.flatMap((person, i) =>
    person.affiliations.map((a) => ({ source: nodes[i]!, target: byId.get(a.paradigmId)!, distance: surface(a.paradigmId) + (person.affiliations.length > 1 ? c.bridgeLinkDistance : c.linkDistance) })),
  );
  const sim = forceSimulation<P>([...fixed, ...nodes], 3)
    .randomSource(randomLcg(CONFIG.graph.seed))
    .force("link", forceLink<P, { source: P; target: P; distance: number }>(links).distance((l) => l.distance))
    .force("charge", forceManyBody<P>().strength((n) => (n.person ? c.charge : 0)))
    .force("collide", forceCollide<P>().radius((n) => n.r + c.collidePadding).iterations(2))
    .stop();
  // a person of disciplines only is moved out of their own balloons after every tick
  const own = people.map((person) => (person.affiliations.every((a) => kinds.get(a.paradigmId) === "discipline") ? person.affiliations.map((a) => byId.get(a.paradigmId)!) : []));
  const clamp = (v: number) => Math.min(Math.max(v, -g.bound), g.bound);
  do {
    sim.tick();
    nodes.forEach((n, i) => {
      n.x = clamp(n.x);
      n.y = clamp(n.y);
      n.z = clamp(n.z);
      if (own[i]!.length) outsideBalloons(n, own[i]!, g.disciplineRadius);
    });
  } while (sim.alpha() >= sim.alphaMin());
  return { nodes: nodes.map((n) => ({ id: n.id, x: n.x, y: n.y, z: n.z, r: n.r })) };
}

type V = { x: number; y: number; z: number };
const sub = (a: V, b: V): V => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const dot = (a: V, b: V) => a.x * b.x + a.y * b.y + a.z * b.z;

// A point inside any of the balls (centres `cs`, radius `R`) moves along the ray from the centres'
// mean through the point to where the ray leaves the last of them: outside every ball, on the
// surface of one, and so inside the cube, since every centre is at least R inside it (layout3d).
// A point exactly at the mean takes the ray along x.
function outsideBalloons(n: P, cs: V[], R: number) {
  if (!cs.some((c) => dot(sub(n, c), sub(n, c)) < R * R)) return;
  const m = { x: cs.reduce((s, c) => s + c.x, 0) / cs.length, y: cs.reduce((s, c) => s + c.y, 0) / cs.length, z: cs.reduce((s, c) => s + c.z, 0) / cs.length };
  const v = sub(n, m);
  const l = Math.sqrt(dot(v, v));
  const d = l > 1e-9 ? { x: v.x / l, y: v.y / l, z: v.z / l } : { x: 1, y: 0, z: 0 };
  let t = 0;
  for (const c of cs) {
    const w = sub(m, c);
    const b = dot(w, d);
    const disc = b * b - (dot(w, w) - R * R);
    if (disc > 0) t = Math.max(t, -b + Math.sqrt(disc));
  }
  Object.assign(n, { x: m.x + t * d.x, y: m.y + t * d.y, z: m.z + t * d.z, vx: 0, vy: 0, vz: 0 });
}
