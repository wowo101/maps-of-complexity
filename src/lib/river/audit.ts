// Checks on the drawn river: gaps between neighbours below the minimum, bands without a label or
// thinner than the smallest label, strand ends off their band's edge or direction, strands going
// up and down, short ribbons, bands turning back more than once, body windows cut by their box.
import * as d3 from "d3";
import type { Paradigm } from "../model";
import type { ClosingStats } from "./closing";
import { PX_PER_YEAR, RIVER, xOf as X, YEARS as years } from "./config";
import type { Outline, Pt } from "./geometry";
import type { ProgrammeIndex } from "./importance";
import type { Strand } from "./strands";

export interface Audit {
  // half-years with a gap below the minimum between drawn neighbours, and the closest gap
  gaps: number;
  closest: number;
  unlabelled: string[];
  // bands under the smallest label's thickness for more than ten years after emergence
  thin: string[];
  offEdge: number;
  offAngle: number;
  upAndDown: number;
  shortRibbons: number;
  turningBack: string[];
  cutByBox: number;
}
interface AuditContext {
  programmes: Paradigm[];
  byId: Map<number, Paradigm>;
  perm: number[];
  band(p: Paradigm, t: number): number;
  lines: Map<number, Pt[]>;
  outlines: Map<number, Outline>;
  polys: Map<number, string>;
  curves: Map<Strand, { pts: Pt[]; w: number; xa: number; xb: number; side: number }>;
  halfD(p: Paradigm): (tf: number) => number;
  edgeY(p: Paradigm, side: number, x: number): number;
  endOf(p: Paradigm): number;
  life(p: Paradigm): ProgrammeIndex["lifecycle"];
  founded: ReadonlySet<number>;
  stats: ClosingStats;
  unlabelled: string[];
}

