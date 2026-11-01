# A top-decile flag of the pipeline's own (option a; Wolfgang, 2026-10-22)

**Status: in force: the composite reads it, the scales are re-pinned on it, the
dates re-read, the river re-indexed and re-solved (Wolfgang, 2026-10-22). Extended by the language round
(`../languages/README.md`): a work in another language is read against its own language's bar, and canon works among
the flagged matches count in the canon only.** The figures below, before the
re-pin, are the evidence that decision rested on; the records state the result (`docs/data-review.md`,
section 1). A judged top-decile work counts by the weight with
which its citations reach the 90th percentile of its year and subfield. The percentile is taken over the
subfield's articles that carry a reference list in OpenAlex. Nothing is re-judged; the queries, the precision,
the core and application verdicts and the home fields are kept.

- **T/U halves**: its median over the programmes' drawn years goes from 0.146 to 0.072. Cultural Evolution falls
  from 0.44 to 0.28 and stays first, now level with the Network Approach to Psychopathology (0.26), the Free
  Energy Principle (0.25) and Predictive Processing (0.24). Evolutionary Game Theory falls from 0.23 to 0.06
  (−74 %) and Biosemiotics from 0.34 to 0.15 (−55 %). The table is below.
- **Uptake** moves little once re-pinned: the uptake maximum changes by 0.81× to 1.14× (median 1.00), and ranks by
  up to six places.
- **The tripwire fires**: on the pin of 2026-10-21 the live constants depart by P −37.6 %, Gt −54.9 % and
  Gt/Gc −54.9 %. The canon years' constant weight in G, (0.3/0.7) · s_Gt/s_Gc, would go from 26.5 to 11.9.
- **On live scales the rules would move 8 end years and 6 peak years** (lists below), most of them through
  the end rule's `thin` verdict: that floor of 2.5 core top-decile works a year was set on the old flag, and
  15 programmes fall under it now, against 5 before.
- **Validation of the early-year bars**, holding out 1990–2000: step 1 (the field's bar times the subfield's
  ratio to it) errs by a median of 8.7 % and a 90th percentile of 29 % (bias −2 %). Step 2 (the all-articles
  bar times the ratio) errs by 17 % and 70 % (bias +15 %). On the works whose bars read those years, the share
  that passes is 0.391 measured, 0.403 by step 1 and 0.363 by step 2.

## The rule

A work is top-decile when its citations reach the 90th percentile of its publication year and OpenAlex
subfield. The percentile is taken over the articles of that year and subfield that carry a reference list in
OpenAlex (`type:article`, `referenced_works_count:>0`), the literature that takes part in citation.
Citations are integers, so each count c is read as spread evenly over [c, c + 1). A work's pass weight is
then min(1, max(0, c + 1 − bar)), and exactly a tenth of the reference class passes.

A book chapter or conference paper read in English takes its own type's bar instead (`../bar-check/README.md`); every
other type keeps the articles' bar. Of the 5 082 works of this round, 4 016 are articles, 563 book
chapters, 241 books, 235 conference papers, 22 reviews and 5 others.

**Why.** OpenAlex's own flag (`citation_normalized_percentile.is_in_top_10_percent`) is a percentile within
type, year and subfield over all works. Where most items are never cited, a work cited once or twice
passes. In Cultural Studies the all-articles bar of 2010 is 1.5 citations, and the bar over articles with
references is 26.7. The diagnosis is `WORK/importance/egt-ce-generativity.md`, which is not in the
repository. This measurement reproduces its 2010 bars over articles with references within its rounding:
Cultural Studies 26.7 (24 there), Sociology and Political Science 81.8 (82), Ecology, Evolution, Behavior
and Systematics 72.0 (71), Cognitive Neuroscience 148.3 (148).

### How a bar is measured

`../biblio/scripts/top_bar.py bars` counts each class of articles by subfield (`group_by`
`primary_topic.subfield.id`, two cursor pages, 1 credit each). It counts them in total and at or above
thresholds (`cited_by_count:>t−1`), first at 2, 8, 32, 128 and 512. It then adds thresholds until the bar of
every subfield (and, to 2005, field) that a judged work reads lies between two neighbours of a fine grid:
every integer to 10, then steps of a quarter to a third, up to 4 096. Distributions of fewer than 50
articles are not refined. Between thresholds the bar is interpolated: linearly between consecutive integers,
log-linearly in both axes over wider gaps.

