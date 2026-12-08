// Shared people in the network view: one dashed tie in the page's soft ink (`--fg-2`) per pair of
// paradigms that share people, from core to core, as wide as its number of people allows (tieWidth),
// with a short, wide cone at the later paradigm where everyone on the pair moved that way. Each tie is
// one mesh of its dashes, made the first time the switch is on, so the layer costs a draw call or two a tie;
// an invisible tube around a tie drawn whole is what the pointer finds, gaps included, and a faded tie takes none.

import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { tieWidth, type Tie } from "../people";
import { INFLUENCE_UNCONNECTED, type Highlight } from "./highlight";
import type { DisplayState } from "./types";
import { coreToCore } from "./core3d";

// Dashes and the gaps between them, in layout units
const DASH = 8;
const GAP = 6;
// The arrowhead: short and wide, unlike an influence's long taper
const HEAD_LENGTH = 5;
const HEAD_RADIUS = 3.5;
// The pointer finds a tie within this radius of its line, however thin the tie
const HIT_RADIUS = 3;
const SOLID = 0.999;

type Point = { x: number; y: number; z: number; core: number };

export interface TieMeshes {
  // Shows the ties whose ends are both shown, while the switch is on, and fades them with the selection
  update(display: Pick<DisplayState, "sharedPeople" | "disciplines">, h: Highlight): void;
  // The nearest tie drawn whole along the ray, if any; a faded tie takes no pointer
  pick(raycaster: THREE.Raycaster): Tie | null;
  // Re-reads the ink
  setTheme(): void;
  // Whether this tie is drawn now
  shows(tie: Tie): boolean;
  // How many ties are drawn now, how many of them with a head, and how many below full strength
  shown(): number;
  directed(): number;
  faded(): number;
}

