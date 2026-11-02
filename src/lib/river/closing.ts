// The closing of a band's body round its junctions: a region grown and shrunk by a radius on a
// grid, so only its inside corners round, traced back into a path.
import * as d3 from "d3";
import { RIVER } from "./config";
import { simplify, type Pt } from "./geometry";

type Box = [number, number, number, number];
// body windows whose closing reached the top or bottom of their box (an audit count)
export interface ClosingStats { cutByBox: number }

// the outline of the region where the grid values (n by m cells of res px over the box) are at least 0; the border is forced outside,
// and a region reaching it (where the canvas does not end) counts as cut; sides=false leaves the
// left and right borders out of the count (a window whose sides cut through the band on purpose)
function contourPath(v: Float64Array, n: number, m: number, box: Box, res: number, stats: ClosingStats, sides = true, canvasH: number = RIVER.height): string {
  const [bx0, by0, bx1, by1] = box;
  let cut = false;
  for (let i = 0; i < n; i++) for (const j of [0, m - 1]) { cut ||= v[j * n + i] >= 0 && (j === 0 ? by0 > 0 : by1 < canvasH); v[j * n + i] = -1; }
  for (let j = 0; j < m; j++) for (const i of [0, n - 1]) { cut ||= sides && v[j * n + i] >= 0 && (i === 0 ? bx0 > 0 : bx1 < RIVER.width); v[j * n + i] = -1; }
  if (cut) stats.cutByBox++;
  const [c] = d3.contours().size([n, m]).thresholds([0])(Array.from(v));
  const pt = ([gx, gy]: number[]): Pt => [bx0 + (gx - 0.5) * res, by0 + (gy - 0.5) * res];
  // a closed ring is simplified as two halves, split at the point farthest from its first
  const simplifyRing = (r: Pt[]) => { const far = d3.maxIndex(r, (q) => Math.hypot(q[0] - r[0][0], q[1] - r[0][1])); return [...simplify(r.slice(0, far + 1), 0.06), ...simplify(r.slice(far), 0.06).slice(1)]; };
  return c.coordinates.map((poly) => poly.map((ring) => "M" + simplifyRing(ring.map(pt)).map(([x, yy]) => `${x.toFixed(1)},${yy.toFixed(1)}`).join("L") + "Z").join("")).join("");
}
// squared Euclidean distance transform of a grid row or column (Felzenszwalb and Huttenlocher)
// (idx receives each cell's nearest source cell)
function edt1(f: Float64Array, n: number, d: Float64Array, v: Int32Array, z: Float64Array, idx: Int32Array) {
  let k = 0; v[0] = 0; z[0] = -Infinity; z[1] = Infinity;
  for (let q = 1; q < n; q++) {
    let s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]);
    while (s <= z[k]) { k--; s = (f[q] + q * q - (f[v[k]] + v[k] * v[k])) / (2 * q - 2 * v[k]); }
    k++; v[k] = q; z[k] = s; z[k + 1] = Infinity;
  }
  k = 0;
  for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) ** 2 + f[v[k]]; idx[q] = v[k]; }
}
// the morphological closing of a region with radius R: grown by R, then shrunk by R, so concave
// corners are rounded with radius R and every convex edge stays where it was. g is the region's
// signed distance (negative inside), exact enough near the region to grow it; the shrink is a
// distance transform to the nearest cell outside the grown region, measured to the grown edge
// beside that cell (stepped back along g's gradient by how far the cell lies beyond it), so the
// result has no grid steps. The region itself is kept exactly (its own field wins inside). The box
// is wider than the kept columns [keep0, keep1], so the shrink sees what lies beyond them. The
// result is cut where the field xCol(x)(y) is negative (other shapes to leave out).
// the most cells a closing's grid may take (32 bytes each; the river's largest is about 0.26 M), so
// a runaway shape throws instead of taking the machine's memory
export const MAX_CELLS = 4e6;
export function closedShape(box: Box, gCol: (x: number) => (y: number) => number, R: number, keep: [number, number], xCol: (x: number) => (y: number) => number, stats: ClosingStats, res = 0.5, canvasH: number = RIVER.height): string {
  const [bx0, by0, bx1, by1] = box, n = Math.ceil((bx1 - bx0) / res) + 1, m = Math.ceil((by1 - by0) / res) + 1;
  if (!(n * m <= MAX_CELLS)) throw new Error(`closing: a ${(bx1 - bx0).toFixed(0)} × ${(by1 - by0).toFixed(0)} px box needs ${n * m} grid cells, over ${MAX_CELLS}`);
  const g = new Float64Array(n * m), f = new Float64Array(n * m);
  for (let i = 0; i < n; i++) {
    const col = gCol(bx0 + i * res);
    for (let j = 0; j < m; j++) { const v = col(by0 + j * res); g[j * n + i] = v; f[j * n + i] = v <= R ? 1e20 : 0; }
  }
  const len = Math.max(n, m), d = new Float64Array(len), vv = new Int32Array(len), z = new Float64Array(len + 1), line = new Float64Array(len), idx = new Int32Array(len);
  const rowOf = new Int32Array(n * m), colOf = new Int32Array(n * m);
  for (let i = 0; i < n; i++) { for (let j = 0; j < m; j++) line[j] = f[j * n + i]; edt1(line, m, d, vv, z, idx); for (let j = 0; j < m; j++) { f[j * n + i] = d[j]; rowOf[j * n + i] = idx[j]; } }
  for (let j = 0; j < m; j++) { for (let i = 0; i < n; i++) line[i] = f[j * n + i]; edt1(line, n, d, vv, z, idx); for (let i = 0; i < n; i++) { f[j * n + i] = d[i]; colOf[j * n + i] = idx[i]; } }
  const out = new Float64Array(n * m);
  for (let i = 0; i < n; i++) {
    const x = bx0 + i * res, kept = x >= keep[0] && x <= keep[1], xc = kept ? xCol(x) : null;
    for (let j = 0; j < m; j++) {
      const q = j * n + i;
      if (!kept) { out[q] = -1; continue; }
      // outside the grown region: outside the closing
      if (g[q] > R) { out[q] = -g[q]; continue; }
      const qi = colOf[q], qj = rowOf[j * n + qi], gq = g[qj * n + qi], e = Math.max(0, gq - R);
      const gx = g[qj * n + Math.min(n - 1, qi + 1)] - g[qj * n + Math.max(0, qi - 1)], gy = g[Math.min(m - 1, qj + 1) * n + qi] - g[Math.max(0, qj - 1) * n + qi], gl = Math.hypot(gx, gy) || 1;
      const ex = bx0 + qi * res - (e * gx) / gl, ey = by0 + qj * res - (e * gy) / gl, y = by0 + j * res;
      // 0.5 px less than the closing: the measurement errs by a fraction of a pixel, which would
      // otherwise show as teeth along the region's own straight edges
      out[q] = Math.min(Math.max(Math.hypot(x - ex, y - ey) - R - 0.5, -g[q]), xc!(y));
    }
  }
  return contourPath(out, n, m, box, res, stats, false, canvasH);
}
