# Composite importance index

**Computed for the 50 programmes with the method in `../operationalisation.md`; Operations Research, a
discipline, is not in it, and its records stay in `../biblio/`.** Nothing in `src/data/` is changed by
it. The river (`src/data/importance.json`, derived from it by `pnpm river-index`) and the method page's
figures read `index.json`. The common scales of the seven indicators are pinned in `scale.json` over the
50 programmes of 2026-10-22, with top-decile work on the pipeline's own bar (Wolfgang), so adding or removing a
programme moves no other programme's dates; the canon years' weight in G is the constant
(0.3/0.7) · 35.8/1.286 = 11.9. The abstract-drift factor scales the
matches outside titles by the programme's own abstract coverage, and where its title matches are few by the
pooled curve of that same reference set (`../drift/README.md`), so a programme added or removed moves no other's
factor either. Every run compares the live values with the pin and warns past 10 %
(`tests/composite-scale.test.ts` fails there too); re-pin deliberately with `--pin`, and re-read every
programme's dates with it.

- `report.md` – per programme: the dataset's start, peak, end and significance rank against the
  measured emergence, uptake peak, end, rank and generative window, with flags.
- `trajectories.html` – small multiples of uptake and generative index per programme.
- `index.json` – `years` (first and last, 1925 and 2026), `last` (2024, the last year with settled
  counts; later values are null), `weights`, `scale`, and per programme id:
  - `I`, uptake, and `G`, generativity (top-decile core work 0.7, the canon's own publication years
    0.3), smoothed over ±4 years; `gen_rel`, G as a share of its own maximum;
  - `I_share`, `G_share`, each programme's part of all the programmes' index that year (null before
    eight have begun, and before its own seed);
  - `U` and `T`, all matched and core top-decile works per million works of the home fields, top-decile
    by the pipeline's own bar (below; the Lifecycles view's works scale draws them, through
    `importance.json`); `top_share`,
    T over U from 1960; `lo`, `hi`, the spread of the reliable indicators; `boost`, the events'
    and institutions' raise; `institute_activity`;
  - the scaled indicators `P`, `C`, `B`, `E`, `N`, `Gt`, `Gc`; `canon_years`; `ancestors`, canon
    works older than the seed and the few judged precursors the programme cites, at most four
    (`../biblio/ancestors.json`, compiled by `../biblio/scripts/ancestors.py`), one entry per work;
  - `derived`: uptake maximum, peak year and window, emergence, end, `share_last` (I in the last
    year over its maximum), rank, the generative window at half the maximum, and `lifecycle`
    (seed, emergence and generative peak on G, precursor, the end of the generative phase:
    `decline`, the rule's D, and `end`, the measurement below; `dating`, the start and peak
    measurement below; and `ranges`, the emergence, peak and end ranges `importance.json` carries, clipped to the
    start and to `LAST`, the end range only where `ends.choose` ends the record; the rules read the
    unclipped ranges of `dating` and `end`).
- `scale.json` – the pinned common scales (`P`, `C`, `B`, `E`, `N`, `Gt`, `Gc`), the reference set of
  programmes and the date it was fixed; the abstract-drift factor's pooled curve is computed over that set of
  programmes.

## The top-decile bar (`../biblio/scripts/top_bar.py`; Wolfgang, 2026-10-22)

