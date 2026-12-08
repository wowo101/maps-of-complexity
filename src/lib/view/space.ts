// The network view: a three.js scene of the build-time layout, orbited by drag, with hover
// and activation by raycast and the shared highlight written to the materials. Loaded
// on demand, and rendered only when something changes.

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CSS2DObject, CSS2DRenderer } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import { CONFIG } from "../config";
import { sameSelection, type Selected } from "./selection";
import { ViewFailure } from "./lazy";
import type { DisplayState, Drawing, NetworkLayout, ViewData, ViewEnv, ZoomControl } from "./types";
import { DIRECT, type Highlight } from "./highlight";
import type { MapHandlers } from "./interact";
import { drawPeople } from "./people3d";
import { drawTies, tieTip } from "./ties3d";
import { coreToCore } from "./core3d";
import { hideTip, showTip } from "./tip";
import { sharedTies, type Tie } from "../people";
import { entriesOf } from "./entries";
import { networkEdgeWidth } from "../influence-width";
import { currentTheme } from "./theme";

interface SpaceDrawing extends Drawing {
  // the influence types, the disciplines, the people and the ties of shared people
  setDisplay(d: DisplayState): void;
  // Re-reads the theme's palette and surface and recolours everything
  setTheme(): void;
  zoom: ZoomControl;
}

// A discipline is a balloon: large, faint, drawn after everything else and never writing
// depth, so what lies inside stays visible and is tinted by the balloon in front of it
const BALLOON_OPACITY = 0.18;
const BALLOON_LIT_OPACITY = 0.3;
// A programme fades the way a river band does: the sphere keeps its colour and becomes
// translucent by the graded opacity, so what lies behind it stays in view. Only a sphere
// at full strength writes depth and hides the labels behind it.
const EDGE_OPACITY = 0.85;
// A lit mark glows by this share of its own colour
const LIT_EMISSIVE = 0.35;
// A sphere at or above this opacity counts as solid
const SOLID = 0.999;
// A press that travels further than this is an orbit, not a click
const CLICK_SLACK = 4;
// A selection's direct neighbours, which the other views draw at DIRECT, stand closer to it here,
// where a translucent sphere reads fainter than a band
const NEIGHBOUR_OPACITY = 0.86;
const opacityOf = (o: number) => (o === DIRECT ? NEIGHBOUR_OPACITY : o);

type NodeMesh = THREE.Mesh<THREE.SphereGeometry, THREE.MeshLambertMaterial>;
type EdgeMesh = THREE.Mesh<THREE.CylinderGeometry, THREE.MeshLambertMaterial>;

// The view's mount: drawing that fails is the renderer, which the note names
export function mountSpace(env: ViewEnv, layout: NetworkLayout): SpaceDrawing {
  try {
    return drawSpace(env.surface, env.data, layout, env.handlers);
  } catch (e) {
    throw new ViewFailure("The network view needs WebGL, which this browser did not provide.", { cause: e });
  }
}

