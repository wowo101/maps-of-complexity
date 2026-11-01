# Generativity above uptake in the Absolute scale: a check

**Status: done, 2026-10-17; its recommendation (option 1, the works-per-million scale drawing `U` and `T`) is
adopted as the Lifecycles view's “Works per million in its fields”. The check itself was read-only.**

## Answers

1. **The data have not changed; the two displays draw different series.** The review page drew
   `U` and `T`, both literally in one unit (works per million works of the home fields), where `T`
   (core top-decile works) is a subset of `U` (all matched works), so it sits below `U` for every
   programme by construction (its maximum is 1–30 % of `U`'s, median 11 %). The Absolute scale
   draws the composite indices `I` and `G`, each built from indicators divided by *their own* means,
   so the two lines are in two different units that merely share the number 1. Between the review
   page (commit `6e11fa7e`, 2026-10-14) and now (`8377d94e`), the maxima of `I` and `G` moved by
   under 3 % for the programmes in question, and `max G > max I` held for 18 of 40 then and now. The
   review cards still reproduce exactly from the index of their own commit. Neither display is
   arithmetically wrong; the method page's description of the Absolute scale is.
2. **For Cynefin, Complexity Sociology and most of the others, `G` is the canon list, not
   measured output.** `G` = 0.7 `Gt` + 0.3 `Gc`, where `Gc` sums a Gaussian bump for each canon work
   at its publication year. Every programme's canon is curated to 8–17 works, so `Gc` has about the
   same size for every programme whatever its literature; `Gt` and `I` scale with the literature. At
   Cynefin's `G` peak (2004) 99 % of `G` is canon years: `G` 0.795 = `Gt` 0.008 + `Gc` 0.786,
   against `I` 0.054. Without the canon term Cynefin's `G` would be 0.009 at most, an eighth of its
   uptake. Its measured generative output is a handful of works: 355 matched works 1997–2024, 70 in
   the top decile, and of the 42 top-decile works judged only 5 are core, against 28 applications, 7 off-topic and 2 unclear (Kurtz & Snowden 2003,
   Snowden & Boone 2007, Snowden on narrative, Estuarine Mapping, a project extension). That core
   judgement is plausible; most of the rest are applications in health care, management and software. The
   pattern holds across the board: `G/I` falls with size (Spearman −0.76 against max `I`), and for
   27 of 40 programmes more than half of `G`'s maximum comes from the canon years. Bayesian Brain
   and the Dynamic Systems Approach also have a genuinely high core top-decile share (22 % and 24 %
   of `U` at the maxima, against a median of 11 %), so they stay above `I` without the canon term
   (×1.80, ×1.72); Cynefin (×0.18), Complexity Sociology (×0.15) and Complexity & Organisation
   (×0.48) fall below it. Chaos Theory and Operations Research have `G` < `I` because their canon
   term is negligible next to their thousands of works and their uptake carries books, canon
   citations and events (Operations Research: `B` 7.0, boost 6.5 of `I` 20.3 in 1968).
3. **One axis for `I` and `G` is not a meaningful comparison as drawn.** “G above I” means, at best,
   “this programme stands further above the average programme on generativity than on uptake”, a
   comparison of two ratios to two different averages; and for small programmes it means mostly
   “its curated canon has the usual dozen works although its literature is small”. A reader of an
   axis labelled “Absolute” will take it as two quantities in one unit, with generativity exceeding
   uptake, which nothing in the data supports: no programme produces more core top-decile work than
   it has works. The method page's sentence that the scale “shows whether a programme's generativity
   runs above or below its uptake” is falsified, and so is “a smaller part [of generativity] comes
   from the years in which the canon's works appeared” (it is the larger part for 27 of 40).

**Recommendation:** replace the Absolute scale's series with the same-unit pair `U` and `T` (works
per million of the home fields), labelled as such, or drop the second scale and keep a single size
cue (the panel's maximum of `I`). Details and trade-offs below.

![U and T against I and G for three programmes](generativity-check.png)

Top row: what the review page drew. Bottom row: what the Absolute scale draws, with `G` split into
its top-decile part (orange fill) and its canon-years part (grey fill). Each panel has its own axis;
the top value is printed. Source: `generativity-check/sketch.py` (SVG, rendered with
`generativity-check/render.mjs`).

## 1. What each display plots, and whether the data changed

**Review page** (`WORK/importance/composite/review.py` → `review.html`, template
`review_template.html`, line 60–69): per card, `c.U` (blue) and `c.T` (orange) from `index.json`,
one axis from 0 to `max(U)`. In `composite.py`:

- `U = P_all × precision × drift / expected × 1e6`, smoothed ±4: all matched works per million works
  of the programme's home fields.
- `T = Gt` before scaling: `P_top10 × core share × drift / expected × 1e6`, smoothed ±4: core
  top-decile works in the same unit.

`T` counts a subset of what `U` counts (top-decile ⊂ all; core share ≤ 1), so `T` < `U`
everywhere. Across the 40, `max T / max U` ranges 0.010–0.296, median 0.106; `max T > max U` for 0
of 40. Nothing about the canon years, canon citations, books or events enters either line.

**Lifecycles, Absolute** (`src/lib/lifecycles.ts`, `scaleSeries` and `absoluteTop`): `I` and `G`
from `src/data/importance.json`, both divided by the larger of the two maxima, so they share an axis
whose top is `max(max I, max G)`. `importance.json`'s `I` and `G` equal `index.json`'s exactly
(largest difference 0). In `composite.py` (lines 233–260):

- Each of `P`, `C`, `B`, `E`, `N`, `Gt`, `Gc` is divided by its mean over the programme-years
  1970–2015 where it is positive. Current scales: `P` 3043, `C` 54.7, `B` 0.130, `E` 0.813, `N`
  5.84, `Gt` 108.9, `Gc` 1.162.
- `I` = (0.35 `P` + 0.30 `C` + 0.15 `B`, each weighted by its reliability in that year, divided by
  the weights' sum) × (1 + boost from events and institutions, at most 0.5), smoothed ±4.
- `G` = 0.7 `Gt` + 0.3 `Gc`, smoothed ±4.

So 1 on the `I` axis means “an average programme-year's uptake mix” and 1 on the `G` axis means “an
average programme-year's generativity mix”; the two references are different quantities.

**History** (`versions.py`, output `versions.out`): `index.json` was committed in `6e11fa7e`
(2026-10-14, with `review.html`, which has not been rebuilt since) and recomputed in `b2a623d9`,
`819f5969`, `8b9f43c5` and `8377d94e`. The review cards reproduce from `index.json@6e11fa7e` with
a largest difference of 0 (to their two decimals). Scales moved little (`C` 52.4 → 54.7, `Gc` 1.137 →
1.162). Maxima, first commit → now:

| programme | max I | max G | G/I | max U | max T | T/U |
|---|---|---|---|---|---|---|
| Cynefin & Anthro-complexity | 0.07 → 0.07 | 0.81 → 0.79 | 12.1 → 12.0 | 34.6 | 1.4 | 0.042 |
| Complexity Sociology | 0.07 → 0.07 | 0.73 → 0.71 | 10.5 → 10.7 | 11.1 | 1.1 | 0.100 |
| Complexity & Organisation | 0.52 → 0.50 | 1.29 → 1.27 | 2.47 → 2.51 | 227 | 28.8 | 0.127 |
| Bayesian Brain | 0.25 → 0.25 | 1.00 → 0.98 | 3.99 → 4.01 | 223 | 49.7 | 0.223 |
| Dynamic Systems Approach | 0.38 → 0.37 | 1.32 → 1.30 | 3.48 → 3.53 | 298 | 72.8 | 0.244 |
| Chaos Theory | 10.35 → 10.16 | 7.02 → 6.99 | 0.68 → 0.69 | 8615 | 1052 | 0.122 |
| Operations Research | 20.46 → 20.33 | 8.53 → 8.49 | 0.42 → 0.42 | 17820 | 1192 | 0.067 |

`max G > max I`: 18 of 40 in both versions. The only `U` series that changed noticeably is General
& Critical Complexity's (query v3 on 2026-10-15), which is why the review cards differ from today's
`U` by up to 50 % in places.

## 2. Decomposition (`decompose.py`, output `decompose.out`)

`decompose.py` splits `I` and `G` into additive parts (the smoothing is linear, so each part is
smoothed on its own) and checks that the parts sum to the stored series: largest difference 3.6e−15.

| programme | year | I | P | C | B | boost | G | Gt part | Gc part | Gc share | G/I |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cynefin | 2004 (G peak) | 0.054 | 0.005 | 0.029 | 0.005 | 0.015 | 0.795 | 0.008 | 0.786 | 99 % | 14.8 |
| Cynefin | 2019 (I peak) | 0.066 | 0.011 | 0.023 | 0.032 | 0.000 | 0.210 | 0.005 | 0.204 | 98 % | 3.2 |
| Complexity Sociology | 2007 | 0.066 | 0.004 | 0.043 | 0.003 | 0.016 | 0.714 | 0.006 | 0.708 | 99 % | 10.9 |
| Complexity & Organisation | 1999 | 0.381 | 0.075 | 0.180 | 0.003 | 0.123 | 1.265 | 0.171 | 1.094 | 86 % | 3.3 |
| Bayesian Brain | 2006 | 0.209 | 0.052 | 0.102 | 0.011 | 0.044 | 0.984 | 0.123 | 0.862 | 88 % | 4.7 |
| Bayesian Brain | 2020 | 0.246 | 0.091 | 0.130 | 0.020 | 0.005 | 0.340 | 0.302 | 0.038 | 11 % | 1.4 |
| Dynamic Systems Approach | 1995 | 0.324 | 0.146 | 0.163 | 0.013 | 0.002 | 1.304 | 0.444 | 0.860 | 66 % | 4.0 |
| Chaos Theory | 1990 | 9.842 | 3.434 | 2.764 | 0.382 | 3.262 | 6.987 | 6.687 | 0.300 | 4 % | 0.7 |
| Operations Research | 1960 | 18.000 | 4.637 | 1.191 | 6.287 | 5.885 | 8.494 | 7.579 | 0.916 | 11 % | 0.5 |

**Why `Gc` dominates small programmes.** One canon work alone reaches `Gc` = 1 in its year, i.e.
0.3/1.162 = 0.26 of `G` before smoothing; Cynefin's eleven canon works counted in `Gc` (1999, 2000,
2002, 2003, 2003, 2005, 2007, 2010, 2011, 2015, 2021), seven of them within nine years, pile up to
0.79. That height is set by how many works the curated canon holds (8–17 per programme, by the
design in `operationalisation.md`: three or four from `works.json` plus up to ten more), not by the
programme's size. `Gt` and every term of `I` scale with the programme's literature. The result:

- `G/I` against max `I`: Spearman −0.76; the canon's share of `G` at its peak against max `I`:
  −0.72.
- Canon years make up more than half of `G`'s maximum for 27 of 40 programmes, and for 13 of the 18
  with `max G > max I`.
- The canon works are often also the programme's own top-decile core works (Kurtz & Snowden 2003 and
  Snowden & Boone 2007 are both), so they are counted in both terms.