A work is top-decile when its citations reach the 90th percentile of its year and subfield over the articles
with a reference list in OpenAlex, not by OpenAlex's own flag (`../top-decile/README.md`). The flagged counts
(`P_top10`) stay as fetched. The judged samples carry each work's pass weight (`bar_pass` in
`../biblio/noise.json` and `../biblio/early.json`), and the composite reads two shares per era from them:
`t_core_bar`, the share that is core and passes (T's factor, in place of `t_core_case`), and `top_pass`, the
share that passes (P's top-decile term is scaled by it). In an early-tail decade's window the decade's own
`core_share_bar` and `top_pass` stand in. `ends.py` and `dates.py` weight each judged work by its pass. The
composite stops when `noise.json` lacks the fields. With every pass weight set to 1 it reproduces the index
of the old flag byte for byte.

**A work in another language** (Wolfgang, 2026-10-22) is read against the bar of its own language: the 90th
percentile of the articles with a reference list in its language, subfield and year, or, where those are thin, its
language's field bar times the subfield's ratio, or its all-language bar times the language's measured ratio to it
(`../biblio/scripts/top_bar.py`, `lang_title.py`; `../languages/README.md`, with its validation).

**A canon work counts once, in the canon** (Wolfgang, 2026-10-22): a canon record that is also one of the programme's
flagged top-decile matches (`../biblio/canon_top.json`, `canon_top.py`; canon year at or after the start, not excluded
by id) is taken out of the top-decile count that T, the end rule and the dates read, and out of the judged core shares
(`t_core_bar`, `core_share_bar`); P's top-decile term and `top_pass` keep it. 324 records in all 50 programmes.

**The pin is on the bar** (2026-10-22). Against the previous pin, on OpenAlex's flag, the bar moved P's
scale by −37.6 % and Gt's by −54.9 %, past the tripwire, and C, B, E, N and Gc not at all; the scales were
re-pinned and every programme's dates re-read (`docs/data-review.md`, section 1).

## The end of the generative phase (`ends.py`; Wolfgang, 2026-10-20)

Each programme's end is measured on its own core top-decile rate, never on G: core top-decile works per
million works of its home fields, smoothed over ±4 years, the core share the composite's own, the line T draws
(each era's `t_core_bar` at its midpoint, linear between, the early-tail decades' shares where they apply;
Wolfgang, 2026-10-22, variant C of `../ends-variant/README.md`). The height is the best ten-year mean;
D is the last year at a third of it; the programme is ongoing while 2020–24 average a third of it or
more, ended after five settled years below, declining in between. 200 resamples (each era's share drawn from its
Jeffreys posterior Beta(k + 0.5, n − k + 0.5), the shares before the start's tenth year held; yearly counts redrawn as
Poisson; seeded per programme) give `confidence` (the share agreeing with the
status), `p_ended`, `D_range` (10–90 % of D among the resamples that end) and `range` (that widened by
two years, the years a record may take); `verdict` is the status, or `unsettled` under 80 % agreement,
or `thin` under 1.05 core top-decile works a year at the height (`works_at_height`; 2.5 on OpenAlex's flag,
scaled with the median 0.42 of the works at a height the bar keeps; Wolfgang, 2026-10-22); `measured_end` is the
nearest five years to D within the range. `choose` gives the end year a record takes: ongoing where the
verdict is ongoing; where ended, the record's year if in the range, else `measured_end`; where
declining, unsettled or thin, the year in the range closest to the record, ongoing only where the
status is ongoing or declining. `python3 -I WORK/importance/composite/ends.py` lists the records that
depart (exit 1 without an `end_note`), `--write` sets them in `src/data/paradigms.json` in place,
`--table` prints the measurement. Neither the pin nor the canon enters the end. Analysis:
`WORK/landscape/dating.md`; record: `docs/data-review.md`, section 1.

## The start and the peak (`dates.py`; Wolfgang, 2026-10-21)

Each programme's emergence (G at a tenth of its maximum for five years, never before the start) and
peak (G's run at 70 % of its maximum) carry a range: each own-year canon work left out in turn (the
span met), and 200 resamples drawn as the end rule's are (yearly top-decile counts redrawn as Poisson, each era's
core share drawn from its Jeffreys posterior, seeded per programme; the 10–90 % span), together, widened by two years.
`derived.lifecycle.dating` holds per reading `measured`, `canon`, `sampling`, `range` and `drivers` (the
canon works whose absence moves it by three years or more). `choose_peak` keeps `peak_start` and
`peak_end` where they lie in their ranges, else the nearest year; `choose_start` keeps the founding work's
year while the emergence range begins within five years of it, else names the range's first year less
five. `python3 -I WORK/importance/composite/dates.py` lists departures (exit 1 without a `start_note` or
`peak_note`), `--write` sets them, `--table` prints the measurement; `tests/start-peak-years.test.ts`
holds the record to it. The resamples add about 15 s to the composite. Record: `docs/data-review.md`,
section 1.

## The canon (2026-10-21)

The canon that C and the canon years read is the measurement's own list, never the works the site shows. Its
inputs are `../biblio/canon_research/`: `site-works.json`, the papers and books `src/data/works.json` held for
each programme when its canon was first resolved, frozen (each with the id it had there, kept in `canon.json` as
`works_id` with `source` “works.json”, which the indices do not read), and `group-*.json`, the works histories of
the field name as constitutive, each with its `source_url` and a paraphrase. `../biblio/scripts/canon_resolve.py`
reads only these, `canon.py` turns the resolved candidates into `../biblio/canon.json`, and nothing that computes
the indices or builds the site reads `works.json` for the measurement. `tests/canon.test.ts` runs
`../biblio/scripts/canon_check.py`, which builds the resolver's inputs, rebuilds `canon.json` and runs this
composite in full under an audit hook of every file opened, writing nothing: it fails if `works.json` is opened, if
a script here names it in a read, if the lists differ from the inputs `canon_candidates.json` was resolved from, or
if `canon.json` or `index.json` is not what its inputs make (`--control` reads `works.json` and must fail).

**Adding or removing a canon work** is a re-measurement of its programme. Add the work under the programme's id in
a group file (or a new `group-N.json`) with its title, authors, year, type, venue, DOI, `source_url` and
`source_says`; `site-works.json` takes no additions, and a work leaves it only where it is plainly wrong. Then, in
`../biblio/`, `scripts/canon_resolve.py <id>` (free autocomplete and lookups), `scripts/canon.py` (a primary record
set by hand in `canon_overrides.json` where the match fails), `scripts/recall.py`, `scripts/exclusions.py` (citers
dated before the earliest canon work), `scripts/series.py C` (1 credit), `scripts/c_by_work.py` (1 credit a work),
`scripts/canon_refs.py --fetch` (free: the reference lists of new canon records, which `ancestors.py` reads from
the cache alone), `scripts/ancestors.py`, `scripts/peaks.py`, `scripts/canon_top.py` (10 credits a programme whose canon changed),
`scripts/noise.py`, `scripts/early.py`, `scripts/case_tags.py` and `scripts/top_bar.py` (which flag and weigh the
canon's own top-decile works); then `composite.py`, `ends.py`, `dates.py`, `pnpm river-index` and
`pnpm river-solve`, and the record in `docs/data-review.md`, section 1. A canon uptake fetched afresh reads
OpenAlex as it is that day, while the exclusions keep the records as they were judged: an excluded record
OpenAlex has since deleted is subtracted although no longer counted, and a redated one from the wrong year.
`series.py` stops only where that leaves a year below zero, so look up every excluded citer of a re-fetched
canon (free singletons) and make its line in `exclusions/<id>.txt` follow the record, as on 2026-11-01. One work can move G's dates by years
(`WORK/landscape/canon-size.md`).

**Where the canon and the site differ**, on 2026-10-22, with the canon kept as measured:

- Three canon works are shown under a discipline, where they were written: Ising 1925 under
  Statistical Mechanics, in Phase Transitions' canon, and Lorenz 1963 and Ruelle & Takens 1971 under
  Dynamical Systems, in Chaos Theory's. Each predates its programme's start (1937, 1975), so its
  citers count in C while it stays out of the canon years and is drawn as one of the programme's
  ancestors. They stay because the canon is the measurement's own list, frozen in `site-works.json`:
  where the site files a work moves nothing, and taking one out would be a re-measurement.
- Three canon works are shown nowhere on the site: Social Systems Theory's Teubner, *Law as an Autopoietic System*
  (1993), Stichweh, *Die Weltgesellschaft* (2000) and Baecker, *Form und Formen der Kommunikation* (2005), named by
  Rogowski's entry on Luhmann in *The Blackwell Encyclopedia of Sociology* (2007, pp. 2676–2678) and added on
  2026-10-22 (`../languages/README.md`); whether the site shows them is a choice for the reader, which moves nothing.
- Three shown works are in no canon: Ulam 1962 for Cellular Automata, West, Brown & Enquist 1997 for Complexity
  Science, and von Foerster's “Cybernetics of Cybernetics” of 1979 for Second-order Cybernetics (its canon holds
  the BCL report of that title of 1974 and Mead 1968).
- Six canon works are no longer shown, since the second tier's works were trimmed to five a programme
  (`docs/data-review.md`, section 6): Stanley et al. 1996 and Gallegati et al. 2006 (Econophysics & Sociophysics),
  Menary 2010 and *The Oxford Handbook of 4E Cognition* (Embodied & Extended Cognition), and Gray & Atkinson 2003
  and Henrich 2004 (Cultural Evolution).
- The three programmes of phase 4 (70–72) have canons named by histories alone (`../biblio/canon_research/group-6.json`,
  12, 14 and 12 works); every paper and book the site shows for them is in its canon, and the canons hold more.

## Exclusions and the early decades

Matched works judged off-topic or precursor by id are out of the counts before the composite sees them
(`../biblio/exclusions.json`, applied in `series.py`, `early.py` and `noise.py`), though not out of the
precision samples (L1 below). Judged are every programme's matches dated from 1925 to the year before
its start but three (Autopoiesis & Enactivism, 1970): 891 works, 616 false matches and 249 precursors, with 26 kept as
the programme's own work or applications (`WORK/small-multiples/precursors.md`;
`../biblio/exclusions/61.txt` to `65.txt` and `WORK/landscape/phase2b.md` for the five newest). The
early decades' corrections rest on the works left; a decade with no judged work takes the era's
precision and core share. An early-tail decade's correction applies only to the years its sample judged
(`window_end` in `../biblio/early.json`: the programme's start plus nine, or the end of the decade where
`WINDOW_END` in `../biblio/scripts/early_sample.py` says so); the decade's later years take the era's
shares (`../early-fix/README.md`). A decade-wide correction let a few judged years set the shares of many
unjudged ones: programme-years after a start where core top works exceeded all works were 14 with it
and are 2 without it (Cybernetics 1944, Resilience Thinking 1992).

