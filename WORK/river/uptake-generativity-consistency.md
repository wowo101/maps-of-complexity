# Uptake and generativity across the views: what is drawn, and what “generativity exceeds uptake” can mean

**Status: done – a band is uptake in both readings, and the core in core and halo is min(1, (T/U) / 0.25) of
the halo (`RIVER.core` in `src/lib/river/config.ts`; Wolfgang, 2026-10-18, made linear on 2026-10-22 so the
programmes' differences show in full; “Done” at the end records the square-root form of 2026-10-18, √min(1, T/U),
and its tests, which now check the linear share). The artefact years where `T > U` are down
from 14 to 2 since the early-decade fix of the same day.** Sections 1–5 are the investigation
and describe the drawing and wording before the change; measured on `src/data/importance.json` and
`WORK/importance/composite/index.json` as they stood (scripts were throwaway, deleted afterwards).

## Answers

1. **No view draws generativity and uptake as amounts in one unit except the Lifecycles works scale, and
   there generativity can never exceed uptake.** That scale draws `T` (core top-decile works) and `U` (all
   matched works), both per million works of the home fields; `T` is a subset of `U`, so it stays below –
   at most 30 % of `U` (Predictive Processing), 10 % at the median peak. The 15 programme-years where
   `T > U` are artefacts: a decade judged in full with every match off-topic sets `U` to zero, while top
   works fall back to the era's core share (Resilience Thinking 1984–92, Commons 1974–76, Cybernetics 1944,
   Chaos Theory 1972, Second-order Cybernetics 1975).
2. **Everywhere else uptake and generativity are each measured against a reference of their own**, and
   “generativity above uptake” means a different thing in each view:
   - *River, core and halo* (the halo is thicker than in shape and shade): the programme stands **further
     above the median programme on G than on I**. The two S-curves are centred on the median programme's
     peak, and those medians happen to be equal (1.277 for I, 1.274 for G), so in 1393 of 1409 programme-years
     the halo exceeds the uptake band exactly where `G > I` in the composite's units, where 1 is “an
     average programme-year” of each mix. That is the comparison the generativity check
     (`WORK/small-multiples/generativity-check.md`) judged meaningless and took out of the Lifecycles view;
     the river still draws it. For 28 of the 40 programmes more than half of G at its peak is the canon's
     publication years, a term of about the same size whatever the programme's literature, so for small
     programmes the excess is mostly the length of the curated canon (Cynefin: 99 % of G at its peak).
   - *Lifecycles, relative to peak*: generativity is at a **larger share of its own peak** than uptake is of
     its own. A statement about timing (generativity rises first and falls first), never about size.
     It occurs in 662 of 1409 programme-years.
   - *Shape and shade*: it cannot occur; size is uptake alone, generativity is the shade, relative to the
     programme's own peak.
   - *Network*: it cannot occur; a sphere is sized by stated significance, which follows the rank of peak
     uptake (Spearman 0.88 with max I, 0.49 with max G).
3. **No measured quantity puts new work of note and use in one unit in a way that lets new work exceed
   use.** Every same-unit pair has new work as a subset or a small fraction of use: core top-decile works
   are at most 30 % of all works on a programme (`T/U`); against the works citing its canon, the same count,
   they are 0.3–12 % over 1990–2024 (median 1.8 %). “More new work than use” is false for every programme
   in every year that can be measured, and the S-curved comparison that makes it look true has no unit.
   What the data do support, in one unit, is the **generative share** of a programme's literature, `T/U`:
   of the works on it in a year, how many are new core work among the most cited. It is ≤ 1 by
   construction, varies between programmes (1–30 % at the peak) and over a life (Chaos Theory 34 % in 1980,
   5 % from 2005), and it is the one honest sense of “generativity relative to uptake”.
