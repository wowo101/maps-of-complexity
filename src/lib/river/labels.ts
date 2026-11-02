// Labels along the bands: each as early as its band allows (thick enough, gently curved, starting
// at least 1.5 em into the band), clear of every other label along its whole length; a band over
// 50 years long gets a second label in its widest stretch at least 35 years later, placed after
// every first label. Type `labelMin` to `labelMax` px by thickness; the ink is chosen per theme
// against what lies under the text.
import * as d3 from "d3";
import { CONFIG } from "../config";
import type { Paradigm } from "../model";
import { contrast } from "../palette";
import { RIVER, xOf as X, yearAt } from "./config";
import type { Pt } from "./geometry";
import { mixHex, type Mix } from "./mix";

type Ink = "dark" | "light";
export interface Label { size: number; startOffset: number; ink: { light: Ink; dark: Ink } }
interface LabelContext {
  programmes: Paradigm[];
  byId: Map<number, Paradigm>;
  labelLine(p: Paradigm): Pt[];
  // a band's half, taken straight up and down (as the stack takes it), so across the band it is that
  // times the cosine of the line's slope
  halfD(p: Paradigm): (tf: number) => number;
  endOf(p: Paradigm): number;
  // the colour under a label of this size starting at year t
  background(p: Paradigm, t: number, size: number): Mix;
}

const inkOn = (bg: string): Ink => (contrast(bg, CONFIG.colors.text) >= contrast(bg, CONFIG.colors.textOnLight) ? "light" : "dark");

// a placed label as points along its centreline, every 6 px, with its type size
export interface LabelSpan { pts: Pt[]; size: number }

export function placeLabels(ctx: LabelContext): { labels: Map<number, Label[]>; spans: Map<number, LabelSpan[]>; unlabelled: string[] } {
  const Y1 = RIVER.years[1];
  // placed labels as points along their centrelines with their type size; a label collides with
  // another where any two of their points are closer than the mean of their sizes plus 2 px
  const placed: { pts: Pt[]; size: number }[] = [];
  const collides = (pts: Pt[], size: number) => placed.some((q) => q.pts.some(([x, y2]) => pts.some(([x2, y3]) => Math.hypot(x - x2, y2 - y3) < (size + q.size) / 2 + 2)));
  // every 6 px along a stretch of the centreline
  const sampled = (seg: Pt[]) => seg.filter((_, k2) => k2 % 2 === 0 || k2 === seg.length - 1);
  const lenAt = (cl: Pt[], a: number) => d3.sum(cl.slice(1, a + 1), (q, kk) => Math.hypot(q[0] - cl[kk]![0], q[1] - cl[kk]![1]));
  // the share of a half that lies across the band at a centreline point: the cosine of its slope
  const across = (cl: Pt[], k2: number) => {
    const a = cl[Math.max(0, k2 - 1)]!, b = cl[Math.min(cl.length - 1, k2 + 1)]!;
    return Math.cos(Math.atan2(b[1] - a[1], b[0] - a[0]));
  };
  const tryPlace = (p: Paradigm, from: number, widest: boolean): { i: number; j: number; size: number } | null => {
    // past the band's end (in the margin) its thickness at the end counts
    const cl = ctx.labelLine(p), h0 = ctx.halfD(p), hf = (tf: number) => h0(Math.min(tf, Y1)), maxT = 2 * d3.max(cl, ([x]) => hf(yearAt(x)))!;
    const sizes = [Math.min(RIVER.labelMax, Math.max(RIVER.labelMin, maxT * 0.5)), RIVER.labelMin + 1, RIVER.labelMin].filter((v, i2, a) => a.indexOf(v) === i2 && v <= Math.max(RIVER.labelMin, maxT * 0.5));
    for (const size of sizes) {
      const lenPx = p.name.length * size * RIVER.glyph + size * 0.6, start = Math.max(from, X(p.startYear) + 1.5 * size);
      let best: { i: number; j: number; size: number; score: number } | null = null;
      for (let i2 = 0; i2 < cl.length; i2 += 2) {
        if (cl[i2]![0] < start) continue;
        // the label's end: its length measured along the centreline
        let j2 = i2, run = 0;
        while (j2 + 1 < cl.length && run < lenPx) { run += Math.hypot(cl[j2 + 1]![0] - cl[j2]![0], cl[j2 + 1]![1] - cl[j2]![1]); j2++; }
        if (run < lenPx) break;
        const seg = cl.slice(i2, j2 + 1), thin = d3.min(seg, ([x], kk) => 2 * hf(yearAt(x)) * across(cl, i2 + kk))!;
        // (0.5 px to spare on the thickness across the band)
        if (thin < size + 0.5) continue;
        const ya = seg[0]![1], yb2 = seg[seg.length - 1]![1];
        const bend = d3.max(seg, ([x, yy]) => Math.abs(yy - (ya + ((yb2 - ya) * (x - seg[0]![0])) / (seg[seg.length - 1]![0] - seg[0]![0]))))!;
        // (a band's line follows the stack's breathing, so a name may bow 1.4 times the bend allowed)
        if (bend > RIVER.labelBend * size * 1.4) continue;
        if (collides(sampled(seg), size)) continue;
        const score = widest ? -thin : cl[i2]![0];
        if (!best || score < best.score) best = { i: i2, j: j2, size, score };
        if (!widest) break;
      }
      if (best) return best;
    }
    return null;
  };
  const labels = new Map<number, Label[]>(), spans = new Map<number, LabelSpan[]>();
  const put = (p: Paradigm, at: { i: number; j: number; size: number }) => {
    const cl = ctx.labelLine(p), seg = cl.slice(at.i, at.j + 1), size = at.size;
    placed.push({ pts: sampled(seg), size });
    spans.set(p.id, [...(spans.get(p.id) ?? []), { pts: sampled(seg), size }]);
    const tl = yearAt(cl[at.i]![0]);
    const bg = ctx.background(p, tl, size);
    const off = lenAt(cl, at.i) + size * 0.6;
    const label: Label = { size, startOffset: (100 * off) / lenAt(cl, cl.length - 1), ink: { light: inkOn(mixHex(bg, "light")), dark: inkOn(mixHex(bg, "dark")) } };
    labels.set(p.id, [...(labels.get(p.id) ?? []), label]);
    return tl;
  };
  const unlabelled: string[] = [];
  const firstAt = new Map<number, number>();
  for (const p of [...ctx.programmes].sort((a, c) => a.startYear - c.startYear)) {
    const first = tryPlace(p, -Infinity, false);
    if (!first) { unlabelled.push(p.name); continue; }
    firstAt.set(p.id, put(p, first));
  }
  for (const [id, tl] of firstAt) {
    const p = ctx.byId.get(id)!, end = Math.min(ctx.endOf(p), 2026);
    if (end - tl > 50) { const second = tryPlace(p, X(tl + 35), true); if (second) put(p, second); }
  }
  return { labels, spans, unlabelled };
}
