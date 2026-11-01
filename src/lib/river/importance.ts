// The measured uptake and generativity per programme and year (src/data/importance.json), validated
// at load time, and its derivation from the composite index (WORK/importance/composite/index.json),
// which scripts/river-index.ts writes and tests/river/importance.test.ts repeats. The river reads it
// at build time (the works per million, U and T, only for the core in core and halo, never in the
// solve); it is served whole as /data/importance.json,
// and the four series the Lifecycles view reads as /data/lifecycles.json (`lifecyclesFile`).
import { z } from "zod";
import json from "../../data/importance.json";

const series = z.array(z.number().nullable());
// the measured ranges a record may take (WORK/importance/composite/dates.py and ends.py); an end range only where the end rule ends the record
const range = z.tuple([z.number().int(), z.number().int()]);
const ranges = z.object({ emergence: range, peak_start: range, peak_end: range, end: range.nullable() });
const lifecycle = z.object({ seed: z.number().int(), emergence: z.number().int().nullable(), peak: z.array(z.number().int()), decline: z.number().int().nullable(), ranges });
const ancestor = z.object({ year: z.number().int(), title: z.string() });
const years = z.tuple([z.number().int(), z.number().int()]);
const programmeId = z.string().regex(/^\d+$/);

// every series has one value per year of `years`, which the river reads by offset
const schema = z
  .object({
    years,
    last: z.number().int(),
    programmes: z.record(programmeId, z.object({ I: series, G: series, U: series, T: series, genRel: series, lifecycle, ancestors: z.array(ancestor) })),
  })
  .superRefine((imp, ctx) => {
    const n = imp.years[1] - imp.years[0] + 1;
    for (const [id, p] of Object.entries(imp.programmes))
      for (const k of ["I", "G", "U", "T", "genRel"] as const)
        if (p[k].length !== n) ctx.addIssue({ code: "custom", path: ["programmes", id, k], message: `programme ${id}: ${k} has ${p[k].length} values for ${n} years` });
  });
export type Importance = z.infer<typeof schema>;
export type ProgrammeIndex = Importance["programmes"][string];

// What the derivation reads from the composite; the rest of it is left behind
const source = z.object({
  years,
  last: z.number().int(),
  programmes: z.record(programmeId, z.object({ I: series, G: series, U: series, T: series, gen_rel: series, derived: z.object({ lifecycle }), ancestors: z.array(ancestor).optional() })),
});

export function parseImportance(data: unknown): Importance {
  return schema.parse(data);
}

export function loadImportance(): Importance {
  return parseImportance(json);
}

// Per programme the uptake and generativity series, all matched and core top-decile works per million
// works of its home fields (U, T), generativity over its maximum, the lifecycle and the ancestors
// (year and title)
export function deriveImportance(composite: unknown): Importance {
  const src = source.parse(composite);
  const programmes = Object.fromEntries(
    Object.entries(src.programmes).map(([id, p]) => [id, { I: p.I, G: p.G, U: p.U, T: p.T, genRel: p.gen_rel, lifecycle: p.derived.lifecycle, ancestors: p.ancestors ?? [] }]),
  );
  return parseImportance({ years: src.years, last: src.last, programmes });
}