4. **Two descriptions are false and three misleading** (table below): the method page's and the key's “the
   halo is uptake”; the key's “darker more generative (how much new work of note it produces)”, which is
   relative to the programme's own peak; the Lifecycles key's generativity, which leaves out the canon
   years; and the method page's “colour is strongest at a programme's own peak”, which holds only in shape
   and shade.
5. **Recommendation: one meaning for band size in both readings – uptake – and generativity always as a
   ratio inside the band, never as a rival size.** Wolfgang's (a) and (b) both fail his own condition:
   in the unit where the comparison is real, the core could never outgrow the halo; in the units where it
   can, the outgrowing measures standing among programmes, mostly the canon list for small ones. For core
   and halo, draw the halo as uptake and the core as the generative share, `√(T/U)` of the halo's height
   – the same square root as the Lifecycles works scale, so a band's core/halo ratio in a year equals
   the ratio of that panel's two lines at that year. Details, costs and the alternative in section 5.

## 1. What each view draws

### The measured series (`WORK/importance/composite/composite.py`)

Per programme and year, with `ex(y)` the works per year in its home fields (its field mix by era times the
fields' sizes), `pr(y)` its precision (an early decade's own judgement where there is one, else the era's)
times the abstract-drift factor `d(y)` (each programme's own abstract coverage, on the matches outside titles;
`WORK/importance/drift/own-coverage.md`), and `tc(y)` the core share of its top-decile works (the early
decade's, else interpolated between era midpoints, case studies at half weight). `S_h` is a triangular
kernel over ±h years; every value after 2024 is null.

| series | definition | unit |
|---|---|---|
| `U` | `S_4[ P_all·pr / ex · 1e6 ]` | matched works per million works of the home fields |
| `T` | `S_4[ P_top10·tc·d / ex · 1e6 ]` | core top-decile works, same unit |
| `P` | `S_2[ (max(P_all·pr, journal) + 9·P_top10·pr) / ex · 1e6 ]` | quality-weighted works (top decile counts ten times), same denominator |
| `C` | `S_2[ canon-citing works (one work capped at 25 %) / all works(y) · 1e6 / (refs(y)/refs(1990)) ]` | citing works per million of all works, per reference-list length |
| `B` | `S_2[ Ngram frequency of the programme's phrases · 1e6 ]` | per million words |
| `E` | Gaussian pulses (σ 2 years): constitutive events 3, other 1, foundings by kind | – |
| `N` | institutional stock: full for 15 years, then half-life 10 | – |
| `Gt` | `S_2[ P_top10·tc·d / ex · 1e6 ]` (`T` before its ±4 smoothing) | as `T` |
| `Gc` | `Σ_{canon works c ≥ start, y ≥ c} exp(−(y−c)²/18)` | canon works, about one in its year |

**Common scale:** each of `P, C, B, E, N, Gt, Gc` is divided by its mean over the programme-years
1970–2015 where it is positive (`P` 3264, `C` 54.9, `B` 0.130, `E` 0.813, `N` 5.84, `Gt` 112.5, `Gc` 1.162);
written `X̂`. `U` and `T` stay in their own unit.

- **Uptake** `I = S_4[ (Σ_k w_k r_k(y) X̂_k / Σ_k w_k r_k(y)) · (1 + 0.5·(1 − e^{−(Ê + r_N(y)·N̂)/2})) ]`, over
  `k ∈ {P 0.35, C 0.30, B 0.15}` with reliabilities `r_k(y)` (P and C 0.3 before 1955 rising to 1 by 1985;
  B 0 after 2022; N 1 to 1985, 0 from 1995).
- **Generativity** `G = S_4[ 0.7·Ĝt + 0.3·Ĝc ]`; `genRel = G / max G`.

So 1 on `I` is an average programme-year's uptake mix, 1 on `G` an average programme-year's generativity
mix: two different references. The median programme's peak is 1.28 on both.

### Each view, each reading

**River, both readings** (`src/lib/river/heights.ts`, `render.ts`, `config.ts`). An S-curve per index,
logistic in decades from the median programme's peak:

`s_X(v) = 10 · L(log10(v/m_X)/0.45) / L(log10(M_X/m_X)/0.45)`, `L(u) = 1/(1+e^{−u})`,

with `m_X` the median peak (the 21st of 40 ascending) and `M_X` the largest: `m_I` 1.277, `M_I` 19.85
(Operations Research); `m_G` 1.274, `M_G` 15.93 (Phase Transitions). The largest peak draws 10 units, the
median about 5.4; a tenfold change near the median adds about 6 units. Peaks of I span 303× and draw
6.7× (with the floor); peaks of G span 25× and draw 2.7×.

`env(h)(t)`: 0 before the start; a thread (0.3–0.6 units) before emergence; opening over 5 years (a quarter
ellipse, or an S-curve from the thread); `max(1.5, h)` from emergence to the end, the end extended while I
or G is at 15 % of its maximum or more; tapered over 8 years after. Drawn half-heights are
`k·env/2` with `k` = 6.44 px per unit (`pinned.json`), widened to half the founders' stack at the start.

| reading | band height | inside the band | colour |
|---|---|---|---|
| shape and shade | `k · env(s_I(I))` | – | category colour mixed at `(0.15 + 0.85·genRel^1.5) · tailFade`, opacity 0.92 |
| core and halo | `k · max(env(s_I(I)), env(s_G(G)))` (the halo) | core height `min(0.85·halo, 0.8·k·s_G(G_max)·(G/G_max)^1.5 · smooth((t−start)/5) · tailFade)` | halo the category colour at 0.4; core solid |

- The core's width is the S-curved generative **peak** (standing among the 40 at its best) times
  generativity relative to its **own** peak to the power 1.5; it is not `s_G(G(t))`. At the peak the
  core is 0.8 of `s_G(G_max)` and the halo at least `s_G(G_max)`, so the 0.85 clip hardly binds today.
- The layout is solved on the halo heights (`core`) in both readings.
- Strands: `w = 0.2·(0.2 + 0.8·widthWeight(strength)) · max_t halo(source)`, drawn
  `clamp(1.2, (2 + 0.5·k·w)·(0.6 for an application), k·h_reading(source, split))` px, founders scaled to
  fit the first eight years. So even in shape and shade a strand's width carries its source's halo peak, a
  few px at most.

**Lifecycles** (`src/lib/lifecycles.ts`), values up to 2024:

| scale | solid | dashed | axis |
|---|---|---|---|
| Relative to peak | `I / max I` | `G / max G` | linear, 0–1 per line |
| Works per million in its fields | `√(U / top)` | `√(T / top)` | `top = max(max U, max T)`, square root, ticks at the top and a quarter of the height (a sixteenth of `top`) |

**Network** (`src/lib/view/layout3d.ts`): a programme's radius is
`9 + 15 · (√sig − √sig_min) / (√sig_max − √sig_min)` px (`scaleSqrt`, `radiusRange` [9, 24]), `sig` the
record's `peak_significance` (6.5–9.5), set from the rank of max I where record and rank disagreed by 0.8
or more. Disciplines are fixed (balloon 110, core 2.5); influences are wide by `widthWeight(strength)`;
people by the rank of their number of affiliations, 2.5–10. Nothing in it reads I or G.

The reading panel (`details.ts`) prints no measured number. The river's work marks and the Lifecycles
panels are of fixed size.

## 2. Where “generativity greater than uptake” occurs, and what it means

Over the 1409 programme-years from each programme's emergence to its end (or 2024):

| view, reading | occurs | in how many | what it says |
|---|---|---|---|
| River, shape and shade | never | 0 | size is uptake only |
| River, core and halo: halo thicker than the uptake band | yes | 618 (37 programmes; 541 above 5 %) | `s_G(G) > s_I(I)`: G is more decades above (or fewer below) the median programme's peak than I is. Because the medians coincide, this is `G > I` in average-programme-year units (agreement 1393 of 1409) |
| River, core and halo: core wider than the halo | never | 0 | the core is clipped to 0.85 of the halo, which already holds `s_G(G)` |
| Lifecycles, relative to peak: dashed above solid | yes | 662 | `G/G_max > I/I_max`: generativity is at a larger share of its own peak. Timing, not size |
| Lifecycles, works per million: dashed above solid | only artefacts | 15 programme-years, all before 1993 | `T > U` is impossible for real data: `T` counts a subset of `U`; the 15 are decades where the off-topic judgement zeroes `U` while top works take the era's core share |
| Network | never | – | sized by significance (uptake rank) |

Which programmes the river's halo excess picks out (years with `s_G > s_I`, of their alive years):
Bayesian Brain 30/30, Cynefin 26/26, Dynamic Systems Approach 24/24, Active Inference 20/20, Diverse
Intelligence 10/10, General & Critical Complexity 33/34, Complexity Economics 36/37, Predictive Processing
24/25, Phase Transitions 43/56, Complexity & Organisation 18/20; Operations Research 4/52 at the other end.
For the smallest ones the excess is the canon term: at their peaks Cynefin's G is 99 % canon years,
Complexity Sociology's 99 %, Bayesian Brain's 88 % (generativity check, section 2). With G as `Gt` alone
on its own S-curve, Cynefin, Complexity Sociology, Diverse Intelligence, General & Critical Complexity
and Gaia drop out of the list; Bayesian Brain, Active Inference, Predictive Processing, the Dynamic
Systems Approach and Complexity Economics stay – they genuinely have a high core top-decile share of
their works (22–30 % at the maxima against a median of 10 %).

## 3. Is there a unit in which new work of note and use can be compared?

| pair, one unit | can new work exceed use? | measured |
|---|---|---|
| `T` against `U`, works per million of the home fields | no, by construction (`T ⊂ U`, `tc ≤ 1`) | `max T / max U` 0.010–0.296, median 0.101 |
| core top-decile works against works citing the canon, works per year | in principle, in practice never | summed 1990–2024: 0.003 (Complexity Sociology) to 0.117 (Phase Transitions), median 0.018 |
| all top-decile works (core or not) against all works | no, by construction | – |
| `G` against `I` | no common unit: each is a mix divided by its own average | “G > I” in 660 programme-years, an artefact of the references |

So the statement Wolfgang wants – the amount of new work actually exceeds how much the wider literature
uses and writes about the programme – is false wherever it can be measured, and the views that show it true
show it only because each line is measured against a different reference. It is not a matter of finding a
better unit: new work of note is a small subset of the literature on a programme, and the literature that
uses it is larger still.

The comparisons the data do support:

1. **Generative share** `T/U(t)`: the share of a programme's literature in a year that is new core work
   among the most cited of its field. One unit, ≤ 1, meaningful across programmes and over time
   (Predictive Processing 0.32–0.36 in 2005–15, Active Inference 0.40 in 2005, Network Science 0.18 in 2005
   falling to 0.06, Cybernetics 0.06 in 1960 falling to 0.01, System Dynamics 0.01–0.06 throughout).
   Against the median programme (about 0.10 at the maxima) it says “unusually generative for its size”.
   It carries no canon term and no citations, books or events.
2. **Timing**: `G/G_max` against `I/I_max`, as the relative scale and the shade draw it: whether
   generativity leads or trails uptake in a programme's life, and how much uptake outlasts it.
3. **Standing**: a programme's rank (or decades from the median) on G against its rank on I. Real, but a
   statement about the 40 programmes, not about amounts, and for small programmes dominated by the canon
   term until that term is scaled by size (the generativity check's option 4).

## 4. What the reader is told, against what is drawn

| where | text | drawn | verdict and correction |
|---|---|---|---|
| method page, River (`method.astro` ~477) | “In core and halo, a pale halo shows uptake and a solid core inside it generativity” | halo = larger of the uptake and generativity S-curves | **false** in 618 of 1409 programme-years. Correct to the drawing as it stands (“a pale halo as high as the larger of uptake and generativity, each against the median programme”), or change the drawing (section 5) |
| river key (`registry.ts:58`) | “Core and halo: the pale halo is uptake, the solid core generativity.” | as above | **false**, same correction |
| river key (`registry.ts:57`) | “larger means more uptake (…), darker more generative (how much new work of note it produces)” | size: uptake, on the S-curve (true, ordinal); shade: `genRel^1.5`, relative to the programme's own peak | **misleading**: darkness is not an amount. “darker nearer its own generative peak” |
| method page, River | “a band is as high as the programme's uptake” | `s_I(I)`, log-logistic, floor 1.5 | true, with the next sentence's “level off” caveat; a band twice as high is not twice the uptake (Operations Research has 15× the median uptake at 1.9× the height). Worth saying “grows with” |
| method page, River (~482) | “Colour is strongest at a programme's own peak, so a small programme at its peak looks as vigorous as a large one.” | true in shape and shade; in core and halo the halo is a constant 0.4 and the core solid | **misleading** as placed: say “In shape and shade, colour …” |
| method page, River | “a programme that is still used but no longer productive keeps its halo while its core thins” | core `∝ (G/G_max)^1.5`, halo ≥ uptake | true |
| Lifecycles key, generativity (`registry.ts:98`) | “how much new work of note the programme produces – its own work among the most cited in its field” | G = 0.7 top-decile core work + 0.3 canon years; canon years over half of G's peak for 28 of 40 | **misleading**: add “and when its key works appeared”, as the method page says |
| Lifecycles key, uptake (`registry.ts:97`) | “its name, its founding works and books about it” | P, C, B, raised by events and institutions by at most half | true in substance (events omitted, a raise not a source) |
| Lifecycles keys, works scale | “all works on it” / “its top works” | `U` (net of false matches), `T` (core top decile only) | “its top works” should say “its core top works”: applications among the most cited are not in `T` |
| method page, Lifecycles | relative scale “shows … whether its uptake outlasted its generativity – but not its size” | `I/I_max`, `G/G_max` | true |
| method page, Lifecycles | works scale: the two lines “share one axis”, top core works peak at a tenth of all works, drawn at about a third of the height | median `max T/max U` 0.101, √ 0.318 | true |
| method page, measurement | “For 28 of the 40 programmes, the canon years give more than half of generativity at its highest value.” | 28 of 40 | true (the generativity check's 27 is the earlier data) |
| method page, measurement | “System dynamics kept more than half of its peak uptake in 2024, but only a tenth of its peak generativity.” | 0.575 and 0.104 | true |
| method page, measurement | “Every programme has 8 to 17 canon works from its own years” | 8–17 | true |
| method page, “Shares within the field” (`method.astro:373`) | describes `I_share`, `G_share` | no view or download carries them | **stale** (already L8 in the composite README): delete the entry |
| method page, Network; network key | “sized by its significance”, “larger means more significant at its peak” | radius from `peak_significance`, which follows the rank of max I | true; note that “peak” elsewhere means the generative peak, while significance follows peak uptake |
| Lifecycles intro (`registry.ts`) | “The solid line is its uptake, the dashed line its generativity.” | on the works scale, `U` and `T` | acceptable, since the keys add the works scale |

## 5. Recommendations

The one meaning to state everywhere: **a band's size, a sphere's size and the solid line are uptake;
generativity is always shown as a ratio – to the programme's own peak (shade, relative scale, the dating of
the lifecycle) or to its own literature (the generative share) – never as a size competing with uptake.**

### Wolfgang's options against section 3

- **(a) Core as generativity, halo as uptake, the core outgrowing the halo where generativity exceeds
  uptake.** In the one unit where the comparison is real (`T` and `U`), the core never outgrows the halo,
  and at a median programme's peak it is a tenth of it. In the units where it can outgrow (the S-curved
  indices), it would outgrow in about 600 programme-years, but that would say “further above the median
  programme on G than on I”, chiefly the canon list for Cynefin, Complexity Sociology and their like. Even
  the current core formula would overflow an uptake-only halo in 189 programme-years. Not recommended: it
  draws as an amount what is not one.
- **(b) Shape and shade sized by the larger of the two, generativity staying shade.** The band would then
  mean uptake or generativity, whichever ranks higher, which is exactly today's halo and its problem, now
  in the default reading; and the shade, relative to the own peak, would sit on a size that is partly
  generativity. Not recommended.

### Recommended: uptake as the band in both readings, the core as the generative share

- **Shape and shade: unchanged** (uptake height, shade by `genRel^1.5`); reword the key's “darker more
  generative” to “darker nearer its own generative peak”.
- **Core and halo: halo = `env(s_I(I))`** (the same band as shape and shade, so both readings agree on
  every programme's size), **core = halo × √min(1, T/U)**, smoothed and from emergence on. The core then
  reads “how much of the work on it is new core work of note”: always inside the halo by construction,
  wide for Predictive Processing and Active Inference (about 0.6 of the band in 2005–15), thin for System
  Dynamics (0.1–0.25), and narrowing as a programme turns into applications (Chaos Theory 0.58 in 1980, 0.22
  from 2005). The square root is the Lifecycles works scale's, so at any year the core/halo ratio equals
  the ratio of that programme's two lines on the works scale. This reading then adds information the
  shade does not, instead of repeating the relative-to-peak shape.
  - Code: `heights.ts` (`lensH` the uptake envelope in both readings), `render.ts` (`coreHalf` from
    `U` and `T`, which `importance.json` already carries; the 0.85 clip becomes redundant at `T/U < 0.72`
    and can stay as a guard). The 15 artefact years where `T > U` need more than the `min(1, ·)`: they lie after
    emergence (Resilience Thinking 1984–92, 11–19 years after its 1973 seed; Commons 1974–76; Second-order
    Cybernetics 1975), where `U` is near zero and the share would draw a full core. Take the share over a
    window of summed counts, or only where `U` reaches a minimum, and fix the off-topic decades upstream
    (top works there should take the decade's judgement too).
  - Solve: none needed. `solveInputs` excludes `U` and `T`, and the pinned layout is solved on the larger
    heights, so thinner halos only widen gaps (the audit's 4 px minimum still holds). An optional
    `pnpm river-solve` on uptake heights would close the gaps left beside the Mind & Cognition and young
    Social & Relational bands; it would also change `core` and therefore the strands' widths. Re-run the
    river tests and `node scripts/river-gaps.mjs` either way.
  - Words: the method page's River paragraph and the core-and-halo key (“the pale halo is uptake, as in
    shape and shade; the solid core the share of its literature that is new core work of note”), the
    Lifecycles key's generativity (add the canon years) and “top works” (core top works), the
    colour sentence scoped to shape and shade, and the stale “Shares within the field”.
  - Cost: the core no longer shows the canon-driven generativity of small programmes, which is the point;
    `T/U` is noisy where `U` is a few works a year (Cynefin, Complexity Sociology), so the core of the
    smallest bands will wobble unless smoothed further or floored on a minimum count.

### Alternative, if the core should keep showing generativity's timing

Halo = uptake, core = halo × 0.85 · `genRel^1.5`. Consistent with everything else, but redundant with
shape and shade's shade, so the two readings would show the same thing two ways. Same code places and
wording changes as above, no solve.

### The minimum, if the geometry stays

Correct the two false sentences to describe the larger-of-two halo, and say what the comparison is
(“each against the median programme”). Honest, but it keeps on the page the comparison the Lifecycles view
dropped as meaningless, and keeps the two readings disagreeing about the same programmes' size.

### Upstream, separately

Whatever the river does, G's canon term is a fixed-size component (8–17 works per programme) that
dominates small programmes' generativity and so their dated lifecycles; scaling it by size or capping its
share is the generativity check's option 4, a method decision with a re-solve.

## Done (2026-10-18)

**Drawing** (`src/lib/river/heights.ts`, `render.ts`):

- The band is the uptake envelope in both readings (`heights.lens`); the halo is the same polygon as the
  shape-and-shade band, and the strands, bodies and windows are identical between the readings (checked: 0 of
  65 ribbons and 0 of 40 bodies differ).
- The core's half-width is the drawn halo's (`halfD`, founders' stack included) times `coreShare(p, t)`:
  `√min(1, T/U)` from `U` and `T` linearly interpolated at the year, the same values the Lifecycles works scale
  draws. No core where `U` and `T` are both 0 (System Dynamics 1956–65, Commons 1961–73, and the first year or two of
  Cybernetics, Operations Research, Assemblage Theory and Complexity Sociology); no programme-year after a start
  has `U` at 0 and `T` above it. Since the early-decade correction was limited to the years its sample judged
  (2026-10-18, `WORK/importance/early-fix/README.md`), two programme-years after a start have `T > U`, capped at
  the whole band as the min says (Cybernetics 1944, Resilience Thinking 1992), and the core fills or nearly fills
  the halo in Resilience Thinking 1991–93, Second-order Cybernetics 1974–75 and Cybernetics 1944. They are left
  visible rather than hidden by a river-only correction, so the river and the Lifecycles works scale agree year
  by year.
- No smoothing beyond the composite's: `U` and `T` are already `S_4`-smoothed, and the Lifecycles view draws
  them as they are. After the last measured year (2024) the share holds at 2024's, as the heights do. The core
  opens and tapers with the halo (the separate five-year opening and tail fade of the old core are gone, and
  so is the 0.85 clip, which the min makes redundant).
- `RIVER.core` (0.8) is retired; `RIVER.gamma` now only sets the shade in shape and shade.
- **The solve reads the drawn band** (`heights.band`, uptake; the larger-of envelope `core` is gone): the
  solve, the pin check, the strands' shares and the gap audit all size bands by it, and the kept order was
  re-solved once on it (2026-10-18, 255 CPU-s; scale 6.42 → 7.39 px per unit, bands 15 % thicker in the
  same frame; lane cost unchanged at 9252, since band heights do not enter the order). Its digest still
  leaves out `U` and `T`, and `tests/river/pinned.test.ts` checks that the band ignores them. The audit now
  counts a gap only where both bands are drawn: the first uptake solve showed a 1.9 px phantom past
  Operations Research's last solved centre.

**Tests**: `tests/river/bands.test.ts` (the halo equals the shape-and-shade band at 642 sampled points, every third year of every programme; the
core/halo ratio equals `√min(1, T/U)` there; the core never exceeds the halo, every quarter year), each shown
failing on the old drawing (the first two) or on a mutant without the min (the third);
`tests/river/pinned.test.ts` (the solve's heights ignore `U` and `T`). The halo's audit snapshot changed in one
figure, bands running up and down from 2 to 0, as in shape and shade.

**Words**, from the table in section 4: the method page's River paragraph (the band grows with uptake in both
readings; the shade relative to the programme's own generative peak; the core as the share of new core work,
with the artefact years named), “Shares within the field” deleted; the river key's two readings; the
Lifecycles key's generativity (the canon years: “and when its key works appeared”; “its core top works”);
`README.md`; `CLAUDE.md`'s river passage (and its `worksTop` claim, which said U's maximum where the code takes
the larger of U's and T's); `WORK/river/README.md`; the design spec; `band-thickness-check.md` marked resolved;
the composite README's L8. `scripts/verify-views.mjs` checks the river key and the method page's River
paragraph; both checks and the Lifecycles key check failed on the old build.

The Lifecycles readout and its “how” text say “core top works”, as the key does. **Left as it was**: the
network key's “significant at its peak” (true; it follows peak uptake).

