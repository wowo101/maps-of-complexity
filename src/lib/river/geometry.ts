// Lines and outlines on the river's canvas: splines through yearly points, a band's outline
// across its line, the line's height and slope at an x, and polyline simplification.
import { yearAt } from "./config";

export type Pt = [number, number];
export interface Outline { top: Pt[]; bot: Pt[] }

// a uniform Catmull-Rom spline through the yearly points, sampled six times a year
export function spline(pts: Pt[]): Pt[] {
  const n = 6;
  if (pts.length < 3) return pts;
  const out: Pt[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const p0 = pts[Math.max(0, i - 1)]!, p1 = pts[i]!, p2 = pts[i + 1]!, p3 = pts[Math.min(pts.length - 1, i + 2)]!;
    for (let j = 0; j < n; j++) {
      const u = j / n, u2 = u * u, u3 = u2 * u;
      const f = (a: number, b2: number, c: number, d: number) => 0.5 * (2 * b2 + (-a + c) * u + (2 * a - 5 * b2 + 4 * c - d) * u2 + (-a + 3 * b2 - 3 * c + d) * u3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]!);
  return out;
}

// a line's height at x, linear between its points and level beyond its ends
export const lineY = (c: Pt[], x: number): number => { if (x <= c[0]![0]) return c[0]![1]; for (let i = 0; i + 1 < c.length; i++) if (c[i]![0] <= x && x <= c[i + 1]![0]) { const u = (x - c[i]![0]) / Math.max(1e-9, c[i + 1]![0] - c[i]![0]); return c[i]![1] + u * (c[i + 1]![1] - c[i]![1]); } return c[c.length - 1]![1]; };
export const slopeAt = (c: Pt[], x: number) => (lineY(c, x + 2) - lineY(c, x - 2)) / 4;

// a band's outline: its half-thickness, a function of the (fractional) year, across its line
export function outlineOf(c: Pt[], half: (tf: number) => number, toYear: (x: number) => number = yearAt): Outline {
  const top: Pt[] = [], bot: Pt[] = [];
  c.forEach(([x, y], i) => {
    const [xa, ya] = c[Math.max(0, i - 1)]!, [xb, yb] = c[Math.min(c.length - 1, i + 1)]!;
    const dx = xb - xa, dy = yb - ya, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, h = half(toYear(x));
    top.push([x - nx * h, y - ny * h]); bot.push([x + nx * h, y + ny * h]);
  });
  return { top, bot };
}
// a stacked band's outline: its half-thickness straight above and below its line, as a streamgraph's
// layers are, so the bands stacked at a year meet at the gaps between them whatever their slopes
export function verticalOutlineOf(c: Pt[], half: (tf: number) => number, toYear: (x: number) => number = yearAt): Outline {
  return { top: c.map(([x, y]) => [x, y - half(toYear(x))] as Pt), bot: c.map(([x, y]) => [x, y + half(toYear(x))] as Pt) };
}
// an outline cut square to the time axis at x0 and x1: each edge trimmed there, or carried on
// along its end segment to reach it (perpendicular offsets leave a sloping band's corners before
// or past its ends)
export function clipEnds(o: Outline, x0: number, x1: number): Outline {
  const at = (a: Pt, b: Pt, x: number): Pt => [x, a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0] || 1e-9)];
  const clip = (edge: Pt[]): Pt[] => {
    if (edge.length < 2) return edge;
    const inner = edge.filter(([x]) => x > x0 && x < x1);
    const first = edge.findIndex(([x]) => x > x0), last = edge.length - 1 - [...edge].reverse().findIndex(([x]) => x < x1);
    // the edge at x0: between the points either side, or carried back from its first segment
    const start = first > 0 ? at(edge[first - 1]!, edge[first]!, x0) : at(edge[0]!, edge[1]!, x0);
    const end = last < edge.length - 1 ? at(edge[last]!, edge[last + 1]!, x1) : at(edge[edge.length - 2]!, edge[edge.length - 1]!, x1);
    return [start, ...inner, end];
  };
  return { top: clip(o.top), bot: clip(o.bot) };
}
export const polyPath = (o: Outline) => `M${o.top.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}L${o.bot.slice().reverse().map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L")}Z`;
// a band along a line, as a closed path
export const bandAlong = (c: Pt[], half: (tf: number) => number) => polyPath(outlineOf(c, half));

// the signed distance to a stub: a ribbon `w` wide along a line from x `lo` to `hi`, measured
// across the line (`cosAt` corrects for its slope), negative inside; beyond its ends a round cap,
// so a closing beside an end rounds off instead of keeping the end's square corner
export function stubField(line: Pt[], w: number, cosAt: (x: number) => number, lo: number, hi: number): (x: number) => (y: number) => number {
  return (x) => {
    const xe = Math.max(lo, Math.min(hi, x)), past = Math.max(lo - x, x - hi), yc = lineY(line, xe), c = cosAt(xe);
    return (yy) => {
      const across = Math.abs(yy - yc) * c - w / 2;
      return past <= 0 ? across : across > 0 ? Math.hypot(past, across) : past;
    };
  };
}

// Ramer-Douglas-Peucker: drops points within tol px of the line through their neighbours
export function simplify(pts: Pt[], tol: number): Pt[] {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, z] = stack.pop()!, [ax, ay] = pts[a]!, [zx, zy] = pts[z]!, len = Math.hypot(zx - ax, zy - ay) || 1;
    let far = -1, fd = tol;
    for (let i = a + 1; i < z; i++) { const d = Math.abs((zx - ax) * (ay - pts[i]![1]) - (ax - pts[i]![0]) * (zy - ay)) / len; if (d > fd) { fd = d; far = i; } }
    if (far > 0) { keep[far] = 1; stack.push([a, far], [far, z]); }
  }
  return pts.filter((_, i) => keep[i]);
}
