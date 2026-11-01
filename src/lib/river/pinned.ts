// The river's solved layout, pinned: the band order, each strand's split year with the influence
// year it was solved for, each band's centre per year (from 1925) and the scale. `pnpm
// river-solve` rewrites pinned.json.
import { createHash } from "node:crypto";
import { loadImportance, type Importance } from "./importance";
import { makeHeights } from "./heights";
import type { Model } from "../model";
import json from "./pinned.json";
import { buildStrands, riverData } from "./strands";

// splits: [influence id, split year, influence year]; inputs: the digest of what the solve read
export interface PinnedRiver { perm: number[]; splits: [number, number, number][]; y: [number, (number | null)[]][]; k: number; inputs: string }
export const PINNED_RIVER = json as PinnedRiver;

// A digest of everything the solve reads from the data: the programmes' years, the influences
// between them and the measured indices, without the works per million (U, T), which the solve
// does not read (the core in core and halo and the Lifecycles view do), and without the measured
// ranges of the dates, which only the reading panel prints
export function solveInputs(model: Model, imp: Importance = loadImportance()): string {
  const { programmes, relationships } = riverData(model);
  const read = Object.fromEntries(
    Object.entries(imp.programmes).map(([id, { U: _u, T: _t, ...rest }]) => {
      const { ranges: _r, ...lifecycle } = rest.lifecycle;
      return [id, { ...rest, lifecycle }]; // lifecycle keeps its place among the keys
    }),
  );
  return createHash("sha1")
    .update(JSON.stringify({
      programmes: programmes.map((p) => [p.id, p.startYear, p.endYear, p.ongoing]),
      relationships: relationships.map((r) => [r.id, r.source.id, r.target.id, r.strength, r.year, r.type]),
      importance: { ...imp, programmes: read },
    }))
    .digest("hex");
}

// What the pin does not cover in the dataset: programmes without centres, a band order that does
// not list the programmes exactly once, strands the drawing would make that have no split, splits
// for influences that are no longer strands, influences whose year changed since the solve, and
// any other change to what the solve read; empty when it covers them
export function checkPinned(model: Model, pinned: PinnedRiver = PINNED_RIVER): string[] {
  const { programmes, relationships } = riverData(model);
  const problems: string[] = [];
  const centred = new Set(pinned.y.map(([id]) => id));
  for (const p of programmes) if (!centred.has(p.id)) problems.push(`${p.name} has no pinned centres`);
  // the band order, which the drawing and the gap audit walk: every programme exactly once
  const ordered = new Map<number, number>();
  for (const id of pinned.perm) ordered.set(id, (ordered.get(id) ?? 0) + 1);
  for (const p of programmes) {
    const n = ordered.get(p.id) ?? 0;
    if (n === 0) problems.push(`${p.name} is not in the pinned band order`);
    if (n > 1) problems.push(`${p.name} is in the pinned band order ${n === 2 ? "twice" : `${n} times`}`);
  }
  const ids = new Set(programmes.map((p) => p.id));
  for (const id of ordered.keys()) if (!ids.has(id)) problems.push(`the pinned band order lists ${id}, which is no programme`);
  // the strands need the measured indices; a programme without them is reported and left out
  const imp = loadImportance();
  for (const p of programmes) if (!imp.programmes[String(p.id)]) problems.push(`${p.name} has no measured importance; run pnpm river-index`);
  // the start year is the one field of paradigms.json the indices depend on (composite.py's
  // ancestors, shares and emergence), and the lifecycle's seed records the one they were measured for
  for (const p of programmes) {
    const seed = imp.programmes[String(p.id)]?.lifecycle.seed;
    if (seed !== undefined && seed !== p.startYear) problems.push(`${p.name} was measured for a start in ${seed}, now ${p.startYear}; run python3 -I WORK/importance/composite/composite.py, then pnpm river-index`);
  }
  if (problems.some((m) => m.endsWith("river-index"))) return problems;
  const heights = makeHeights(programmes, imp, new Set());
  const strands = buildStrands(programmes, relationships, heights.band, heights.endOf).strands;
  const split = new Map(pinned.splits.map(([id, , year]) => [id, year]));
  for (const s of strands) {
    const year = split.get(s.r.id);
    if (year === undefined) problems.push(`influence ${s.r.id} (${s.r.source.name} → ${s.r.target.name}) has no pinned strand`);
    else if (year !== s.r.year) problems.push(`influence ${s.r.id} (${s.r.source.name} → ${s.r.target.name}) was solved for ${year}, now ${s.r.year}`);
  }
  const drawn = new Set(strands.map((s) => s.r.id));
  for (const [id] of pinned.splits) if (!drawn.has(id)) problems.push(`influence ${id} is pinned but no longer a strand`);
  // anything else the solve read: a programme's years, an influence's strength or type, the indices
  if (!problems.length && solveInputs(model) !== pinned.inputs) problems.push("the programmes' years, the influences or the measured indices changed since the solve");
  return problems;
}
