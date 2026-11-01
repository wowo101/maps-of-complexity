// The drawn river's audit in both readings: no gap below the minimum, every band labelled and
// label-thick, no strand end off its band, no body window cut; the rest pinned by a snapshot
import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { RIVER, xOf, type Lens } from "../../src/lib/river/config";
import { renderRiver } from "../../src/lib/river/render";

describe.each(["shade", "halo"] as Lens[])("the %s reading", (lens) => {
  const g = renderRiver(lens), a = g.audit;
  test("passes the audit", () => {
    expect({ gaps: a.gaps, unlabelled: a.unlabelled, thin: a.thin, offEdge: a.offEdge, cutByBox: a.cutByBox }).toEqual({ gaps: 0, unlabelled: [], thin: [], offEdge: 0, cutByBox: 0 });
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
  // an influence of strength 6 and up is a strand unless it has no room: to leave its source (it
  // would have to split before its source's start plus `dwell`), or to cross the gap between
  // neighbours too close for it (render.ts). Today two have none: Chaos Theory (1975) founds Dynamical
  // Disease & Physiological Complexity two years after its own start (235), and Resilience Thinking
  // and Planetary Boundaries & Tipping Points (106) are neighbours too close to cross
  test("an influence of strength 6 and up is drawn as a weak line only where it has no room", () => {
    const model = loadModel(), strong = new Set(model.relationships.filter((r) => r.strength >= RIVER.threshold).map((r) => r.id));
    expect(g.weak.filter((w) => strong.has(w.id)).map((w) => w.id)).toEqual([106, 235]);
  });
});
