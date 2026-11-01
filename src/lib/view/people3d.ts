// People in the network view, in the ink colour so they never compete with the category
// colours, graded by how many paradigms each belongs to: the more, the larger and the darker,
// the most connected in full ink, and from three on, labelled. People of several paradigms are always drawn; a person of one
// appears while that paradigm is selected or hovered. A hairline joins each person to their
// paradigms; while the person is hovered or selected, each becomes a thicker line in the
// colour of the paradigm it reaches.

import * as THREE from "three";
import { CSS2DObject } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import type { Selected } from "./selection";
import type { PeopleLayout } from "./layout3d";
import type { ViewData } from "./types";
import type { Highlight } from "./highlight";
import { influenceScale } from "./influence";

const LINE_OPACITY = 0.3;
const HOT_RADIUS = 2;
const LIT_EMISSIVE = 0.35;
// Paradigms from which a person is labelled at rest
const LABELLED = 3;
// The ink runs faint for most people and darkens fast towards the most connected
const INK_CURVE = 1.6;

interface PeopleLayer {
  // A person is hidden with all their paradigms, a line with the paradigm it reaches
  apply(h: Highlight, disciplinesShown: boolean): void;
  setVisible(on: boolean): void;
  // Every person's label and its rank, for the network's labels to give way
  labels(): { el: HTMLElement; rank: number }[];
  // Re-reads the ink and category colours
  setTheme(): void;
  // What the pointer can hit
  pickable: THREE.Object3D[];
  // How many people are drawn now
  shown(): number;
}

type Point = { x: number; y: number; z: number };

// `placed` gives the people's positions, `ink` the faintest and the strongest ink; `colourOf` a paradigm's category colour
export function drawPeople(scene: THREE.Scene, data: ViewData, placed: PeopleLayout, paradigms: Map<number, Point>, ink: () => [THREE.Color, THREE.Color], colourOf: (id: number) => THREE.Color): PeopleLayer {
  const group = new THREE.Group();
  group.visible = false;
  scene.add(group);
  const positions = new Map(placed.nodes.map((n) => [n.id, n]));
  const kinds = new Map(data.paradigms.map((p) => [p.id, p.kind]));
  const up = new THREE.Vector3(0, 1, 0);
  // The ink of a person of n paradigms, from the faintest at one to the strongest for the most
  const rank = influenceScale(data.people);
  const shade = (n: number) => {
    const [faint, strong] = ink();
    return faint.clone().lerp(strong, rank(n) ** INK_CURVE);
  };

  interface Drawn {
    id: number;
    count: number;
    sphere: THREE.Mesh<THREE.SphereGeometry, THREE.MeshLambertMaterial>;
    // A hairline and a thicker coloured line to each paradigm
    links: { end: number; line: THREE.Line<THREE.BufferGeometry, THREE.LineBasicMaterial>; hot: THREE.Mesh<THREE.CylinderGeometry, THREE.MeshLambertMaterial> }[];
    label: HTMLElement;
    labelObject: CSS2DObject;
    // its label's rank among the network's labels (space.ts): the selection's and the hover's, then lit
    rank: number;
  }
  const drawn: Drawn[] = data.people.map((person) => {
    const at = positions.get(person.id)!;
    const count = person.affiliations.length;
    const p = new THREE.Vector3(at.x, at.y, at.z);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(at.r, 14, 10), new THREE.MeshLambertMaterial({ color: shade(count), transparent: true }));
    sphere.position.copy(p);
    sphere.userData = { kind: "person", id: person.id } satisfies Selected;
    group.add(sphere);
    const links = person.affiliations.map(({ paradigmId: end }) => {
      const n = paradigms.get(end)!;
      const q = new THREE.Vector3(n.x, n.y, n.z);
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p, q]), new THREE.LineBasicMaterial({ color: shade(count), transparent: true, opacity: LINE_OPACITY, depthWrite: false }));
      const hot = new THREE.Mesh(new THREE.CylinderGeometry(HOT_RADIUS, HOT_RADIUS, Math.max(p.distanceTo(q), 1), 8), new THREE.MeshLambertMaterial({ color: colourOf(end) }));
      hot.position.copy(p).lerp(q, 0.5);
      hot.quaternion.setFromUnitVectors(up, q.clone().sub(p).normalize());
      hot.visible = false;
      group.add(line, hot);
      return { end, line, hot };
    });
    const label = document.createElement("div");
    label.className = "p3d-person";
    label.textContent = person.name;
    const labelObject = new CSS2DObject(label);
    labelObject.position.copy(p).add(new THREE.Vector3(0, -at.r, 0));
    group.add(labelObject);
    return { id: person.id, count, sphere, links, label, labelObject, rank: 0 };
  });

  let visible = false;
  let count = 0;
  const apply = (h: Highlight, disciplinesShown: boolean) => {
    const off = (id: number) => h.paradigms.get(id)!.hidden || (!disciplinesShown && kinds.get(id) === "discipline");
    count = 0;
    for (const d of drawn) {
      const s = h.people.get(d.id)!;
      const ends = d.links.map((l) => l.end);
      const near = ends.some((id) => h.paradigms.get(id)!.focus || h.paradigms.get(id)!.hovered);
      const show = visible && !ends.every(off) && (d.count > 1 || near || s.lit);
      const hot = show && (s.focus || s.hovered);
      d.sphere.visible = show;
      d.sphere.material.opacity = s.opacity;
      d.sphere.material.depthWrite = s.opacity >= 0.999;
      d.sphere.material.emissive.copy(d.sphere.material.color).multiplyScalar(s.lit ? LIT_EMISSIVE : 0);
      for (const l of d.links) {
        l.line.visible = show && !hot && !off(l.end);
        l.line.material.opacity = LINE_OPACITY * (s.lit ? 2 : s.opacity);
        l.hot.visible = hot && !off(l.end);
      }
      d.labelObject.visible = show && (d.count >= LABELLED || s.lit);
      d.label.style.opacity = String(s.opacity);
      d.label.classList.toggle("is-lit", s.lit);
      d.rank = s.focus || s.hovered ? 4 : s.lit ? 2 : 0;
      count += Number(show);
    }
  };

  return {
    apply,
    setVisible(on) {
      visible = on;
      group.visible = on;
    },
    setTheme() {
      for (const d of drawn) {
        d.sphere.material.color.copy(shade(d.count));
        for (const l of d.links) {
          l.line.material.color.copy(shade(d.count));
          l.hot.material.color.copy(colourOf(l.end));
        }
      }
    },
    pickable: drawn.map((d) => d.sphere),
    // every person's label with its rank, for the labels' giving way
    labels: () => drawn.map((d) => ({ el: d.label, rank: d.rank })),
    shown: () => count,
  };
}
