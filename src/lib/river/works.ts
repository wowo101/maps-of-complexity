// Works and events on the river: each a mark at its year inside its programme's band, spread
// along the band so no two overlap. With the halo a mark sits on the centreline; in shape and
// shade it sits off it, towards the programmes the work also shaped (with none, at an offset
// spread by the golden ratio), at most REACH of the band's half-height. A mark that would touch
// a label or another mark moves across the band in steps of a mark's width, nearest first, and
// onto the band's edge where the band is too thin for that, or up to three marks' widths along
// the band where neither clears, or just outside the band where its label fills it. An
// event over several years trails a line along the band at the same share of its height. Its
// label sits beside it, right or left of it, at its height or up to three lines above or below,
// clear of every band's label, every mark and event line and every other work label; where nothing
// is clear it shows on hover alone. A dashed line runs to each other programme it shaped.
import type { Paradigm, Work, WorkType } from "../model";
import { spreadMarks, workLabel } from "../works";
import { RIVER, xOf as X, yearAt } from "./config";
import { lineY, type Pt } from "./geometry";
import type { LabelSpan } from "./labels";

export interface WorkMark {
  id: number;
  anchor: number;
  type: WorkType;
  x: number;
  y: number;
  // an event's line to its last year, along the band
  span: Pt[] | null;
  label: string;
  // where its label starts beside the mark, or ends when `end` (left of it); `drop`: shown on its
  // own hover alone, since no place beside the mark is clear
  lx: number;
  ly: number;
  end: boolean;
  drop: boolean;
  // a line to each other programme it shaped: to that band's centreline at the work's year, or
  // at the band's start or end where the year lies outside it
  links: { to: number; x: number; y: number }[];
}

// a label's width per character and its height, in px at 9 px type
const CHAR = 4.9;
const LINE = 11;

const R = 3;
const GAP = 2 * R + 1;
const REACH = 0.6;
// a mark keeps this far inside its band's edge
const INSET = R + 0.5;

interface WorksContext {
  works: Work[];
  lens: "shade" | "halo";
  lines: Map<number, Pt[]>;
  halfD(p: Paradigm): (tf: number) => number;
  labels: Map<number, LabelSpan[]>;
}

export function placeWorks(ctx: WorksContext): Map<number, WorkMark[]> {
  const out = new Map<number, WorkMark[]>();
  // every band's labels: a mark on or beside a thin band can reach a neighbour's
  const allLabels = [...ctx.labels.values()].flat();
  const byAnchor = new Map<number, Work[]>();
  for (const w of ctx.works) if (ctx.lines.has(w.anchor.id)) byAnchor.set(w.anchor.id, [...(byAnchor.get(w.anchor.id) ?? []), w]);
  for (const [id, ws] of byAnchor) {
    const p = ws[0]!.anchor, cl = ctx.lines.get(id)!, half = ctx.halfD(p);
    const x0 = cl[0]![0] + GAP, x1 = cl[cl.length - 1]![0] - GAP;
    ws.sort((a, b) => a.year - b.year || a.id - b.id);
    const xs = spreadMarks(ws.map((w) => Math.min(x1, Math.max(x0, X(w.year)))), GAP, x0, x1);
    const labels = allLabels;
    const placed: Pt[] = [];
    // clear of the marks placed and of the labels' text (about 0.4 of the type size each side of its
    // line)
    const clear = ([x, y]: Pt) => placed.every(([a, b]) => Math.hypot(x - a, y - b) >= GAP - 1) && labels.every((l) => l.pts.every(([a, b]) => Math.hypot(x - a, y - b) >= 0.4 * l.size + R + 0.5));
    const marks = ws.map((w, i): WorkMark => {
      const x0w = xs[i]!;
      let share = 0;
      if (ctx.lens === "shade") {
        const toward = w.touches.filter((t) => ctx.lines.has(t.id)).map((t) => { const o = ctx.lines.get(t.id)!; return Math.sign(lineY(o, Math.min(o[o.length - 1]![0], Math.max(o[0]![0], x0w))) - lineY(cl, x0w)); });
        share = toward.length ? (REACH * toward.reduce((a, b) => a + b, 0)) / toward.length : REACH * (((i * 0.618034 + 0.31) % 1) * 2 - 1);
      }
      // at its year, else up to three marks' widths along the band: the wanted offset, then steps
      // of a mark's width either side, nearest first, inside the band; where a band is too thin to
      // clear a label or mark inside it, the mark sits on its edge (1 px past
      // it, which clears a label: a band is at least its label's size plus 1.5 px thick there)
      const at = (x: number) => {
        const c = lineY(cl, x), h = half(yearAt(x)), lim = Math.max(0, h - INSET), want = share * lim;
        const steps = Array.from({ length: 12 }, (_, k) => want + (k % 2 ? -1 : 1) * GAP * Math.ceil((k + 1) / 2));
        const inside = [want, ...steps].filter((o) => Math.abs(o) <= lim + 1e-9);
        const side = want < 0 ? -1 : 1, edges = [side * (h + 1), -side * (h + 1)];
        const off = inside.find((o) => clear([x, c + o])) ?? edges.find((o) => clear([x, c + o]));
        return { c, h, off, fallback: Math.max(-lim, Math.min(lim, want)) };
      };
      const shifts = [0, GAP, -GAP, 2 * GAP, -2 * GAP, 3 * GAP, -3 * GAP].map((d) => x0w + d).filter((x) => x >= x0 && x <= x1);
      let x = x0w, c = 0, h = 0, off = 0;
      // last, a mark touching the band from outside, at its year, where a label fills the band
      const outside = (): { xx: number; c: number; h: number; off: number } | undefined => {
        const c = lineY(cl, x0w), h = half(yearAt(x0w)), side = share < 0 ? -1 : 1;
        const o = [side * (h + R + 1), -side * (h + R + 1)].find((v) => clear([x0w, c + v]));
        return o === undefined ? undefined : { xx: x0w, c, h, off: o };
      };
      const found = shifts.map((xx) => ({ xx, ...at(xx) })).find((t) => t.off !== undefined) ?? outside();
      if (found) ({ xx: x, c, h, off } = { ...found, off: found.off! });
      else ({ c, h, fallback: off } = at(x0w));
      const y = c + off;
      placed.push([x, y]);
      const frac = h > 0 ? off / h : 0;
      let span: Pt[] | null = null;
      if (w.endYear !== undefined && w.endYear > w.year) {
        const xe = Math.min(x1, X(w.endYear));
        const n = Math.max(2, Math.ceil((xe - x) / 4) + 1);
        if (xe > x + 1) span = Array.from({ length: n }, (_, k): Pt => { const xx = x + ((xe - x) * k) / (n - 1); return [xx, lineY(cl, xx) + frac * half(yearAt(xx))]; });
      }
      const links = w.touches.filter((t) => ctx.lines.has(t.id) && t.id !== id).map((t) => {
        const o = ctx.lines.get(t.id)!, xt = Math.min(o[o.length - 1]![0], Math.max(o[0]![0], x));
        return { to: t.id, x: xt, y: lineY(o, xt) };
      });
      const label = workLabel(w);
      return { id: w.id, anchor: id, type: w.type, x, y, span, label, lx: x + R + 2, ly: y, end: false, drop: false, links };
    });
    out.set(id, marks);
  }
  placeWorkLabels([...out.values()], allLabels);
  return out;
}

