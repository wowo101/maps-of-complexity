# Canon size and the measurement

**Status: analysis of 2026-10-21. Recommendation 2 is built (Wolfgang, 2026-10-21): the canon is the
measurement's own list, `WORK/importance/biblio/canon_research/`, which no longer reads `works.json`
(`WORK/importance/composite/README.md`, “The canon”; `tests/canon.test.ts`). Recommendation 1 is built for
the emergence and the peak (Wolfgang, 2026-10-21): `WORK/importance/composite/dates.py` gives each a range from
the canon leave-one-out and the end rule's resamples, and the record keeps its date inside it
(`docs/data-review.md`, section 1); the uptake rank has no range. Open: O3 (3).**
Scripts in `canon-size/`, run with `python3 -I` from the repository root (order under “Scripts”); no OpenAlex
request was made, every count comes from the cache.

## The answer

Yes, it is a problem, but not quite the one the question names. **Canon size hardly varies** (8 to 17 works from
a programme's own years, Ecological Economics alone 4; 7 to 18 in all), **and taking size out does not help**:
dividing C by the number of canon works, giving the canon years a fixed total, or fixing the canon at its
eight most cited works leaves leave-one-out sensitivity where it was. **What the outputs depend on is which
works are in the canon.** One work more or less moves:

- **G's dates, for 20 of the 47 programmes** – the 70 % window or the emergence by three years or more. Six
  windows jump by 10 to 27 years, because their G has two humps of nearly equal height (General Systems
  Theory, Gaia Theory, Actor-Network Theory, Commons, Systems Ecology, Ecological Anthropology). Dropping
  Dawkins's *The Extended Phenotype* moves Gaia's window from 1975–1990 to 2001–2006. Dropping Holling 1973
  moves Resilience Thinking's emergence from 1973 to 1996.
- **The uptake maximum, by a median 15 % in the worst case** for the 32 programmes whose G is mostly canon
  years (up to 42 %), and the **uptake rank by up to 10 places** (Complexity Science 10 → 18 without *The
  Origins of Order*; Systems Ecology 17 → 27 without *Fundamentals of Ecology*).
- **The significance the rule gives: not at all.** No single work moves it for any programme, because the
  rule ignores rank differences under 0.8 points. Halving the canon moves it for two.
- **The end: not at all**, as designed. `ends.py` reads the core top-decile rate alone; with every canon
  halved, all 47 ends are identical (and the check fails as it should when the top-decile counts change).
  The Lifecycles view's works scale (U, T) and the halo reading's core share (min(1, (T/U) / 0.25)) read no canon either.

So the canon is a sample from a larger set of defensible key works, and the dates read off G carry that
sampling error without saying so. Removing the canon terms altogether (G from the core top-decile works
alone, I without C) is the only option that makes the outputs canon-free, and it costs most: 28 peak windows
leave their records by more than five years, 13 starts leave their emergence, 25 uptake ranks move three
places or more, and early programmes' peaks slide into the decades where OpenAlex has the coverage
(Cybernetics 1962–1972 rather than 1947–1953).

**The site's works and the canon are decoupled.** Nothing that builds the site, and nothing that computes the
indices, reads `works.json`, and `canon_resolve.py` reads the canon's own list, in which the site's works of the
day each canon was resolved are frozen (`site-works.json`). Before that step it read `works.json`'s papers and
books, so a re-run after trimming the three new programmes' works would have moved a good deal (table below).
The canon and the site differ in places, recorded in `WORK/importance/composite/README.md`, “The canon”: three
canon works sit under disciplines on the site (Lorenz 1963 and Ruelle & Takens 1971 under Dynamical Systems,
Ising 1925 under Statistical Mechanics), counted by Chaos Theory's and Phase Transitions' canons, and three works
the site shows are in no canon (West, Brown & Enquist 1997 for Complexity Science, Ulam 1962 for Cellular
Automata, von Foerster 1979 for Second-order Cybernetics).

## Recommendation

**Keep the canon terms. Treat the canon as a sample and carry its error. Decouple the canon from the works
the site shows.**

1. **A canon jackknife in `composite.py`.** Leave out each canon work in turn, as `ends.py` resamples the
   judged works, and store a range for the emergence, the 70 % window and the uptake rank under
   `derived.lifecycle`. A record keeps its date wherever the date lies inside that range. Where one work
   decides the date, the record names the work, as Phase Transitions' L3 already does for Landau 1937.
   Cost: compute only, about 20 s of composite runs with the end rule stubbed. No credits. No river
   re-solve while `river-index` copies none of the new fields. The jackknife's standard errors are large
   (below): a median 16 % on the uptake maximum and 1.5 rank places; G's window end has a median of 2.4
   years and more than 2 years for 26 programmes. That is the honest precision of a date read off a curated
   list of a dozen works.
2. **Freeze the canon as the measurement's own list.** `canon_resolve.py` should read a fixed list,
   `canon_research/` plus a one-time snapshot of the works it took from `works.json`, never `works.json`
   itself. `operationalisation.md` then defines the canon by that list and its selection rule. A test should
   fail when `canon.json` changes without its inputs changing. After that, trimming or moving a displayed
   work never moves the measurement, and the works shown on the site are chosen for the reader alone.
   Today's drift (three works moved to disciplines, two shown works not measured) becomes a documented
   difference instead of a latent re-measurement. Cost: one script change, a test, the doc. No numbers move.
3. **Not now: G from the core top-decile works alone (O3).** It is the principled destination, since the end
   is already read from the same series, but it is a decision about what the generative phase is, not a
   fix for canon size. It re-dates 28 peaks and 13 starts, pushes old programmes' peaks into the OpenAlex
   era, and rests four of the 28 on fewer than 2.5 core top-decile works a year. Consider it once the
   jackknife has shown which records the canon alone holds up.

A rule-based canon (the N most cited works under each query before a date) would remove the curator's
freedom, but not the fragility. The fixed-size rule tested here (O5) is as sensitive to one work as the
present canons, and fetching and judging such a canon costs about 1 000 keyed credits plus the judgement of
every candidate. Many of the most cited matched works are applications or reviews.

## 1. Where the canon enters

| reads the canon | how | feeds |
|---|---|---|
| **C**, canon uptake | works citing any canon ID (primary record and up to five edition aliases), once per citing work and year, per million works, over the reference-list length. No work carries more than 25 % of the per-work citations (the cap rescales C by capped over uncapped per-work sums, `c_by_work.json`) | I (weight 0.30 of P 0.35, C 0.30, B 0.15, reliability-weighted). C is more than half of the uptake mix in I's peak year for 21 of 47 programmes (median share 0.45; Social Systems Theory 0.91, Systems Ecology 0.84) |
| **Gc**, canon years | a Gaussian bump (σ = 3 y, one-sided from the year) per canon work dated at or after the start, unresolved works included (they count in Gc but not in C) | G = smooth(0.7 Gt/s_Gt + 0.3 Gc/s_Gc). Gc gives more than half of G at its maximum for 32 of 47 |
| **ancestors** | canon works older than the start (`ancestors.py`), and precursors the canon cites | the river's ancestor marks and thread start; no index |
| **exclusions** | whether a pre-start match cites the canon; citers dated before the earliest canon work are taken out of C | C, the drawn ancestors |
| **strength** | reach: the share of B's matched works citing A's canon (`strength/README.md`) | the influence strengths judged on 2026-10-14, hence strand widths and the river solve (not re-run here) |
| **recall** | the share of indexed canon works a query finds | a validity check on P; no index |

Which outputs that reaches:

| output | from | reads the canon |
|---|---|---|
| uptake maximum, rank, significance by the rule | I | through C |
| river band height (S-curve of I), the band's extension after its end (I or G at 15 % of their maxima) | I, G | through C and Gc |
| river shading in shape and shade (G over its maximum), the band's opening at emergence | G | through Gc |
| emergence (G at a tenth for five years), peak (G's 70 % window) | G | through Gc |
| Lifecycles' relative curves (I and G over their maxima), the sort by generative peak | I, G | through C and Gc |
| the end (`ends.py`) | the core top-decile rate | **no** (confirmed by code and by `end_check.py`: every canon halved, 0 of 47 ends move; the control moves Chaos Theory's D from 2001 to 1998) |
| Lifecycles' works scale (U, T), the halo's core share min(1, (T/U) / 0.25) | P_all, P_top10 | **no** |
| the river solve | `importance.json` but U and T | yes: any canon change forces a re-solve |

Eight primary records sit in two programmes' canons each. Their citers count for both programmes: Bak,
Tang & Wiesenfeld 1987 for Complexity Science and Self-Organised Criticality, *Laws of Form* for Social
Systems Theory and Second-order Cybernetics, Arthur's two papers for Complexity Economics and Agent-Based
Modelling, and four more.

## 2. How canons are chosen now

The written rule (`operationalisation.md`, C; `biblio/README.md`, `canon.json`): the programme's papers and
books in `works.json`, plus up to ten more that histories of the field name as constitutive. Research agents
gathered the histories' works (`canon_research/group-1.json` to `group-5.json`, each with its `source_url`
and a paraphrase), `canon_resolve.py` resolved them to OpenAlex records, and `canon_overrides.json` sets 14
records by hand and two exclusions. Nothing fixes the size beyond the ceiling of ten. The ceiling has been
passed twice: blind-spot repairs gave Phase Transitions 15 historians' works and Complex Thought 16.

| | min | max | distribution |
|---|---|---|---|
| canon works | 7 | 18 | 13 for 22 programmes; 18 for Phase Transitions and Complex Thought |
| resolved (count in C) | 6 | 18 | |
| from `works.json` | 1 | 7 | 3 for 24; 7 for Econophysics, 4E and Cultural Evolution |
| from histories | 3 | 16 | 10 for 25 |
| from the programme's own years (count in Gc) | 4 | 17 | 8–17 for every programme but Ecological Economics (4) |

**Coupling.** `canon.json` is a file, and `composite.py` reads it with `c_by_work.json` and `series.json`. No
build step, test or index script reads `works.json` for the measurement, and `canon_resolve.py` builds
`canon_candidates.json` from the canon's own list (above). The table gives what re-resolving the canon from a
trimmed `works.json` would have done, the cost the decoupling avoids: keeping four of the seven works, in each
of the 35 ways, with the historians' works kept.

| programme | ways | I max | G max | uptake rank | significance (rule) | G's 70 % window: start range, end range | emergence |
|---|---|---|---|---|---|---|---|
| Econophysics & Sociophysics | 35 | −18 % to −1 % | −8 % to −1 % | 28 → 28–31 | 7.0 → 7.0 | 2000–2007 → start 2000, end 2006–2007 (2 windows) | 1995 → 1995–1996 |
| Embodied & Extended Cognition | 35 | −11 % to −3 % | −12 % to 0 % | 16 → 16–19 | 7.5 → 7.5 | 2002–2013 → start 2000–2007, end 2013 (7 windows) | 1991 → 1991–1992 |
| Cultural Evolution | 35 | −25 % to −8 % | −40 % to 0 % | 36 → 36–38 | 7.0 → 7.0 | 2004–2010 → start 2004–2006, end 2010–2021 (7 windows) | 1981 → 1981 |

Their significance holds. Cultural Evolution's peak window could end anywhere from 2010 to 2021, depending
on which four works the site keeps.

## 3. Sensitivity

**Method.** `harness.py` runs `composite.py` in-process with its writes and the ancestors staleness exit
patched out. A hook replaces the canon, `c_by_work.json` and C before the computation. It reproduces the
tracked `index.json` exactly: I, G, C, Gc, U, T, `gen_rel` and every derived value for all 47 programmes
(`check_harness.py`, which also fails on a perturbed canon). Under the pinned scales a programme's canon moves
only its own I and G, so each run perturbs every programme at once. Ranks are taken against the other
programmes' baseline maxima. The significance is the rule's: the record's value for the measured rank,
where the record differs from it by 0.8 or more.

**C for a sub-canon** cannot be read from the cache in general, since C is a union of citers. It is
estimated as C × (kept works' citers) / (all works' citers), year by year: the same rescaling `composite.py`
uses for the cap. Checked against the 12 exact sub-canon unions the cache holds (`validate_union.py`), from
older canons and the strength runs' stripped canons: with 1 to 7 works dropped, the estimate is within
−4.4 % to +3.5 % of the exact count over all years (median yearly error 0.1–6 %). For single works it reads
low by a median 20 %, the overlap it cannot see. The halves were also run on the hard upper bound min(C,
kept citers) (“hi” below). Re-run on the exact unions (`history.py`), the edits that really happened give the
same I max to within 1.6 points and the same rank to within one place:

| programme | edit (exact citers from the cache) | I max | G max | rank | sig. | G 70 % window | emergence |
|---|---|---|---|---|---|---|---|
| Cybernetics | – *Steps to an Ecology of Mind* | −0.2 % | 0 | 2 → 2 | 8.5 → 8.5 | 1947–1953 → 1947–1953 | 1943 → 1943 |
| Complexity Science | – Bak, Tang & Wiesenfeld 1987 | −22.5 % | −1.3 % | 10 → 15 | 8.2 → 8.2 | 1993–2001 → 1993–2001 | 1972 → 1972 |
| Complexity Science | – Wolfram 1984 | −3.5 % | −0.1 % | 10 → 10 | 8.2 → 8.2 | unchanged | 1972 → 1972 |
| Social Systems Theory | – *Laws of Form* | −4.7 % | 0 | 27 → 27 | 7.0 → 7.0 | unchanged | 1951 → 1951 |
| Phase Transitions | – Landau 1937 | −0.1 % | 0 | 1 → 1 | 8.5 → 8.5 | unchanged | 1950 → 1950 |
| Phase Transitions | – percolation (4) and Landau 1937 | −1.9 % | −0.8 % | 1 → 1 | 8.5 → 8.5 | unchanged | 1950 → 1950 |
| Autopoiesis & Enactivism | – Varela, Maturana & Uribe 1974 | −2.6 % | 0 | 22 → 22 | 7.2 → 7.2 | unchanged | 1972 → 1972 |
| Autopoiesis & Enactivism | – the same and *Autopoiesis and Cognition* | −15.7 % | 0 | 22 → 26 | 7.2 → 7.2 | unchanged | 1972 → 1972 |
| Complexity Economics | – Arthur 1994 and Holland & Miller 1991 | −12.3 % | −9.9 % | 32 → 34 | 7.5 → 7.5 | 1994–2005 → 1996–2007 | 1987 → 1987 |
| Complex Thought | – Juarrero 1999 and *La Méthode* 1–6 | −17.4 % | −35.9 % | 44 → 44 | 7.0 → 7.0 | 2000–2006 → 1999–2007 | 1977 → 1981 |
| Complexity & Organisation | – Axelrod & Cohen 1999 | −11.0 % | −10.0 % | 35 → 36 | 7.0 → 7.0 | 1996–2003 → 1995–2004 | 1991 → 1991 |
| Collective Behaviour | – Camazine et al. 2001 | −16.1 % | −0.7 % | 39 → 39 | 7.0 → 7.0 | 2006–2014 → 2007–2014 | 1995 → 1995 |
| Second-order Cybernetics | + the two Autopoiesis works it lost on 2026-10-15 | +35.3 % | +19.5 % | 42 → 40 | 6.5 → 6.5 | unchanged | 1968 → 1968 |

**Per programme** (`sensitivity.py`, `analyse.py`), ordered by uptake maximum. *LOO* drops each canon work in
turn. *Halves* keep ⌈n/2⌉ works, in ten seeded draws. *Canon share of G* is the canon years' part of G at its
maximum. *C share of I* is C's part of the uptake mix in I's peak year. Changes are in per cent of today's
value. Rank and significance are the range met. Peak and emergence give the largest shift, in years, of
either end of G's 70 % window and of the emergence.

| programme | works | canon share of G | C share of I | rank (sig.) | LOO: I max | LOO: G max | LOO: rank | LOO: sig. | LOO: peak / emergence (y) | halves: I max | halves: G max | halves: rank | halves: sig. | halves: peak / emergence (y) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Phase Transitions & Critical Phenomena | 18 | 0.03 | 0.19 | 1 (8.5) | −3 to 0 | −1 to 0 | 1 | 8.5 | 0 / 0 | −12 to −8 (hi −10 to −5) | −3 to 0 | 1 | 8.5 | 0 / 12 |
| Cybernetics | 13 | 0.22 | 0.12 | 2 (8.5) | −4 to 0 | −7 to 0 | 2 | 8.5 | 1 / 0 | −12 to −1 (hi −12 to −1) | −18 to −5 | 2–3 | 8.5 | 21 / 2 |
| Chaos Theory | 14 | 0.03 | 0.38 | 3 (8.3) | −14 to 0 | −2 to 0 | 3 | 8.3 | 1 / 1 | −32 to −22 (hi −31 to −19) | −3 to 0 | 3 | 8.3 | 1 / 1 |
| Network Science | 13 | 0.30 | 0.48 | 4 (8.5) | −15 to 0 | −4 to 0 | 4 | 8.5 | 2 / 0 | −39 to −26 (hi −33 to −13) | −17 to −9 | 4–6 | 8.5 | 4 / 0 |
| Dissipative Structures & Synergetics | 13 | 0.15 | 0.50 | 5 (8.4) | −23 to 0 | −5 to 0 | 5–9 | 8.4 | 1 / 0 | −43 to −12 (hi −42 to −9) | −7 to −1 | 8–13 | 8.4 | 2 / 0 |
| General Systems Theory | 10 | 0.30 | 0.10 | 6 (8.3) | −5 to 0 | −2 to 0 | 6–8 | 8.3 | 25 / 0 | −10 to −4 (hi −10 to −3) | −20 to −1 | 8 | 8.3 | 26 / 0 |
| Agent-Based Modelling | 11 | 0.17 | 0.14 | 7 (8.4) | −2 to 0 | −4 to 0 | 7–8 | 8.4 | 1 / 1 | −9 to −5 (hi −8 to −2) | −13 to 0 | 8 | 8.4 | 7 / 1 |
| Cellular Automata | 12 | 0.16 | 0.18 | 8 (8.3) | −4 to 0 | −7 to 0 | 8 | 8.3 | 2 / 2 | −13 to −7 (hi −11 to −3) | −11 to −2 | 8–9 | 8.3 | 2 / 1 |
| Systems Thinking | 13 | 0.45 | 0.42 | 9 (8.3) | −18 to 0 | −9 to 0 | 9–10 | 8.3 | 0 / 2 | −32 to −6 (hi −31 to −4) | −36 to −9 | 9–13 | 8.3 | 2 / 11 |
| Complexity Science | 12 | 0.66 | 0.78 | 10 (8.2) | −27 to 0 | −22 to 0 | 10–18 | 8.2 | 2 / 0 | −60 to −29 (hi −59 to −25) | −45 to −19 | 18–30 | 7.0–8.2 | 4 / 0 |
| Catastrophe Theory | 13 | 0.60 | 0.37 | 11 (8.0) | −12 to +2 | −8 to 0 | 11 | 8.0 | 1 / 1 | −28 to −18 (hi −23 to −10) | −40 to −18 | 15–19 | 8.0 | 2 / 1 |
| Assemblage Theory & New Materialism | 11 | 0.90 | 0.53 | 12 (7.8) | −22 to 0 | −16 to 0 | 12–20 | 7.8 | 2 / 3 | −53 to −19 (hi −51 to −10) | −46 to −21 | 19–30 | 7.8 | 5 / 5 |
| Planetary Boundaries & Tipping Points | 13 | 0.84 | 0.61 | 13 (7.5) | −21 to 0 | −14 to 0 | 13–20 | 7.5 | 1 / 6 | −47 to −14 (hi −42 to −7) | −59 to −21 | 18–27 | 7.5 | 12 / 6 |
| Actor-Network Theory | 13 | 0.93 | 0.59 | 14 (7.5) | −20 to 0 | −18 to 0 | 14–21 | 7.5 | 14 / 0 | −47 to −24 (hi −45 to −11) | −34 to −12 | 22–28 | 7.5 | 21 / 2 |
| Evolutionary Game Theory | 14 | 0.00 | 0.77 | 15 (8.0) | −26 to 0 | 0 | 15–22 | 8.0 | 0 / 1 | −34 to −21 (hi −29 to −14) | 0 | 21–27 | 7.0–8.0 | 0 / 3 |
| Embodied & Extended Cognition | 13 | 0.64 | 0.24 | 16 (7.5) | −4 to 0 | −12 to 0 | 16–18 | 7.5 | 4 / 1 | −16 to −8 (hi −13 to −2) | −35 to −23 | 19–20 | 7.5 | 3 / 0 |
| Systems Ecology | 13 | 0.89 | 0.84 | 17 (7.0) | −36 to 0 | −20 to 0 | 17–27 | 7.0 | 14 / 0 | −68 to −40 (hi −67 to −37) | −42 to 0 | 27–35 | 7.0 | 14 / 3 |
| Artificial Life | 13 | 0.46 | 0.20 | 18 (7.0) | −6 to 0 | −9 to 0 | 18–19 | 7.0 | 1 / 0 | −18 to −5 (hi −17 to −4) | −26 to −8 | 19–22 | 7.0 | 5 / 1 |
| System Dynamics | 13 | 0.73 | 0.81 | 19 (7.2) | −36 to 0 | −16 to 0 | 19–27 | 7.2 | 1 / 6 | −44 to −12 (hi −43 to −2) | −43 to −9 | 22–30 | 7.2 | 2 / 6 |
| More-than-Human Anthropology | 12 | 0.90 | 0.36 | 20 (7.0) | −12 to 0 | −14 to 0 | 20–22 | 7.0 | 1 / 5 | −33 to −12 (hi −30 to −6) | −55 to −26 | 22–27 | 7.0 | 3 / 5 |
| Commons & Polycentric Governance | 13 | 0.59 | 0.74 | 21 (7.0) | −32 to 0 | −16 to 0 | 21–27 | 7.0 | 17 / 6 | −57 to −22 (hi −54 to −18) | −30 to 0 | 27–34 | 7.0 | 17 / 11 |
| Autopoiesis & Enactivism | 13 | 0.78 | 0.37 | 22 (7.2) | −14 to 0 | −11 to 0 | 22–26 | 7.2 | 2 / 0 | −27 to −8 (hi −25 to −4) | −37 to −15 | 23–27 | 7.2 | 6 / 5 |
| Self-Organised Criticality | 13 | 0.34 | 0.38 | 23 (7.5) | −16 to −1 | −6 to 0 | 23–27 | 7.5 | 1 / 0 | −34 to −8 (hi −30 to −4) | −18 to −6 | 25–31 | 7.5 | 1 / 0 |
| Complex Adaptive Systems | 12 | 0.86 | 0.32 | 24 (7.5) | −8 to 0 | −15 to 0 | 24–27 | 7.5 | 1 / 5 | −24 to −16 (hi −23 to −16) | −56 to −28 | 27 | 7.5 | 3 / 5 |
| Resilience Thinking | 11 | 0.74 | 0.45 | 25 (7.5) | −9 to −2 | −11 to 0 | 26–27 | 7.5 | 2 / 23 | −30 to −18 (hi −22 to −3) | −35 to −11 | 27–31 | 7.5 | 3 / 26 |
| Ecological Economics | 7 | 0.16 | 0.13 | 26 (7.0) | −7 to −1 | −8 to 0 | 26–27 | 7.0 | 1 / 0 | −10 to −4 (hi −10 to −3) | −14 to −1 | 27 | 7.0 | 2 / 0 |
| Social Systems Theory | 12 | 0.62 | 0.91 | 27 (7.0) | −42 to 0 | −7 to 0 | 27–34 | 7.0 | 2 / 0 | −67 to −14 (hi −66 to −12) | −34 to −12 | 27–38 | 7.0 | 9 / 0 |
| Econophysics & Sociophysics | 13 | 0.29 | 0.28 | 28 (7.0) | −7 to 0 | −4 to 0 | 28–30 | 7.0 | 1 / 0 | −23 to −5 (hi −21 to −2) | −19 to −13 | 30–33 | 7.0 | 1 / 1 |
| Ecological Anthropology | 13 | 0.86 | 0.42 | 29 (6.5) | −16 to 0 | −15 to 0 | 29–31 | 6.5 | 10 / 0 | −33 to −16 (hi −30 to −11) | −32 to −13 | 31–34 | 6.5 | 10 / 1 |
| Gaia Theory | 14 | 0.94 | 0.77 | 30 (7.0) | −31 to 0 | −3 to 0 | 30–34 | 7.0 | 26 / 0 | −69 to −33 (hi −69 to −28) | −46 to −12 | 34–39 | 7.0 | 27 / 0 |
| Free Energy Principle & Active Inference | 13 | 0.88 | 0.43 | 31 (7.0) | −14 to 0 | −10 to 0 | 31 | 7.0 | 2 / 0 | −30 to −11 (hi −26 to −6) | −31 to −22 | 31–34 | 7.0 | 9 / 1 |
| Complexity Economics | 12 | 0.70 | 0.82 | 32 (7.5) | −29 to 0 | −16 to 0 | 33–36 | 7.5 | 3 / 1 | −60 to −41 (hi −58 to −35) | −46 to −16 | 36–39 | 7.5 | 5 / 1 |
| Symbiogenesis & Holobiont Biology | 13 | 0.74 | 0.22 | 33 (7.0) | −6 to 0 | −16 to 0 | 33–34 | 7.0 | 1 / 12 | −17 to −6 (hi −15 to −2) | −61 to −16 | 34 | 7.0 | 3 / 5 |
| Predictive Processing | 13 | 0.49 | 0.48 | 34 (7.0) | −12 to 0 | −8 to 0 | 34 | 7.0 | 1 / 6 | −31 to −16 (hi −22 to −5) | −32 to −16 | 34–36 | 7.0 | 3 / 6 |
| Complexity & Organisation | 13 | 0.83 | 0.72 | 35 (7.0) | −16 to 0 | −11 to 0 | 35–36 | 7.0 | 1 / 0 | −47 to −28 (hi −41 to −19) | −49 to −28 | 36–39 | 7.0 | 3 / 1 |
| Cultural Evolution | 14 | 0.77 | 0.51 | 36 (7.0) | −17 to 0 | −15 to 0 | 36 | 7.0 | 1 / 0 | −45 to −17 (hi −41 to −7) | −42 to −21 | 36–39 | 7.0 | 11 / 0 |
| Extended Evolutionary Synthesis | 10 | 0.88 | 0.26 | 37 (7.0) | −6 to 0 | −18 to 0 | 37–38 | 7.0 | 2 / 0 | −23 to −13 (hi −21 to −8) | −58 to −21 | 38–39 | 7.0 | 5 / 0 |
| Dynamic Systems Approach to Development | 13 | 0.64 | 0.64 | 38 (6.5) | −19 to −1 | −12 to 0 | 38–39 | 6.5 | 3 / 1 | −39 to −24 (hi −33 to −14) | −44 to −19 | 39–40 | 6.5 | 9 / 0 |
| Collective Behaviour | 12 | 0.75 | 0.60 | 39 (7.0) | −15 to −1 | −12 to 0 | 39 | 7.0 | 1 / 0 | −45 to −28 (hi −36 to −14) | −42 to −22 | 40–42 | 7.0 | 2 / 5 |
| Bayesian Brain | 13 | 0.78 | 0.50 | 40 (6.8) | −11 to 0 | −13 to 0 | 40 | 6.8 | 2 / 0 | −37 to −20 (hi −32 to −10) | −45 to −25 | 41–43 | 6.8 | 8 / 0 |
| Biosemiotics | 10 | 0.72 | 0.16 | 41 (6.8) | −7 to 0 | −18 to 0 | 41 | 6.8 | 1 / 2 | −15 to −5 (hi −14 to −2) | −55 to −18 | 41–42 | 6.8 | 11 / 4 |
| Second-order Cybernetics | 8 | 0.90 | 0.24 | 42 (6.5) | −10 to 0 | −18 to 0 | 42 | 6.5 | 1 / 0 | −22 to −7 (hi −21 to −6) | −58 to −24 | 42–43 | 6.5 | 4 / 2 |
| Urban Complexity & Scaling | 11 | 0.93 | 0.76 | 43 (6.5) | −17 to −1 | −16 to 0 | 43 | 6.5 | 1 / 9 | −58 to −33 (hi −49 to −11) | −55 to −25 | 44–46 | 6.5 | 4 / 0 |
| Complex Thought & Critical Complexity | 18 | 0.99 | 0.52 | 44 (7.0) | −12 to 0 | −15 to 0 | 44 | 7.0 | 1 / 2 | −35 to −25 (hi −34 to −21) | −52 to −17 | 44 | 7.0 | 11 / 11 |
| Basal Cognition & Diverse Intelligence | 12 | 0.97 | 0.69 | 45 (7.0) | −15 to 0 | −14 to 0 | 45–46 | 7.0 | 1 / 0 | −44 to −29 (hi −30 to −9) | −57 to −38 | 47 | 7.0 | 1 / 0 |
| Cynefin | 11 | 0.99 | 0.26 | 46 (6.8) | −13 to 0 | −19 to 0 | 46 | 6.8 | 3 / 0 | −25 to −1 (hi −25 to −1) | −50 to −14 | 46–47 | 6.8 | 4 / 1 |
| Complexity Sociology | 11 | 0.99 | 0.87 | 47 (6.5) | −31 to +3 | −22 to 0 | 47 | 6.5 | 6 / 2 | −63 to −19 (hi −52 to −14) | −52 to −35 | 47 | 6.5 | 9 / 4 |

**By group.** The groups are the 32 programmes whose G is mostly canon years at its maximum, and the 15
whose G is mostly core top-decile work. Each figure is the worst case per programme, summarised over the
group:

| perturbation | group | I max, median (max) | G max | rank spread, median (max) | significance moved | G window ≥ 3 y | emergence ≥ 3 y | relative G curve, largest change in a year, median (max) | river height at the maximum |
|---|---|---|---|---|---|---|---|---|---|
| one work dropped | canon-led (32) | 15 % (42 %) | 15 % (22 %) | 1 (10) | 0 | 10 | 9 | 0.16 (0.25) | 10 % (29 %) |
| one work dropped | top-decile-led (15) | 7 % (26 %) | 5 % (9 %) | 1 (7) | 0 | 1 | 1 | 0.07 (0.12) | 3 % (12 %) |
| half the canon | canon-led | 41 % (69 %) | 45 % (61 %) | 3 (12) | 1 | 28 | 14 | 0.42 (0.78) | 28 % (61 %) |
| half the canon | top-decile-led | 23 % (43 %) | 17 % (36 %) | 2 (6) | 1 | 6 | 4 | 0.18 (0.37) | 8 % (22 %) |
| a copy of one work added | canon-led | 22 % (76 %) | 16 % (25 %) | 2 (15) | 3 | 15 | 1 | 0.16 (0.25) | 12 % (48 %) |
| a copy of one work added | top-decile-led | 11 % (33 %) | 7 % (10 %) | 1 (5) | 0 | 4 | 1 | 0.07 (0.12) | 3 % (11 %) |

The cache holds citation counts for no work outside the canons, so an added work is a copy of an existing
one: its year again in Gc and its citers again in C, at the canon's average overlap. That models “one more
work as cited as this one”.

**Robust:** the end (no canon), the works scale and the halo core (no canon), the significance by the rule
(no single work moves it), and the dates of the programmes whose G is top-decile-led (Phase Transitions,
Chaos Theory, Cybernetics' window, Dissipative Structures, Cellular Automata, Econophysics). **Fragile:** G's
window and emergence wherever G is canon-led or has two humps, and the uptake rank wherever C dominates I.
That is a small literature with a famous canon: Social Systems Theory, Systems Ecology, System Dynamics,
Complexity Science, Complexity Economics, Commons. Halving is a perturbation far beyond the real range of
canon sizes. It is here to show that size enters, not that it varies.

**The works that decide a date** (`drivers.py`; one work moves the window or the emergence by three years or
more):

- Gaia Theory's window becomes 2001–2006 without Lovelock 1979, without *Is nature really motherly?*, without
  Lovelock & Margulis's 1983 parable, or without Dawkins's *The Extended Phenotype*, a critic's book.
- General Systems Theory's becomes 1949–1953, the record's own first rise, without any one of
  Bertalanffy 1968, his 1972 history, Laszlo 1972 or *Perspectives* 1975.
- Commons' becomes 1990–2014 without Ostrom 2009 or 2010.
- Systems Ecology's becomes 1955–1960 without Odum's 1970 rain-forest report.
- Ecological Anthropology's 1967–1983 shrinks to 1967–1973 to 1967–1980 without any one of five Rappaport-era works.
- Actor-Network Theory's ends anywhere from 1997 to 2016.
- Resilience Thinking emerges in 1996 without Holling 1973.
- Symbiogenesis emerges in 1979 without Margulis 1967, Urban Complexity in 2003 without *Fractal Cities*,
  and Predictive Processing in 2005 without Rao & Ballard 1999.

The canon jackknife (`jackknife.py`) puts standard errors on these swings:

- **Uptake maximum:** a median 15.8 % (Social Systems Theory 62 %, Systems Ecology 50 %, Gaia 47 %).
- **Uptake rank:** 1.5 places (Systems Ecology 11.6).
- **The later end of G's window:** 2.4 years. It is above 2 years for 26 programmes, and 41 years for Gaia,
  37 for General Systems Theory and 25 for Commons.
- **Emergence:** 0 years, but 21 for Resilience Thinking and 11 for Symbiogenesis.

## 4. Options, each run on the data

`options.py` runs the composite under each option and compares it with today. Under the option it then
runs the same leave-one-out and the same ten halves, which says whether the option removes the
sensitivity. The options:

- **O1:** C divided by the number of resolved canon works, times 12.6, which keeps C's mean.
- **O2:** each own-year canon work weighs 11.5/n in Gc, so the canon years are a distribution of fixed
  total.
- **O3:** G from the core top-decile works alone.
- **O4:** I from P and B alone.
- **O5:** every canon cut to its eight most cited resolved works, the rule re-applied after each drop.

*Against today:*

| option | uptake rank, Spearman with today's | ranks moving 3+ (most) | significance changed by the rule | G window moved 3+ y | peak off the record by 5+ y | start off the emergence by 5+ y | river height at the maximum, median (most) |
|---|---|---|---|---|---|---|---|
| today | 1 | 0 | 0 | 0 | 4 (the four judged peaks) | 1 (Phase Transitions, L3) | 0 |
| O1 C per canon work | 0.995 | 4 (6) | 1 (Systems Ecology 7 → 8) | 0 | 4 | 1 | 2 % (21 %) |
| O2 canon years a fixed total | 1 | 0 | 0 | 1 | 3 | 1 | 0 |
| O1 + O2 | 0.995 | 4 (6) | 1 | 1 | 3 | 1 | 2 % (21 %) |
| O3 G from core top-decile only | 1 | 0 | 0 | 33 | 28 | 13 | 0 |
| O4 I without C | 0.932 | 25 (13) | 2 (Artificial Life 7.0 → 8.2, Complexity Science 8.2 → 7.0) | 0 | 4 | 1 | 10 % (61 %) |
| O3 + O4, no canon term | 0.932 | 25 (13) | 2 | 33 | 28 | 13 | 10 % (61 %) |
| O5 eight most cited works | 0.998 | 1 (3) | 0 | 12 | 9 | 4 | 1 % (10 %) |

*Stability under the option* (worst case per programme, median and most over the 47; window and emergence
count the programmes moved three years or more):

| option | one work dropped: I max | G max | rank places | window / emergence | half the canon: I max | G max | rank places | window / emergence |
|---|---|---|---|---|---|---|---|---|
| today | 14 % (42 %) | 12 % (22 %) | 1 (10) | 11 / 10 | 33 % (69 %) | 40 % (61 %) | 3 (20) | 34 / 19 |
| O1 | 11 % (38 %) | 12 % (22 %) | 1 (9) | 11 / 10 | 25 % (66 %) | 40 % (61 %) | 3 (19) | 34 / 19 |
| O2 | 14 % (42 %) | 7 % (16 %) | 1 (10) | 13 / 10 | 33 % (69 %) | 31 % (75 %) | 3 (20) | 35 / 19 |
| O1 + O2 | 11 % (38 %) | 7 % (16 %) | 1 (9) | 13 / 10 | 25 % (66 %) | 31 % (75 %) | 3 (19) | 35 / 19 |
| O3 | 14 % (42 %) | 0 | 1 (10) | 0 / 0 | 33 % (69 %) | 0 | 3 (20) | 0 / 0 |
| O4 | 0 | 12 % (22 %) | 0 | 11 / 10 | 0 | 40 % (61 %) | 0 | 34 / 19 |
| O3 + O4 | 0 | 0 | 0 | 0 / 0 | 0 | 0 | 0 | 0 / 0 |
| O5 | 12 % (41 %) | 13 % (27 %) | 1 (11) | 23 / 10 | – | – | – | – |

What each one does and costs:

- **O1, C per canon work.** Changes little: four ranks by three to six places, Systems Ecology's significance
  7 → 8. It removes little sensitivity, because C is already a union that grows less than linearly with
  size. Dividing by n over-corrects a half and under-corrects the loss of a famous work. Cost: compute, a
  re-pin of C's scale, a river re-solve.
- **O2, canon years as a fixed total.** Halves G's sensitivity in magnitude (G max 7 % rather than 12 %), but
  the dates, which are read against the programme's own maximum, move as often as before (13 windows, 10
  emergences), because they depend on where the canon's years lie, not on how many there are. It also
  multiplies Ecological Economics' four works by about three. Cost as O1.
- **O3, G from the core top-decile works.** G's dates become canon-free, and consistent with the end, which
  is read from the same works. The cost is a re-reading of every date in `docs/data-review.md`, section 1:
  - 33 windows move; 28 leave their record by more than five years, four of them on thin series (under 2.5
    core top-decile works a year at the height: Complexity Sociology, Cynefin, Complex Thought, Gaia), and
    13 starts lose their emergence.
  - Peaks of the early programmes slide into the decades OpenAlex covers: Cybernetics 1962–1972,
    Second-order Cybernetics 1994–2012, Systems Ecology 2002–2013, Actor-Network Theory 2007–2021.
  - 25 of the O3 windows lie inside the end rule's height window (with two years' slack); the rest are
    wider.
  - A river re-solve. No credits.
  - `o3_detail.py` lists every programme.
- **O4, I without C.** The uptake rank becomes canon-free, but 25 ranks move three or more places (Systems
  Ecology 17 → 30, Complexity Science 10 → 23, Ecological Economics 26 → 14). Two significances change, and
  the river's heights move by a median 10 % and at most 61 %. It gives up what C is there for: uptake that
  does not use the programme's words. Canon recall is 0.08–0.25 for Complexity Science, Dissipative
  Structures, System Dynamics, Social Systems Theory and Cybernetics, so P sees only a fraction of their
  literature. Cost: compute, a river re-solve, and a method decision.
- **O5, a fixed size of eight.** Barely changes the ranks, but moves 12 windows, and it is as fragile as
  today (23 windows move under leave-one-out, against 11). A size rule does nothing about which works are
  chosen.
- **A rule-based canon from the literature** (the N most cited works under each query before a date, or
  the works a share of the programme's literature cites). Not testable from the cache: the 44 cached
  citation-sorted lists are query probes and overlap lists, not per-programme canons. Cost: one sorted
  list a programme (10 credits, 470), per-work C (1 credit a work, about 470) and the unions (47). That is
  about 1 000 keyed credits, a tenth of a day's budget. Every candidate would also need judging as core,
  then a re-run of the pipeline and the river re-solve. O5 suggests the fragility would stay.

## 5. Recommendation, and the works on the site

Recommended: **the canon jackknife (1) and the frozen canon (2)** of “Recommendation” above. Leave **O3** as
the decision to take once the jackknife shows which records rest on the canon alone. Among the options,
only O3 and O4 make the outputs canon-free. Each costs more than the arbitrariness it removes: O3 ties dates
to OpenAlex's coverage, O4 loses vocabulary drift. The normalisations (O1, O2, O5) do not remove it.

The works on the site are **decoupled from the canon** (built): chosen for the reader, two to five per
programme, with the canon the measurement's own list behind its own rule. Trimming Econophysics', 4E's and
Cultural Evolution's works to five moved neither C, G nor the river pin; their canons stay at 13 and 14 works,
as measured. The three canon works the site files under disciplines (Lorenz 1963 and Ruelle & Takens 1971,
Chaos Theory canon, Dynamical Systems on the site; Ising 1925, Phase Transitions canon, Statistical Mechanics
on the site) stay in the canon by its rule, as founding works their programmes claim. Taking one out would need
C refreshed (a few credits) and a re-solve.

## Scripts

From the repository root, in order (each writes its scratch JSON beside it; nothing tracked is written):

1. `canon-size/cache_index.py`: every cached `cites:` response.
2. `canon-size/validate_union.py`: the sub-canon estimate against the exact unions.
3. `canon-size/check_harness.py`: exit 1 unless the harness reproduces `index.json` and sees a perturbed
   canon.
4. `canon-size/end_check.py`: exit 1 unless halved canons leave every end alone and the control moves one.
5. `canon-size/sensitivity.py`: about 1 minute.
6. `canon-size/analyse.py`, `drivers.py`, `jackknife.py`.
7. `canon-size/history.py`.
8. `canon-size/options.py`: about 4 minutes.
9. `canon-size/o3_detail.py`.
10. `canon-size/trim_new.py`.

`harness.py` and `canonlib.py` are the shared code. The scratch outputs were deleted after the run.
