import { CONFIG } from "./config";

// How an influence's strength (1 to 10) sets its drawn width in every view: a weight from 0 at
// strength 3 to 1 at strength 10, rising by the power 1.5 so the steps between 7, 8 and 9 are
// wider than those near the bottom of the scale
const FLOOR = 3;
const TOP = 10;
const POWER = 1.5;

export function widthWeight(strength: number): number {
  const u = Math.min(1, Math.max(0, (strength - FLOOR) / (TOP - FLOOR)));
  return u ** POWER;
}

// The network's width of an influence of this strength from a programme, in layout units
export function networkEdgeWidth(strength: number): number {
  const [lo, hi] = CONFIG.graph.edgeWidth;
  return lo + (hi - lo) * widthWeight(strength);
}
