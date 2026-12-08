// Where a line between two paradigms runs in the network view: from the first's core to the second's
// (a programme's surface, the small core inside a discipline's balloon), as influences and ties are drawn.

import * as THREE from "three";

type Node = { x: number; y: number; z: number; core: number };

// The ends on the two cores, the unit direction from the first to the second, and the length (at least 1)
export function coreToCore(s: Node, t: Node): { from: THREE.Vector3; to: THREE.Vector3; dir: THREE.Vector3; length: number } {
  const from = new THREE.Vector3(s.x, s.y, s.z), to = new THREE.Vector3(t.x, t.y, t.z);
  const dir = to.clone().sub(from).normalize();
  from.addScaledVector(dir, s.core);
  to.addScaledVector(dir, -t.core);
  return { from, to, dir, length: Math.max(from.distanceTo(to), 1) };
}