// `ink` is the theme's soft ink; `strength6` the width of a strength-6 influence; `discipline` whether a paradigm
// is one; `sphereOpacity` maps a paradigm's opacity to its sphere's, as the network draws it
export function drawTies(scene: THREE.Scene, ties: Tie[], positions: Map<number, Point>, ink: () => THREE.Color, strength6: number, discipline: (id: number) => boolean, sphereOpacity: (o: number) => number): TieMeshes {
  const group = new THREE.Group();
  scene.add(group);
  const up = new THREE.Vector3(0, 1, 0);
  const hitMaterial = new THREE.MeshBasicMaterial({ visible: false });
  interface Drawn {
    tie: Tie;
    // the dashes, scaled across by the tie's radius, and the head, beside them
    dashes: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
    head: THREE.Mesh<THREE.ConeGeometry, THREE.MeshBasicMaterial> | null;
    hit: THREE.Mesh;
  }
  const build = (tie: Tie): Drawn => {
    // from core to core, as an influence runs
    const { from, dir, length } = coreToCore(positions.get(tie.a)!, positions.get(tie.b)!);
    // along local y from the a end (0) to the b end (length), the head's length kept clear at its end
    const headAt = tie.toward === null ? null : tie.toward === tie.a ? 0 : length;
    const [lo, hi] = headAt === null ? [0, length] : headAt === 0 ? [HEAD_LENGTH, length] : [0, length - HEAD_LENGTH];
    const pieces: THREE.BufferGeometry[] = [];
    for (let y = lo; y < hi; y += DASH + GAP) {
      const end = Math.min(y + DASH, hi);
      pieces.push(new THREE.CylinderGeometry(1, 1, end - y, 6, 1).translate(0, (y + end) / 2, 0));
    }
    const material = new THREE.MeshBasicMaterial({ color: ink(), transparent: true });
    const place = (m: THREE.Object3D) => {
      m.position.copy(from);
      m.quaternion.setFromUnitVectors(up, dir);
      group.add(m);
    };
    const dashes = new THREE.Mesh(pieces.length ? mergeGeometries(pieces) : new THREE.BufferGeometry(), material);
    for (const p of pieces) p.dispose();
    place(dashes);
    let head: Drawn["head"] = null;
    if (headAt !== null) {
      // a cone points along +y: turned to point at a, or moved to end at b
      const cone = new THREE.ConeGeometry(HEAD_RADIUS, HEAD_LENGTH, 12);
      if (headAt === 0) cone.rotateX(Math.PI).translate(0, HEAD_LENGTH / 2, 0);
      else cone.translate(0, length - HEAD_LENGTH / 2, 0);
      head = new THREE.Mesh(cone, material);
      place(head);
    }
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, length, 6, 1).translate(0, length / 2, 0), hitMaterial);
    hit.userData = { tie };
    place(hit);
    return { tie, dashes, head, hit };
  };

  // the meshes, made the first time the switch is on
  let drawn: Drawn[] = [];
  let built = false;
  let shown = new Set<Drawn>();
  // the ties drawn whole, the only ones the pointer finds
  let whole = new Set<Drawn>();
  let faded = 0;
  const byTie = new Map<Tie, Drawn>();
  return {
    update(display, h) {
      if (display.sharedPeople && !built) {
        drawn = ties.map(build);
        for (const d of drawn) byTie.set(d.tie, d);
        built = true;
      }
      const off = (id: number) => h.paradigms.get(id)!.hidden || (!display.disciplines && discipline(id));
      shown = new Set(display.sharedPeople ? drawn.filter((d) => !off(d.tie.a) && !off(d.tie.b)) : []);
      const max = Math.max(1, ...[...shown].map((d) => d.tie.people.length));
      faded = 0;
      whole = new Set();
      for (const d of drawn) {
        const visible = shown.has(d);
        d.dashes.visible = d.hit.visible = visible;
        if (d.head) d.head.visible = visible;
        if (!visible) continue;
        const r = tieWidth(d.tie.people.length, max, strength6) / 2;
        d.dashes.scale.set(r, 1, r);
        d.hit.scale.set(Math.max(r, HIT_RADIUS), 1, Math.max(r, HIT_RADIUS));
        // as an influence: whole with an end selected or hovered, or both ends lit; otherwise as faint as
        // its fainter sphere, and as an unconnected influence while something is selected
        const [sa, sb] = [h.paradigms.get(d.tie.a)!, h.paradigms.get(d.tie.b)!];
        const full = sa.focus || sa.hovered || sb.focus || sb.hovered || (sa.lit && sb.lit);
        const opacity = full ? 1 : Math.min(sphereOpacity(sa.opacity), sphereOpacity(sb.opacity)) * (h.selected ? INFLUENCE_UNCONNECTED : 1);
        faded += Number(opacity < 1);
        if (opacity >= 1) whole.add(d);
        d.dashes.material.opacity = opacity;
        d.dashes.material.depthWrite = opacity >= SOLID;
      }
    },
    pick(raycaster) {
      if (!whole.size) return null;
      const hit = raycaster.intersectObjects([...whole].map((d) => d.hit), false)[0];
      return hit ? (hit.object.userData.tie as Tie) : null;
    },
    setTheme() {
      for (const d of drawn) d.dashes.material.color.copy(ink());
    },
    shows: (tie) => shown.has(byTie.get(tie)!),
    shown: () => shown.size,
    directed: () => [...shown].filter((d) => d.head).length,
    faded: () => faded,
  };
}

// What the tooltip says of a tie: its two paradigms, its people one a line, and which way they moved where all moved one way
export function tieTip(tie: Tie, name: (paradigm: number) => string, personName: (person: number) => string): HTMLElement {
  const box = document.createElement("span");
  box.className = "tie-tip";
  box.dataset.a = String(tie.a);
  box.dataset.b = String(tie.b);
  const head = document.createElement("strong");
  head.textContent = `${name(tie.a)} and ${name(tie.b)}`;
  box.append(head);
  for (const id of tie.people) {
    const person = document.createElement("span");
    person.dataset.person = String(id);
    person.textContent = personName(id);
    box.append(person);
  }
  if (tie.toward !== null) {
    const moved = document.createElement("span");
    moved.className = "tie-tip-moved";
    moved.textContent = `moved ${name(tie.toward === tie.a ? tie.b : tie.a)} → ${name(tie.toward)}`;
    box.append(moved);
  }
  return box;
}