**Raw counts for Cynefin** (`biblio/series.json`, all / top-decile matches per year):
2003 1/1, 2004 4/3, 2005 5/1, 2006 2/1, 2007 7/1, 2008 7/3, 2009 8/3, 2010 10/1, … 2020 28/7,
2024 44/10; 355 works and 70 top-decile in 1997–2024 (19.7 % top-decile, double the field
average). The core share (`biblio/noise.json`, `t_core_case`) is 0.30 for 2000–11 (16 judged: 3
core, 9 application, 3 off-topic, 1 unclear) and 0.125 for 2012–24 (25 of 54 judged: 2 core, 19
application, 3 off-topic). So about one core top-decile work a year at most, `T` ≤ 1.44 per
million. The judgements (`biblio/top/judgements/51.v2.txt`) read right: the five core works are
Snowden's own framework papers and two methodological extensions; the applications are Cynefin used
in health care, records management, agile development and the like. Complexity Sociology is
smaller still: 136 matched works, 32 top-decile, `U` ≤ 11.1.

**Where `G` stays above `I` without the canon term** (`alternatives.py`, output
`alternatives.out`): with `G` = `Gt` alone at full weight, `max G > max I` for 10 of 40 –
Predictive Processing ×1.91, Self-Organised Criticality ×1.88, Bayesian Brain ×1.80, Dynamic
Systems Approach ×1.72, Phase Transitions ×1.64, Active Inference ×1.57, Complexity Economics ×1.51,
Evolutionary Game Theory, Self-Organisation Theory, Catastrophe Theory (×1.0–1.2). These are
programmes whose matched works are unusually often core and highly cited. The Gt part of `G`
passes `P`'s part of `I` where a programme's core top-decile works exceed 108.9/3043 = 3.6 % of its
quality-weighted output (all matched plus nine times the top-decile ones). That is a statement about
the mix, not about generativity outrunning uptake.