export function computeAudit(ctx: AuditContext): Audit {
  const { byId, lines, curves, halfD, edgeY } = ctx;
  // attachment, against the outlines of the band polygons as written: the strand's inner edge
  // where it leaves lies on the source outline, and its direction matches the outline's within
  // 3°; likewise where a non-founder arrives. A ribbon's edge lies half its width from the centre
  // across the ribbon, so vertically that times the root of one plus its slope squared
  const parsePoly = (d: string) => d.slice(1, -1).split("L").map((q) => q.split(",").map(Number) as Pt);
  const distToPoly = (poly: Pt[], [x, yy]: Pt) => { let dd = Infinity; for (let i = 0; i + 1 < poly.length; i++) { const [ax, ay] = poly[i]!, [bx, by] = poly[i + 1]!, vx = bx - ax, vy = by - ay, u = Math.max(0, Math.min(1, ((x - ax) * vx + (yy - ay) * vy) / (vx * vx + vy * vy || 1))); dd = Math.min(dd, Math.hypot(ax + u * vx - x, ay + u * vy - yy)); } return dd; };
  const polySlope = (poly: Pt[], [x, yy]: Pt) => { let bi = 0, bd = Infinity; for (let i = 0; i + 1 < poly.length; i++) { const d = Math.hypot((poly[i]![0] + poly[i + 1]![0]) / 2 - x, (poly[i]![1] + poly[i + 1]![1]) / 2 - yy); if (d < bd) { bd = d; bi = i; } } const a = poly[Math.max(0, bi - 2)]!, z = poly[Math.min(poly.length - 1, bi + 3)]!; return (z[1] - a[1]) / (z[0] - a[0] || 1e-9); };
  const ang = (a: number, z: number) => (Math.abs(Math.atan(a) - Math.atan(z)) * 180) / Math.PI;
  const polyPts = new Map([...ctx.polys].map(([id, d]) => [id, parsePoly(d)]));
  let offEdge = 0, offAngle = 0, upAndDown = 0;
  for (const [s, c] of curves) {
    const sl0 = (c.pts[1]![1] - c.pts[0]![1]) / (c.pts[1]![0] - c.pts[0]![0]);
    const p0 = c.pts[0]!, inner0: Pt = [p0[0], p0[1] + (c.side * c.w * Math.hypot(1, sl0)) / 2];
    if (distToPoly(polyPts.get(s.r.source.id)!, inner0) > 1.4) offEdge++;
    const opposes = (a: number) => a * (Math.sign(c.pts[c.pts.length - 1]![1] - c.pts[0]![1]) || c.side) < 0;
    const e0 = polySlope(polyPts.get(s.r.source.id)!, inner0);
    if (!opposes(e0) && ang(sl0, e0) > 3) offAngle++;
    if (!s.founding) {
      const q = c.pts[c.pts.length - 1]!, q0 = c.pts[c.pts.length - 2]!, inner1: Pt = [q[0], q[1] - (c.side * c.w * Math.hypot(1, (q[1] - q0[1]) / (q[0] - q0[0]))) / 2];
      if (distToPoly(polyPts.get(s.r.target.id)!, inner1) > 1.4) offEdge++;
      const e1 = polySlope(polyPts.get(s.r.target.id)!, inner1);
      if (!opposes(e1) && ang((q[1] - q0[1]) / (q[0] - q0[0]), e1) > 3) offAngle++;
    }
    let dir = 0, acc = 0;
    for (let i = 1; i < c.pts.length; i++) { acc += c.pts[i]![1] - c.pts[i - 1]![1]; if (Math.abs(acc) > 1.5) { const d = Math.sign(acc); if (dir && d !== dir) { upAndDown++; break; } dir = d; acc = 0; } }
  }
  // bands turning back: their centreline reversing direction by more than REV px more than once
  const REV = (2 * RIVER.height) / 1000;
  const rev = (cc: Pt[]) => { let dir = 0, n = 0, acc = 0; for (let i = 1; i < cc.length; i++) { acc += cc[i]![1] - cc[i - 1]![1]; if (Math.abs(acc) > REV) { const d = Math.sign(acc); if (dir && d !== dir) n++; dir = d; acc = 0; } } return n; };
  const turningBack = [...lines].filter(([, cc]) => rev(cc) > 1).map(([id]) => byId.get(id)!.name);
  // gaps between neighbours on the drawn outlines, each year and half year, where both are drawn (a
  // band's body ends at its last solved centre, though its height tapers on past it)
  let gaps = 0, closest = Infinity;
  years.map((t) => ctx.perm.filter((id) => ctx.band(byId.get(id)!, t) > 0)).forEach((ids, ti) => {
    for (const h2 of [0, 0.5]) {
      const x = X(years[ti]! + h2);
      const live = ids.filter((id) => { const p = byId.get(id)!, l = lines.get(id); return !!l && x <= l[l.length - 1]![0] && years[ti]! + h2 >= p.startYear + 0.5 && halfD(p)(years[ti]! + h2) > 0.3; });
      for (let a = 0; a + 1 < live.length; a++) {
        const g = edgeY(byId.get(live[a + 1]!)!, -1, x) - edgeY(byId.get(live[a]!)!, 1, x);
        closest = Math.min(closest, g);
        if (g < RIVER.gap - 0.5) gaps++;
      }
    }
  });
  const shortRibbons = [...curves.values()].filter((c) => c.xb - c.xa < 2 * PX_PER_YEAR).length;
  // bands thinner than the smallest label (its type size plus 1.5 px) for more than ten years
  // between five years after their emergence (the band before it is a thread) and their end
  const thin = ctx.programmes.filter((p) => lines.has(p.id) && d3.range((ctx.founded.has(p.id) ? p.startYear : ctx.life(p).emergence ?? p.startYear) + 5, Math.min(ctx.endOf(p), RIVER.years[1])).filter((t) => 2 * halfD(p)(t) < RIVER.labelMin + 1.5).length > 10).map((p) => p.name);
  return { gaps, closest, unlabelled: ctx.unlabelled, thin, offEdge, offAngle, upAndDown, shortRibbons, turningBack, cutByBox: ctx.stats.cutByBox };
}