function drawSpace(container: HTMLElement, data: ViewData, layout: NetworkLayout, handlers: MapHandlers): SpaceDrawing {
  const c3 = CONFIG.graph;
  const paradigms = new Map(data.paradigms.map((p) => [p.id, p]));
  const relationships = new Map(data.relationships.map((r) => [r.id, r]));
  // The theme's numbers: category colours from the embedded palettes, text and ground
  // colour from the page's custom properties
  const colour = (id: number) => new THREE.Color(data.colors[currentTheme()][paradigms.get(id)!.category]);
  const ink = new THREE.Color();
  const inkSoft = new THREE.Color();
  const inkFaint = new THREE.Color();
  const ground = new THREE.Color();
  const readTheme = () => {
    const style = getComputedStyle(container);
    const token = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
    ink.set(token("--fg", "#000000"));
    inkSoft.set(token("--fg-2", "#555555"));
    inkFaint.set(token("--fg-3", "#808080"));
    ground.set(token("--fg-3", "#808080"));
  };
  readTheme();
  const fade = (m: THREE.MeshLambertMaterial, own: THREE.Color, t: number, lit: boolean) => {
    m.color.copy(own);
    m.opacity = t;
    m.depthWrite = t >= SOLID;
    m.emissive.copy(own).multiplyScalar(lit ? LIT_EMISSIVE : 0);
  };

  // Throws when WebGL is unavailable; mountSpace turns that into the note's message
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  container.append(renderer.domElement);
  const labels = new CSS2DRenderer();
  labels.domElement.className = "p3d-labels";
  container.append(labels.domElement);

  const scene = new THREE.Scene();
  // The ground light is the theme's muted text colour, in both themes and on any path
  // Sky plus sun reach about pi at a sun-facing point, so a sphere's lit cap shows its
  // palette colour as the river's bands do
  const sky = new THREE.HemisphereLight(0xffffff, ground, 1.5);
  scene.add(sky);
  const sun = new THREE.DirectionalLight(0xffffff, 1.7);
  sun.position.set(1, 2, 1.5);
  scene.add(sun);

  // The camera aims at the middle of the spheres shown (the programmes', and the disciplines' and
  // the people's while their switches are on) from the nearest distance at which
  // each of them, seen from the start direction, lies inside the frame (as wide as the container is
  // now) with `cameraMargin` to spare for the labels
  const sphereOf = (n: { x: number; y: number; z: number; r: number }) => new THREE.Sphere(new THREE.Vector3(n.x, n.y, n.z), n.r);
  const isDiscipline = (id: number) => paradigms.get(id)!.kind === "discipline";
  const programmeSpheres = layout.graph.nodes.filter((n) => !isDiscipline(n.id)).map(sphereOf);
  const disciplineSpheres = layout.graph.nodes.filter((n) => isDiscipline(n.id)).map(sphereOf);
  const peopleSpheres = layout.people.nodes.map(sphereOf);
  const aspect = container.clientWidth && container.clientHeight ? container.clientWidth / container.clientHeight : 1.4;
  const camera = new THREE.PerspectiveCamera(40, aspect, 1, 20000);
  const towards = new THREE.Vector3(...c3.cameraDirection).normalize();
  const right = new THREE.Vector3().crossVectors(camera.up, towards).normalize();
  const upward = new THREE.Vector3().crossVectors(towards, right);
  const tanV = Math.tan((camera.fov * Math.PI) / 360);
  const frameOf = (disciplines: boolean, people: boolean) => {
    const spheres = [...programmeSpheres, ...(disciplines ? disciplineSpheres : []), ...(people ? peopleSpheres : [])];
    const box = new THREE.Box3();
    for (const s of spheres) box.union(s.getBoundingBox(new THREE.Box3()));
    // the box's centre, moved across the view to the middle of the spheres' extent seen from the start direction
    const centre = box.getCenter(new THREE.Vector3());
    for (const axis of [right, upward]) {
      const at = spheres.map((s) => s.center.clone().sub(centre).dot(axis));
      const [lo, hi] = [Math.min(...at.map((a, i) => a - spheres[i]!.radius)), Math.max(...at.map((a, i) => a + spheres[i]!.radius))];
      centre.addScaledVector(axis, (lo + hi) / 2);
    }
    const distance = Math.max(
      ...spheres.map((s) => {
        const q = s.center.clone().sub(centre);
        const across = Math.max((Math.abs(q.dot(upward)) + s.radius) / tanV, (Math.abs(q.dot(right)) + s.radius) / (tanV * camera.aspect));
        return q.dot(towards) + across * c3.cameraMargin;
      }),
    );
    return { centre, distance, start: centre.clone().add(towards.clone().multiplyScalar(distance)) };
  };
  // every layer until the display state arrives
  let frame = frameOf(true, true);
  camera.position.copy(frame.start);
  camera.lookAt(frame.centre);

  // -- nodes and edges ----------------------------------------------------------------

  const nodes = new Map<number, NodeMesh>();
  // A discipline's small solid core, inside its balloon, where its influences leave from
  const cores = new Map<number, NodeMesh>();
  const rings = new Map<number, THREE.Mesh>();
  const labelEls = new Map<number, HTMLElement>();
  const labelObjects = new Map<number, CSS2DObject>();
  const positions = new Map(layout.graph.nodes.map((n) => [n.id, n]));
  for (const n of layout.graph.nodes) {
    const p = paradigms.get(n.id)!;
    const discipline = p.kind === "discipline";
    const material = new THREE.MeshLambertMaterial({ color: colour(n.id), transparent: true, depthWrite: !discipline });
    const mesh: NodeMesh = new THREE.Mesh(new THREE.SphereGeometry(n.r, discipline ? 48 : 32, discipline ? 32 : 20), material);
    mesh.position.set(n.x, n.y, n.z);
    mesh.userData = { kind: "paradigm", id: n.id } satisfies Selected;
    if (discipline) mesh.renderOrder = 1;
    scene.add(mesh);
    nodes.set(n.id, mesh);
    if (discipline) {
      const core: NodeMesh = new THREE.Mesh(new THREE.SphereGeometry(n.core, 16, 12), new THREE.MeshLambertMaterial({ color: colour(n.id), transparent: true }));
      core.userData = mesh.userData;
      mesh.add(core);
      cores.set(n.id, core);
    }
    // The focus ring is a flat ring in the text colour, turned to face the camera on
    // each frame, so it reads the same on a solid programme and a translucent discipline;
    // its width grows with the radius
    const ring = new THREE.Mesh(new THREE.RingGeometry(n.r + Math.max(1.5, n.r * 0.03), n.r + Math.max(3.5, n.r * 0.06), 48), new THREE.MeshBasicMaterial({ color: ink, side: THREE.DoubleSide }));
    ring.visible = false;
    mesh.add(ring);
    rings.set(n.id, ring);
    const div = document.createElement("div");
    div.className = `p3d-label${discipline ? " is-discipline" : ""}`;
    const span = document.createElement("span");
    span.textContent = p.name;
    div.append(span);
    // A programme's label hangs below its sphere; a discipline's below its core
    const label = new CSS2DObject(div);
    label.position.set(0, -n.core, 0);
    mesh.add(label);
    labelEls.set(n.id, div);
    labelObjects.set(n.id, label);
  }

  const edges = new Map<number, EdgeMesh>();
  const up = new THREE.Vector3(0, 1, 0);
  for (const l of layout.graph.links) {
    const r = relationships.get(l.id)!;
    // An influence runs from the source's core to the target's
    const { from, to, dir, length } = coreToCore(positions.get(r.sourceId)!, positions.get(r.targetId)!);
    // A cylinder runs along y: its wide bottom is the source, its narrow top the target
    const geometry = new THREE.CylinderGeometry(CONFIG.graph.edgeTip / 2, l.w / 2, length, 12, 1);
    geometry.setAttribute("color", new THREE.BufferAttribute(new Float32Array(geometry.attributes.position.count * 3), 3));
    // No depth write: a cone in front of a balloon must not punch a hole in it
    const mesh: EdgeMesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: EDGE_OPACITY, depthWrite: false }));
    mesh.position.copy(from).lerp(to, 0.5);
    mesh.quaternion.setFromUnitVectors(up, dir);
    mesh.userData = { kind: "relationship", id: l.id } satisfies Selected;
    scene.add(mesh);
    edges.set(l.id, mesh);
  }
  // Programmes, cores and influences are picked and occlude labels; balloons are picked
  // only where nothing solid is under the pointer, so what they overlap stays reachable
  const balloons = [...nodes.values()].filter((m) => cores.has(m.userData.id as number));
  const solids = [...[...nodes.values()].filter((m) => !cores.has(m.userData.id as number)), ...cores.values()];
  const people = drawPeople(scene, data, layout.people, positions, () => [inkFaint, ink], colour);
  const pickable = [...solids, ...edges.values(), ...people.pickable];
  // One tie per pair of paradigms that share people, as wide as a strength-6 influence at the most shared
  const ties = drawTies(scene, sharedTies(data.people.map((q) => ({ id: q.id, entries: entriesOf(q), paradigms: q.affiliations.map((a) => a.paradigmId) }))), positions, () => inkSoft, networkEdgeWidth(6), isDiscipline, opacityOf);
  const personName = new Map(data.people.map((q) => [q.id, q.name]));

  // Edge vertex colours run from the source's colour to the target's, in the theme
  const paintEdges = () => {
    const mix = new THREE.Color();
    for (const [id, mesh] of edges) {
      const r = relationships.get(id)!;
      const sc = colour(r.sourceId);
      const tc = colour(r.targetId);
      const pos = mesh.geometry.attributes.position;
      const col = mesh.geometry.attributes.color as THREE.BufferAttribute;
      const length = mesh.geometry.parameters.height;
      for (let i = 0; i < pos.count; i++) {
        mix.lerpColors(sc, tc, (pos.getY(i) + length / 2) / length);
        col.setXYZ(i, mix.r, mix.g, mix.b);
      }
      col.needsUpdate = true;
    }
  };
  paintEdges();

  // -- rendering ------------------------------------------------------------------------

  // A label is hidden while a solid sits between the camera and the label's own node,
  // nearer than that node's core; the focus ring turns to face the camera
  const occlusion = new THREE.Raycaster();
  const toNode = new THREE.Vector3();
  const prepare = () => {
    for (const [id, mesh] of nodes) {
      const ring = rings.get(id)!;
      if (ring.visible) ring.quaternion.copy(camera.quaternion);
      if (!mesh.visible) continue;
      toNode.copy(mesh.position).sub(camera.position);
      const own = cores.get(id) ?? mesh;
      occlusion.far = toNode.length() - positions.get(id)!.core;
      occlusion.set(camera.position, toNode.normalize());
      const first = occlusion.intersectObjects(solids, false).find((h) => h.object.visible && h.object !== own && (h.object as NodeMesh).material.opacity >= SOLID);
      labelObjects.get(id)!.visible = !first;
    }
  };
  // Labels give way on screen: each shown label, in order of rank (the selection's and the hover's
  // first, then those lit, then programmes, disciplines and people, each by its sphere's size),
  // keeps its place below its sphere where its text meets none placed before it, else (a
  // paradigm's) moves above the sphere (or a discipline's core), else is hidden. A label keeps its
  // place while it overlaps one placed before it by less than SLACK px, and takes another (or shows
  // again) only with SLACK px to spare and once it has wanted it for SETTLE frames in a row, so an
  // orbit does not make labels flicker between places; when the orbit ends every label takes its
  // place at once. All are measured first, without changing any, so the page lays out once a frame
  const SLACK = 3, SETTLE = 3;
  // the delay holds only while the controls turn the view: a render for a selection, a hover or a
  // resize places at once
  let turning = false;
  type Mode = "below" | "above" | "hidden";
  const rank = new Map<number, number>();
  const modeOf = new Map<HTMLElement, Mode>(), upOf = new Map<HTMLElement, number>(), wanted = new Map<HTMLElement, [Mode, number]>();
  const centre = new THREE.Vector3(), rim = new THREE.Vector3();
  type Box = { left: number; right: number; top: number; bottom: number };
  const shift = (b: Box, dy: number): Box => ({ left: b.left, right: b.right, top: b.top + dy, bottom: b.bottom + dy });
  const declutter = (settle = false) => {
    const paradigmLabels = [...labelEls].filter(([, el]) => el.style.display !== "none").map(([id, el]) => ({ el, text: el.firstElementChild as HTMLElement, rank: rank.get(id) ?? 0, size: positions.get(id)!.r, id }));
    const personLabels = people.labels().filter((p) => p.el.style.display !== "none").map((p) => ({ el: p.el, text: p.el, rank: p.rank, size: 0, id: null }));
    const shown = [...paradigmLabels, ...personLabels];
    const height = container.clientHeight;
    // each label's box where it would sit below its sphere (one drawn above is measured there and
    // moved back down by its lift)
    const below = shown.map((l) => shift(l.text.getBoundingClientRect(), modeOf.get(l.el) === "above" ? upOf.get(l.el) ?? 0 : 0));
    const order = shown.map((_, i) => i).sort((a, b) => shown[b]!.rank - shown[a]!.rank || shown[b]!.size - shown[a]!.size);
    const placed: Box[] = [];
    // clear of every label placed, by `pad` px (negative: an overlap of that much is let pass)
    const clear = (b: Box, pad: number) => !placed.some((q) => b.left < q.right + pad && b.right > q.left - pad && b.top < q.bottom + pad && b.bottom > q.top - pad);
    for (const i of order) {
      const { el, text, id } = shown[i]!, box = below[i]!, was = modeOf.get(el) ?? "below";
      // while the view moves a label keeps its place with SLACK px of overlap; at rest, and on its first
      // placing, it keeps it only clear; another place needs SLACK px to spare
      const kept = modeOf.has(el) && !settle && turning ? -SLACK : 0;
      const pad = (m: Mode) => (m === was ? kept : SLACK);
      let up = 0;
      if (id !== null) {
        // the sphere's height on screen: its centre and a point a radius above it, projected
        const mesh = cores.get(id) ?? nodes.get(id)!;
        mesh.getWorldPosition(centre);
        rim.set(0, 1, 0).applyQuaternion(camera.quaternion).multiplyScalar(positions.get(id)!.core).add(centre);
        up = box.bottom - box.top + (rim.project(camera).y - centre.project(camera).y) * height + 2;
      }
      const at = (m: Mode) => (m === "above" ? shift(box, -up) : box);
      const tries: Mode[] = id === null ? ["below"] : was === "above" ? ["above", "below"] : ["below", "above"];
      const want: Mode = tries.find((m) => clear(at(m), pad(m))) ?? "hidden";
      // a change waits until it has been wanted SETTLE frames in a row (or the orbit has ended)
      const [w, n] = wanted.get(el) ?? [was, 0], count = want === w ? n + 1 : 1;
      wanted.set(el, [want, count]);
      const mode: Mode = want === was || settle || !turning || !modeOf.has(el) || count >= SETTLE ? want : was;
      if (mode !== "hidden") placed.push(at(mode));
      if (mode !== was) {
        el.classList.toggle("is-crowded", mode === "hidden");
        modeOf.set(el, mode);
      }
      // a label above its sphere follows the sphere's size on screen
      const lift = mode === "above" ? up : 0;
      if (Math.abs(lift - (upOf.get(el) ?? 0)) > 0.25) {
        if (lift) text.style.setProperty("--above", `${lift}px`);
        else text.style.removeProperty("--above");
        upOf.set(el, lift);
      }
    }
  };
  let ready = false;
  const render = () => {
    if (!container.clientWidth) return;
    prepare();
    renderer.render(scene, camera);
    labels.render(scene, camera);
    declutter();
    if (!ready) {
      ready = true;
      container.dataset.ready = "true";
    }
  };
  new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    labels.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  }).observe(container);

  // -- orbit and zoom -------------------------------------------------------------------

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = false;
  // the dolly's range is the same whatever is shown: from the programmes' frame to the whole layout's
  [controls.minDistance, controls.maxDistance] = [c3.dollyRange[0] * frameOf(false, false).distance, c3.dollyRange[1] * frame.distance];
  // One finger scrolls the page, two orbit and dolly, as on the other views
  controls.touches.ONE = null;
  controls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE;
  renderer.domElement.style.touchAction = "pan-y";
  // The wheel dollies only with ctrl held, which is also what a trackpad pinch sends;
  // a plain wheel is stopped before the controls see it, so the page scrolls
  renderer.domElement.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey) e.stopImmediatePropagation();
    },
    { capture: true, passive: true },
  );
  // A pinch never reaches the page: ctrl+wheel is cancelled here even while the controls ignore it
  // (during an orbit, or at the dolly's limit), and Safari's gesture events dolly by their scale
  container.addEventListener("wheel", (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
  let gestureFrom = 0;
  type Gesture = Event & { scale: number };
  container.addEventListener("gesturestart", (e) => { e.preventDefault(); gestureFrom = camera.position.distanceTo(controls.target); });
  container.addEventListener("gesturechange", (e) => {
    e.preventDefault();
    const g = e as Gesture;
    if (g.scale > 0 && gestureFrom > 0) zoomBy(camera.position.distanceTo(controls.target) / (gestureFrom / g.scale));
  });
  container.addEventListener("gestureend", (e) => e.preventDefault());
  controls.addEventListener("change", render);
  // while an orbit runs labels change places only once settled; when it ends each takes its place
  controls.addEventListener("start", () => { turning = true; });
  controls.addEventListener("end", () => {
    turning = false;
    declutter(true);
  });
  controls.target.copy(frame.centre);
  controls.update();
  // whether the reader has moved the camera since it was last framed (orbit, wheel, pinch or button),
  // and the disciplines and people the frame holds
  let moved = false;
  let framing = false;
  let framed: [boolean, boolean] = [true, true];
  controls.addEventListener("change", () => (moved ||= !framing));
  const toFrame = () => {
    framing = true;
    camera.position.copy(frame.start);
    controls.target.copy(frame.centre);
    controls.update();
    framing = false;
    moved = false;
  };

  // Moving the camera by hand and calling update() clamps the distance and renders
  const zoomBy = (factor: number) => {
    const offset = camera.position.clone().sub(controls.target);
    offset.setLength(offset.length() / factor);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  };

  // -- pointer --------------------------------------------------------------------------

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  // What lies under the pointer: a solid (a sphere, a core, an influence or a person), else a tie of
  // shared people, else a balloon
  const targetAt = (e: MouseEvent): { target: Selected; tie: Tie | null } => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const solid = raycaster.intersectObjects(pickable, false).find((h) => h.object.visible);
    const tie = solid ? null : ties.pick(raycaster);
    const hit = solid ?? (tie ? undefined : raycaster.intersectObjects(balloons, false).find((h) => h.object.visible));
    return { target: hit ? (hit.object.userData as Selected) : null, tie };
  };
  let hovered: Selected = null;
  // A tie under the pointer shows its people in the tooltip and previews nothing
  let tipped: Tie | null = null;
  let tipNode: HTMLElement | null = null;
  const hover = ({ target: t, tie }: { target: Selected; tie: Tie | null }, e?: MouseEvent) => {
    if (tie && e) {
      if (tie !== tipped) tipNode = tieTip(tie, (id) => paradigms.get(id)!.name, (id) => personName.get(id) ?? "");
      tipped = tie;
      showTip(tipNode!, e.clientX, e.clientY);
    } else if (tipped) {
      tipped = tipNode = null;
      hideTip();
    }
    if (sameSelection(t, hovered)) return;
    hovered = t;
    handlers.onHover(t);
  };
  // Hover pauses once a press has become an orbit, and resumes on release
  let pressed: [number, number] | null = null;
  let orbiting = false;
  const travelled = (e: MouseEvent) => (pressed ? Math.hypot(e.clientX - pressed[0], e.clientY - pressed[1]) : 0);
  renderer.domElement.addEventListener("pointermove", (e) => {
    if (pressed && travelled(e) > CLICK_SLACK) orbiting = true;
    if (!orbiting) hover(targetAt(e), e);
    else hover({ target: hovered, tie: null });
  });
  renderer.domElement.addEventListener("pointerleave", () => hover({ target: null, tie: null }));
  renderer.domElement.addEventListener("pointerdown", (e) => {
    pressed = [e.clientX, e.clientY];
    orbiting = false;
  });
  renderer.domElement.addEventListener("pointerup", (e) => {
    orbiting = false;
    hover(targetAt(e), e);
  });
  renderer.domElement.addEventListener("click", (e) => {
    if (e.detail > 1) return;
    const moved = travelled(e);
    pressed = null;
    if (moved > CLICK_SLACK) return;
    // a press on a tie does nothing
    const { target, tie } = targetAt(e);
    if (!tie) handlers.onActivate(target);
  });

  // -- highlight ------------------------------------------------------------------------

  let typesShown: ReadonlySet<string> = new Set(data.relationships.map((r) => r.type));
  let disciplinesShown = true;
  let sharedShown = false;
  const touchesDiscipline = (id: number) => {
    const r = relationships.get(id)!;
    return cores.has(r.sourceId) || cores.has(r.targetId);
  };
  let last: Highlight | null = null;
  const apply = (h: Highlight) => {
    last = h;
    let paradigmsShown = 0;
    for (const [id, mesh] of nodes) {
      const s0 = h.paradigms.get(id)!, s = { ...s0, opacity: opacityOf(s0.opacity) };
      const own = colour(id);
      const core = cores.get(id);
      mesh.visible = !s.hidden && (disciplinesShown || !core);
      paradigmsShown += Number(mesh.visible);
      if (core) {
        // The core's own flag is what picking and label occlusion read
        core.visible = mesh.visible;
        mesh.material.color.copy(own);
        mesh.material.opacity = (s.lit ? BALLOON_LIT_OPACITY : BALLOON_OPACITY) * s.opacity;
        mesh.material.emissive.copy(own).multiplyScalar(s.lit ? LIT_EMISSIVE : 0);
        fade(core.material, own, s.opacity, s.lit);
      } else {
        fade(mesh.material, own, s.opacity, s.lit);
      }
      rings.get(id)!.visible = s.focus;
      labelEls.get(id)!.style.opacity = String(s.opacity);
      rank.set(id, (s.focus || s.hovered ? 4 : s.lit ? 2 : 0) + (core ? 0.5 : 1));
    }
    let edgesShown = 0;
    for (const [id, mesh] of edges) {
      const s = h.influences.get(id)!;
      mesh.visible = typesShown.has(relationships.get(id)!.type) && !s.hidden && (disciplinesShown || !touchesDiscipline(id));
      // A faded influence is dimmed again by its fainter end, so it never outshines the
      // spheres it joins
      const r = relationships.get(id)!;
      const ends = Math.min(h.paradigms.get(r.sourceId)!.opacity, h.paradigms.get(r.targetId)!.opacity);
      mesh.material.opacity = EDGE_OPACITY * s.opacity * (s.lit ? 1 : ends);
      mesh.material.emissive.setScalar(s.lit ? 0.25 : 0);
      edgesShown += Number(mesh.visible);
    }
    people.apply(h, disciplinesShown);
    ties.update({ sharedPeople: sharedShown, disciplines: disciplinesShown }, h);
    // a tie's tooltip goes with the tie
    if (tipped && !ties.shows(tipped)) hover({ target: hovered, tie: null });
    // The counts of drawn paradigms, influences, people and ties, which the page's checks read
    container.dataset.paradigmsShown = String(paradigmsShown);
    container.dataset.edgesShown = String(edgesShown);
    container.dataset.peopleShown = String(people.shown());
    container.dataset.tiesShown = String(ties.shown());
    container.dataset.tiesDirected = String(ties.directed());
    container.dataset.tiesFaded = String(ties.faded());
    render();
  };

  return {
    apply,
    zoom: {
      zoomBy,
      reset: toFrame,
    },
    // A change of the disciplines or people refits the frame, and moves the camera to it unless the
    // reader has moved it since; Fit goes to the frame of what is shown. The ties refit nothing
    setDisplay(d) {
      typesShown = d.types;
      disciplinesShown = d.disciplines;
      sharedShown = d.sharedPeople;
      if (d.disciplines !== framed[0] || d.people !== framed[1]) {
        framed = [d.disciplines, d.people];
        frame = frameOf(...framed);
        if (!moved) toFrame();
      }
      people.setVisible(d.people);
      if (last) apply(last);
    },
    setTheme() {
      readTheme();
      people.setTheme();
      ties.setTheme();
      sky.groundColor.copy(ground);
      for (const ring of rings.values()) (ring.material as THREE.MeshBasicMaterial).color.copy(ink);
      paintEdges();
      if (last) apply(last);
      else render();
    },
  };
}
