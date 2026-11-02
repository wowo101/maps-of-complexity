// The river's layout, pinned: the band order, each strand's split year with the influence year it was
// annealed for, the scale (px per unit of height) and the line the stack to scale is centred on (px per
// year from 1925). `pnpm river-pin` rewrites pinned.json.
import { createHash } from "node:crypto";
import { loadImportance, type Importance } from "./importance";
import { makeHeights } from "./heights";
import type { Model, Paradigm, Relationship } from "../model";
import json from "./pinned.json";
import { buildStrands, riverData } from "./strands";
import { RIVER, YEARS } from "./config";
import { STACK } from "./stack";

// splits: [influence id, split year, influence year]; inputs: the digest of what the pin was made from
export interface PinnedRiver { perm: number[]; splits: [number, number, number][]; k: number; middle: number[]; inputs: string }
export const PINNED_RIVER = json as PinnedRiver;

// The eased bands the order and the scale are read on, as the drawing builds them (founded bands from the strands)
export function solvedBands(programmes: Paradigm[], relationships: Relationship[], imp: Importance = loadImportance()): (p: Paradigm, t: number) => number {
  const plain = makeHeights(programmes, imp, new Set());
  return makeHeights(programmes, imp, buildStrands(programmes, relationships, plain.band, plain.endOf).founded).band;
}

// A digest of everything the pin was made from: the programmes' years, the influences between them, the
// measured indices, without the works per million (U, T), which the pin does not read (the core in
// core and halo and the Lifecycles view do), and without the measured ranges of the dates, which
// only the reading panel prints; the eased bands' heights at every year and half year, so a change
// to how heights are drawn (heights.ts, the RIVER settings it reads) is a change too, and an edit
// that leaves them as they were is not; and the settings the scale's and the middle line's rules
// read (the river's, RIVER, and the stack's, STACK), so a change to one stops the build until the
// pin is made again (a change to the rules' code the pin's tests catch: they require its scale and
// middle line to be exactly what the rules give)
export function solveInputs(model: Model, imp: Importance = loadImportance(), band?: (p: Paradigm, t: number) => number): string {
  const { programmes, relationships } = riverData(model);
  const heights = band ?? solvedBands(programmes, relationships, imp);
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
      bands: programmes.map((p) => [p.id, YEARS.flatMap((t) => [t, t + 0.5].map((tf) => Math.round(heights(p, tf) * 1e4) / 1e4))]),
      rules: { river: RIVER, stack: STACK },
    }))
    .digest("hex");
}

// What the pin does not cover in the dataset: a middle line that is not one value a year, a band
// order that does not list the programmes exactly once, strands the drawing would make that have no split, splits
// for influences that are no longer strands, influences whose year changed since the pin was made, and
// any other change to what the pin was made from; empty when it covers them
export function checkPinned(model: Model, pinned: PinnedRiver = PINNED_RIVER): string[] {
  const { programmes, relationships } = riverData(model);
  const problems: string[] = [];
  if (pinned.middle.length !== YEARS.length) problems.push(`the pinned middle line has ${pinned.middle.length} years, the river ${YEARS.length}`);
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
    else if (year !== s.r.year) problems.push(`influence ${s.r.id} (${s.r.source.name} → ${s.r.target.name}) was pinned for ${year}, now ${s.r.year}`);
  }
  const drawn = new Set(strands.map((s) => s.r.id));
  for (const [id] of pinned.splits) if (!drawn.has(id)) problems.push(`influence ${id} is pinned but no longer a strand`);
  // anything else the pin was made from: a programme's years, an influence's strength or type, the indices
  if (!problems.length && solveInputs(model) !== pinned.inputs) problems.push("the programmes' years, the influences, the measured indices or the bands' heights (heights.ts) or the settings the pin's rules read changed since the pin was made");
  return problems;
}
