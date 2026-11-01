// What crosses what in shape and shade: a strand crossing another band is drawn over it or beneath
// it, decided once for the whole crossing (the strand and the band where they overlap), so a strand
// never threads through a band. It comes over a band that is mostly fainter there than the strand
// and stays beneath one that is mostly as intense or more; crossing strands are drawn weakest first,
// so the strongest lies on top. Core and halo keeps its order (svg.ts): strands over the halos,
// under the cores and labels.
import { rgb } from "d3";
import { CATEGORIES, CONFIG } from "../config";
import { oklab } from "../palette";
import { mixHex, overSurface, type Mix } from "./mix";
import type { Gradient, StrandGeometry } from "./render";

// a gradient's colour and opacity at x, linear between its stops and held beyond its ends
export function gradientAt(g: Gradient, x: number): { color: Mix; opacity: number } {
  const u = (x - g.x1) / Math.max(1e-6, g.x2 - g.x1), st = g.stops;
  if (u <= st[0]!.offset) return { color: st[0]!.color, opacity: st[0]!.opacity };
  for (let i = 1; i < st.length; i++) {
    const a = st[i - 1]!, b = st[i]!;
    if (u <= b.offset) {
      const t = (u - a.offset) / Math.max(1e-9, b.offset - a.offset);
      return { color: { of: [a.color, b.color], f: t }, opacity: a.opacity + (b.opacity - a.opacity) * t };
    }
  }
  const z = st[st.length - 1]!;
  return { color: z.color, opacity: z.opacity };
}

// Intensity is how far a colour drawn at an opacity stands from the surface: its OKLab distance
// from the light surface, over the largest any category's full colour reaches (so 0–1). A mix of
// two complementary colours greys out and counts as fainter than either. The dark theme takes the
// light theme's decisions.
const okOf = (hex: string) => {
  const c = rgb(hex), lin = (v: number) => { const s = v / 255; return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
  return oklab([lin(c.r), lin(c.g), lin(c.b)]);
};
const SURF = okOf(CONFIG.colors.surface.light);
const dist = (hex: string) => { const [L, a, b] = okOf(hex); return Math.hypot(L - SURF[0], a - SURF[1], b - SURF[2]); };
const FULL = Math.max(...CATEGORIES.map((_, i) => dist(mixHex({ cat: i, f: 1 }, "light"))));
export const intensity = (m: Mix, opacity: number) => dist(mixHex(overSurface(m, opacity), "light")) / FULL;

// the margin by which a strand must be the more intense at a point to count as the stronger there
// (in intensity, 0–1)
export const OVER_MARGIN = 0.06;

// one column of a crossing: the strand's and the band's intensity there, and the area where they
// overlap (px per sample)
interface CrossingSample { i: number; j: number; area: number }

// A crossing's side: over when the strand is the more intense by OVER_MARGIN over more than half
// of the area where it overlaps the band; `share` is that part of the area
export function crossingSide(samples: CrossingSample[]): { over: boolean; share: number } {
  let all = 0, stronger = 0;
  for (const s of samples) {
    all += s.area;
    if (s.i - s.j > OVER_MARGIN) stronger += s.area;
  }
  const share = all > 0 ? stronger / all : 0;
  return { over: share > 0.5, share: Number(share.toFixed(3)) };
}

// strands in drawing order, weakest first (a group of founders by its strongest), stable otherwise
export function byStrength(order: number[][], strands: Map<number, StrandGeometry>): number[][] {
  const key = (g: number[]) => Math.max(...g.map((id) => strands.get(id)!.strength));
  return order.map((g, i) => ({ g, i, k: key(g) })).sort((a, b) => a.k - b.k || a.i - b.i).map(({ g }) => g);
}
