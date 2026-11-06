// Each of the counter-river's checks finds the fault it names in a tube made to have it, and passes a
// clean pair of tubes
import { describe, expect, test } from "vitest";
import type { CounterRiver, CounterTube, Pt2 } from "../../src/lib/river/counter";
import { auditCounter } from "./counter-audit";

// a straight tube from x 0 to 300 between y0 and y1, its funnel 30 long, the flow level, fully detached
function tube(id: number, y0: number, y1: number, edit: (u: Pt2[], l: Pt2[]) => void = () => {}): CounterTube {
  const upper: Pt2[] = [], lower: Pt2[] = [];
  for (let x = 0; x <= 300; x += 3) { upper.push([x, y0]); lower.push([x, y1]); }
  edit(upper, lower);
  return { id, source: 1, target: 2, year: 2000, strength: 9, entry: { x: 300, top: upper.at(-1)![1], bot: lower.at(-1)![1], thread: false, moved: false }, width: y1 - y0, funnel: 30, narrowFrom: 270, riseFrom: 240, flow: 0, upper, lower, lines: [], detached: upper.map(() => 1) };
}
const river = (...tubes: CounterTube[]): CounterRiver => ({ tubes, skipped: [], total: tubes.reduce((s, t) => s + t.width, 0), names: [] });
const finds = (r: CounterRiver, word: string) => auditCounter(r).some((m) => m.startsWith(word));

describe("the counter-river's checks", () => {
  test("pass two clean tubes", () => {
    expect(auditCounter(river(tube(1, 0, 10), tube(2, 10, 20)))).toEqual([]);
  });
  test("find a twist", () => {
    expect(finds(river(tube(1, 0, 10, (u, l) => { u[50]![1] = 12; })), "twist")).toBe(true);
  });
  test("find x going back", () => {
    expect(finds(river(tube(1, 0, 10, (u) => { u[50]![0] = 100; })), "x back")).toBe(true);
  });
  test("find a jump", () => {
    expect(finds(river(tube(1, 0, 10, (u, l) => { for (let i = 50; i < u.length; i++) { u[i]![1] += 7; l[i]![1] += 7; } })), "jump")).toBe(true);
  });
  test("find a kink", () => {
    expect(finds(river(tube(1, 0, 10, (u, l) => { for (let i = 50; i < u.length; i++) { u[i]![1] += 1.5 * (i - 49); l[i]![1] += 1.5 * (i - 49); } })), "kink")).toBe(true);
  });
  test("find a squeeze", () => {
    expect(finds(river(tube(1, 0, 10, (u, l) => { u[30]![1] = 3; l[30]![1] = 7; u[29]![1] = 1.5; l[29]![1] = 8.5; u[31]![1] = 1.5; l[31]![1] = 8.5; })), "squeezed")).toBe(true);
  });
  test("find a reversal", () => {
    expect(finds(river(tube(1, 0, 10, (u, l) => { for (let i = 0; i < u.length; i++) { const d = 10 * Math.sin((i / 40) * Math.PI); u[i]![1] += d; l[i]![1] += d; } })), "bend")).toBe(true);
  });
  test("find a tip off its last column", () => {
    expect(finds(river(tube(1, 0, 10, (u, l) => { u.at(-1)![1] += 8; l.at(-1)![1] += 8; })), "tip")).toBe(true);
  });
  test("find an entry against the flow", () => {
    const t = tube(1, 0, 10);
    t.flow = 0.5;
    expect(finds(river(t), "entry angle")).toBe(true);
  });
  test("find an overlap between detached wedges", () => {
    expect(finds(river(tube(1, 0, 10), tube(2, 8, 18)), "overlap")).toBe(true);
  });
  test("let a wedge pass over the band it has not left", () => {
    const b = tube(2, 8, 18);
    b.detached = b.detached.map(() => 0.5);
    expect(finds(river(tube(1, 0, 10), b), "overlap")).toBe(false);
  });
  test("find a band detached at the left edge", () => {
    expect(finds(river(tube(1, 0, 10), tube(2, 12, 22)), "detached")).toBe(true);
  });
  test("find tubes parting and touching again", () => {
    const a = tube(1, 0, 10), b = tube(2, 10, 20, (u, l) => { for (let i = 20; i < 60; i++) { const d = 5 * Math.sin(((i - 20) / 40) * Math.PI); u[i]![1] += d; l[i]![1] += d; } });
    expect(finds(river(a, b), "split and rejoin")).toBe(true);
  });
});
