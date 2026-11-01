# The end rule's core share: logistic against the eras' judgements (research, 2026-10-22)

**Status: C adopted (Wolfgang, 2026-10-22), with `dates.py` drawing each era's share from the same posterior; built
in `../composite/ends.py` and `dates.py` and run in the language round (`../languages/README.md`, which gives the
moves on the round's data). The harness below reproduces this research only on ff49f649: the logistic it replaced is
gone from `ends.py`.** The research's recommendation: **C**, the end read on the composite's own era shares (the line T draws),
with each era's share redrawn from its posterior in the resamples. Under it two records depart without a note
(System Dynamics, ongoing → 2019; Complex Adaptive Systems, 2010 → ongoing), three `end_note`s become
unnecessary (Systems Thinking, Autopoiesis & Enactivism, Complexity Economics: the rule now reads them
ongoing), and D moves for 26 programmes, which forces a river re-solve. The alternative as briefed (**A**:
the era's share only where the logistic leaves the judgements' interval) changes no record and cannot touch
System Dynamics: 0 of 21 does not refute a core share of 0.04.

## The changes

Every programme whose status, verdict or rule year changes under any variant, against the current rule (all
50 programmes, current index, 200 resamples each, the same seeds). A cell: verdict (status where it differs),
the confidence, D, and the year `ends.choose` gives the record (**bold**). Records with an `end_note` keep
their year whatever the rule says.

| id | programme | record | current | A | B | C |
|---|---|---|---|---|---|---|
| 5 | Systems Thinking | ongoing (end_note) | unsettled (ended) 0.57, D 2007, rule **2008** | unsettled (ended) 0.56, D 2007, rule **2008** | unsettled (ongoing) 0.61, D –, rule **ongoing** | unsettled (ongoing) 0.71, D –, rule **ongoing** |
| 6 | System Dynamics | ongoing | ongoing 0.96, D –, rule **ongoing** | ongoing 0.96, D –, rule **ongoing** | thin (ended) 1.00, D 2013, rule **2018** | thin (ended) 0.51, D 2013, rule **2019** |
| 8 | Chaos Theory | 2000 | ended 0.99, D 2000, rule **2000** | ended 0.88, D 2000, rule **2000** | unsettled (ended) 0.76, D 1999, rule **2000** | unsettled (ended) 0.79, D 1999, rule **2000** |
| 9 | Complex Adaptive Systems | 2010 | unsettled (ended) 0.79, D 2015, rule **2010** | unsettled (ended) 0.78, D 2015, rule **2010** | unsettled (ongoing) 0.60, D –, rule **2007** | ongoing 0.83, D –, rule **ongoing** |
| 11 | Agent-Based Modelling | ongoing (end_note) | unsettled (ended) 0.71, D 2018, rule **2021** | unsettled (ended) 0.71, D 2018, rule **2021** | ended 1.00, D 2014, rule **2015** | unsettled (ended) 0.65, D 2014, rule **2019** |
| 13 | Second-order Cybernetics | 1985 (end_note) | ended 0.99, D 2009, rule **2010** | ended 0.99, D 2009, rule **2010** | ended 0.93, D 2004, rule **2005** | ended 0.94, D 2004, rule **2005** |
| 14 | Social Systems Theory | 2020 (end_note) | thin (ended) 0.98, D 1986, rule **2011** | thin (ended) 0.97, D 1986, rule **2012** | thin (ended) 0.94, D 1960, rule **2014** | thin (ended) 0.89, D 1960, rule **2015** |
| 29 | Autopoiesis & Enactivism | ongoing (end_note) | unsettled (ended) 0.79, D 2007, rule **2012** | unsettled (ended) 0.78, D 2007, rule **2012** | unsettled (ongoing) 0.55, D –, rule **ongoing** | unsettled (ongoing) 0.68, D –, rule **ongoing** |
| 31 | Evolutionary Game Theory | ongoing | unsettled (ongoing) 0.77, D –, rule **ongoing** | ongoing 0.81, D –, rule **ongoing** | ongoing 0.93, D –, rule **ongoing** | ongoing 0.99, D –, rule **ongoing** |
| 32 | Resilience Thinking | ongoing | ongoing 0.99, D –, rule **ongoing** | ongoing 0.93, D –, rule **ongoing** | unsettled (ongoing) 0.79, D –, rule **ongoing** | ongoing 0.85, D –, rule **ongoing** |
| 33 | Complexity Economics | ongoing (end_note) | ended 0.84, D 2015, rule **2015** | unsettled (ended) 0.80, D 2015, rule **2020** | unsettled (declining) 0.05, D 2020, rule **ongoing** | unsettled (declining) 0.08, D 2020, rule **ongoing** |
| 38 | Systems Ecology | 2020 | thin (ended) 0.90, D 2016, rule **2020** | thin (ended) 0.92, D 2016, rule **2020** | ended 0.90, D 2012, rule **2020** | ended 0.84, D 2012, rule **2020** |
| 40 | Symbiogenesis & Holobiont Biology | ongoing | ongoing 0.94, D –, rule **ongoing** | ongoing 0.94, D –, rule **ongoing** | unsettled (ongoing) 0.76, D –, rule **ongoing** | ongoing 0.92, D –, rule **ongoing** |
| 41 | Gaia Theory | ongoing (end_note) | thin (ended) 0.99, D 2005, rule **2010** | thin (ended) 0.99, D 2005, rule **2010** | thin (ended) 0.90, D 2003, rule **2010** | thin (ended) 0.85, D 2003, rule **2011** |
| 45 | Actor-Network Theory | ongoing | unsettled (declining) 0.15, D 2020, rule **ongoing** | unsettled (declining) 0.15, D 2020, rule **ongoing** | ongoing 0.81, D –, rule **ongoing** | ongoing 0.82, D –, rule **ongoing** |
| 48 | Complex Thought & Critical Complexity | 2011 | thin (ended) 0.73, D 2016, rule **2011** | thin (ended) 0.73, D 2016, rule **2011** | thin (ongoing) 0.51, D 2023, rule **2011** | thin (ongoing) 0.61, D 2023, rule **2011** |
| 49 | Complexity Sociology | ongoing (end_note) | thin (ended) 0.99, D 2010, rule **2016** | thin (ended) 0.99, D 2010, rule **2016** | thin (ended) 1.00, D 2012, rule **2016** | thin (ended) 0.99, D 2012, rule **2017** |
| 50 | Complexity & Organisation | 2012 | ended 0.99, D 2013, rule **2012** | ended 0.99, D 2013, rule **2012** | unsettled (ended) 0.78, D 2014, rule **2012** | unsettled (ended) 0.66, D 2014, rule **2012** |
| 51 | Cynefin | ongoing (end_note) | thin (ended) 0.98, D 2013, rule **2018** | thin (ended) 0.98, D 2013, rule **2018** | thin (ended) 1.00, D 2014, rule **2018** | thin (ended) 0.77, D 2014, rule **2019** |
| 52 | Commons & Polycentric Governance | ongoing | unsettled (ongoing) 0.59, D 2023, rule **ongoing** | unsettled (ongoing) 0.59, D 2023, rule **ongoing** | ongoing 0.92, D –, rule **ongoing** | ongoing 0.92, D –, rule **ongoing** |
| 66 | Econophysics & Sociophysics | 2015 | ended 0.89, D 2016, rule **2015** | ended 0.88, D 2016, rule **2015** | unsettled (ended) 0.55, D 2019, rule **2015** | unsettled (ended) 0.46, D 2019, rule **2015** |

The variants (section 2): **A** the logistic, the era's judged share where the logistic leaves the era's 90 %
interval; **B** the era curve throughout (each era's judged share at its midpoint, linear between, as T and G
read it), resampled by bootstrap within eras; **C** B's reading, each era's share in a resample drawn from its
Jeffreys posterior. Ranges and D change for many more programmes; every programme's full row per variant is in
`tables.md`.

**Records that depart without a note** (what `ends.py --write` would set):

| programme | record | A | B | C |
|---|---|---|---|---|
| System Dynamics | ongoing | ongoing | 2018 | 2019 |
| Complex Adaptive Systems | 2010 | 2010 | 2007 | ongoing |

Under A nothing departs (also at 80 % and 95 % intervals, and with the era curve in a flagged era, A2).

## Recommendation: C

1. **A cannot do what it is for.** Its test flags only two eras, Network Science's and Self-Organised
   Criticality's 1980–1999, where the pooled logistic sits at half the judged share; neither moves a record.
   System Dynamics' 2012–2024 (0 of 21, interval 0–0.133) contains the logistic's 0.042 at any usual level: it
   is flagged only by an interval narrower than 19 %, and refuting 0.042 at 95 % (one-sided) with no core work
   found takes 71 judged works. Agent-Based Modelling's 0.019 against 0 of 25 cannot be flagged at any level
   (the upper bound never falls below 1 − 0.5^(1/25) = 0.027). The question is not one the judgements' own
   uncertainty can settle; it is which model of the share the rule reads. A also adds noise: an era flagged in
   some resamples and not others moves confidences (Chaos Theory 0.99 → 0.88) and ranges for 16 programmes.
2. **B and C read the end off the line the site draws.** Under them the end rule's rate X equals the
   composite's T year for year (`harness`/check below: every programme's ten-year height and last-five-years
   ratio on T equal the rule's, 50 of 50; on the current rule 48 of 50 differ). T is the Lifecycles view's dashed
   line and the river's core, and G (hence `dates.py`) reads the same era shares. The end, the start and the peak
   then rest on one core share, and the disagreement the records of 2026-10-22 left open (System Dynamics ongoing while
   its T is nil from 2021) cannot arise.
3. **B overclaims where an era found no core work; C does not.** B's bootstrap of 21 zeros is always zero, so
   System Dynamics reads ended in 100 % of resamples, and Agent-Based Modelling too. C draws a 0-of-21 era's share
   from Beta(0.5, 21.5) (mean 0.023, 90th percentile about 0.06), and System Dynamics comes out ended in 51 %:
   thin (1.0 core top-decile works a year at its 1989–1998 height, under the floor of 1.05) and divided, which
   is what 0 of 21 supports. Agent-Based Modelling: unsettled, ended in 65 %, rule 2019 (its note keeps it
   ongoing).
4. **C's record changes are two, and its other effects mostly agree with notes already written.** Systems
   Thinking, Autopoiesis & Enactivism and Complexity Economics were kept ongoing by `end_note`s against the
   current rule; under C the rule reads them ongoing (or declining) itself. Evolutionary Game Theory, Actor-Network
   Theory and Commons & Polycentric Governance move from unsettled to ongoing. Three bounded ends become
   unsettled with their years unchanged (Chaos Theory 0.79, Complexity & Organisation 0.66, Econophysics &
   Sociophysics 0.46).

If one of the two briefed alternatives must be chosen, B, with the caveat in point 3; C is B's reading with a
resampling that does not treat 0 of n as certainty.

## 1. How the rule builds the yearly core rate now

Read from `WORK/importance/composite/ends.py`, `composite.py` and `dates.py` on `lane-compare` (eb35ba41), and
reproduced: `harness.py current` runs `composite.py` in-process with `ends.measure` replaced by the
reimplementation in `variants.py` and every write captured. Its `end`, `decline`, `dating` and `ranges` equal the
committed `index.json` for all 50 programmes, byte for byte as JSON.

- **The rate.** X(y) = top-decile count (OpenAlex's flag, `P_top10`) × core share × abstract-drift factor /
  home-field size × 10⁶, smoothed ±4 years (triangular).
- **The judged works** (`ends.judged`): every judged top-decile work of the programme's four eras
  (`biblio/noise.json`) with a year in `biblio/top/samples/`, weighted core 1, application and off-topic 0, a
  case study 0.5 (not if off-topic), each times its pass weight on the pipeline's own bar; unclear verdicts are
  left out.
- **The end rule's core share** (`ends.core_curve`): before the start's tenth year, the composite's own shares
  (the early-tail decades' `core_share_bar` where they apply, else the era curve below); from the tenth year on,
  **one logistic in year fitted to all the judged works of every era pooled** (`ends.logistic`, a ridge of 0.5 on
  the slope). The era a work came from plays no part.
- **The composite's core share** (T, and through T the generativity G): the era curve, each era's own judged
  share (`t_core_bar`) at the era's midpoint (1968, 1990, 2006, 2018), linear between midpoints, flat beyond the
  first and the last, the early-tail decades' shares where they apply (`composite.era_curve`, `t_core`).
- **The end rule's resamples** (200, seeded per programme): the judged works drawn again with replacement from
  the pooled set (so an era's count varies) and the logistic refitted; each year's count redrawn as Poisson.
- **`dates.py`** reads G, whose core share is the era curve; its resamples move each era's share by that era's
  own bootstrap difference (`era_weights`). From `ends` it takes only `passes`, `poisson` and `pct`; it never calls
  `core_curve`, `logistic` or `judged`. The composite's `ranges.end` reads `ends.choose`.

So the end and T/G already read different core shares: the end a pooled logistic, T and G the eras' judgements.

### Where they disagree

Per era, the logistic's mean over the era's judged works' years against the era's judged share k/n, with the
Clopper–Pearson interval of k out of n (two-sided 90 %; k fractional through the pass weights and case studies;
0 of n gives [0, 1 − 0.05^(1/n)]). Listed: every era where they differ by 0.1 or more, or the share is nil and
the logistic 0.01 or more (`flag`: the logistic outside the interval).

| id | programme | era | n | k | judged share | logistic | 90 % interval | outside |
|---|---|---|---|---|---|---|---|---|
| 4 | General Systems Theory | 2000–2011 | 21 | 0 | 0.000 | 0.033 | 0–0.133 | |
| 6 | System Dynamics | 2012–2024 | 21 | 0 | 0.000 | 0.042 | 0–0.133 | |
| 7 | Complexity Science | to 1979 | 3 | 0 | 0.000 | 0.141 | 0–0.632 | |
| 7 | Complexity Science | 1980–1999 | 23 | 5 | 0.217 | 0.117 | 0.090–0.404 | |
| 7 | Complexity Science | 2000–2011 | 24 | 0 | 0.000 | 0.105 | 0–0.117 | |
| 9 | Complex Adaptive Systems | 2000–2011 | 19 | 0 | 0.000 | 0.072 | 0–0.146 | |
| 10 | Network Science | to 1979 | 1 | 0 | 0.000 | 0.558 | 0–0.950 | |
| 10 | Network Science | 1980–1999 | 10 | 6 | 0.600 | 0.297 | 0.304–0.850 | yes |
| 11 | Agent-Based Modelling | 2012–2024 | 25 | 0 | 0.000 | 0.019 | 0–0.113 | |
| 13 | Second-order Cybernetics | to 1979 | 3 | 2 | 0.667 | 0.459 | 0.135–0.983 | |
| 17 | Dissipative Structures & Synergetics | 2012–2024 | 22 | 0 | 0.000 | 0.013 | 0–0.127 | |
| 18 | Predictive Processing | 1980–1999 | 2 | 1 | 0.500 | 0.653 | 0.025–0.975 | |
| 28 | Self-Organised Criticality | to 1979 | 1 | 0 | 0.000 | 0.897 | 0–0.950 | |
| 28 | Self-Organised Criticality | 1980–1999 | 25 | 15 | 0.600 | 0.291 | 0.417–0.764 | yes |
| 29 | Autopoiesis & Enactivism | to 1979 | 1 | 1 | 1.000 | 0.495 | 0.050–1 | |
| 29 | Autopoiesis & Enactivism | 2000–2011 | 25 | 0 | 0.000 | 0.055 | 0–0.113 | |
| 31 | Evolutionary Game Theory | to 1979 | 24 | 11 | 0.458 | 0.341 | 0.282–0.642 | |
| 32 | Resilience Thinking | to 1979 | 2 | 1 | 0.500 | 0.606 | 0.025–0.975 | |
| 32 | Resilience Thinking | 1980–1999 | 5 | 1 | 0.200 | 0.432 | 0.010–0.657 | |
| 38 | Systems Ecology | 1980–1999 | 25 | 8.4 | 0.334 | 0.213 | 0.182–0.518 | |
| 40 | Symbiogenesis & Holobiont Biology | to 1979 | 7 | 3 | 0.429 | 0.626 | 0.129–0.775 | |
| 41 | Gaia Theory | to 1979 | 1 | 1 | 1.000 | 0.804 | 0.050–1 | |
| 44 | Ecological Anthropology | 2012–2024 | 25 | 0 | 0.000 | 0.048 | 0–0.113 | |
| 48 | Complex Thought & Critical Complexity | 1980–1999 | 4 | 2 | 0.500 | 0.284 | 0.098–0.902 | |
| 49 | Complexity Sociology | 1980–1999 | 1 | 0 | 0.000 | 0.576 | 0–0.950 | |
| 49 | Complexity Sociology | 2000–2011 | 13 | 5 | 0.385 | 0.269 | 0.166–0.645 | |
| 49 | Complexity Sociology | 2012–2024 | 18 | 0 | 0.000 | 0.052 | 0–0.153 | |
| 52 | Commons & Polycentric Governance | to 1979 | 1 | 1 | 1.000 | 0.504 | 0.050–1 | |
| 53 | Dynamic Systems Approach to Development | 2012–2024 | 24 | 0 | 0.000 | 0.012 | 0–0.117 | |
| 68 | Cultural Evolution | to 1979 | 1 | 0 | 0.000 | 0.397 | 0–0.950 | |
| 71 | Dynamical Disease & Physiological Complexity | to 1979 | 1 | 1 | 1.000 | 0.632 | 0.050–1 | |

Only two eras lie outside their interval, and **neither is System Dynamics' nor Agent-Based Modelling's**: 0 of 21
(System Dynamics, 2012–2024) admits a core share up to 0.133, and the logistic's 0.042 lies well inside it
(0.96²¹ = 0.42: a sample of 21 with no core work is the likeliest single outcome at that share). The two that do
disagree are in the opposite direction: Network Science and Self-Organised Criticality in 1980–1999, where the
pooled logistic sits at half the judged share. Many “to 1979” rows fall before the start's tenth year, where every
variant reads the composite's early-tail shares anyway.

At 2020 the logistic gives System Dynamics 0.041 and Agent-Based Modelling 0.013; the era curve gives both 0.

## 2. The alternatives as measured

All variants keep the composite's early-tail shares before the start's tenth year, as `ends.core_curve` does,
and every other part of the rule (height, D, status, the floor, the percentiles, `choose`). The resamples draw
the same bootstrap of the judged works and the same Poisson counts, in the same order and from the same seed, so
the variants differ only in the core share (`variants.py`).

- **A** (as briefed). Per era, the logistic's mean over the era's judged works' years is tested against the
  Clopper–Pearson interval of k = summed weights out of n judged works (two-sided 90 %; k fractional through the
  pass weights and case studies; 0 of n gives the upper bound 1 − 0.05^(1/n)). Where it lies outside, the era's
  judged share holds over the era's years (flat); elsewhere the logistic. The test is repeated in every resample
  on the resample's works. Sensitivity: 80 % and 95 % intervals (`A-0.8`, `A-0.95`), and A2, the era curve in a
  flagged era instead of the flat share.
- **B** (the simpler one: the judged share per era throughout, smoothed at era borders). The composite's era
  curve: each era's `t_core_bar` at its midpoint (1968, 1990, 2006, 2018), linear between, flat beyond. This is
  the smoothing at the era borders, and it is exactly the share T and G read (`variants.era_core_of` reproduces
  the composite's `era_core` for all 50 programmes). Resamples move each era's share by the difference between
  its resampled and its base mean, as `dates.py` does.
- **C** (added: B with the judgements' own uncertainty). B's base reading; in a resample each era's share is
  drawn from Beta(k + 0.5, n − k + 0.5), its Jeffreys posterior, from a second generator seeded per programme.
  Added because B's bootstrap cannot move an era of 0 of n.

In B, 5 of Complex Thought & Critical Complexity's resamples draw no core work in any year after the early
tail, so the rule has no height; they count as neither ongoing nor ended (status `nil`), which lowers that
programme's confidence. No other variant meets it.

### A at other levels

Records departing: none at 80 %, 90 % or 95 %, nor in A2. Rule years move only for programmes with an
`end_note`: Social Systems Theory 2011 → 2012 (2014 at 80 %), Complexity Economics 2015 → 2020 (at 80 % and
90 %; its confidence falls from 0.84 to 0.80, to unsettled). Evolutionary Game Theory crosses from unsettled to
ongoing at 90 % (0.77 → 0.81). Full rows in `tables.md`.

## 3. Where the variants act

- **System Dynamics.** The logistic's share in 2020 is 0.041 times about 200 top-decile works a year (198 on OpenAlex's flag), so the
  current rule's height is 2015–2024 at 8.2 works a year and the programme ongoing (0.96). The era curve is nil
  from 2018 on (0 of 21) and falls from 0.135 (1980–1999) through 0.045 (2000–2011); the height moves to
  1989–1998 at 1.0 works a year, under the floor: thin, ended, D 2013. B: ended 1.00, range 2000–2018, rule 2018.
  C: ended 0.51, range 2002–2019, rule 2019 (the record is ongoing and the status ended, so `choose` takes the
  range's last year).
- **Agent-Based Modelling.** 2012–2024 holds five core works, none passing the bar (`t_core_bar` 0). B: ended
  1.00, D 2014, rule 2015; C: unsettled 0.65, rule 2019. Its note keeps it ongoing either way.
- **Complex Adaptive Systems.** The mirror case: 0 of 19 in 2000–2011, then 1 of 18 (0.056) in 2012–2024. The
  logistic smooths the dip away and reads ended (D 2015); the era curve has a trough in 2006 and a recovery, so
  the height moves to 1993–2002 at 1.6 works a year and the last five years stand above a third of it. B:
  unsettled, ongoing 0.60, rule 2007 (the range closest to the record 2010); C: ongoing 0.83, rule ongoing. The
  reading rests on one judged work.
- **Systems Thinking, Autopoiesis & Enactivism, Complexity Economics**: their latest era's judged share (0.045,
  0.042, 0.149) rises over the one before (0.024, 0.000, 0.120), which the monotone logistic cannot follow; on the
  era curve each reads ongoing or declining, as their notes keep them.

## 4. `dates.py`

`dates.py`'s readings do not use the end rule's core share: G's core share is the composite's era curve, its
resamples move the eras' shares by their own bootstrap, and from `ends` it takes only `passes`, `poisson` and
`pct`. Checked on the real code path: with each variant in place of `ends.measure`, `derived.lifecycle.dating`
(emergence, peak start and end, with their canon and sampling spans, ranges and drivers) is identical to the
current run for all 50 programmes, in every variant (`compare.py`: “dating identical for all: True”). No start
or peak changes.

What does change through the end rule: the composite's `ranges.end`, which `importance.json` carries and the
panel prints (“printed range” in `tables.md`); it is left out of the river's pin. `lifecycle.decline` (D) is in
the pin's digest (`solveInputs`, `src/lib/river/pinned.ts`), so B or C, which move D for 26 programmes, need
`pnpm river-index` and the re-solve; A moves no D. No influence into System Dynamics or Complex Adaptive Systems
is dated after 2005, so their moved ends break no influence year.

`dates.py`'s resampling has B's weakness too: an era of 0 of n is never moved. Adopting C for the end and
leaving `dates.py` on the bootstrap would give the two rules different resampling; moving `dates.py` to the
posterior draws would widen some start and peak ranges. Not measured here.

## 5. Unsettled

- **Complex Adaptive Systems' flip to ongoing** under C rests on one core work of 18 in 2012–2024. More
  judgements of that era would settle it; so would they System Dynamics' (71 works with no core would refute the
  logistic's 0.042) and Agent-Based Modelling's.
- **The notes.** Under C the `end_note`s of Systems Thinking, Autopoiesis & Enactivism and Complexity Economics
  would be unnecessary, and the figures quoted in every other note (ranges, shares of redraws) would change; the
  notes, `docs/data-review.md` section 1, `ends.py`'s docstring, the composite README's end section and
  `WORK/landscape/dating.md` would need rewriting with the adoption.
- **`dates.py`'s resampling** (section 4).
- **The floor.** System Dynamics under B and C is thin at 1.0 works a year against a floor of 1.05: a little more
  pass weight in 1980–1999 would make it ended outright.

## Reproduce

From the repository root, each about 40 s (no network; `composite.py` runs in-process, its writes captured):

    python3 -I WORK/importance/ends-variant/harness.py current   # must reproduce the committed index (checked)
    python3 -I WORK/importance/ends-variant/harness.py A [0.8|0.95]
    python3 -I WORK/importance/ends-variant/harness.py A2|B|C
    python3 -I WORK/importance/ends-variant/compare.py A A2 A-0.8 A-0.95 B C   # tables.md

`out-*.json` hold each run's `end`, rule year, `dating`, `ranges` and, per era, the logistic against the judged
share with its interval (`diag`). `lead-table.md` is the table above. The reimplementation of the current rule
reproduces the committed `index.json`'s `end`, `decline`, `dating` and `ranges` for all 50 programmes; the check
that B's rate is T (height window and last-five-years ratio, 50 of 50 equal) fails on the current rule (48 of 50
differ).