Bars are measured over articles with references every five years from 1950 to 2015, then in 2018, 2020,
2022, 2023 and 2024. They are measured over all articles every five years from 1950 to 2010. A work's bar is
interpolated in log between the measured years around its year. Works before 1950 take the 1950 bars (27
works, every one of them on step 1 or 2).

### Thin: 400 articles with references

The bar of a subfield-year rests on its own articles with references where it has 400 or more. The
threshold comes from two readings of the data (`thin_basis` in `../biblio/top_bar.json`):

| articles with references | subfield-years read | median relative standard error of the bar | median change over five years |
|---|---|---|---|
| 50–99 | 24 | 0.24 | 1.43× |
| 100–199 | 51 | 0.17 | 1.43× |
| 200–399 | 94 | 0.15 | 1.23× |
| 400–799 | 123 | 0.11 | 1.19× |
| 800–1 599 | 178 | 0.08 | 1.18× |
| 1 600–3 199 | 214 | 0.06 | 1.16× |
| 3 200 or more | 824 | 0.02 | 1.21× |

- **The standard error** is the quantile's, √(0.1 · 0.9 / n) over the density at the bar times the bar.
  From 400 articles it falls to about 0.11, the size of the step-1 estimate's own median error (0.09 in the
  holdout, 0.13 before 1990). Below 400 the measured bar is the noisier of the two.
- **The change between measured years five apart** levels off at 400. Above that it is the real drift of
  citation practice, about 1.16–1.21×. Below 400 it is larger, which is sampling noise on top of the drift.

### Steps 1 and 2, and how they were validated

- **Step 1, pool upward.** Where a subfield-year has fewer than 400 articles with references, the bar is its
  field's (the OpenAlex field, summed from its subfields) times the subfield's median ratio of its own bar to
  the field's in 1990, 1995, 2000 and 2005, the years where both have 400 or more.
- **Step 2, scale.** Where the field is thin too, the bar is the subfield's all-articles bar times its median
  ratio of the with-references bar to the all-articles bar in the same years.
- **Fallback.** Where all three are thin, the estimate on the most articles is used (with 50 at least). This
  covers 3 works, none near a bar. A subfield with no calibration year takes its field's median ratio,
  else the median of all.

**The brief's step 1 was the field's bar as it stands, and the validation changed it.** Scaled by the
subfield's ratio, it errs about half as much. The step-2 ratio is a median, not a fitted trend: extrapolated
from 1990–2005 to the earlier years, the trend's error is twice the median's.

Errors are the estimate over the measured bar, weighted by the judged works that read each subfield-year
(`validation` in `../biblio/top_bar.json`):

| check | estimate | bias | median error | 90th percentile error | subfield-years | works |
|---|---|---|---|---|---|---|
| holdout 1990, 1995, 2000, ratios from 2005–2010 | field bar as it stands | 0.99 | 16 % | 55 % | 291 | 2 357 |
| | field bar × ratio (**step 1**) | 0.98 | **8.7 %** | **29 %** | 291 | 2 357 |
| | all-articles bar × median ratio (**step 2**) | 1.15 | **17 %** | **70 %** | 291 | 2 357 |
| early 1950–1985, where measured, ratios from 1990–2005 | field bar as it stands | 0.94 | 17 % | 54 % | 278 | 989 |
| | field bar × ratio (**step 1**) | 0.92 | **13 %** | **49 %** | 278 | 989 |
| | all-articles bar × median ratio (**step 2**) | 1.06 | **14 %** | **48 %** | 278 | 989 |
| | all-articles bar × fitted trend | 0.77 | 31 % | 100 % | 278 | 989 |

- **The holdout** estimates the bars of 1990–2000 as if they were thin, with ratios from 2005 and 2010. Its
  error is a gap of 5–20 years, so it understates the error of reaching back to the 1950s.
- **The early check** covers that: the subfield-years before 1990 that have 400 articles with references,
  estimated with the production ratios of 1990–2005. They are the better-covered subfields, mostly physics,
  sociology and the life sciences.
- **What it does to the pass weights.** The 1 611 works whose bars read a holdout year pass with a mean weight
  of 0.391 on the measured bars. With every holdout bar estimated, the mean is 0.403 by step 1 (each work's
  weight moves by 0.033 on average) and 0.363 by step 2 (0.043).