**Why `I` ≫ `G` for Chaos Theory and Operations Research.** Their canon term is negligible next
to thousands of top-decile works, and their uptake is carried by more than publications: books
(`B`) and the events-and-institutions boost add 3.6 of Chaos Theory's 9.8 in 1990 and 12.2 of
Operations Research's 18.0 in 1960. Operations Research's core share of its top decile is also
modest (0.42 to 1979, 0.12 for 2012–24).

## 3. Is one axis meaningful?

Under the scaling, each line reads “times the average programme-year on this measure”. Two such
lines on one axis compare a programme's standing among programmes on two measures; their crossing
says nothing about which quantity is larger, because the units differ (uptake mixes works, citing
works and book frequencies; generativity mixes top-decile core works and canon-year bumps). And
because `Gc` is roughly constant across programmes while everything else scales with size, “G above
I” is, for most of the 18, an artefact of the canon list's fixed length. A reader of “Absolute”
will assume one quantity in one unit, and read Cynefin as producing ten times more generative work
than uptake, which the counts contradict: its core top-decile works are 4 % of its matched works.

Options for the view, with trade-offs:

1. **Draw `U` and `T` on the absolute scale** and call it “Works per million” (or “Counts”):
   all matched works and core top-decile works per million works of the home fields. Honest: one
   unit, `T` a subset of `U`, heights comparable across programmes with the home-field caveat the
   method page already gives. Costs: `U` and `T` are not in `importance.json` (they would need
   adding in `deriveImportance`, its schema and `pnpm river-index`); the lines are not the indices
   the river and the peak-relative scale draw, so the solid line's shape differs between the two
   scales (no canon citations, books or events in `U`; no canon years in `T`); `T` is a thin line
   near the baseline for most programmes, which is the true picture but leaves little to read
   (consider a second axis-free cue such as the printed `T/U` share, not a dual axis).