## Rerun

`python3 -I WORK/importance/composite/composite.py && python3 -I WORK/importance/composite/trajectories.py`
(`--check` prints the live constants against the pin as JSON and exits 1 past 10 %; `--live` runs
unpinned; `--pin` re-pins on the present programmes, after which every programme's dates are re-read in
one decision). `fields.py` writes `fields.json`, each programme's field mix per era under its final query
and each field's works per year; it reads the bibliometrics cache, and a changed query costs 30 credits.
After any query change, rerun it, `../drift/drift.py` and `../drift/owncoverage.py` for the programme (its title
counts, then those with an abstract; the composite stops on a programme `owncoverage.json` lacks),
`../biblio/scripts/peaks.py`, `../biblio/scripts/canon_top.py --ids <id>` and `composite.py`. Terms added to a query
(`bump_query.py --add`) are sampled as a stratum of their own by `../biblio/scripts/add_terms.py`
(`../languages/README.md`). After new top-decile samples or verdicts (`noise.py`, `early.py`, `case_tags.py`), run
`../biblio/scripts/top_bar.py works`, `langbars`, `bars` and then without arguments, which fetches the new works, the
language distributions and any bar not yet cached and writes the pass weights. After a canon or query change, run
`canon_top.py` before `noise.py` and `early.py`, which flag the canon records they read from it.

