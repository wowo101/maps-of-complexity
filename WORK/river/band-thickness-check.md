# Band thickness in the river's two readings

**Resolved: the halo is uptake, as high as the band in shape and shade, and the core is the share of
new core work of note, min(1, (T/U) / 0.25) of the halo** (`RIVER.core` in `src/lib/river/config.ts`;
Wolfgang, 2026-10-18, linear since 2026-10-22; `uptake-generativity-consistency.md`, “Done”), **and the
layout is solved on uptake too**, so no gap is sized for a halo any more. What follows is the check that led there; its
measurements describe the drawing before the change.

**Answer (2026-10-18, branch `data-followups`): in core and halo the halo is not uptake. It is as
high as the larger of uptake and generativity, each on its own S-curve; shape and shade is as high
as uptake alone.** Where a programme's generativity stands higher among the 40 than its uptake
does, the halo is thicker than the shade band by exactly that margin. Mind & Cognition is not
singled out by any code: it is where generativity outranks uptake most and longest, together with
the young Social & Relational Complexity programmes. No band is ever thinner in core and halo.

This is the design as recorded – the spec and `WORK/river/README.md` both say the halo goes up to
the larger of the two – but the page's two descriptions of the reading are false: the method page
says “a pale halo shows uptake”, and the empty panel's key says “the pale halo is uptake”.

## Where the difference comes from

`src/lib/river/heights.ts`:

```ts
83  const core = (p: Paradigm, t: number) => Math.max(envelope(p, t, hUptake), envelope(p, t, hGen));
84  const lensH = lens === "shade" ? (p: Paradigm, t: number) => envelope(p, t, hUptake) : core;
```

`render.ts:111` draws every band's half-height from `lensH` (`half`, then `halfD` for the outline),
so shade gets the uptake envelope and halo gets `core`, the maximum of the uptake and generativity
envelopes. `hUptake` and `hGen` (lines 62–63) each pass through their own S-curve (`sCurve`, lines
56–61): a logistic on log10 of the index, centred on the median programme's peak of *that* index
and scaled so the largest peak of that index is 10 units. So the maximum compares a programme's
standing in uptake with its standing in generativity, not two quantities in one unit.

