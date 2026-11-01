# Dating the ends of the research programmes

**Adopted (Wolfgang, 2026-10-20).** The rule below dates every programme's end. It runs in the pipeline:
`WORK/importance/composite/ends.py`, called by `composite.py`, writes each programme's decline D, status,
confidence, range and verdict under `derived.lifecycle.end` in `index.json`; `ends.py` run on its own checks or
sets the end years in `src/data/paradigms.json`, and `tests/end-years.test.ts` holds them to it. The rule, the
changed ends and their measurements are recorded in `docs/data-review.md`, section 1 (“End years follow the
measured end”). The figures are `dating/ends.png` and `dating/absolute.png`. **Amended (Wolfgang, 2026-10-22):**
the rate's core share is the eras' judged shares that T reads, each era's share redrawn from its Jeffreys posterior in
the resamples, not the logistic of step 1 below (`WORK/importance/ends-variant/README.md`, variant C; run in
`WORK/importance/languages/README.md`; with chapters and conference papers on their own type's bar,
`WORK/importance/bar-check/README.md`, System Dynamics reads thin and ongoing on one half-weighted case study).

Decided with the adoption, and departing from the recommendation as written below:

- **Unsettled and thin programmes are dated by the measurement, not by judgement**: the year in the range
  (D's 10–90 % span widened by two years) closest to the record, ongoing only where the measured status is
  ongoing or declining.
- **The resampling is seeded per programme**, so the programme set moves no draw (one generator across the
  programmes in turn moved confidences by a few hundredths and ranges by a year or two).
- **General Systems Theory ends in 1985.**
- **Top-decile work is counted on the pipeline's own bar, and the thin floor is 1.05 works a year**
  (Wolfgang, 2026-10-22; `WORK/importance/top-decile/README.md`): a work is top-decile when its citations reach
  the 90th percentile of its year and subfield over articles with a reference list. The bar keeps a median
  0.42 of the works at a programme's height, so the floor of 2.5, set on OpenAlex's own flag (below), scales
  with it. On the bar Cybernetics ends in 1975 and the Dynamic Systems Approach to Development in 2000, as the
  rule gives them.
- **Ecological Economics: the degrowth test was run** (section 4's option 2): query v2 adds degrowth and the
  post-growth terms, and the rule leaves it ongoing (unsettled: 0.34 of its height over 2020–24, ongoing in 62 %
  of resamples).
- **Three ends carry an `end_note`** (`docs/data-review.md`, section 1). Second-order Cybernetics ends in 1985 (Wolfgang, 2026-10-20): its measured
  output rises only from the 1990s, when the term spread retrospectively, so the counts see the later uptake of the
  name more than the generative phase of 1968–85. **Gaia Theory keeps ongoing**: relationship 164 enters it in 2018 (Lenton &
  Latour's “Gaia 2.0”), after the range its thin counts give (1998–2011). **Complexity Economics keeps
  ongoing** (Wolfgang, 2026-10-22) against an unsettled end (57 % of resamples, rule 2021), for the later work its
  note names. With chapters and conference papers on their own type's bar (`WORK/importance/bar-check/README.md`)
  Agent-Based Modelling, Complexity Sociology and Cynefin read ongoing by the rule, and System Dynamics thin and
  ongoing on one half-weighted case study, too thin a basis for ongoing: its record takes 2020, the last year of its
  range, which the rule allows (Wolfgang, 2026-10-22). Social Systems Theory ends in 2010 by the rule (ended in 87 %).
  Urban Complexity & Scaling is thin but measured ongoing and needs no note.
- The peak and the start take the same treatment (Wolfgang, 2026-10-21): `WORK/importance/composite/dates.py`
  gives each a range from a canon leave-one-out and these resamples (`docs/data-review.md`, section 1).

Totals on the map: 17 bounded and 33 ongoing programmes. The index the rule reads counts top-decile work on the
pipeline's own bar, corrects the abstract drift by each programme's own abstract coverage, on the matches outside
titles (`WORK/importance/drift/own-coverage.md`), and its scales are pinned on the 50 programmes (2026-10-22).
The sections below are the analysis as it was put to Wolfgang: their tables give the proposal before these
decisions, on OpenAlex's top-decile flag, before Ecological Economics' v2 and under the title-ratio drift factor
since replaced (its fall after 2015 in 1.6, Urban Complexity's factor of 2.2, the drift fallback), so the current
measurement is `python3 -I WORK/importance/composite/ends.py --table`.

## Recommendation

**Date a programme's end from its own notable core work alone, against a sustained height, with two
thresholds and a measured uncertainty, and let the record take any year inside that uncertainty.**

1. **Rate.** Core top-decile works per million works of the programme's home fields, smoothed over ±4
   years: the composite's `T`, with one change – the share of top-decile works judged core is a
   logistic trend in year fitted to every judged work of the programme (case studies at half weight),
   not one value per era. No canon years, no common scale.
2. **Height.** The highest mean of that rate over ten consecutive years, not its single highest year.
3. **Decline year D.** The last year the rate is at a third of the height or more.
4. **Status.** *Ongoing* while the rate's mean over the last five settled years is at a third of the
   height or more. *Ended* once it has stayed below a third for five settled years. In between,
   *declining*: the record keeps its status.
5. **Uncertainty.** The same rule on 200 resamples – the judged works drawn again, each year's count
   redrawn as Poisson – gives the share of resamples that agree with the status and the 10–90 % range of
   D. A status that fewer than 80 % agree with is *unsettled*.
6. **Thin evidence.** Fewer than 2.5 core top-decile works a year behind the height: the counts cannot date
   an end (*thin*).
7. **The record.** An ended programme's `end_year` is any year within D's range widened by two years
   either side – the nearest five to D by default, a historical year where one is better. *Unsettled* and
   *thin* programmes are dated by judgement and carry an `end_note` where the record departs from the
   measurement's lean.

Parameters: a third, ten years, five settled years, five tail years, 2.5 works a year, 80 %, ±2 years. The
canon stays where it carries real information: in the start (founding works) and in the uptake index.

**What it changes.** Six dates and two notes (table at the end):

- Phase Transitions & Critical Phenomena 2005 → 2000;
- General Systems Theory 1988 → 1985, its note dropped (or 1988 kept, one year outside the tolerance, with
  its note);
- Social Systems Theory 2010 → 2020;
- Systems Ecology 2010 → 2020;
- Self-Organised Criticality 2010 → 2005, its note dropped;
- Complexity Economics ongoing → 2015;
- Chaos Theory keeps 2000, which the rule now gives, so its note goes.

Nine programmes are *unsettled* or *thin*. Their records stand by judgement, with the evidence below.
Biosemiotics and Collective Behaviour are ongoing with a wide margin (0.87 and 0.65 of their heights), not by
a window. **Ecological Economics stays ended in 2010** under this rule and under every candidate tested
except raw counts. The section “Ecological Economics” explains why, and what would change it.

**Robustness.** Rerunning the measurement (Poisson counts and a fresh judged sample, 30 times) forces a
record change for 2.3 programmes on average (at most 4). The current rule forces 7.2 (at most 11). Adding or
removing a programme changes nothing by construction, because the rate uses only the programme's own counts,
fields and drift, and the drift correction's pooled curve is read over the pin's fixed reference set. The canon list and the canon weight `k` no longer enter
the end at all. In every parameter and noise test, no programme moved straight from ended to ongoing or back;
the edge cases move into or out of the judgement band.

## What an end means

Written first, to judge the algorithm against.

- **A research programme's generative phase is the span in which it produces new work of note under its
  own name**: works that develop its theory, methods or self-understanding (critiques, reviews and
  histories included, as the judged rubric has it) and that are among the most cited tenth of their
  year and subfield (among the articles with a reference list, `../importance/top-decile/README.md`).
- **It ends when that output has fallen to a small fraction of what it was at its sustained height, and
  stays there.** The fraction is measured against the literature of its home fields, so that the growth
  of science and of the database does not keep every old programme alive. A dip of a few years is not an
  end; a single burst year does not set the height.
- **Uptake can continue after the end.** Citing, applying and teaching a programme's results is its
  afterlife, drawn in the river as the lighter extension, not part of its dates. In Lakatos's terms, the
  end is the point where the programme stops generating new content of its own, not the point where
  nobody uses it any more.
- **A programme is ongoing while its notable new output in the last settled years still stands at a
  substantial fraction of its height**, or has not yet stayed below the threshold long enough to call
  the decline settled.
- **Where the counts are too few, or too noisy to decide, the measurement does not decide.** The date is
  then a judgement from the record's sources, and says so.

One consequence of this definition needs your explicit agreement. It is relative to the field: a programme
that keeps a steady absolute number of notable works while its fields grow fivefold has, by it, ended its
generative phase. Ecological Economics is exactly this case (below). An absolute definition is possible,
but it would also reopen Chaos Theory, Phase Transitions, Cellular Automata, Artificial Life and
Cybernetics. A third reading, a programme turned stable specialty, would need a status the map does not
have.

## 1. Diagnosis: why the current rule is fragile

The current rule: G = smooth(0.7 · Gt/s_Gt + 0.3 · Gc/s_Gc); the decline is the last year after the
maximum that G is at a quarter of its maximum. The end is that year rounded to the nearest five, or ongoing
while the decline lies within ten years of 2024. Reproduced exactly for all 44 programmes
(rebuilt from the composite's stored parts, G identical to `index.json`).

### 1.1 The canon-years term dates the end for a third of the programmes

`Gc` adds a fixed-shape bump for each canon work, which fades over about six years and then stops. The
canon has 8–17 works for every programme whatever its size, and its last work is wherever the curator
stopped. So for small programmes the decline is the canon's last work plus its fade:

- **For 10 programmes the canon years make up half or more of G at the decline year:**
  - Ecological Anthropology 0.57, Second-order Cybernetics 0.90, Catastrophe Theory 0.71;
  - Gaia 0.87, Complex Thought & Critical Complexity 0.96, Complex Adaptive Systems 0.75;
  - Dynamic Systems Approach 0.58, Complexity & Organisation 0.61, Complexity Sociology 0.99;
  - Urban Complexity & Scaling 0.92.
- In eight of them the decline falls two to four years after the last canon work: Gaia, Complex Thought,
  Complexity Sociology, Urban Complexity, Complexity & Organisation, Dynamic Systems, Self-Organised
  Criticality and Ecological Anthropology.
- **The same rule on Gt alone gives a different end or status for 13 of the 19 bounded programmes.**
- **Dropping one canon work at random changes the end of 2.7 programmes on average.** The most affected:
  Complex Adaptive Systems in 68 % of draws, System Dynamics 58 %, Second-order Cybernetics 55 %,
  Ecological Anthropology 54 %.
- **Collective Behaviour** shows the mechanism in the open. Its canon stops in 2012 and its G falls to 0.18
  of its maximum by 2024, while its core top-decile rate is still at 0.65 of its height.
- **Biosemiotics** is the same case. G is at 0.249, but the rate is at 0.87 of its height, with about 25
  core top-decile works a year.

### 1.2 One maximum sets the bar

G's single maximum stands 2–45 % above its best ten-year mean, a median of 16 %. Every threshold is a
fraction of that one year, so a burst year – Planetary Boundaries at 1.45 or Basal Cognition at 1.43, both
ongoing – raises the bar for every later year.

### 1.3 The scale constants still mix two terms

The pin removed the coupling between programmes, but each programme's dates still depend on k = 33.3 (on the
pin of the 44; 26.5 on the pin of the 50), the canon weight in top-decile units:

- **±10 % on k** changes the end of four programmes: Systems Ecology at ×1.02, Systems Thinking and Complexity
  Science at ×1.04, System Dynamics at ×0.92.
- **±25 % on k** changes seven, adding Cybernetics, Cellular Automata and Ecological Anthropology.

k is a choice of method, not a measurement.

### 1.4 Knife edges

- **Five ongoing programmes have G within 0.02 of the quarter in 2024:** Biosemiotics 0.249, Systems
  Thinking 0.254, Assemblage Theory 0.263, Bayesian Brain 0.266 and Cynefin 0.268.
- **Eight of the 19 decline years are one year from a five-year jump in the rounding:** Phase Transitions
  2007, System Dynamics 2007, Systems Ecology 2008, Artificial Life 2008, Cellular Automata 2013,
  Dissipative Structures 1992, Chaos Theory 2003 and Ecological Anthropology 1987. One year of movement
  moves the record by five.

### 1.5 The ten-year window

**Eight of the 25 ongoing programmes are ongoing only because their decline lies within ten years of 2024:**

| programme | last year at a quarter |
|---|---|
| Complexity Science | 2014 |
| Gaia | 2016 |
| Complexity Sociology | 2016 |
| Resilience Thinking | 2018 |
| Complexity Economics | 2020 |
| Collective Behaviour | 2020 |
| Urban Complexity & Scaling | 2021 |
| Biosemiotics | 2023 |

The window does two wrong things:

- **It ends programmes with no new evidence.** Complexity Science would end automatically when 2025's counts
  settle, without any new information.
- **It keeps declines open for ten years whatever their depth.** It is a delay, not a test.

### 1.6 Under the bonnet: three tilts in the rate itself

These matter for any rule built on the counts.

- **The judged core share falls by era for most programmes.** That is mostly the real shift from theory to
  applications, but it is estimated from 25–50 judged works per era and drawn as steps between era
  midpoints.
- **The title-drift factor falls after 2015 for nearly every programme:** the median is 1.03 in 2010, 0.85 in
  2020 and 0.77 in 2024. The corrected level follows title matches, so this is a 20–25 % recent tilt common
  to all.
- **The home fields grew about 1.4-fold from 2010 to 2020** (median). For the programmes discussed below they
  grew two- to fourteen-fold between their height and 2020–24.

**The judged core-share sample is the largest single source of uncertainty in any end.** A fresh sample of
the same size moves 6.9 of the current rule's ends, and 7.4 of a T-based rule's ends when the core share is
estimated per era. Fitting the core share as one logistic trend over all of a programme's judged works brings
this to 4.3 (`scratch` results, section 3).

## 2. Candidates

Each candidate uses only the programme's own series, so all are independent of the programme set.

| | rate | height | end | ongoing | between |
|---|---|---|---|---|---|
| A (current) | G (top-decile core + canon years) | single maximum | last year at ¼, nearest five | decline within 10 years of 2024 | – |
| B | T (core top-decile per million of home fields) | single maximum | last year at ¼, nearest five | as A | – |
| C | T | best 10-year mean | as B | as A | – |
| D | T | best 10-year mean | ¼ for 5 settled years | last five years at 0.4 or more | flagged |
| E | as D | | | also ongoing at ≥ 10 core top-decile works a year (absolute floor) | |
| F | as D | | | last five years at ¼ and slope over 2015–24 ≥ −3 %/yr | flagged |
| G′ | D on works per million of all OpenAlex works | | | | |
| H | D on raw counts | | | | |
| **R** | **T, core share pooled** | **best 10-year mean** | **⅓ for 5 settled years** | **last five years at ⅓** | **declining; plus unsettled (< 80 % of resamples) and thin (< 2.5 works a year)** |

## 3. Evaluation

### 3.1 Against the historical record

Decline years, unrounded, against the ranges the record's own sources give (Cybernetics 1975–85, GST 1988,
Chaos 1995–2000, SOC 2003–10, Catastrophe 1980–86, Ecological Anthropology 1980–86, Dissipative Structures
1984–92, Artificial Life 2003–10, Cellular Automata 2002–12, Dynamic Systems 2004–12, CAS 2003–12, System
Dynamics 1995–2005):

| rule | within ±2 years of the range (of 12) |
|---|---|
| G, max, ¼ (current) | 10 |
| T, max, ¼ | 9 |
| T, 10-year height, ¼ | 7 |
| **T, 10-year height, ⅓** | **10** |
| T, 10-year height, ½ | 9 |
| T, 5-year height, ⅓ | 9 |
| T on all OpenAlex works, 10-year, ⅓ | 9 |

A third of a ten-year height is the level a quarter of a single maximum stood at for the typical programme
(the maximum is 1.16 times the ten-year mean). It meets the history as well as the current rule, without the
canon.

The three exceptions:

- **Chaos Theory: D 2001 (2000–2003).** The record's 2000 follows the rule; the note goes.
- **General Systems Theory: D 1983 (1980–1985)**, 1987 with per-era core shares. The 1988 renaming of the SGSR
  is an institutional marker one year beyond the tolerance. The measured output was over by the mid-1980s.
- **Self-Organised Criticality: D 2004 (2004–2006)** in every variant (2002–2008). The note's own reasons fit
  2005: Bak died in 2002, and the critical brain hypothesis of 2003 was the last new direction. The query
  already includes “neuronal avalanches” and “critical brain hypothesis”, so the later critical-brain
  literature is counted, and it does not hold the rate up. **2010 is not supported by any measure.**

### 3.2 All 44 under each candidate (first pass, per-era core shares)

`on` is ongoing, `?` flagged with its decline year, a year is an end; the ratio is the last five years over
the height.

| programme | record | A | B | C | D | E | F | G′ | H |
|---|---|---|---|---|---|---|---|---|---|
| Phase Transitions | 2005 | 2005 | 2010 | 2010 | 2010 (0.12) | on | 2010 | 2005 | on (0.53) |
| Cybernetics | 1985 | 1985 | 1985 | 1990 | 1990 (0.06) | 1990 | 1990 | 1985 | on (0.76) |
| General Systems Theory | 1988 | 1985 | 1985 | 1990 | 1990 | 1990 | 1990 | 1990 | ? |
| Social Systems Theory | 2010 | 2010 | on | on | 2020 (0.21) | on | 2020 | ? | on |
| Systems Ecology | 2010 | 2010 | on | on | ?2021 | ? | ? | ? | on |
| System Dynamics | 2005 | 2005 | on | on | on (0.51) | on | ? | on | on |
| Cellular Automata | 2015 | 2015 | on | on | 2015 (0.14) | on | 2015 | 2015 | on |
| Ecological Anthropology | 1985 | 1985 | 1985 | 1990 | 1990 | 1990 | 1990 | 1990 | 2015 |
| Dissipative Structures | 1990 | 1990 | 1990 | 1995 | 1995 | 1995 | 1995 | 1995 | 2015 |
| Second-order Cybernetics | 1980 | 1980 | on | on | ?2021 | ? | ? | ? | ? |
| Catastrophe Theory | 1985 | 1985 | 1985 | 1985 | 1985 | 1985 | 1985 | 1985 | ? |
| Complexity Science | on | on | on | on | on (0.42) | on | ? | on | on |
| Gaia Theory | on | on | on | on | 2015 (0.15) | 2015 | 2015 | 2015 | ? |
| Chaos Theory | 2000 | 2005 | 2005 | 2005 | 2005 (0.14) | on | 2005 | 2005 | on (0.72) |
| Complex Thought | 2010 | 2010 | on | on | on (0.73) | on | on | on | on |
| Complex Adaptive Systems | 2005 | 2005 | on | on | on (0.87) | on | on | on | on |
| Artificial Life | 2010 | 2010 | 2010 | on | 2015 (0.14) | on | 2015 | 2015 | on |
| Self-Organised Criticality | 2010 | 2005 | 2005 | 2005 | 2005 (0.06) | 2005 | 2005 | 2005 | 2020 |
| Complexity Economics | on | on | on | on | 2020 (0.20) | 2020 | 2020 | 2020 | ? |
| Dynamic Systems Approach | 2010 | 2010 | 2010 | on | 2015 (0.13) | 2015 | 2015 | 2020 | on |
| Ecological Economics | 2010 | 2010 | 2010 | 2015 | 2015 (0.15) | on | 2015 | 2020 | on (0.68) |
| Complexity & Organisation | 2010 | 2010 | on | on | ? (0.36) | ? | ? | on | on |
| Complexity Sociology | on | on | on | on | on (0.45) | on | on | on | on |
| Biosemiotics | on | on | on | on | on (0.96) | on | on | on | on |
| Urban Complexity & Scaling | on | on | on | on | ?2020 | ? | ? | 2020 | ? |
| Collective Behaviour | on | on | on | on | on (0.73) | on | ? | on | on |
| the other 18 | on | on | on | on | on | on | on or ? | on | on |

What the candidates show:

- **B (removing the canon alone) shows what the canon was doing.** It reopens Social Systems Theory, Systems
  Ecology, System Dynamics, Cellular Automata, Second-order Cybernetics, Complex Thought, Complex Adaptive
  Systems and Complexity & Organisation.
  - For the small ones (Complex Thought 1.4, Complexity Sociology 0.5, Cynefin 0.6 core top-decile works a
    year at the height) the top-decile counts barely see the programme. Their curves are noise, and that is
    why R has a *thin* class.
- **C and D (the sustained height) move the old ends five years later,** because a ten-year mean is lower
  than a maximum. Raising the fraction to a third restores them (3.1).
- **E (the absolute floor) reopens Phase Transitions, Chaos Theory, Cellular Automata, Artificial Life,
  Social Systems Theory and Ecological Economics.** Ten notable core works a year is a high bar for a small
  programme and a low one for a large one.
- **H (raw counts) is worse.** Cybernetics comes out at 0.76 of its height, because OpenAlex barely covers the
  1950s and 1960s, so no early programme can have a high absolute height.
- **F (trend) adds nothing over D** and flags the large ongoing programmes whose rate is gently falling
  (Network Science, Agent-Based Modelling, Actor-Network Theory, Resilience Thinking).
- **G′ (all OpenAlex works as the denominator) agrees with D for 37 of 44.** It differs where a home field
  grew faster or slower than the whole literature: Phase Transitions, Cybernetics, Social Systems Theory,
  Dynamic Systems, Ecological Economics, Complexity & Organisation and Urban Complexity. Systems Thinking
  keeps its verdict but stands at 0.95 of its height against 0.49.

### 3.3 Sensitivity

Programmes (of 44) whose outcome changes. For A, the rounded end or status. For R, the verdict, or D by
more than two years.

| perturbation | A current | R (per-era core) | R (pooled core, final) |
|---|---|---|---|
| drop a programme (pinned) | 0 | 0 | 0 (identical inputs; with the live drift fallback the others' yearly rates move ≤ 8 %, in sparse years) |
| smoothing ±3 | 6 | 0 | 3, all into or out of the band |
| smoothing ±5 | 3 | 0 | 1, into the band |
| counts ±10 % each year | 1.3 | 0.1 | 1.7 (max 3), all into or out of the band |
| counts resampled (Poisson) | 3.6 | 2.3 | 2.0 |
| core shares from a fresh judged sample | 6.9 | 7.4 | 4.3 |
| both | 7.2 | 8.3 | 5.8 |
| canon weight k ×0.9 / ×1.1 | 1 / 3 | 0 | 0 |
| one canon work dropped | 2.7 | 0 | 0 |
| **record changes forced by a re-measurement** (30 runs, both resampled) | **7.2 (max 11)** | – | **2.3 (max 4)** |

In R's last row, a record moves only when a measured verdict contradicts it. Moving into the judgement
band forces nothing, which is what the band is for.

The programmes most often forced:

| rule | programme | share of runs |
|---|---|---|
| R | Social Systems Theory | 0.60 (its confidence is 0.81) |
| R | Urban Complexity & Scaling | 0.40 |
| R | System Dynamics | 0.37 |
| R | Complex Adaptive Systems | 0.33 |
| A | Cellular Automata | 1.00 |
| A | Cybernetics | 0.70 |
| A | System Dynamics | 0.63 |
| A | Chaos Theory | 0.63 |
| A | Phase Transitions | 0.57 |
| A | Systems Ecology | 0.57 |

Parameters of R, each moved once (verdict changes or D by more than two years, against the base):

| change | programmes |
|---|---|
| fraction 0.30 | 3 |
| fraction 0.36 | 3 |
| fraction ¼ | 11, all one to four years later |
| window 8 | 2 |
| window 12 | 1 |
| window 5 | 4 |
| settle 3 | 3 |
| settle 7 | 3 |
| thin 2 | 0 |
| thin 3.5 | 3 |
| confidence 0.7 | 1 |
| confidence 0.9 | 2 |
| another resampling seed | 1 |

Except for the fraction of a quarter, every change moves a programme into or out of the judgement band, never
from ended to ongoing.

The thin threshold sits in the largest gap of the counts: 2.0 works a year (Gaia) against 3.0 (Urban
Complexity). An earlier draft at 5 put six programmes within a work of it, and they flipped under resampling.

### 3.4 The ambiguous programmes

- **Complexity Economics.** Its notable output fell in absolute numbers, not only as a share:
  - 29 core top-decile works a year at its height (1999–2008), 25 in 2010–19, 8 in 2020–24;
  - its raw top-decile matches halved from 35 to 18 a year.
  - The query includes econophysics, whose term has faded.
  - Recent statements exist: Farmer's *Making Sense of Chaos* (Allen Lane, 2024), from the Complexity
    Economics programme at INET Oxford ([INET](https://www.inet.ox.ac.uk/publications/making-sense-of-chaos-a-better-economics-for-a-better-world));
    Arthur's 2021 review, which the record cites and which this search did not reach.
  - Books are outside the top-decile counts. The measured verdict is *ended* with P = 1.0; keeping it ongoing
    is a judgement that needs a note.
- **Gaia Theory** (*thin*: 2.0 works a year). The rate has been below a third since 2012. The record's recent
  work (Lenton & Latour 2018, Doolittle 2017 and 2025, *Phil. Trans. B* 2025) is too thin for the counts to
  see either way.
- **Urban Complexity & Scaling** (*unsettled*, 0.70). Its height falls in 1993–2002, where 2–3 top-decile works
  a year meet a drift factor of 2.2. That height is fragile, and so is D (2019). One or two more settled years
  will decide it.
- **Second-order Cybernetics** (*unsettled*, 0.73). The counts see the programme only from the 1990s, when the
  term became a banner in titles: 0.4 top-decile matches a year in the 1970s, about 15 in 2005–18. Its
  measured height is 1994–2003 and D is 2019. The record's 1980 (the canon's years) is a judgement that the
  later work curates rather than extends. That is the record's view, and the counts cannot test it.
- **Complex Adaptive Systems and Complexity & Organisation** (*unsettled*, 0.66 each, D 2018). Their core
  shares rest on one or two core works in 25 judged per era. CAS's 2000–11 sample has none.
- **System Dynamics** (*unsettled*, P(ended) 0.20). Its rate has held at about half its 1989–98 height for
  twenty years, with 11 core top-decile works a year now against 3 at the height. The measurement leans
  *ongoing*. The record's 2005 rests on the later work being applications, which the core share already
  removes.

## 4. Ecological Economics

**The measurement does not support “clearly ongoing”, but it does not support “ended” in absolute terms
either.** `absolute.png` sets its two readings side by side with five programmes the record ends.

| | at height | 2010–19 | 2020–24 |
|---|---|---|---|
| core top-decile works a year | 19.6 (1992–2001) | 21.3 | 11.8 (15.6 without the title drift) |
| per million works of its home fields, over the height | 1 | 0.25 | 0.14 |

- **Its absolute output held until about 2017**, and its home fields (environmental science and economics)
  grew fivefold. Its raw top-decile matches doubled (21 to 45 a year), and the judged core share halved
  (0.72 to 0.38), as valuation and policy applications took over the top decile.
- **The same shape ends Chaos Theory, Cellular Automata, Artificial Life, Social Systems Theory and
  Cybernetics.** Their absolute output also held while their share fell to 0.05–0.27. In absolute terms
  Ecological Economics (0.6 of its height in 2020–24, 1.1 without the title drift) is no more alive than
  Cybernetics (0.7) or Cellular Automata (1.0).
  - What does distinguish it is uptake. Its uptake index is still at 0.49 of its maximum, against 0.22 for
    Chaos, 0.30 for Cellular Automata and 0.16 for Artificial Life.
  - Uptake is the afterlife in this definition, not the generative phase.
- **A likely cause outside the rule: the banner moved.** The query has no “degrowth” or “post-growth”.
  Degrowth has been the field's main new theoretical direction since about 2008:
  - *Ecological Economics* has run special issues on it (one in volume 84, per RePEc);
  - Weiss & Cattaneo (*Ecol. Econ.* 137, 2017) review it as having grown within a decade from a movement into a
    multidisciplinary academic field ([UAB repository](https://ddd.uab.cat/pub/artpub/2017/186285/degtaksto_a2017v137p220.pdf)).
  - If degrowth is Ecological Economics' own work, the query undercounts it after 2008, and the end is an
    artefact of the search, not of the field.
  - Testing this needs a query probe: about 30 OpenAlex credits for the counts, plus a judged top-decile
    sample. Not done here (no OpenAlex requests).

Your options, each consistent:

1. Keep 2010 under the relative definition.
2. Probe the degrowth query, and re-measure if it is the programme's own.
3. Keep it ongoing by judgement with an `end_note` (uptake at half its maximum, ISEE and the journal active,
   degrowth). The same reasoning would not reopen Chaos or Cellular Automata, whose uptake has fallen.

An absolute criterion is not one of the options: it reopens six ended programmes.

## 5. Full date table

“Verdict” is R's with its confidence or P(ended); D with its 10–90 % range; “at height” is the core
top-decile works a year behind the height. `derived.lifecycle.end` in `index.json` holds the rest, as now measured.

| programme | current | proposed | verdict | D (range) | at height | reason |
|---|---|---|---|---|---|---|
| Phase Transitions & Critical Phenomena | 2005 | **2000** | ended, P 1.0 | 2000 (1999–2002) | 189 | rate at a third of its 1976–85 height last in 2000; 2005 came from G's single maximum |
| Cybernetics | 1985 | 1985 | ended, 1.0 | 1982 (1977–1986) | 12.5 | consistent |
| General Systems Theory | 1988 (note) | **1985**, note dropped | ended, 1.0 | 1983 (1980–1985) | 6.1 | the measured output ends in the early 1980s; 1988 (SGSR renamed) is one year outside the tolerance – keep it with the note if the institutional marker matters more |
| Social Systems Theory | 2010 | **2020** | ended, 0.81 | 2018 (2014–2019) | 13.5 | the Luhmann school's notable output holds to 2018; 2010 followed the canon, which stops with Luhmann's own works in 1997; borderline confidence, 2015 also consistent |
| Systems Ecology | 2010 | **2020** | ended, 0.91 | 2018 (2016–2019) | 6.4 | the counts' height is the emergy wave of 2002–11 (emergy kept with Systems Ecology); the IBP era is barely in the counts |
| System Dynamics | 2005 | 2005 (judgement) | unsettled, P(ended) 0.20 | – | 3.1 | rate at half its height for twenty years; leans ongoing; the record's reason (applications) is already out of the core share |
| Cellular Automata | 2015 | 2015 | ended, 0.99 | 2014 (2010–2016) | 25.5 | consistent |
| Commons & Polycentric Governance | ongoing | ongoing | ongoing, 1.0 | – | 11.1 | 0.68 of height |
| Ecological Anthropology | 1985 | 1985 | ended, 1.0 | 1987 (1986–1988) | 4.8 | consistent |
| Dissipative Structures & Synergetics | 1990 | 1990 | ended, 1.0 | 1992 (1990–1993) | 13.7 | consistent |
| Symbiogenesis & Holobiont Biology | ongoing | ongoing | ongoing | – | 16.9 | 0.87 |
| Systems Thinking | ongoing | ongoing | ongoing, P(ended) 0.03 | – | 8.5 | 0.67, no longer a knife edge |
| Second-order Cybernetics | 1980 | 1980 (judgement, note) | unsettled, 0.73 | 2019 (2014–2019) | 4.2 | the counts see it from the 1990s only; the record's end is a judgement on novelty |
| Catastrophe Theory | 1985 | 1985 | ended, 1.0 | 1986 (1985–1988) | 5.9 | consistent |
| Complexity Science | ongoing | ongoing | ongoing, P(ended) 0.09 | – | 12.6 | 0.50; no longer ongoing by a window |
| Autopoiesis & Enactivism | ongoing | ongoing | ongoing | – | 5.9 | 0.93 |
| Gaia Theory | ongoing | ongoing (judgement, note) | thin | 2012 (2009–2013) | 2.0 | too few works to date; the counts lean ended |
| Evolutionary Game Theory | ongoing | ongoing | ongoing | – | 146 | 1.24 |
| Resilience Thinking | ongoing | ongoing | ongoing | – | 42.9 | 0.64 |
| Chaos Theory | 2000 (note) | 2000, **note dropped** | ended, 1.0 | 2001 (2000–2003) | 109 | the historical date is now the measured one |
| Complex Thought & Critical Complexity | 2010 | 2010 (judgement) | thin | – | 1.4 | too few works |
| Complex Adaptive Systems | 2005 | 2005 (judgement, note) | unsettled, 0.66 | 2018 (2010–2018) | 6.9 | core share on one or two judged works per era |
| Actor-Network Theory | ongoing | ongoing | ongoing | – | 46.5 | 0.61 |
| Artificial Life | 2010 | 2010 | ended, 1.0 | 2010 (2009–2012) | 20.1 | consistent |
| Self-Organised Criticality | 2010 (note) | **2005**, note dropped | ended, 1.0 | 2004 (2004–2006) | 24.5 | every variant gives 2002–2008; the note's reasons (2002, 2003) fit 2005 |
| Complexity Economics | ongoing | **2015** | ended, 1.0 | 2017 (2015–2018) | 29.2 | output fell in absolute numbers too (29 → 8 a year); keep ongoing only by judgement, with a note |
| Dynamic Systems Approach to Development | 2010 | 2010 | ended, 1.0 | 2011 (2008–2014) | 3.7 | consistent |
| Ecological Economics | 2010 | 2010 (see section 4) | ended, 1.0 | 2010 (2008–2012) | 19.6 | consistent under the relative definition; absolute output held to about 2017 |
| Agent-Based Modelling | ongoing | ongoing | ongoing | – | 116 | 0.55 |
| Complexity & Organisation | 2010 | 2010 (judgement, note) | unsettled, 0.66 | 2018 (2014–2019) | 6.2 | as Complex Adaptive Systems |
| Complexity Sociology | ongoing | ongoing (judgement) | thin | – | 0.5 | too few works |
| Biosemiotics | ongoing | ongoing | ongoing, 1.0 | – | 26.1 | 0.87; the 0.249 knife edge was the canon's fade |
| Urban Complexity & Scaling | ongoing | ongoing (judgement, note) | unsettled, 0.70 | 2019 (2016–2019) | 3.0 | fragile height in 1993–2002; leans ended; the next settled years decide |
| Bayesian Brain | ongoing | ongoing | ongoing | – | 14.8 | 0.98 |
| Collective Behaviour | ongoing | ongoing | ongoing, 1.0 | – | 19.3 | 0.65; the canon's stop in 2012 no longer matters |
| Assemblage Theory & New Materialism | ongoing | ongoing | ongoing | – | 27.2 | 0.96 |
| Network Science | ongoing | ongoing | ongoing | – | 126 | 0.67 |
| Predictive Processing | ongoing | ongoing | ongoing | – | 43.1 | 0.88 |
| Cynefin | ongoing | ongoing (judgement) | thin | – | 0.6 | too few works |
| Planetary Boundaries & Tipping Points | ongoing | ongoing | ongoing | – | 18.1 | 1.06 |
| More-than-Human Anthropology | ongoing | ongoing | ongoing | – | 33.0 | 1.14 |
| Free Energy Principle & Active Inference | ongoing | ongoing | ongoing | – | 36.5 | 1.27 |
| Extended Evolutionary Synthesis | ongoing | ongoing | ongoing | – | 15.0 | 1.07 |
| Basal Cognition & Diverse Intelligence | ongoing | ongoing | ongoing | – | 3.2 | 1.11 |

Totals:

| count | now | proposed |
|---|---|---|
| ongoing | 25 | 24 (Complexity Economics ends) |
| bounded | 19 | 20 |
| `end_note` | 3 | 5–6 (see below) |

Of the 24 ongoing, 20 are measured ongoing and four are ongoing by judgement (Gaia, Complexity Sociology,
Urban Complexity, Cynefin). The notes:

- dropped: Chaos Theory, Self-Organised Criticality, and General Systems Theory if it moves to 1985;
- added where the record departs from the measurement's lean: Second-order Cybernetics, Complex Adaptive
  Systems, Complexity & Organisation, Gaia, Urban Complexity & Scaling, and System Dynamics if it stays at
  2005.

## 7. Start and peak

**Built (Wolfgang, 2026-10-21):** start and peak both take a measured range, from a canon leave-one-out
and the resamples above (`WORK/importance/composite/dates.py`; `docs/data-review.md`, section 1). The
analysis that led there:

- **Start: no change of method needed.**
  - The record's start is the founding work, and the emergence check reads G at a tenth held for five years.
  - The canon is the right evidence there: founding works are canon works, and the early literature is thin
    in OpenAlex.
  - No emergence moves by more than two years under k ±10 %.
- **Peak: the same fragility, and worth the same treatment as a second step.**
  - The 70 % window is read off G's single maximum, and the canon years make up a median 0.69 of G inside the
    window (more than half for 29 of 44).
  - k ±10 % moves two windows by more than five years: Commons 2007–14 to 1991–2014; Free Energy Principle
    2010–24 to 2010–17.
  - Smoothing ±1 year moves six.
  - Cybernetics' 1947–54 is the documented nineteen-year knife edge.
  - T cannot simply replace G there: before about 1980 the counts are too few, as Systems Ecology's IBP peak
    and Second-order Cybernetics' 1970s show.
  - A peak read as the ten-year window of highest mean, on whichever series dates the programme, would
    remove the knife edges without the canon question. Not tested here.

## 8. The code

The rule is `WORK/importance/composite/ends.py` (`measure` and `choose`), which `composite.py` calls for every
programme with its own series; `python3 -I WORK/importance/composite/ends.py --table` prints the measurement,
and `--write` sets the end years the rule chooses. The judged samples it reads are `biblio/noise.json` ids and
each work's pass weight under the pipeline's own bar (`bar_pass`), `biblio/top/samples/<id>.json` years and
`biblio/case_tags.json`. The resampling adds about 10 s to the composite
for 44 programmes at 200 resamples, seeded per programme, so the output is deterministic and independent of the
programme set. `review.py` proposes ends from the same rule.

The throwaway scripts are not kept. What they did:

- reproduced the current rule for all 44 programmes;
- ran the candidates;
- ran the perturbations: smoothing, ±10 % counts, Poisson counts, judged-sample bootstrap per era and pooled,
  canon leave-one-out, k ±10 %, dropping programmes 61, 64 and 65 with the pin and with live scales;
- ran the outer re-measurement test and the parameter sweep, and drew the figures.

## 9. Limits

- **The core-share samples remain the main uncertainty.** Pooling them helps, but 25–50 judged works per era
  cannot pin a late-decade level to better than about ±30 %. More judged works in 2012–24 for the unsettled
  programmes would settle most of them more cheaply than any rule.
- **The abstract drift is corrected by each programme's own abstract coverage** (2026-10-21), which is flat
  after about 2010; its factor's median is 0.93 in 2020. The title-ratio factor this analysis read fell after
  2015 for every programme (median 0.77 in 2024), lowering every late rate by 20–25 % through naming habits
  and counting noise rather than coverage (`WORK/importance/drift/review-2026-10.md`, `review-check.md`).
- **The counts start late.** Programmes whose height came before about 1975 (Systems Ecology's IBP, Second-order
  Cybernetics, General Systems Theory's first rise) are measured on very few works. Their heights in the
  rate can sit in a later wave instead.
- **Books are outside the top-decile counts.** That matters for programmes whose recent statements are books:
  Complexity Economics, Complex Thought, Cynefin, Gaia.