## Known limitations

From the final data reviews (`WORK/small-multiples/final-review-data.md`,
`WORK/landscape/final-review-data.md`); none of them moves a lifecycle date.

- **L1. Excluded works are still in the precision samples.** `../biblio/precision.json` is not net of
  `exclusions.json`: 233 excluded works remain in the per-era samples, and an era's precision applies
  wherever a decade falls back to it. Material only for Chaos Theory (to 1979: 0.455, 0.833 without
  them; U up to 23 % and I up to 11 % higher over 1975–83). Fix: `precision.py` skips the excluded ids,
  then rerun the pipeline, `pnpm river-index` and `pnpm river-solve`.
- **L3. Phase Transitions' start of 1937 is set by judgement** (Wolfgang, 2026-10-18), with Landau's
  1937 theory in its canon. Its measured emergence is 1937 (range 1935–1950): G stands at 0.16–0.18 of its
  maximum in 1937–41, with the abstract-drift factor at 1.5–1.7 in those years, and only just above a tenth
  in 1944–48 (`../drift/own-coverage.md`).
- **L4. `lifecycle.peak` in `importance.json`** is drawn by no view, but `solveInputs`
  (`src/lib/river/pinned.ts`) hashes it, so a shift in the peak alone forces a river re-solve. Drop it
  from the hash or from the file.