- Step 1 leans low by about 8 % before 1990, and step 2 leans high by 6–15 %. Step 1's early lean is corrected:
  a work's bar read from step 1 before 1990 is divided by the early check's bias, 0.917 (`early_lean` in
  `../biblio/top_bar.json`; Wolfgang, 2026-10-23, `../bar-check/README.md`). Step 2, on 16 works before 1990, is
  not.

**Where the steps are used.** Of the 5 082 works, 4 796 read their subfield's own bars, 264 step 1 (in one or
both of their years), 19 step 2 and 3 the fallback. Of the 150 works before 1970, 88 read step 1 and 19 step
2. Step 1 carries 26 % of the works of the 1970s, 11 % of the 1980s and 1 % from 1990.

**OpenAlex's flag is the wider set.** Of the 3 253 works to 2010 whose all-articles bar is measured, 5 have a
pipeline bar below it. So the works that pass are, to that margin, a subset of those OpenAlex flags, and
scaling the flagged counts by the share that passes counts them.

### The last years, 2022–2024

The bar compares works of the same year, so citations still accruing are no bias. Three things need care:

- **Ties.** The bars are small (Cultural Studies: 6.7 in 2022, 3.8 in 2024). The pass weight splits a tie,
  so 6–7 works a year from 2022 pass in part.
- **Noise.** A work of 2023 or 2024 with 9 citations against a bar of 13 is close to it, and a rerun at a later
  date moves both, so the 2022–24 weights are those of the fetch of 2026-10-22.
- **Where it lands.** The composite applies one pass share for the whole 2012–2024 era, so these years only
  move that era's average. The judged works of 2021–23 pass at 0.47–0.52, against 0.33–0.44 in 2012–20.

## Applied to the judged samples

`top_bar.py` (no argument) writes each work's `bar_pass` into `../biblio/noise.json` and, for the top-decile
works, into `../biblio/early.json`. It adds per era of `noise.json`:

- `top_pass`, the mean pass weight of the sampled works (excluded works out, unclear ones in);
- `t_core_bar`, the case-weighted core share with each work weighted by its pass.

It adds the same for each early-tail decade's `top10` (`top_pass`, `core_share_bar`). The composite then
uses them as follows (`../composite/README.md`, “The top-decile bar”):

- **T** (and Gt) is the flagged count × `t_core_bar` × drift / home fields, in place of `t_core_case`.
- **P**'s top-decile term is 9 · `P_top10` · `top_pass` · precision.
- **The early tail.** In an early-tail window the decade's own shares stand in.
- **Ends and dates.** `ends.py` and `dates.py` weight each judged work by its pass.

Across the 5 082 works the mean pass weight is 0.40, and by decade of publication 0.37–0.49 from the 1960s
on. **Check:** with every pass weight set to 1 the composite reproduces the old `index.json` byte for byte.

**The retention rests on 25–50 judged works an era.** Its 95 % interval is about ±0.15–0.2. The diagnosis
fetched full years of matches, and the full-year retention of those flagged works (on these bars) compares
with the sampled era's as follows:

| programme, year | full year: flagged, pass share | sampled era, works, pass share |
|---|---|---|
| Cultural Evolution 2010 | 33, 0.55 | 2000–11, 50, 0.66 |
| Cultural Evolution 2016 | 88, 0.40 | 2012–24, 25, 0.72 |
| Evolutionary Game Theory 2010 | 154, 0.27 | 2000–11, 50, 0.18 |
| Collective Behaviour 2010 | 26, 0.65 | 2000–11, 50, 0.66 |
| Predictive Processing 2016 | 61, 0.57 | 2012–24, 25, 0.70 |
| Network Approach to Psychopathology 2016 | 37, 0.62 | 2012–24, 25, 0.57 |
| Biosemiotics 2016 | 46, 0.37 | 2012–24, 50, 0.42 |

The sampled era's share runs a median of 0.05 above the full year's. Cultural Evolution's late sample, at
+0.32, is the widest gap, so its late T/U may still be high by up to a third.

## What it moves

T/U per year over the drawn years (start to end or 2024), from `index.json`'s smoothed U and T; it does not
depend on the scales. I max and rank are on live scales (`composite.py --live`, which a re-pin on the same
50 programmes reproduces); `compare.py` prints the table.

