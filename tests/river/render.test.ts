// The drawn river's audit in both readings: no gap below the minimum, every band labelled and
// label-thick, no strand end off its band, no body window cut; the rest pinned by a snapshot
import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { RIVER, xOf, yearAt } from "../../src/lib/river/config";
import { renderRiver } from "../../src/lib/river/render";
import { RIVER_FILES } from "../../src/lib/river/lens";

describe.each(RIVER_FILES)("the $file reading", ({ lens, heights }) => {
  const g = renderRiver(lens, undefined, { heights }), a = g.audit;
  test("passes the audit", () => {
    expect({ gaps: a.gaps, unlabelled: a.unlabelled, thin: a.thin, offEdge: a.offEdge, cutByBox: a.cutByBox }).toEqual({ gaps: 0, unlabelled: [], thin: [], offEdge: 0, cutByBox: 0 });
  });
  // every name fits across its band, wherever it runs: a stacked band's half is taken straight up and
  // down, so across a sloping stretch it is that times the cosine of the slope
  test("every name is no thicker than its band across it", () => {
    const over = g.bands.flatMap((b) => {
      const d = g.debug.bandAt(b.id), line = d.line;
      return g.debug.labelsAt(b.id).flatMap((span) => span.pts.filter(([x]) => {
        const k2 = line.findIndex(([lx]) => lx >= x), a = line[Math.max(0, k2 - 1)]!, c = line[Math.min(line.length - 1, k2 + 1)]!;
        const cos = Math.cos(Math.atan2(c[1] - a[1], c[0] - a[0]));
        return 2 * d.half(Math.min(yearAt(x), RIVER.years[1])) * cos < span.size - 0.01;
      }).map(([x]) => `${b.name} at ${yearAt(x).toFixed(0)}`));
    });
    expect([...new Set(over)]).toEqual([]);
  });
  test("keeps its measured geometry", () => {
    expect({ ...a, closest: Number(a.closest.toFixed(1)) }).toMatchSnapshot();
  });
  // a founder's ribbon runs on past every band it crosses before its target starts, so the target's
  // front (its body's window, closed round the founders' stubs) never fills the gutter round a
  // crossing (Basal Cognition & Diverse Intelligence's founders reach it through its neighbours)
  test("a founder's stub begins past the bands it crosses on its way in", () => {
    const model = loadModel(), rel = new Map(model.relationships.map((r) => [r.id, r]));
    const early = g.strands.flatMap((s) => {
      const r = rel.get(s.id)!, start = xOf(r.target.startYear), end = Math.max(...[...s.ribbon.matchAll(/([\d.]+),/g)].map((m) => Number(m[1])));
      if (r.year! > r.target.startYear + RIVER.after || !s.hidden) return [];
      // the crossings are sampled every 2 px, the strand's points every few: 6 px of slack
      return s.hidden.crossings.filter((c) => c.x0 < start && Math.min(c.x1, start) > end + 6).map((c) => `${s.id} past ${c.band} by ${(Math.min(c.x1, start) - end).toFixed(1)} px`);
    });
    expect(early).toEqual([]);
  });
  // a body's window (its stubs closed round their junctions) ends where it meets the band's outline,
  // so the band's edge shows no step where a window ends: no stub runs into the gap beside another
  // band and stops there (a founded band's front, at its first x, is its windows' own)
  test("a body's windows end on its outline", () => {
    const yAt = (ring: number[][], x: number) => ring.flatMap((p, i) => { const q = ring[(i + 1) % ring.length]!; return (p[0]! - x) * (q[0]! - x) <= 0 && p[0] !== q[0] ? [p[1]! + ((q[1]! - p[1]!) * (x - p[0]!)) / (q[0]! - p[0]!)] : []; });
    const ringsOf = (d: string) => d.split("M").filter(Boolean).map((r) => r.replace("Z", "").split("L").map((q) => q.split(",").map(Number)));
    const steps = g.bands.flatMap((b) => {
      const outline = ringsOf(b.body[0]!)[0]!, xa = Math.min(...outline.map((p) => p[0]!)), xb = Math.max(...outline.map((p) => p[0]!));
      return b.body.slice(1).flatMap(ringsOf).flatMap((ring) => {
        const xs = ring.map((p) => p[0]!);
        return [Math.min(...xs) + 0.3, Math.max(...xs) - 0.3].filter((x) => x > xa + 6 && x < xb - 6).flatMap((x) => {
          const wy = yAt(ring, x), by = yAt(outline, x);
          const step = Math.max(Math.min(...by) - Math.min(...wy), Math.max(...wy) - Math.max(...by));
          return step > 1 ? [`${b.name} at ${x.toFixed(0)}: ${step.toFixed(1)} px`] : [];
        });
      });
    });
    expect(steps).toEqual([]);
  });
  // an influence of strength 6 and up is a strand unless it has no room: to leave its source (it
  // would have to split before its source's start plus `dwell`), or to cross the gap between
  // neighbours too close for it (render.ts), on each file's own geometry: Chaos Theory (1975) founds
  // Dynamical Disease & Physiological Complexity two years after its own start (235) in both heights,
  // and the neighbours packed closest, Chaos Theory → Complexity Science (5) and Resilience
  // Thinking → Planetary Boundaries & Tipping Points (106) in Readable, Commons & Polycentric
  // Governance → Resilience Thinking (151) to scale
  test("an influence of strength 6 and up is drawn as a weak line only where it has no room", () => {
    const model = loadModel(), strong = new Set(model.relationships.filter((r) => r.strength >= RIVER.threshold).map((r) => r.id));
    expect(g.weak.filter((w) => strong.has(w.id)).map((w) => w.id)).toEqual({ total: [5, 106, 235], scale: [151, 235] }[heights]);
  });
});