The reason for the maximum is the core: `render.ts:121` sizes it from generativity alone (0.8 of
the band's generative peak, times G over its peak to the power 1.5), and `render.ts:348` clips it
to 0.85 of the halo. With an uptake-only halo, a programme whose generativity outranks its uptake
would have its core clipped flat against the halo, and the core would stop showing generativity.

Secondary effects, both small: strands are capped at their source band's drawn height
(`strandPxRaw` in `strands.ts`, `k * h(s.r.source, s.split)` with the reading's heights), so strands
leaving a thin shade band can be narrower than in the halo; and founded fronts and founders' stacks
(`halfD`) make the drawn ratio differ from the envelope ratio in 6 of the 139 sampled points (by
under 0.2).

The layout is solved on `core` in both readings (`render.ts`, `makeHeights(…, "core")` for the
strands, and the pinned solve), so in shape and shade the affected bands sit in gaps sized for their
halo.

## Hypotheses, in the order tested

1. **The halo is drawn to something other than uptake** (most likely, one read of `heights.ts`):
   confirmed – `max(uptake, generativity)`.
2. Shape and shade sizes by something other than uptake: falsified, it is `envelope(hUptake)`.
3. A different scale or normalisation per reading: falsified, both readings use the same `k`
   (`PINNED_RIVER.k` = 6.44 px per unit) and the same S-curves; the difference is which curve.
4. A floor or cap: the 1.5-unit floor (`RIVER.floor`, `heights.ts:75`) applies to both, but it
   matters here – the young Mind & Cognition bands sit at it in shape and shade (9.7 px), so their
   uptake is below what the band shows even there.
5. Packing or gap constraints squeezing bands in one reading: falsified, one pinned layout, and
   every drawn ratio is at least 1.00.
6. A per-category effect: none in the code; the category pattern below follows from the data.

## Measurements

Drawn thickness from `renderRiver(lens).debug.bandAt(id).half(t)`, twice the half-height, in px,
on the current tree; cross-checked against the vertical extent of the band polygons in
`dist/river/shade.svg` and `halo.svg` (built 2026-10-18 00:59): Diverse Intelligence 2020 10.0
against 30.9 px (×3.09), Active Inference 2010 9.8 against 32.4 (×3.30), Predictive Processing
2020 24.2 against 38.6 (×1.60), Network Science and Cybernetics ×1.00. `sU` and `sG` are the
S-curved units before the envelope (shade's uptake height includes the floor).

The largest gaps among 139 points (each programme at 1960, 1980, 1995, 2010 and 2020 where drawn):

| programme | category | year | I | G | sU | sG | shade px | halo px | ratio |
|---|---|---|---|---|---|---|---|---|---|
| Active Inference | Mind & Cognition | 2010 | 0.078 | 1.235 | 1.50 | 5.35 | 9.7 | 32.7 | 3.38 |
| Diverse Intelligence | Mind & Cognition | 2020 | 0.057 | 1.003 | 1.50 | 4.81 | 9.4 | 29.1 | 3.10 |
| Bayesian Brain | Mind & Cognition | 2010 | 0.189 | 0.766 | 1.50 | 4.13 | 9.7 | 26.6 | 2.75 |
| Complexity & Organisation | Social & Relational | 1995 | 0.135 | 0.864 | 1.47 | 4.43 | 8.0 | 22.0 | 2.75 |
| Dynamic Systems Approach to Development | Mind & Cognition | 1995 | 0.313 | 1.290 | 2.19 | 5.47 | 14.1 | 35.2 | 2.49 |
| Predictive Processing | Mind & Cognition | 2010 | 0.160 | 0.650 | 1.50 | 3.73 | 9.7 | 24.0 | 2.49 |
| General & Critical Complexity | Social & Relational | 1995 | 0.055 | 0.562 | 1.50 | 3.40 | 9.7 | 21.9 | 2.26 |
| Cynefin & Anthro-complexity | Social & Relational | 2010 | 0.056 | 0.549 | 1.50 | 3.34 | 9.7 | 21.5 | 2.23 |
| Complexity Sociology | Social & Relational | 2010 | 0.056 | 0.528 | 1.50 | 3.26 | 9.7 | 21.0 | 2.17 |
| Gaia Theory | Living & Earth | 1980 | 0.113 | 0.524 | 1.50 | 3.24 | 9.7 | 20.9 | 2.16 |
| Complexity Economics | Complex Systems | 1995 | 0.363 | 0.891 | 2.45 | 4.51 | 15.8 | 29.0 | 1.84 |
| Predictive Processing | Mind & Cognition | 2020 | 0.623 | 1.395 | 3.57 | 5.67 | 23.0 | 36.5 | 1.59 |
| Autopoiesis & Enactivism | Mind & Cognition | 2020 | 0.875 | 0.231 | 4.4 | 1.8 | 28.3 | 28.3 | 1.00 |

In every point where the halo is more than 20 % thicker, G's S-curved value exceeds I's; there is
no point where the halo is thinner. 39 of the 139 points are more than 5 % thicker in the halo.

Over each programme's whole life (thickness summed every quarter year from its start), halo area
over shade area:

| category | mean | median | programmes |
|---|---|---|---|
| Mind & Cognition | 1.87 | 1.79 | Diverse Intelligence 2.97, Bayesian Brain 2.09, Active Inference 1.82, Predictive Processing 1.76, Dynamic Systems 1.56, Autopoiesis & Enactivism 1.03 |
| Social & Relational Complexity | 1.42 | 1.39 | General & Critical Complexity 1.77, Cynefin 1.73, Complexity Sociology 1.69, Complexity & Organisation 1.39, the other three 1.06–1.17 |
| Living & Earth Systems | 1.10 | 1.10 | |
| Complex Systems | 1.08 | 1.04 | Complexity Economics 1.32 |
| Dynamics & Self-Organisation | 1.07 | 1.05 | |
| Computational Modelling | 1.06 | 1.06 | |
| Cybernetics & Systems | 1.05 | 1.01 | Second-order Cybernetics 1.24 |

Across the 40, the area ratio correlates with the start year (r = 0.59) and against the mean shade
thickness (r = −0.58): young, thin programmes are affected most. So it is a general effect that
shows most in Mind & Cognition, whose four post-1995 programmes are the thinnest in uptake (at the
floor) while ranking high in generativity. Autopoiesis & Enactivism is barely affected (1.03 over
its life, 1.00 in 2020, 1.29 in 1980); Dynamic Systems Approach to Development differs mainly in
its generative years (×2.49 in 1995, ×1.00 in 2020).

Why generativity outranks uptake for these programmes is a question for the indices, not the
drawing: I is a share of the home fields' literature (plus canon uptake and books), G a share of
their top-decile new work, each normalised on its own S-curve; I did not check whether large home
fields (neuroscience, cognitive science) depress I relative to G.

## What the page says

- **Method page** (`src/pages/method.astro:477`): “In core and halo, a pale halo shows uptake and a
  solid core inside it generativity”. False wherever G's curve exceeds I's – 39 of 139 sampled points,
  most of the lives of the four young Mind & Cognition programmes.
- **River empty-panel key** (`src/lib/view/registry.ts:58`): “Core and halo: the pale halo is uptake,
  the solid core generativity.” False in the same places.
- The shape and shade key (`registry.ts:57`, “larger means more uptake”) and the method page's shape
  and shade sentence are true, with the floor's caveat already given (“every band stays thick enough
  to carry its name”).
- The design record (`WORK/river/README.md:29`) and the spec
  (`docs/river-design.md`) state the maximum correctly.

## Options for a fix (none implemented)

1. **Keep the geometry, correct the words.** The method page and the key say the halo reaches the
   larger of uptake and generativity, so it always holds the core. Cheapest and honest; the cost is
   that halo thickness no longer reads as one measure, and the two readings keep disagreeing about
   the same programmes' size, which is what prompted the question.
2. **Halo as uptake alone, core allowed to exceed it.** `lensH` becomes the uptake envelope in both
   readings; the core drops its 0.85 clip (`render.ts:348`) and may overflow the halo. The halo then
   means what the page says and both readings have the same band size; the layout still holds, as it
   is solved on the maximum. The cost: a core wider than its halo breaks the nesting the reading's
   name promises, the overflowing core needs its own gap and label handling (labels and works are
   placed against `halfD`), and the audit's checks need re-running.
3. **Halo as uptake alone, core kept inside it.** As 2 but keeping the clip: simplest code change, but
   for the young Mind & Cognition programmes the core is clipped flat to 85 % of a floor-thin band,
   so the reading loses exactly the generativity signal that sets them apart.
4. **One scale for both indices.** Put I and G on a common S-curve (or a common normalisation), so the
   maximum compares like with like. A measurement decision that changes every band and the solve
   (`pnpm river-solve`); it would shrink, not remove, the gap where G truly exceeds I.
5. **Draw the excess separately.** Keep the band at uptake and mark generativity beyond it (a fainter
   outer fringe, or a dashed edge), so the halo is uptake and the excess is visibly something else.
   More design work, and a third encoding in a reading meant to have two.
