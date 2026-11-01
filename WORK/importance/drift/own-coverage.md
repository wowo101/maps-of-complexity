# The abstract-drift correction by each programme's own abstract coverage

**Status: in force (Wolfgang, 2026-10-21).** `composite.py` scales only the
matches outside the title by the programme's own abstract coverage, the title share read once from 2000–2020;
the seven scales are re-pinned on the 50 programmes (`composite/scale.json`, fixed 2026-10-21, and since on 2026-10-22 with the top-decile bar; `drift_fallback`
and `drift_set` are gone); the rules wrote the records in the table below, and the texts and the river's
solve follow them. The sections after the table are the evidence measured
before adoption: “Result” and “Variants” on the pin of 2026-10-19, mostly in the proportional form.

## The records the adoption moved

| programme | field | old → new | measured (range) | robustness over ten variants on the same scales |
|---|---|---|---|---|
| Network Science | peak end | 2012 → 2017 | 2024 (2017–2026) | moves in every variant, to 2016 or 2017 |
| Dissipative Structures & Synergetics | end | 1990 → 1995 | D 1995 (1991–1998), ended | every variant |
| Systems Ecology | peak start | 1964 → 1966 | 1969 (1966–1972) | every variant |
| Complex Thought & Critical Complexity | end | 2010 → 2011 | range 2011–2021, thin | every variant (2012 with no correction) |
| Complexity & Organisation | end | 2011 → 2012 | D 2020 (2012–2021), unsettled | every variant but the pool alone (2013) |
| Catastrophe Theory | peak end | 1979 → 1980 | 1982 (1980–1984) | knife edge: stays 1979 with neighbouring years pooled, at +10 % size and in the proportional form |
| Urban Complexity & Scaling | end | ongoing, `end_note` dropped | ongoing, confidence 1.0 | every variant |

No start moves. Evolutionary Game Theory's peak start stays 1982 on these scales (its range is 1976–2022;
1981 on the old pin), and Cellular Automata's end stays 2015 (range 2006–2018). The three other notes still
depart (Second-order Cybernetics 1985 against the rule's 2012, Complexity Economics ongoing against 2020, Gaia
Theory ongoing against 2015), and the measured numbers their texts quote change with the pin. The would-be pin's
departures from the present one: P −15.2 %, Gt −16.4 %, Gc +5.2 %, Gt/Gc −20.5 %, C −2.8 %, B −8.0 %, E −5.0 %,
N −1.8 %. Every variant's rules, with the measured value and range behind each row: `ownrules-repin.txt`.

The sections below were measured with the proportional form on the pin of 2026-10-19 (now the `proportional`
variant); they remain the evidence for the coverage measurement, the prior and the pooled curve.

## Result

**The records the rules would move** (`ends.py` and `dates.py` without `--write` on the new index; on `round2`'s
index none departs). Robustness is read over eleven variants of the factor (section “Variants”): the pooled fallback
weighed four times as much (`prior200`) or alone (`pool`), neighbouring years pooled instead of programmes
(`prior0`), the factor ±10 % in every year (`x1.1`, `x0.9`), the correction's size ±10 % (`pow1.1`, `pow0.9`), only
the matches outside the title corrected (`partial`), and the seven scales re-pinned with the new factor (`repin44`,
`repin50`).

| programme | field | record | rule | measured (range) | robustness |
|---|---|---|---|---|---|
| Evolutionary Game Theory | peak start | 1982 | 1981 | 1978 (1976–1981) | robust: 1981 in every variant |
| Systems Ecology | peak start | 1964 | 1966 | 1969 (1966–1972) | robust: 1966 in every variant |
| Complexity & Organisation | end | 2011 | 2012 | D 2020 (2012–2021), unsettled | robust: 2012 in every variant |
| Network Science | peak end | 2012 | 2014 | 2022 (2014–2026) | the move is robust, the year is not: 2013–2016; stays 2012 only at ×0.9 |
| Dissipative Structures & Synergetics | end | 1990 | 1995 | D 1995 (1991–1998), ended | near-robust: stays 1990 only with neighbouring years pooled (range 1990–1997) |
| Complex Thought & Critical Complexity | end | 2010 | 2011 | range 2011–2021, thin | knife edge of one year: 2010 at `pow1.1` (range from 2010) |
| Cellular Automata | end | 2015 | 2010 | D 2009 (2003–2014), ended | knife edge: stays 2015 with the pool alone, `pow0.9` and `partial` (range to 2015 or 2018) |
| Urban Complexity & Scaling | end (noted) | ongoing | ongoing | ongoing, confidence 0.99 | robust: its `end_note` becomes unnecessary in every variant |

