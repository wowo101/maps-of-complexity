// A person's moves on a drawing's field: a ring on each programme's band at the entry year and a cubic
// between consecutive rings
import type { FieldBand, RiverField } from "./field";
import { xOf } from "./config";

export interface MoveDot { person: number; paradigmId: number; year: number; x: number; y: number }
export interface MoveLine { person: number; from: MoveDot; to: MoveDot; d: string }

const SHORT_RUN = 12;

// The band's centreline at x, linear between columns; null outside its columns.
export function centreAt(band: FieldBand, step: number, x: number): number | null {
  const t = x / step - band.k0, last = band.centre.length - 1;
  if (!(t >= 0 && t <= last)) return null;
  const i = Math.min(Math.floor(t), Math.max(last - 1, 0)), f = t - i;
  const a = band.centre[i]!;
  return i >= last ? a : a + (band.centre[i + 1]! - a) * f;
}

// Each entry on a band of the field as a ring on its centreline; a year off the band's columns takes the
// nearest column, an entry on a programme with no band none.
export function moveDots(field: RiverField, person: number, path: { paradigmId: number; year: number }[]): MoveDot[] {
  const dots: MoveDot[] = [];
  for (const e of path) {
    const band = field.bands.find((b) => b.id === e.paradigmId);
    if (!band || band.centre.length === 0) continue;
    const lo = band.k0 * field.step, hi = (band.k0 + band.centre.length - 1) * field.step;
    const x = Math.min(Math.max(xOf(e.year), lo), hi);
    dots.push({ person, paradigmId: e.paradigmId, year: e.year, x, y: centreAt(band, field.step, x)! });
  }
  return dots;
}

const n = (v: number) => String(Number(v.toFixed(2)));

// A cubic from ring to ring with horizontal handles at a third of the run (vertical where the run is under 12 px).
export function moveLine(from: MoveDot, to: MoveDot): MoveLine {
  const dx = to.x - from.x, dy = to.y - from.y;
  const c = Math.abs(dx) < SHORT_RUN
    ? [from.x, from.y + dy / 3, to.x, to.y - dy / 3]
    : [from.x + dx / 3, from.y, to.x - dx / 3, to.y];
  const d = `M${n(from.x)} ${n(from.y)}C${n(c[0]!)} ${n(c[1]!)} ${n(c[2]!)} ${n(c[3]!)} ${n(to.x)} ${n(to.y)}`;
  return { person: from.person, from, to, d };
}
