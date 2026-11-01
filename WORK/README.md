# The research record

`WORK/` is the research record behind the site's measured values: how each programme's uptake,
generativity, start, peak and end were measured, how the influences' strengths were judged, which
paradigms the map holds and in which family, and how the two time views were designed. The sourced
record of every data decision – each bounded end year, the discipline and programme split, each
influence – is `docs/data-review.md`; the method page (`/method/`) states the method for readers.
Each record here opens with its current state; what follows is the evidence that state rests on.

## The folders

- **`importance/`** – the measurement. `operationalisation.md` is the method in force. The pipeline runs
  `biblio/` (OpenAlex queries, precision and top-decile judgements, the canon, the yearly series) →
  `composite/` (`composite.py` builds `index.json`; `ends.py` and `dates.py` read the end, start and peak
  from it) → `pnpm river-index` (`src/data/importance.json`, which the site draws). The rounds that
  refined it each have a folder: `drift/` (the abstract-coverage correction), `top-decile/` (the
  pipeline's own top-decile bar), `bar-check/` (that bar checked by work type), `languages/` (non-English
  works and the canon counted once), `ends-variant/` (the end rule's core share), `early-fix/` (the
  early-decade correction), `sst/` (Social Systems Theory's late rise), `strength/` (influence strength
  from citation reach, and the judgements in `strength/judgements/`) and `institutions/` (institutions and
  events per programme).
- **`landscape/`** – which paradigms the map holds, in which family, and when they start and end:
  the candidates and the phases that added them (`phase0.md` to `phase4.md`), the families
  (`categories.md`, `families-revisited.md`), the dating (`dating.md`), the boundary check from OpenAlex
  alone (`boundaries-oa/`), the claims checked in print (`print-check.md`) and the pre-deploy reviews.
- **`river/`** and **`small-multiples/`** – the design records of the Timeline view (called the river in
  the code) and the Lifecycles view. `river/README.md` states the river's current design and settings;
  `docs/river-design.md` is the design it was first built to.
- **`data-review-2026-09/`** – the first data review: one note per category, the wording changes and the
  influence-type re-judgement.
- **`people/`** – `bios.json`, the sources each person's biography on the site was written from.
- **`copy/`** – the first copy-editing pass over the descriptions and panel texts.
- The loose files at the top (`extension.md`, `phase-transitions-start.md`) are single decisions with their
  evidence.

## What the code reads

The site's tests and scripts read these files, so they are part of the build's inputs, not only the record:

- `importance/composite/index.json` (the measured indices; `pnpm river-index` derives the site's file from it,
  and `tests/river/importance.test.ts` requires the two to agree), `composite/scale.json` (the pinned common
  scales), `composite/composite.py`, `composite/ends.py` and `composite/dates.py` (the rules, which the end,
  start and peak tests run);
- `importance/biblio/series.json`, `early.json`, `exclusions.json` and `exclusions/` (the method page's
  figures, `tests/method.test.ts`), `ancestors.json` and `scripts/ancestors.py` (`tests/ancestors.test.ts`),
  `canon_research/` with `scripts/canon_check.py` (`tests/canon.test.ts`), and every file `composite.py`
  reads.

`people/bios.json` is read by no code; `src/lib/model.ts` names it as the biographies' source.

## Who decided

The measurements, readings and verdicts – precision and top-decile judgements, influence strengths,
source checks, reviews – were made by Claude agents under written rubrics (for example
`importance/strength/judgements/BRIEF.md`, and the method in `importance/operationalisation.md`). The
decisions the records rest on are Wolfgang Wopperer's, marked “(Wolfgang, date)”. Where a record speaks in
the first person, it is the agent that wrote it.

## Dates and references

Dates are the working dates of 2026. Commit hashes, branch names and tags in the records (`round2`,
`lane-compare`, `archive/timeline` and the like) refer to the project's private development history, which
this repository does not include.

## Rerunning the measurement

The raw OpenAlex responses the pipeline cached (`importance/biblio/cache/`) are not included, so a rerun
fetches them from OpenAlex again; `importance/biblio/README.md` (“Rerun”) gives the commands and their
credit costs. An OpenAlex API key raises the rate limit (`importance/biblio/scripts/net.py` adds it to
OpenAlex requests only); never store it in the repository. The tests that recompile from that cache skip
without it.