| id | programme | T/U median before → after (p10–p90 after) | change | I max after / before | rank before → after | I peak year |
|---|---|---|---|---|---|---|
| 68 | Cultural Evolution | 0.443 → 0.282 (0.24–0.32) | −36 % | 1.05 | 39 → 38 | 2017 |
| 70 | Network Approach to Psychopathology | 0.380 → 0.257 (0.18–0.34) | −33 % | 1.06 | 34 → 32 | 2024 |
| 12 | Free Energy Principle & Active Inference | 0.359 → 0.250 (0.17–0.39) | −30 % | 1.09 | 31 → 28 | 2024 |
| 62 | Biosemiotics | 0.337 → 0.151 (0.12–0.17) | −55 % | 0.95 | 44 → 44 | 2009 |
| 18 | Predictive Processing | 0.293 → 0.239 (0.16–0.32) | −18 % | 1.14 | 35 → 31 | 2021 → 2024 |
| 32 | Resilience Thinking | 0.289 → 0.182 (0.04–0.42) | −37 % | 0.99 | 25 → 24 | 2017 |
| 66 | Econophysics & Sociophysics | 0.279 → 0.075 (0.05–0.19) | −73 % | 0.81 | 30 → 36 | 2004 → 2005 |
| 65 | Collective Behaviour | 0.256 → 0.190 (0.08–0.34) | −26 % | 1.07 | 42 → 42 | 2013 |
| 64 | Urban Complexity & Scaling | 0.251 → 0.090 (0.06–0.24) | −64 % | 0.99 | 46 → 46 | 2020 |
| 72 | Sustainability Transitions | 0.242 → 0.136 (0.12–0.18) | −44 % | 1.00 | 32 → 33 | 2019 |
| 31 | Evolutionary Game Theory | 0.234 → 0.060 (0.03–0.29) | −74 % | 0.92 | 14 → 15 | 2003 |
| 44 | Ecological Anthropology | 0.231 → 0.146 (0.12–0.22) | −37 % | 1.01 | 29 → 29 | 1975 |
| 39 | Basal Cognition & Diverse Intelligence | 0.230 → 0.152 (0.12–0.18) | −34 % | 1.05 | 48 → 48 | 2024 |
| 16 | Bayesian Brain | 0.214 → 0.103 (0.07–0.13) | −52 % | 1.00 | 43 → 43 | 2019 |
| 61 | Extended Evolutionary Synthesis | 0.211 → 0.093 (0.08–0.13) | −56 % | 0.99 | 40 → 40 | 2018 |
| 47 | Assemblage Theory & New Materialism | 0.192 → 0.127 (0.03–0.17) | −34 % | 1.00 | 12 → 13 | 2020 |
| 33 | Complexity Economics | 0.189 → 0.036 (0.03–0.44) | −81 % | 0.95 | 36 → 37 | 2004 |
| 63 | Ecological Economics | 0.188 → 0.086 (0.03–0.10) | −54 % | 0.95 | 26 → 26 | 2018 → 2017 |
| 8 | Chaos Theory | 0.171 → 0.074 (0.02–0.28) | −57 % | 0.96 | 3 → 3 | 1992 → 1993 |
| 13 | Second-order Cybernetics | 0.160 → 0.130 (0.00–0.87) | −19 % | 0.96 | 45 → 45 | 2006 → 1993 |
| 52 | Commons & Polycentric Governance | 0.158 → 0.067 (0.04–0.33) | −58 % | 0.98 | 22 → 22 | 2006 |
| 28 | Self-Organised Criticality | 0.154 → 0.113 (0.04–0.32) | −27 % | 1.11 | 23 → 21 | 1998 |
| 53 | Dynamic Systems Approach to Development | 0.151 → 0.091 (0.03–0.24) | −40 % | 1.01 | 41 → 41 | 2001 → 1997 |
| 22 | Phase Transitions & Critical Phenomena | 0.149 → 0.087 (0.03–0.16) | −42 % | 1.03 | 1 → 1 | 1980 |
| 38 | Systems Ecology | 0.148 → 0.078 (0.00–0.11) | −48 % | 1.05 | 18 → 14 | 1976 → 1977 |
| 71 | Dynamical Disease & Physiological Complexity | 0.145 → 0.071 (0.05–0.31) | −51 % | 0.99 | 33 → 34 | 2021 |
| 43 | Planetary Boundaries & Tipping Points | 0.143 → 0.110 (0.07–0.16) | −23 % | 1.02 | 13 → 12 | 2022 |
| 46 | More-than-Human Anthropology | 0.141 → 0.089 (0.04–0.27) | −37 % | 0.99 | 19 → 19 | 2021 |
| 40 | Symbiogenesis & Holobiont Biology | 0.140 → 0.087 (0.02–0.23) | −38 % | 1.07 | 37 → 35 | 2019 |
| 17 | Dissipative Structures & Synergetics | 0.122 → 0.036 (0.01–0.22) | −71 % | 1.04 | 7 → 6 | 1985 |
| 27 | Artificial Life | 0.120 → 0.039 (0.02–0.10) | −67 % | 0.94 | 17 → 18 | 1997 |
| 50 | Complexity & Organisation | 0.119 → 0.069 (0.03–0.17) | −42 % | 0.96 | 38 → 39 | 2004 |
| 45 | Actor-Network Theory | 0.109 → 0.041 (0.02–0.27) | −63 % | 0.95 | 16 → 17 | 2010 |
| 14 | Social Systems Theory | 0.105 → 0.024 (0.01–0.12) | −77 % | 1.00 | 27 → 27 | 1972 |
| 10 | Network Science | 0.103 → 0.055 (0.03–0.20) | −47 % | 1.00 | 4 → 4 | 2015 |
| 41 | Gaia Theory | 0.095 → 0.043 (0.01–0.13) | −55 % | 1.01 | 28 → 30 | 1992 |
| 49 | Complexity Sociology | 0.086 → 0.031 (0.00–0.18) | −63 % | 1.01 | 50 → 50 | 2006 |
| 51 | Cynefin | 0.084 → 0.029 (0.00–0.11) | −66 % | 1.01 | 49 → 49 | 2019 |
| 67 | Embodied & Extended Cognition | 0.084 → 0.049 (0.01–0.10) | −41 % | 0.97 | 15 → 16 | 2018 |
| 26 | Cellular Automata | 0.077 → 0.029 (0.01–0.07) | −62 % | 0.98 | 5 → 5 | 1994 → 1995 |
| 24 | Catastrophe Theory | 0.073 → 0.049 (0.03–0.14) | −33 % | 0.94 | 10 → 11 | 1979 |
| 29 | Autopoiesis & Enactivism | 0.061 → 0.023 (0.00–0.14) | −62 % | 0.95 | 21 → 23 | 2007 |
| 4 | General Systems Theory | 0.060 → 0.019 (0.01–0.19) | −69 % | 0.96 | 9 → 9 | 1974 → 1975 |
| 5 | Systems Thinking | 0.057 → 0.015 (0.01–0.04) | −73 % | 0.93 | 8 → 8 | 1995 → 1996 |
| 7 | Complexity Science | 0.056 → 0.024 (0.00–0.08) | −57 % | 1.00 | 11 → 10 | 2003 → 2000 |
| 1 | Cybernetics | 0.052 → 0.023 (0.01–0.16) | −56 % | 1.00 | 2 → 2 | 1967 |
| 9 | Complex Adaptive Systems | 0.051 → 0.024 (0.00–0.07) | −53 % | 0.96 | 24 → 25 | 2013 |
| 11 | Agent-Based Modelling | 0.051 → 0.009 (0.00–0.08) | −82 % | 0.90 | 6 → 7 | 2014 → 2016 |
| 6 | System Dynamics | 0.029 → 0.007 (0.00–0.02) | −74 % | 1.00 | 20 → 20 | 1976 |
| 48 | Complex Thought & Critical Complexity | 0.007 → 0.003 (0.00–0.02) | −64 % | 1.07 | 47 → 47 | 2013 → 2014 |

