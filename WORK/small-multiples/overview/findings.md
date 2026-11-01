# An overall chart beside the small multiples

**Status, 2026-10-16: no overall chart for now** (Wolfgang: too little gain for the uncertainty in
the lag's size and in whether persistence is specific to these programmes). The analysis below is
kept for a later decision.

**Recommendation: the superposed lifecycle (`lifecycle.png`).** Lay the 40 programmes over one
another, aligned on each one's generative peak. Each index is a share of the programme's own
maximum, exactly as in the multiples' default. The chart lets the page say:

> Uptake peaks about four years after generativity and fades at half its pace: twenty years after
> its most generative year, a typical programme is still used at half its peak, but produces a
> fifth of its peak new work.

The persistence scatter (`persistence.png`) is the per-programme companion if one
dot-per-programme chart is wanted: “Every programme past its generative peak is still used more
than it still produces.” The stacked attention chart (`attention.png`) survives with caveats, but
it largely duplicates the river.

The existing “Uptake against generativity” scatter (`WORK/importance/composite/review.html`)
should be dropped. Its x axis repeats the significance ranking, and its y axis is mostly the core
judgement plus the programme's age (numbers below).

Data: `WORK/importance/composite/index.json` (settled to 2024), `src/data/paradigms.json`,
`src/data/relationships.json`, plus `WORK/importance/biblio/series.json` for the raw-count checks.
Scripts are in `scripts/` and run from the repository root with `python3 -I`, in this order:
`audit_scatter*.py`, `candidates.py`, `checks.py`, `extra.py`, `plot.py`. Each takes a few
seconds. Uncertainty is reported as Spearman ρ with a 2,000-sample programme bootstrap (95 %) and
the drop-one range, plus sign and Wilcoxon tests where paired.

## 1. The existing scatter: what drives its axes

The chart plots max U (matched works per million of the home fields, log scale) against
`top_share` (core top-decile over all matched works, from 1960).

**The x axis is the uptake rank, tilted towards old programmes.**

- ρ = 0.85 with max I [0.66, 0.94] and 0.85 with stated significance. The significance values were
  set from the uptake rank on 2026-10-14, so x repeats the bar heights.
- It spans a factor of 1,600, from 11 to 18,144 per million.
- Its denominator varies ninetyfold: home-field size at the peak runs from 13,900 works a year
  (Operations Research, peaking around 1960) to 1.26 million.
- Small early fields score high: Operations Research's 248 matched works at its peak become 17,820
  per million; Agent-Based Modelling's 2,629 become 3,778.
- Log max U falls with start year (ρ −0.43 [−0.69, −0.11]) and with home-field size (ρ −0.36
  [−0.62, −0.03]).
- Per million of the home fields is not a common currency when the fields differ by two orders of
  magnitude.

**The y axis is mostly the core judgement and the programme's age.**

- ρ = 0.71 [0.53, 0.82] with the mean hand-judged core share of top-decile works (`noise.json`).
- The raw OpenAlex top-decile fraction of a programme's matched works falls as it ages: medians
  0.29 at age 0–9, 0.24 at 10–19, 0.21 at 20–29, 0.19 at 30–49. Within programmes, age 20–29 has
  0.75 times the share of age 0–9, falling in 17 of 19.
- The judged core share falls by era: medians of T/U 0.159 in 1960–79, 0.134 in 1980–99, 0.091 in
  2000–11, 0.054 in 2012–24; it falls in 34 of 38 programmes.
- Young programmes score high for being young: `top_share` against start year gives ρ +0.34
  [+0.03, +0.58]; measured over 2000–24 only, +0.55 [+0.29, +0.73].
- Category matters weakly: Kruskal–Wallis p 0.045; Mind & Cognition median 0.18 against 0.06 for
  Cybernetics & Systems; category explains R² 0.32, against 0.30 for the 95th percentile under
  permutation.

**The relation between the axes is an age effect.** The marginal ρ(x, y) = −0.28 drops to −0.10
[−0.43, +0.23] once start year is partialled out. `top_share` predicts neither strong influences
given (ρ −0.29) nor generativity kept (ρ +0.21).

The scatter's spread shows “old and big lower right, young and judged-core upper left”. It says
little the timeline does not already show, and “generative for its size” is not a safe reading.

## 2. Candidates

### A. Lag from generative peak to uptake peak – survives as a lead; its size depends on the measure

Lag is the uptake peak year minus the generative peak year; positive means generativity came
first. “Centroid” is the mass-weighted year above 50 % of the maximum.

| measure | median lag | 95 % CI | generativity first |
|---|---|---|---|
| I − G, argmax | +5.0 | [+2.5, +7.0] | 31 of 40 (6 the other way) |
| I − G, centroid | +5.6 | [+4.5, +7.4] | 38 of 40 |
| U − T (same publication stream), centroid | +3.7 | [+2.9, +5.4] | 36 of 40 |
| raw all vs raw top-decile works, centroid (no judgement, no canon) | +2.0 | [+1.2, +2.8] | 35 of 40 |
| superposed curves, aligned on the G peak | I median peaks +4 | [+1, +14] | – |
| control, aligned on the I peak | G median peaks −4 | – | – |

- The direction holds in every variant: generativity leads in at least 35 of 40.
- Part of the size is built in. I contains canon citations, which follow the canon years in G
  (C − Gc lag +6), and the judged core share, interpolated by era, falls over time and tilts T
  earlier. On raw counts the lead is about two years. The page should say “about four years on the
  site's indices”.
- Seven uptake peaks are right-censored (in 2020–24).
- The lag does not change with time: with start year, uncensored, ρ +0.23 [−0.15, +0.57]; with
  generative peaks up to 1994, ρ −0.07 [−0.59, +0.47]; with generative peak year, ρ −0.34
  [−0.60, −0.02], which censoring would produce (late peaks cannot show long lags).
- No category difference: Kruskal–Wallis p 0.15.
- “The lag shrinks for later programmes” fails.

### B. Persistence – uptake outlives generativity: survives strongly

The share of the programme's own maximum kept in 2024, for programmes whose generative peak was in
2009 or earlier (at least 15 years back).

| pair | kept, median | uptake higher in | test |
|---|---|---|---|
| I vs G | 0.27 vs 0.05 | 30 of 30 | Wilcoxon p 2e-9; difference +0.18 [+0.10, +0.30] |
| U vs T | 0.46 vs 0.14 | 28 of 28 | p 7e-9 |
| P vs Gt (no canon parts) | 0.34 vs 0.11 | 28 of 28 | p 7e-9 |
| raw all vs raw top-decile works | 0.62 vs 0.39 | 19 of 21 | p 7e-5 |

- Uptake keeps a factor of 0.65 per decade after its peak (log −0.43 [−0.52, −0.36], n 26);
  generativity keeps 0.45 per decade (log −0.80 [−0.96, −0.61], n 30): roughly half the pace, on
  the site's indices.
- The decay rate is the same across eras: ρ +0.10 [−0.37, +0.51] with peak year.
- The superposed curves agree. On a fixed panel of 27 programmes with generative peak up to 2004
  (nothing censored to +20), the medians are I 0.77 and G 0.45 at +10 years, I 0.52 and G 0.19 at
  +20 years.

Caveats:

- G's canon-years part fades mechanically, and the judged core share falls by era; both exaggerate
  G's decline. The raw-count row is the conservative size.
- Books leave I after 2022.
- Uptake kept correlates with years since the peak at ρ −0.86, so persistence is mostly age. The
  robust statement is the paired comparison, not a ranking of programmes by persistence.

### C. Superposed lifecycle (combining A and B) – recommended

`lifecycle.png` shows the median and interquartile band of I and G, each on its own maximum, from
−25 to +35 years about the generative peak. The number of programmes contributing is printed under
the axis, and the median is dashed where it falls below 20.

Artefacts to state on the page:

- G is 100 % at 0 by construction.
- I's median peak (0.91) is lower and broader than G's because the alignment is on G. The
  symmetric control (aligned on I, G peaks at −4) shows the lead is not an artefact of this choice.
- The smoothing (±4 years) limits dating to a few years.

### D. Rise time from emergence to peak – fails

- Generative rise against start year: ρ −0.33 [−0.59, −0.03], but programmes born after about 2000
  cannot have long rises before 2024. Restricted to start years up to 1990: −0.27 [−0.60, +0.11].
- Uptake rise, uncensored: −0.29 [−0.55, +0.02].
- A censoring-free pace (log growth of I from seed+3 to seed+13) against start year: +0.26
  [−0.09, +0.55]; no shortening.
- Emergence before 1960 rests on thin OpenAlex coverage and canon years.

### E. Attention shares stacked over time – survives with caveats; overlaps the river

`attention.png` stacks I_share summed by category. Cybernetics & Systems holds 93 % in 1960, 48 %
in 1980, 24 % in 2000 and 17 % in 2024. Dynamics & Self-Organisation peaks at 49 % around 1990.
Since 2010 no category holds more than 25 %.

| year | effective programmes in I (G) | alive | evenness |
|---|---|---|---|
| 1960 | 1.9 (2.0) | 8 | 0.24 |
| 1980 | 5.3 (4.0) | 22 | 0.24 |
| 2000 | 14.3 (15.4) | 38 | 0.38 |
| 2024 | 21.6 (15.1) | 40 | 0.54 |

Uptake leaders by decade: Operations Research in the 1960s and 70s, Phase Transitions in the
1980s, Chaos in the 1990s, Phase Transitions in the 2000s, Network Science in the 2010s and 2020s.

- Programme rankings hold: rank agreement between I_share and shares of raw matched works is ρ
  0.99, 0.96, 0.92 and 0.88 in 1970, 1990, 2010 and 2020.
- Category shares shift: Mind, Living and Social together are 32 % of I_share in 2020 but 19 % of
  raw works; Dynamics in 1990 is 49 % against 68 %.
- Raw-work evenness tells the same story: 0.29 in 1960, 0.14 in 1980, 0.19 in 2000, 0.41 in 2020.
- The shares are among the 40 chosen programmes, not of complexity at large. Programmes count from
  their record start, and the share starts in 1960, the first year with eight alive. Operations
  Research's early dominance rests on its small 1960s home fields.

### F. Influences received – fails

- Strong incoming influences (strength 7 or more): against early uptake growth ρ +0.07
  [−0.31, +0.42]; founding strong influences against the same +0.16 [−0.21, +0.48]; against
  generative rise −0.06; against max I −0.16.
- Strong outgoing influences: against max I +0.27 [−0.04, +0.54], falling to +0.12 once start year
  is partialled out; against start year −0.35, since older programmes have had longer to influence
  others.

### G. Lifecycle state counts – interesting, but threshold-fragile

From the site's own lifecycle (emergence, peak and decline read from G): at most 12 programmes were
at their generative peak at once, in 1996. By 2024, 28 of 40 are past their decline year. The
number “living on in uptake only” (I at or above 20 % of max) swings from 11 to 21 as the decline
threshold moves from a fifth to a third, so no sentence should rest on it.

## Files

- `lifecycle.png`, `persistence.png`, `attention.png` (and `.svg`)
- `scripts/common.py`, `audit_scatter.py`, `audit_scatter2.py`, `audit_scatter3.py`,
  `candidates.py`, `checks.py`, `extra.py`, `plot.py`
- `scripts/audit_scatter.json`, `candidates.json`, `checks.json` (per-programme values and
  statistics)

Colours: the site's light category palette (`src/lib/config.ts`); the uptake/generativity pair is
the blue/orange of `trajectories.html`.