// The work labels a selection shows together (a band's, or both bands' of an influence, or every
// band of a person's): each at the first place beside its mark, right then left at its own height,
// then one, two and three lines above and below, that keeps inside the canvas and clear of every
// band's label (0.55 of its type size each side of its line), every mark and event's line, and every
// work label placed before it, on any band. With none clear it is dropped, and shows on hover at the
// first place clear of the band labels and lines alone
function placeWorkLabels(bands: WorkMark[][], spans: LabelSpan[]): void {
  const all = bands.flat(), right = RIVER.width - RIVER.margin.right;
  const lines = all.flatMap((m) => m.span ?? []);
  const rows = [0, -LINE, LINE, -2 * LINE, 2 * LINE, -3 * LINE, 3 * LINE];
  const boxes: [number, number, number, number][] = [];
  for (const m of all) {
    const len = m.label.length * CHAR;
    const boxAt = (end: boolean, ly: number): [number, number, number, number] => {
      const x0 = end ? m.x - R - 2 - len : m.x + R + 2;
      return [x0, ly - LINE / 2, x0 + len, ly + LINE / 2];
    };
    // clear of the band labels, the events' lines and the canvas's edges, and with `strict` of every
    // other mark and the labels placed
    const clear = ([x0, y0, x1, y1]: [number, number, number, number], strict: boolean) => {
      const near = (x: number, y: number, r: number) => x > x0 - r && x < x1 + r && y > y0 - r && y < y1 + r;
      return x0 >= 0 && x1 <= right
        && !spans.some((l) => l.pts.some(([x, y]) => near(x, y, 0.55 * l.size + 0.5)))
        && !lines.some(([x, y]) => near(x, y, 1))
        && (!strict || (!all.some((o) => o !== m && near(o.x, o.y, R + 1)) && !boxes.some(([a, b, c, d]) => x0 < c && x1 > a && y0 < d && y1 > b)));
    };
    const places = rows.flatMap((dy) => [false, true].map((end) => ({ end, ly: m.y + dy })));
    const place = places.find((p) => clear(boxAt(p.end, p.ly), true));
    const hover = place ?? places.find((p) => clear(boxAt(p.end, p.ly), false)) ?? places[0]!;
    m.drop = !place;
    m.end = hover.end;
    m.ly = hover.ly;
    m.lx = m.end ? m.x - R - 2 : m.x + R + 2;
    if (place) boxes.push(boxAt(m.end, m.ly));
  }
}