**Reading it.**

- **The lenient-subfield programmes fall most.** Evolutionary Game Theory (sociology), Biosemiotics,
  Econophysics, Urban Complexity, the EES and Complexity Economics all fall by 55–81 %.
- **Cultural Evolution falls less than the diagnosis expected** (−36 % against 50–60 %). Its late sample
  passes at 0.72, against 0.40 on the full year 2016 (above).
- **The methods programmes' core work mostly fails a with-references bar.** Agent-Based Modelling's
  2012–2024 core passes not once (`t_core_bar` 0.0, from 0.20), nor do Systems Thinking's or Autopoiesis'
  much. Their core papers sit in engineering, computing and management subfields, whose bars are 50–80
  citations.
- **Uptake.** On the old pin I max falls by a median of 11 %, through P's scale. Re-pinned, P is renormalised
  and the median change is nil.

### The tripwire (`composite.py --check`)

| constant | pinned 2026-10-21 | live | departure |
|---|---|---|---|
| P | 2 192.2 | 1 367.6 | −37.6 % |
| Gt | 79.37 | 35.81 | −54.9 % |
| Gt/Gc | 61.7 | 27.8 | −54.9 % |
| C, B, E, N, Gc | unchanged | | 0 |

### Dates the rules would move on live scales

`ends.py` and `dates.py`, read-only, on the index of `composite.py --live`. The end rule does not read the
scales.