2. **Keep `I` and `G` but give each its own axis across programmes**, i.e. two absolute scales:
   uptake against the largest uptake, generativity against the largest generativity, never on one
   axis together. Honest about size within each index; still carries the canon term's distortion in
   `G`, so Cynefin would still look about as generative as Systems Ecology.
3. **Keep the current drawing, relabel it** (“Index, 1 = average programme-year”, with a note that
   the two lines have different references). Cheapest, and still misleads on the crossing, which is
   what readers will look at.
4. **Fix `G` at the source**: scale the canon-years term by the programme's size (for instance by
   its own `Gt` or `U` level), or cap its share of `G`. This is a method change: it moves the
   generative peaks, the lifecycle dates that follow `G` (emergence, peak, decline, decided on
   2026-10-14 from `G`), the river's saturation and the pinned solve, and needs Wolfgang's decision.

I recommend option 1 for the Absolute scale, plus correcting the method page in the same change.
Option 4 is a separate question worth raising: for 27 of 40 programmes the dated generative phase
is shaped more by when the curated canon appeared than by measured core output, which the method
page describes as “a smaller part”.

## Scripts

All in `WORK/small-multiples/generativity-check/`, read-only on the data, run from the repository
root with `python3 -I`; their outputs are saved beside them as `.out`.

- `versions.py` – reproduces the review cards from `index.json` at their commit, lists the scales
  and the focus programmes' maxima at every commit of `index.json`, and checks `importance.json`
  against `index.json`.
- `decompose.py` – the additive decomposition of `I` and `G` at their peaks, raw counts, core
  judgements, and the table over all 40 with the rank correlations.
- `alternatives.py` – `G` without the canon term, and the `T/U` spread.
- `sketch.py` and `render.mjs` – the figure (`render.mjs` needs the repository's Playwright; it was
  run from a temporary copy at the repository root so the import resolves, then removed).