- **L5. Unpinned, the programme set moves the dates.** G's shape, and every date read off it, depends
  on k = (0.3/0.7) · s_Gt/s_Gc, and live scales are means over whichever programmes are in the set (the
  ratio is 95.8 over 40, 83.5 over 39, 77.6 over 44).
  Unpinned, dropping one programme (Collective Behaviour, Urban Complexity & Scaling or the EES in turn)
  moves 2 to 4 other programmes' dates; with the pin the other 43 programmes' G is identical. A
  programme's own re-measurement still moves its own dates.
- **L6. Applications of a precursor tradition count as the programme's**: 12 kept works, such as Network
  Science's social-network analyses of 1993–96 and Bayesian Brain's imaging model observers of 1992–93.
  Small; not measured.
- **L7. Two arguable verdicts**, affecting only the ancestor marks: Hendricks 1972 on Greimas's actants,
  off-topic for Actor-Network Theory, which took “actant” from Greimas; Langton 1986, a precursor of
  Artificial Life, though it is founder's work under the programme's name.

## Review of dataset changes

- `review.html` – one card per programme: uptake (all works) and generative output (top-decile
  works) per year in one unit, works per million of its home fields; the stated and measured
  generative peaks; proposed changes with evidence, the institutions research and the record's
  rationale. Accept, reject or edit; **Export decisions** downloads `decisions.json`.
- `proposals.json` – the 52 proposals (start 5, peak 20, end 15, significance 12), from `review.py`
  on the index of 2026-10-13. Start, peak and end follow the generative index (Wolfgang, 2026-10-12:
  they mark the generative phase, uptake is drawn as a lighter extension); significance follows the
  uptake index's rank, given the dataset's own value for that rank. `review.py` run on the present
  index proposes against the present dates, so it does not reproduce `proposals.json`.
- `decisions.json` – Wolfgang's decision on each proposal (2026-10-14): 48 accepted, four peaks
  rejected (Free Energy Principle & Active Inference, Autopoiesis & Enactivism, Evolutionary Game
  Theory, Commons), with the value set and his note. Their evidence is in `docs/data-review.md`,
  section 1; the ends have since followed `ends.py`.
- `verify_review.mjs <page> [shot]` – Playwright check of the page (cards, persistence, filter,
  export); exits 1 on a page without review cards.
- `resurgence.json` (`probe_resurgence.py 6 5`) – why System Dynamics and Systems Thinking show
  a second generative rise: the 2010–24 top-decile works are applications in sustainability,
  health implementation, supply chains, urban planning and education, plus some query noise.