| programme | end now → rule | verdict before → after (works a year at height) |
|---|---|---|
| Cybernetics | 1985 → 1980 | ended → thin (8.7 → 2.4) |
| Systems Thinking | ongoing → 2008 | ongoing → unsettled (8.8 → 2.6), status ended |
| Agent-Based Modelling | ongoing → 2021 | ongoing → unsettled (114.6 → 9.7), status ended |
| Social Systems Theory | 2020 → 2011 | unsettled → thin (12.8 → 0.7) |
| Autopoiesis & Enactivism | ongoing → 2012 | ongoing → thin (18.3 → 1.6) |
| Complexity Sociology | ongoing → 2016 | thin → thin (0.4 → 0.3), status ended |
| Cynefin | ongoing → 2018 | thin → thin (0.6 → 0.2), status ended |
| Dynamic Systems Approach to Development | 2010 → 2003 | ended → thin (3.4 → 2.4) |
| *kept by an `end_note`:* Second-order Cybernetics 1985 (rule 2012 → 1999), Complexity Economics ongoing (2020), Gaia Theory ongoing (2015 → 2010) | | |

| programme | year | now → rule |
|---|---|---|
| Agent-Based Modelling | peak_end | 2017 → 2013 |
| Social Systems Theory | peak_start, peak_end | 1984–1998 → 1956–1960 |
| Evolutionary Game Theory | peak_start, peak_end | 1982–2000 → 1980–1990 |
| Dynamic Systems Approach to Development | peak_end | 2003 → 2000 |

On the old pin instead, dates.py would move Agent-Based Modelling's peak end to 2010, the Free Energy
Principle's to 2019, Catastrophe Theory's start of peak to 1974, Evolutionary Game Theory's peak to
1981–1988, Actor-Network Theory's end of peak to 2004 and the Dynamic Systems Approach's to 2000. No start
year moves either way.

### What was decided (Wolfgang, 2026-10-22), and what stays open

- **The re-pin** was run, then the ends and dates re-read, `pnpm river-index` and the re-solve (70b11f2e).
- **The end rule's `thin` floor** is 1.05 core top-decile works a year at the height (`ends.THIN`; 2.5 on
  OpenAlex's flag): the works at height fall by a median factor of 0.42.
- **Firm moves written**: Cybernetics ends in 1975, the Dynamic Systems Approach in 2000 (peak end 2000),
  Evolutionary Game Theory peaks 1980–1990 and Agent-Based Modelling's peak ends in 2013.
- **The bar check** (`../bar-check/README.md`) kept the reference class and gave chapters and conference papers
  their own type's bar; with Agent-Based Modelling's late sample at 100 judged works, the three ends kept by notes
  follow the rule, ongoing.
- **The river's core `ref`** is 0.25 on this bar (Wolfgang, 2026-10-22; 0.4 on OpenAlex's flag, where the
  median T/U was 0.146 against 0.072 now); `WORK/river/core/` drew 0.4, 0.3, 0.25 and 0.2 for the choice.

The method page's figures that follow from the index are on the current index (21 of 50 programmes whose
emergence or peak a canon work moves by three years or more; 35 of 50 whose canon years give more than half of G at
its maximum), and its example of System Dynamics gives its uptake in 2024 at three fifths of its peak and its
generativity at a fifth.

## Cost and files

**Credits:** 1 353 keyed OpenAlex credits through `../biblio/scripts/net.py` (ledger labels `top bar …`; 4
`topbar probe`):

- 51 for the works;
- 2 for the subfield map;
- 92 for a pilot of 2010;
- 1 204 for the distributions.

The downloads came to 17 MB. No request carries personal information.

- `../biblio/top_bar.json`: the bars (per subfield and measured year: bar, source, and articles, bar and
  relative error over articles with references, over its field, over all articles), the step ratios,
  `thin_basis`, `validation` and every judged work's citations, bar, source and pass weight.
- `../biblio/scripts/top_bar.py`: `works`, `bars`, then without arguments to compile and apply (`--apply` to
  apply only).
- `compare.py`: two indices side by side, the table above.

The working copies of the indices (before, pinned and live) and the ends and dates listings were kept out of
the record.