**Moves in some variants only**, none in the factor as implemented: Catastrophe Theory's peak end 1979 → 1980
(`prior200`, `pool`, `partial`; its range starts at 1979 or 1980), Evolutionary Game Theory's peak end 2000 → 1991 and
Dynamic Systems Approach to Development's 2003 → 2002 (`prior0` only), and Free Energy Principle & Active Inference's
peak end 2024 → 2019 (`x0.9` only). The rule's years behind the three remaining notes move but stay departures:
Second-order Cybernetics 2013 → 2011, Complexity Economics 2020 → 2015, Gaia Theory 2015 → 2014. No start moves.

**Readings that move without a record** (`ownreadings.py`, round2 against the new index; a change of three years or
more, or of the end's status):

| programme | reading | round2 | new |
|---|---|---|---|
| Evolutionary Game Theory | measured peak (G's maximum) | 2020–2024 (2024) | 1978–1989 (1982); G in 2024 at 0.73 of it |
| Network Science | measured peak end; G in 2024 over its maximum | 2014; 0.38 | 2022; 0.66 |
| Free Energy Principle & Active Inference | measured peak end | 2024 | 2017 (range 2014–2026, so the record stays) |
| Predictive Processing | measured peak end | 2021 | 2024 |
| Phase Transitions & Critical Phenomena | measured emergence; D | 1950; 2000 | 1937; 2003 |
| Cellular Automata | D | 2014 | 2009 |
| Cybernetics, General Systems Theory | D | 1982, 1983 | 1985, 1989 |
| Dissipative Structures & Synergetics | measured peak end; D | 1984; 1992 | 1987; 1995 |
| Ecological Anthropology | measured peak end | 1983 | 1974 |
| Agent-Based Modelling, Social Systems Theory | G's maximum | 2011, 1995 | 2000, 1990 |
| Complex Thought & Critical Complexity | I's maximum | 2008 | 2012 |
| Ecological Economics | G in 2024 over its maximum | 0.58 | 0.42 |
| Second-order Cybernetics | end status (confidence) | ended (0.75) | declining (0.32) |
| Complexity & Organisation | end status (confidence) | ended (0.67) | declining (0.14) |
| Urban Complexity & Scaling | end status (confidence) | ended (0.68) | ongoing (0.99) |

Evolutionary Game Theory's peak now reads as Wolfgang's record has it (1982–2000), measured 1978–1989; its late
maximum was the old correction's (as the review found). The method page's counts move: “For 34 of the 50
programmes, the canon years give more than half of generativity” becomes 35, and “for 21 of the 50 programmes”
(key works moving a reading by three years or more) 23.

**The scale tripwire** (`composite.py --check`, the live constants against `scale.json`'s pin of 2026-10-19 over
44 programmes; `tests/composite-scale.test.ts` fails past 10 %):

| | P | Gt | Gc | Gt/Gc | C | B | E | N |
|---|---|---|---|---|---|---|---|---|
| round2 (title-ratio factor), 50 programmes | | | | −10.3 % | | | | |
| new factor, 50 programmes | −10.1 % | −10.5 % | +5.2 % | −14.9 % | −2.8 % | −8.0 % | −5.0 % | −1.8 % |
| new factor, the pin's 44 programmes alone | −4.3 % | −6.4 % | 0.0 % | −6.4 % | 0.0 % | +0.5 % | 0.0 % | 0.0 % |
| no abstract correction, the pin's 44 | −18.9 % | −23.9 % | 0.0 % | −23.9 % | | | | |

The new factor alone moves the pin's own set by 4–6 % (its early years weigh more, its late years less, than the
title-ratio factor's); the six programmes added since the pin move it the rest of the way. A re-pin on the 44 with the
new factor (`repin44`) or on all 50 (`repin50`) moves no record beyond the table above: Network Science's peak end
reads 2015 or 2016 instead of 2014.

**Credits:** 510 keyed OpenAlex credits through `../biblio/scripts/net.py` (46 programmes at 10; four came from the
review check's cache; five snapshot checks at 10). No request carried personal data: the requests are search
filters, the User-Agent names the project, and the key is read from its file by `net.py`.

**What Wolfgang must decide:**

1. Whether to adopt the factor as implemented (proportional, prior 50, pooled curve of the reference set), and then
   the records of the first table: the robust moves (Evolutionary Game Theory 1981, Systems Ecology 1966,
   Complexity & Organisation 2012, Network Science's peak end, Dissipative Structures 1995, Urban Complexity's
   note removed) and the knife edges (Complex Thought 2011, Cellular Automata 2010), each either set or kept with a
   note.
2. **The form of the correction.** As decided, the factor scales all of a programme's matches by 1/c(y). But a
   title match needs no abstract, so only the matches outside the title gain from coverage; the proportional form
   over-corrects where coverage was low: in 1960 the median factor is 1.93, against 1.45 when only those matches
   are scaled (`partial`). The records barely differ (Cellular Automata keeps 2015, Catastrophe Theory moves to
   1980), but the early years of every curve do. `partial` reads the programme's 2000–2020 ratio of
   title-and-abstract to title matches, once, as a constant, not the yearly ratio the review rejected.
3. **The scales.** The tripwire fails either way (−10.3 % before, −14.9 % now on 50 programmes). Re-pinning with
   the new factor is a separate decision (`docs/data-review.md`, section 1); on this evidence it moves no further
   record.

## Method

**Measurement.** `owncoverage.py` asks OpenAlex, for each programme's query in `../biblio/queries.json`, how many of
the works it matches in the title carry an abstract (`title.search` with `has_abstract:true`, grouped by year; one
request, 10 credits), and stores them beside `drift.json`'s title-only counts in `owncoverage.json`. It measures the
programmes on the map and the pin's reference set. The title counts were fetched mostly on 2026-10-13; for the five
programmes with most recent matches, the titles without an abstract were fetched as well, and with and without
together equal `drift.json`'s counts within 0.6 % in every year checked (1990–2024), so the eight days between the
snapshots do not matter.

**The share.** For programme p and year y up to 2024:

    c_p(y) = (A_p(y) + m · k_p · g(y)) / (T_p(y) + m),   m = 50 (DRIFT_PRIOR)

with `T` the title matches, `A` those with an abstract, `g` the pooled curve and `k_p` the programme's level
against it (its matches with an abstract over those the curve expects, `Σ A_p / Σ g(y) T_p(y)`). A year with many
matches reads its own share; one with few reads the pooled curve at the programme's level. The factor is
`mean₂₀₀₀₋₂₀₂₀ c_p / c_p(y)`; years after 2024 take 2024's. Nothing is smoothed: the composite smooths the counts
the factor multiplies (P over ±2 years, I and G over ±4 more), and no year after 2024 is read.

**The pooled curve** `g(y)` is the calendar curve the programmes' coverage shares, `c_p(y) ≈ k_p g(y)`, estimated by
alternating indirect standardisation (30 rounds; 200 differ by under 0.03 %) over the pin's reference set (`scale.json`,
`programmes`: the 44 of 2026-10-19), so the programme mix of a year does not bend it and a programme added to the
map moves no other's factor. Each year gathers at least 200 title matches (`POOL_MIN`), its window widening
symmetrically, never past 2024; that widens the years to 1971. The curve reads 0.28 in 1930–1945, 0.26 in
1950, 0.34 in 1960, 0.44 in 1970, 0.46 in 1980, 0.45 in 1990, 0.56 in 2000, 0.68 in 2010 and 0.70 in 2020.

**The prior, m = 50.** The yearly own share scatters around `k_p g(y)` by more than counting noise: net of the
binomial variance, the spread between programmes is 0.070 in 1960–1989, 0.029 in 1990–2009 and 0.042 in 2010–2024
(programme-years with 50, 100 and 100 title matches or more). The empirical-Bayes weight `p(1 − p)/σ²` is then 49
before 1990 and 140–280 after. The prior is set at 50, the early value, where it matters most (counts are thin);
after 1990 most programme-years with their own reading have 100 matches or more, so the prior matters little
there, and `prior200` moves only Catastrophe Theory's peak end by a year.

**What “own” amounts to in practice.** Before 1990 at most four programmes have 50 title matches in a year (none in
1960, two in 1970 and 1980, four in 1990); from 2000 ten, from 2010 24 to 30. So before 1990 the factor is the
reference set's pooled curve at each programme's level for all but Cybernetics, Phase Transitions, Cellular
Automata and Chaos Theory, and the programmes' own coverage shapes their factors from about 2000 on. That is where
the review check found the home fields wrong: their coverage rises 30–40 % after 2010 while the programmes' own does
not. The pooled curve agrees: 0.68 in 2010, 0.70 in 2020.

**The base, 2000–2020.** The factor keeps each programme's level of 2000–2020, as the proposal's and the title-ratio
factor's calibration did, so works per million (U, T) and the pinned scales stay in the unit they were fixed in.
Only the shape enters a programme's own dates. Another base would rescale every programme by its own constant and
move the scales' meaning; it would not move a date unless the scales were re-pinned.

**The factor.** Its median over the programmes alive is 2.58 in 1950, 1.93 in 1960, 1.43 in 1970, 1.39 in 1980,
1.40 in 1990, 1.14 in 2000, 0.94 in 2010, 0.91 in 2020 and 0.89 in 2024 (range 0.75–1.07 in 2024). The home-field
proposal's was 1.29–2.14 before 1975 and 0.69–0.84 in 2024; the title-ratio factor's median was 0.85 in 2020 and 0.77
in 2024 (`review-2026-10.md`). The new factor is flat after 2010, as the programmes' own coverage is, and stronger
than the proposal's before 1990, because the complexity literature's title matches had abstracts less often than
their fields' works (as the review check found for Evolutionary Game Theory in 1980–1995).

## Variants

`ownvariants.py <name>…` runs `composite.py` with the factor changed (into `ownvariants/<name>/`, not committed; a
run takes 25 seconds) and writes `summary.json` there: the tripwire over all programmes and over the pin's 44, and
the factor per programme in nine years. `ownvariants/old/` holds `round2`'s index (`git show
round2:WORK/importance/composite/index.json`). `ownrules.py` gives the rules' choices on each (`ownrules.txt`, with
the measured value and range behind every row); `ownreadings.py` the readings that move (`ownreadings.txt`).
`main` reproduces `composite/index.json` byte for byte.

| programme | field | record | old | main | prior0 | prior200 | pool | x1.1 | x0.9 | pow1.1 | pow0.9 | partial | none | repin44 | repin50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Network Science | peak_end | 2012 | = | 2014 | 2015 | 2014 | 2013 | 2015 | = | 2014 | 2014 | 2014 | 2016 | 2015 | 2016 |
| Free Energy Principle & Active Inference | peak_end | 2024 | = | = | = | = | = | = | 2019 | = | = | = | = | = | = |
| Social Systems Theory | end_year | 2020 | = | = | = | = | = | = | = | = | = | = | ongoing | = | = |
| Dissipative Structures & Synergetics | end_year | 1990 | = | 1995 | = | 1995 | 1995 | 1995 | 1995 | 1995 | 1995 | 1995 | 1995 | 1995 | 1995 |
| Phase Transitions & Critical Phenomena | end_year | 2000 | = | = | = | = | = | = | = | = | = | = | 2005 | = | = |
| Catastrophe Theory | peak_start | 1973 | = | = | = | = | = | = | = | = | = | = | 1974 | = | = |
| Catastrophe Theory | peak_end | 1979 | = | = | = | 1980 | 1980 | = | = | = | = | 1980 | 1980 | = | = |
| Cellular Automata | end_year | 2015 | = | 2010 | 2010 | 2010 | = | 2010 | 2010 | 2010 | = | = | = | 2010 | 2010 |
| Evolutionary Game Theory | peak_start | 1982 | = | 1981 | 1981 | 1981 | 1981 | 1981 | 1981 | 1981 | 1981 | 1981 | = | 1981 | 1981 |
| Evolutionary Game Theory | peak_end | 2000 | = | = | 1991 | = | = | = | = | = | = | = | = | = | = |
| Systems Ecology | peak_start | 1964 | = | 1966 | 1966 | 1966 | 1966 | 1966 | 1966 | 1966 | 1966 | 1966 | 1967 | 1966 | 1966 |
| Complex Thought & Critical Complexity | end_year | 2010 | = | 2011 | 2011 | 2011 | 2011 | 2011 | 2011 | = | 2011 | 2011 | 2012 | 2011 | 2011 |
| Complexity & Organisation | end_year | 2011 | = | 2012 | 2012 | 2012 | 2012 | 2012 | 2012 | 2012 | 2012 | 2012 | 2013 | 2012 | 2012 |
| Dynamic Systems Approach to Development | peak_end | 2003 | = | = | 2002 | = | = | = | = | = | = | = | = | = | = |
| Urban Complexity & Scaling | end_year (noted) | ongoing | 2021 | = | = | = | = | = | = | = | = | = | = | = | = |

(`=` the record; for the noted row, `=` means the rule agrees with the record, so the note is unnecessary.)

- `prior0` pools neighbouring years instead of programmes: each year's own share over the narrowest window, never
  past 2024, that holds 50 title matches, and the pooled curve only where ±10 years do not. Its factors are noisier
  (range 1.14–3.07 in 1980 against main's 1.24–1.58): Evolutionary Game Theory's 1980 factor is 3.07, read from the
  50-odd matches of a widened window. It is the one variant that keeps Dissipative Structures at 1990 and moves Evolutionary
  Game Theory's peak end to 1991.
- `x1.1` and `x0.9` change the level of P and Gt against the pinned scales (and so their weight in I and G against
  canon uptake, books and canon years): `x0.9` alone moves Free Energy Principle's peak end, as the home-field
  proposal did. `pow1.1` and `pow0.9` keep the level and change the size of the correction.
- `partial` scales only the matches outside the title: `f = (1 + K c_ref) / (1 + K c(y))`, with
  `K = (TA/T − 1) / c_ref` from the programme's own counts over 2000–2020 (`drift.json`), a constant per
  programme. Its factor's median is 1.45 in 1960, 1.27 in 1970–1990, 0.93 in 2020.
- `none` has no abstract correction at all; it moves most of the same records, and more (Social Systems Theory
  ongoing, Phase Transitions 2005). The title-ratio factor of round2 was what held Network Science's peak end at
  2012 and Urban Complexity's end at 2021.

## Changes on adoption

Done (2026-10-21). In one change: `python3 -I WORK/importance/composite/dates.py --write` and `ends.py --write` (or a note where
Wolfgang keeps a record), Urban Complexity & Scaling's `end_note` removed from `src/data/paradigms.json`, `pnpm
river-index` (`src/data/importance.json`) and `pnpm river-solve` (`src/lib/river/pinned.json`; `round2` needs a
re-solve anyway, for its three new programmes), and these texts:

- `src/pages/method.astro`: “Abstract coverage” (it says matches are counted in titles), “Common scale” (“and so is
  the stand-in for years with too few title matches”: now the pooled curve of the same reference set), “For 34 of
  the 50 programmes” → 35 (`tests/method.test.ts`, `tests/river/importance.test.ts`), “for 21 of the 50
  programmes” → 23, and “Four programmes depart from the range … urban complexity and scaling too” → three.
- `docs/data-review.md`, section 1: the pin paragraph (“and the drift fallback (the median title-to-abstract ratio
  …)”), Phase Transitions' emergence (“its emergence is 1950 … range 1935–1965”, twice; now 1937, range
  1935–1939), the Evolutionary Game Theory paragraph (its late maximum, which the old correction made), Urban
  Complexity & Scaling's `end_note` and its “drift factor of 2.2”, Free Energy Principle's and Network Science's
  peak entries, and the entry of every programme whose record moves.
- `CLAUDE.md`: “`composite.py` reads its seven common scales and the drift fallback from `scale.json`”, and the
  end-note list in Gotchas (“Gaia Theory's, Complexity Economics' and Urban Complexity & Scaling's, ongoing”).
- `WORK/importance/composite/scale.json`: its note and `drift_fallback` and `drift_set`, which describe the
  title-ratio fallback; `composite.py` no longer reads them, and the next deliberate re-pin drops them.
  `drift/profile.py`, `titleled.py` and `detail.py` (the review's scripts) read `drift_fallback` and stop working
  once it is dropped.
- `tests/start-peak-years.test.ts`, “a peak or start moved out of its measured range is a departure”: Network
  Science's peak-end range now runs 2014–2026, so its moved peak end of 2024 no longer departs; the example needs
  a year outside that range, and the rule it expects becomes 2001–2014. `tests/end-years.test.ts` passes once the
  records, the note and `importance.json` follow.
- Phase Transitions' emergence of 1950, now 1937, also in `WORK/small-multiples/precursors.md` and `WORK/phase-transitions-start.md`; `WORK/landscape/dating.md` (the
  title-drift factor, its fallback and Urban Complexity's factor of 2.2); `WORK/river/uptake-generativity-consistency.md`
  (`d(y)`, which needs only its source named).

Updated on this branch already: `../operationalisation.md`, `README.md` (here), `../composite/README.md` (with
Phase Transitions' emergence in its Known limitations), `../composite/composite.py` and `ends.py` (their
docstrings), `review-2026-10.md` (its status), `TODO.md` and the handover's drift item.

On the branch the tests that read the records fail until adoption, each for a reason above: `end-years` 3,
`start-peak-years` 3, `method` 1, `river/importance` 2, and `composite-scale` 1 (the tripwire, failing on `round2`
too). The river tests that need a re-solve fail on `round2` as well.

## Files

- `owncoverage.py`, `owncoverage.json`: the measurement.
- `ownvariants.py`, `ownvariants/<name>/summary.json`: the variants; `ownrules.py`, `ownrules.txt`; `ownreadings.py`,
  `ownreadings.txt`.
- `review-check.md`, `review-check/`: the independent check of the home-field proposal, copied from its worktree.
