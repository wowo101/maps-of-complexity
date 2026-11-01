# Why the Complex Systems bands sit at the bottom of the river

**State: superseded. The river's pinned band order is the lane search's with the early-source weight
(lane cost 12 500 on that objective; Wolfgang, 2026-11-01; `early-sources/` compares it with the order
before).** This record keeps the investigation of 2026-10-18, on the 40 programmes of that day: it chose the
improved lane search's best order (lane cost 7852) over the hand-moved order (9252), which put Complex
Adaptive Systems, Complexity Science and Complexity Economics directly below Complexity Sociology and
Complexity & Organisation and above Chaos Theory (close to H1 below). That order, solved once on the data after
the early-decade fix (263 CPU-s), had no gap below 4 px (closest 5.1 px), every band labelled, 8 bands turning
back, 4 strands off angle and 35 short ribbons, in both readings. The comparison that led to the choice follows;
section 5 records the hand move that preceded it and the search; the investigation that led to them follows
from section 1. The comparison page and the order's files are not kept; the band orders the search found are in
`improved-lane-orders.json`.

## The two rivers compared (2026-10-18)

**A comparison page drew the river of the hand-moved order (lane cost 9252) above the river of
the improved search's best order (7852, seed 3 from the 2026-10-15 order), at one scale.** Both were
solved on the same data and code, on the uptake band the river draws, each by one `pnpm river-solve`
(255 and 254 CPU-s), the improved one with `--perm` and `--out`, on the data before the early-decade fix.

**What differs** (rank from the top, hand-moved → improved; 68 of 780 band pairs swap):

- **The Living bands gather.** Ecological Anthropology (9 → 15), Systems Ecology (20 → 16),
  Planetary Boundaries (28 → 17) and Resilience Thinking (22 → 18) run as one block directly below
  Cybernetics; in the hand-moved order they are spread over the upper half and the middle.
- **Operations Research** drops from beside Social Systems Theory (11) to above System Dynamics (19),
  below the Living block.
- **Evolutionary Game Theory** rises from the very bottom (40) to between General Systems Theory and
  Commons (23), and **Commons** leaves Resilience Thinking for Agent-Based Modelling (23 → 24, with
  five bands between it and Resilience Thinking).
- **Complexity & Organisation** moves from the Living bands (21) to between Complexity Sociology and
  Complex Adaptive Systems (32), so the Social programmes that draw on Complex Systems sit on top of
  the triple.
- **The Complex Systems triple** sits directly below Complexity Sociology and Complexity &
  Organisation (33–35) and directly above Chaos Theory, close to H1 rather than H3; General &
  Critical Complexity and Self-Organisation Theory are above it, not between.
- **The bottom** is Chaos Theory, Network Science, Phase Transitions, Self-Organised Criticality and,
  last, **Catastrophe Theory** (35 → 40).

**The audit** is close: both have no gap below 4 px (closest 5.2 px) and every band labelled; the
improved river has 8 bands turning back against 9 and 4 strands off angle against 5, but 35 short
ribbons against 31, the same in both readings. The lane cost is a proxy (section 3, “Caveat”): the
choice is by eye.



**Answer, 2026-10-18.** The bottom block is a local optimum of the lane-order search, frozen in by
the kept-order rule. It is not caused by any category term, and it is not the best order the
objective can find. The band order was last solved on 2026-10-15 (commit `212a8841`). Four
re-solves since have kept it, because `keptOrder` (`scripts/river/order.ts`) keeps the pinned order
while the programmes stay the same.

Scored by the solve's own lane-order objective on today's data, that order costs 9960. A fresh
anneal on the same data lands at 8230–9084 with each of five seeds. Every one of those fresh
orders puts Complex Adaptive Systems, Complexity Science and Complexity Economics below the
Computational Modelling bands and Complexity Sociology, and above Chaos Theory, Self-Organised
Criticality and Phase Transitions. On three seeds they sit directly below Complexity Sociology; on
the other two, Self-Organisation Theory with General & Critical Complexity (seed 1), or Complexity
& Organisation (seed 5), comes in between. That is the “between”
Wolfgang expects.

The current order cannot get there by itself, for two reasons:

- **The three programmes are tied together.** They are joined by two Evolution influences, which
  the objective charges 30 per point of strength for each band between parent and child.
- **The search moves one band at a time.** Moving any one of the three on its own costs +400 to
  +2800. Moving them as a block costs less than the current position once the block is past the
  Phase Transitions → Self-Organised Criticality pair, but the annealer never makes block moves.

The data support the premise. Programmes of the two categories send about the same weight into
Complex Systems:

- **Dynamics & Self-Organisation:** six influences, strength sum 36, five of them strands.
- **Computational Modelling:** seven influences, strength sum 40, five of them strands.

The support is uneven across the six programmes. It is strong for Complexity Science and
Complexity Economics and moderate for Complex Adaptive Systems. Network Science draws on
Dynamics only. Evolutionary Game Theory and Commons & Polycentric Governance have no link to
Dynamics at all. Commons is in fact not at the bottom: it sits mid-river beside Resilience
Thinking, the programme it feeds.

**Recommendation.** Move the three linked bands by hand within the kept order and re-solve the
positions once (`pnpm river-solve`, about five CPU-minutes). The option that matches the
observation exactly costs 140 less than the current order and changes 18 of 780 band pairs.
Separately, give the search a way past this kind of barrier before the next fresh solve, which the
map extension will force anyway.

## 1. How the order is decided now

`solveRiver` (`scripts/river/solve.ts`) works in three stages:

1. **The braid order.** It anneals a braid order per decade, which starts from the timeline's
   pinned lanes (`src/lib/layout/pinned.json`, flattened).
2. **The lane order.** It seeds a single lane order from each band's mean rank in that braid and
   anneals it (`laneOrder`: 60 000 steps, seed 3, temperature 30 → 0.02). Each step moves one band
   by ±1 to ±4 places.
3. **The positions.** It solves the centrelines as a quadratic programme for that fixed order.

The order is solved only when the programmes change or `--reorder` is given. Otherwise the
pinned `perm` is reused (`keptOrder`, Wolfgang 2026-10-15).

The kept order dates from `212a8841` (2026-10-15 21:48). The earlier pin `8b9f43c5` had a
different order, so `212a8841` was a fresh solve. The pins `47cdd9f4`, `2598d851`, `56e1bcc2` and
`ab7dce63` all carry it unchanged. Since then:

- Operations Research's start moved from 1950 to 1937.
- The measured indices changed.
- The timeline's lane grouping changed. Its flattened order, the braid's seed, is identical.

None of the river's influences changed in source, target, strength, type or year.

The lane-order objective is summed over the decades 1920–2020. In each decade it counts only the
bands alive in it, by rank:

| term | what it charges | weight |
|---|---|---|
| strand | each strand (strength ≥ 6), in the decade of its influence year: strength × bands between source and target | 1 |
| hub | each programme: out-degree (every river influence, weak ones too) × its distance from the weighted median of its “region” (its targets at 1, their targets at 0.5) | 3 |
| region | the region's spread beyond contiguous | 1 |
| kin | every river influence, weak ones too, in every decade both bands are alive: strength × bands between | 0.15 |
| Evolution | each Evolution pair, in the child's first decade and the next: strength × bands between | 30 |

Several things play no part in the order:

- **Category.** No term reads it. The colour blocks one sees are emergent: they come from the
  links and from the seed, the timeline's lanes, which come from its Families and communities
  layout.
- **Influence type**, apart from Evolution. Critiques count like any other influence.
- **Band sizes and vertical span.** These are not in the order at all. They enter only the
  position QP, which cannot change the order.

## 2. The premise against the data

These are the river's influences touching the six Complex Systems programmes, with how far apart
their bands sit. Only influences between programmes with a year are drawn; Game Theory, the
discipline behind Evolutionary Game Theory (strength 9) and Commons (strength 7), is not drawn.

“Bands between” counts the bands between source and target in the decade of the influence. The
fresh orders are explained in section 3.

| id | influence | s | type | year | px apart now | bands between: current / fresh-3 / fresh-2 |
|---|---|---|---|---|---|---|
| 5 | Chaos Theory → Complexity Science | 7 | Foundation | 1986 | 150 | 2 / 1 / 1 |
| 17 | Self-Organisation Theory → Complexity Science | 6 | Foundation | 1982 | 265 | 5 / 5 / 5 |
| 44 | Phase Transitions → Complexity Science | 6 | Foundation | 1972 | 57 | 1 / 2 / 2 |
| 56 | Self-Organised Criticality → Complexity Science | 6 | Synthesis | 1991 | 138 | 2 / 4 / 4 |
| 43 | Phase Transitions → Network Science | 6 | Application | 1999 | 180 | 3 / 0 / 0 |
| 160 | Self-Organisation Theory → Complexity Economics | 5 | Foundation | 1979 | 314 | 7 / 6 / 6 |
| 55 | Artificial Life → Complexity Science | 6 | Synthesis | 1991 | 431 | 9 / 3 / 3 |
| 157 | Cellular Automata → Complexity Science | 6 | Foundation | 1984 | 329 | 7 / 2 / 2 |
| 161 | Cellular Automata → Complex Adaptive Systems | 4 | Foundation | 1962 | 319 | 6 / 1 / 1 |
| 67 | Agent-Based Modelling → Complexity Economics | 7 | Application | 1994 | 423 | 9 / 3 / 3 |
| 150 | Agent-Based Modelling → Commons | 4 | Application | 2006 | 131 | 2 / 8 / 8 |
| 7 | Complex Adaptive Systems → Agent-Based Modelling | 7 | Application | 1991 | 321 | 6 / 0 / 0 |
| 62 | Evolutionary Game Theory → Agent-Based Modelling | 6 | Foundation | 1984 | 423 | 10 / 8 / 2 |
| 63 | Complex Adaptive Systems → Resilience Thinking | 7 | Application | 1998 | 518 | 11 / 7 / 13 |
| 151 | Commons → Resilience Thinking | 8 | Synthesis | 1996 | 23 | 0 / 14 / 20 |
| 131 | Complexity Science → General & Critical Complexity | 7 | Critique | 2005 | 250 | 5 / 8 / 8 |
| 141 | Complex Adaptive Systems → Complexity & Organisation | 8 | Application | 1995 | 515 | 12 / 8 / 7 |
| 147 | Complex Adaptive Systems → Cynefin | 6 | Foundation | 2002 | 337 | 8 / 2 / 2 |
| 136 | Complex Adaptive Systems → Complexity Sociology | 5 | Foundation | 2005 | 275 | 6 / 0 / 0 |
| 125 | Complexity Science → Assemblage Theory | 4 | Application | 2002 | 822 | 21 / 17 / 19 |
| 6, 66 | Complexity Science → Complex Adaptive Systems, → Complexity Economics | 8, 7 | Evolution | 1986, 1987 | 24, 26 | 0 / 0 / 0 |
| 8, 68 | Complexity Science → Network Science, Network Science → Complexity Economics | 6, 6 | Foundation, Application | 1998, 2009 | 79, 50 | 1–0 / 2–1 / 2–1 |

By the partner's category, leaving out links inside Complex Systems:

| partner category | influences | strength sum | strands | direction |
|---|---|---|---|---|
| Dynamics & Self-Organisation | 6 | 36 | 5 | all into Complex Systems |
| Computational Modelling | 7 | 40 | 5 | 5 in, 2 out |
| Social & Relational Complexity | 5 | 30 | 3 | all out of Complex Systems |
| Living & Earth Systems | 2 | 15 | 2 | all out |

So “draws from both” holds, at nearly equal weight. The weight falls unevenly across the six:

- **Complexity Science** is where Dynamics and Computational Modelling meet. It takes four
  Dynamics sources and two Computational Modelling sources.
- **Complexity Economics** draws on Agent-Based Modelling (7) and Self-Organisation Theory (5).
- **Complex Adaptive Systems** feeds Agent-Based Modelling (7) and draws on Cellular Automata (4).
- **Network Science** draws on Dynamics alone, through Phase Transitions.
- **Evolutionary Game Theory** and **Commons** connect only to Agent-Based Modelling, and Commons
  also to Resilience Thinking.

The constraint the premise leaves out is that the Dynamics programmes pull upwards too. They have
six influences into Social programmes:

- Self-Organisation Theory → General & Critical Complexity, Complexity Sociology, Complexity &
  Organisation and Assemblage Theory.
- Chaos Theory → Complexity & Organisation.

They also feed one Mind programme (Self-Organisation Theory → Dynamic Systems Approach, 8) and one
Living programme (Catastrophe Theory → Resilience Thinking).

Dynamics, Computational Modelling and Complex Systems all want to sit beside the Social band of
the river, and in one dimension one of them has to be furthest away. Self-Organisation Theory has
seven outgoing influences, so the hub term charges it 21 per rank it strays from its targets'
median. That is why it resists being pushed down.

## 3. The current layout, measured

The current order, top to bottom: Mind & Cognition (Predictive Processing … Diverse Intelligence),
Living, Social and Cybernetics bands, then:

> … Systems Ecology, Complexity & Organisation, Resilience Thinking, **Commons**, Artificial Life,
> Cellular Automata, Agent-Based Modelling, Cynefin, Planetary Boundaries, Complexity Sociology,
> Self-Organisation Theory, General & Critical Complexity, Catastrophe Theory, Chaos Theory,
> Self-Organised Criticality, Phase Transitions, **Complex Adaptive Systems, Complexity Science,
> Complexity Economics, Network Science, Evolutionary Game Theory**.

The order is the same in every decade, since it is one lane order for all time. In 2000 the
bottom five run from y = 1241 to 1409 px, and the Computational Modelling bands lie 350–600 px
above them.

On the objective it costs **9960**: strand 1801, hub 4563, region 1571, kin 2025, Evolution 0.
Strength × bands between, for the links of the six Complex Systems programmes:

| partner category | strength × bands between |
|---|---|
| Computational Modelling | 293 |
| Social | 293 |
| Dynamics | 115 |
| Living | 77 |

### Method

I scored orders with a copy of `laneOrder` from `scripts/river/solve.ts`. The copy is unchanged
except for a per-term and per-band breakdown, and an option to start from a given order. It ran
on today's data with the solve's own braid order (120 000 steps, seed 1, about 40 s), with no QP
and no change to the pin.

With the same seeds, `pnpm river-solve --reorder` runs the same code, so fresh seed 3 below is the
order it should produce. That is predicted by the replica, not observed from the solve. Each lane
anneal took about a minute of CPU, against about five minutes for the full solve.

### Fresh anneals and re-anneals

| run | cost | where Complex Systems lands |
|---|---|---|
| current (kept since 2026-10-15) | 9960 | the bottom five; Commons beside Resilience |
| fresh, seed 1 | 8977 | Complex Adaptive Systems, Complexity Science, Complexity Economics below Complexity Sociology, Self-Organisation Theory and General & Critical Complexity, and above Chaos Theory; Network Science between Chaos Theory and Phase Transitions; Commons and Evolutionary Game Theory at the bottom |
| fresh, seed 2 | 8230 | the same triple directly below Complexity Sociology; Evolutionary Game Theory up beside Self-Organisation Theory; Commons last |
| fresh, seed 3 (what `--reorder` would give) | 8938 | the triple directly below Complexity Sociology, otherwise as seed 1 |
| fresh, seed 4 | 9084 | the same triple, its order reversed; Chaos Theory, Self-Organised Criticality and Phase Transitions below; Network Science, Commons and Evolutionary Game Theory at the bottom |
| fresh, seed 5 | 8265 | the same triple below Complexity Sociology and Complexity & Organisation; Commons up between System Dynamics and Catastrophe Theory |
| re-annealed from the current order, seed 3 | 9525 | **stays at the bottom**: all five Complex Systems bands below Phase Transitions |
| re-annealed from H1 (below), seed 3 | 9159 | stays between Computational Modelling and Dynamics |

The re-anneal from the current order improves it elsewhere but cannot move the block. That makes
it a local optimum for this search.

### The barrier

The barrier is the Evolution charge. Here is each band moved alone, upwards from the current
order, as the change in cost:

| band | −1 | −2 | −3 | −4 |
|---|---|---|---|---|
| Complex Adaptive Systems | +844 | +708 | +1076 | +1495 |
| Complexity Science | +411 | +1641 | +1980 | +2828 |
| Complexity Economics | +626 | +672 | +1562 | +1472 |
| Network Science | +221 | +371 | +246 | +506 |
| Evolutionary Game Theory | +35 | +469 | +725 | +381 |

Most of each rise is the Evolution term, which goes from 0 to 210–3120. At the annealer's hottest
(30), a +400 move is accepted with probability about 10⁻⁶.

### The triple as a block

Moving the triple (Complex Adaptive Systems, Complexity Science, Complexity Economics) up as a
block, one band at a time, gives these changes against the current order:

| triple placed above | change |
|---|---|
| Phase Transitions | +1189 (it splits the Phase Transitions → Self-Organised Criticality Evolution pair) |
| Self-Organised Criticality | −532 |
| Chaos Theory | −636 |
| Catastrophe Theory | **−708** |
| General & Critical Complexity | −489 |
| Self-Organisation Theory | −140 |
| Complexity Sociology | −98 |
| Planetary Boundaries | +45 |
| Cynefin | +90 |
| Agent-Based Modelling | +471 |
| Cellular Automata | +2399 |

So the objective is nearly flat over the whole stretch between the Computational Modelling bands
and Catastrophe Theory, and the current position is worse than any of it. It is a real basin only
because of the +1189 step at its rim.

### Hand variants

“Bands at a new rank” counts the bands whose place in the order changes. The last four columns
give strength × bands between for the Complex Systems programmes' links, by the partner's
category.

| order | cost | pairs swapped (of 780) | bands at a new rank | Dynamics | Computational Modelling | Social | Living |
|---|---|---|---|---|---|---|---|
| current | 9960 | 0 | 0 | 115 | 293 | 293 | 77 |
| **H1**: triple between Complexity Sociology and Self-Organisation Theory | 9820 | 18 | 9 | 76 | 123 | 134 | 35 |
| H2: H1 with Network Science | 10037 | 24 | 10 | 136 | 123 | 141 | 35 |
| **H3**: triple between General & Critical Complexity and Catastrophe Theory | 9252 | 12 | 7 | 71 | 183 | 173 | 49 |
| A3: all five between General & Critical Complexity and Catastrophe Theory | 9391 | – | – | – | – | – | – |
| fresh seed 3 | 8938 | 53 | 20 | 103 | 135 | 200 | 161 |
| fresh seed 2 | 8230 | 88 | 30 | 103 | 99 | 200 | 251 |
| Evolution charge ramped, seed 3 (suggestion 3) | 7891 | 74 | 31 | 74 | 141 | 180 | 221 |

H1 brings every Complex Systems link closer, in all four categories, and moves nine bands. The
objective rates it only slightly better than the current order (−140). It shortens the Complex
Systems strands but pushes Self-Organisation Theory, Phase Transitions and Chaos Theory further
from their Social targets. Network Science is best left at the bottom, beside Phase Transitions,
its one Dynamics source.

### A side effect of a fresh solve

Every fresh order drops Commons from beside Resilience Thinking to the bottom, except seed 5's,
which lifts it to just above Catastrophe Theory. On seeds 2 and 3 this stretches 151 (Commons →
Resilience Thinking, strength 8) from 0 bands to 14–20. Putting Commons back beside Resilience
costs +436 (seed 3) and +652 (seed 2).

The objective prefers a long-lived band with few links at the edge, where it lies inside nobody
else's span. The kin and strand terms charge every link for every band between its two ends. The
same edge preference is why Evolutionary Game Theory, with one drawn link, ends up last in most
runs.

### Caveat

The lane cost is a proxy. The design record (`WORK/river/README.md`, “Block moves”) has a lower
cost (7167 against 7384) on an order Wolfgang liked less. A lower number here is a reason to look,
not a verdict.

### Not reproduced

I did not reproduce the 2026-10-15 solve on its own inputs. The braid's seed order is identical to
today's, so the difference lies in the inputs listed in section 1, Operations Research's start and
the indices, and in how the anneal responds to them.

## 4. Suggestions

1. **Move the triple by hand within the kept order (recommended now).**
   - **How:** edit `perm` in `src/lib/river/pinned.json`, then run `pnpm river-solve` once. It keeps
     the edited order and re-solves only the positions, in about five CPU-minutes.
   - **Choice of place:** H1 (Complex Adaptive Systems, Complexity Science, Complexity Economics
     between Complexity Sociology and Self-Organisation Theory) is the literal reading of
     Wolfgang's observation. H3 (the same triple between General & Critical Complexity and
     Catastrophe Theory) is the objective's preference within the stretch: it costs 568 less than
     H1 and leaves Self-Organisation Theory and General & Critical Complexity above the triple, so
     the triple sits inside the Dynamics bands.
   - **What stays:** both leave Network Science, Evolutionary Game Theory and Commons where they
     are, and move 7–9 bands, so readers keep their bearings.
   - **Afterwards:** the `tests/river/` audit snapshot changes, and a screenshot review of both
     readings follows.
2. **`pnpm river-solve --reorder` (one solve, about five CPU-minutes).**
   - **Gains:** this should give fresh seed 3 (8938). It puts the triple between Computational
     Modelling and Dynamics.
   - **Costs:** it reorders 20 bands (53 pairs) and parts Commons from Resilience Thinking.
   - **Timing:** the map extension (then planned) will add programmes and solve
     the order afresh anyway. A reorder now would be replaced within weeks.
   - **Not recommended on its own.**
3. **Let the search pass Evolution barriers before the next fresh solve.**
   - **The change:** ramp the Evolution charge over the anneal, from 0.02 of its weight to all of
     it over the first 60 % of the steps, so linked bands can pass each other while the search is
     hot and end adjacent. On seed 3 this reached 7891, the lowest cost seen. It also placed the
     triple between Computational Modelling and Dynamics, with all nine Evolution pairs adjacent
     again at the end.
   - **Also worth adding:** keep the best of several lane seeds. Each seed costs about one
     CPU-minute after one braid; the five seeds here spread from 8230 to 9084.
   - **Cost:** a few lines in `laneOrder`, a test, and a look at the result.
   - **Alternative:** move Evolution-joined bands as units. That is narrower than the general block
     moves the design record dropped.
   - **Recommended, folded into the extension's re-solve.** Check Commons by eye.
4. **Objective changes: none recommended for this observation.**
   - **Category term:** there is none, so there is nothing to allow; categories already
     interleave freely. A category-cohesion term would harden the blocks, the opposite of the wish.
   - **A sink term**, pulling a band towards the median of its sources (the mirror of the hub
     term), adds little to what the strand and kin terms already charge. With it, the anneal on
     seed 3 still put the triple between the two groups, and the base cost was worse (9548).
   - **Lowering the Evolution weight** would give up “every Evolution child beside its parent”,
     which the ramp keeps.
   - **If the Commons drop matters** after a fresh solve, the fix is in the objective: a charge for
     a strong influence's span in every decade both bands are alive, beyond the 0.15 kin weight.

Recommendation: suggestion 1 now, with H1 or H3 as Wolfgang prefers, using one solve. Suggestion 3
should go into the solve before the extension forces a fresh order.

## 5. Decisions and results, 2026-10-18

### The hand move (Wolfgang's decision 1)

- **The order.** In `perm` of `src/lib/river/pinned.json`, Complex Adaptive Systems, Complexity
  Science and Complexity Economics (ids 9, 7, 33) moved as a block from below Phase Transitions to
  between General & Critical Complexity (48) and Catastrophe Theory (24). No other band moved.
  `keptOrder` keeps this order on every re-solve while the programmes stay the same.
- **The cost**, scored by `pnpm exec tsx scripts/river-lanes.ts`, which scores an order on the
  solve's own objective without the QP:

  | order | total | strand | hub | region | kin | Evolution |
  |---|---|---|---|---|---|---|
  | before (2026-10-15) | 9960 | 1801 | 4563 | 1571 | 2025 | 0 |
  | after (H3) | 9252 | 1623 | 4320 | 1442 | 1867 | 0 |

  The scorer reproduces the report's figures: 9960 for the old pin and 8938 for a fresh legacy
  search on seed 3.
- **The re-solve.** One `pnpm river-solve` kept the order and re-solved the positions. It took
  255 s wall time and 254 CPU-s, with five QP passes of about 42 s each. The strands' split years
  came out identical to the old pin's, since the braid does not depend on the band order. No
  half-year had a drawn gap below 4 px. The QP stopped at its 40 000-iteration budget as before,
  with a primal residual of 0.085 px.
- **The audit snapshot** (`tests/river/`), accepted after looking at the river:
  - Both readings: Artificial Life and General & Critical Complexity no longer turn back.
  - Core and halo only: one more strand is off its angle (5) and one more band runs up and down (2).
  - Both readings still have no gaps and no unlabelled bands.
- **What it looks like** (screenshots of both readings in both themes, fitted and zoomed in):
  - The triple runs inside the Dynamics bands, with Self-Organisation Theory and General &
    Critical Complexity above it and Catastrophe Theory, Chaos Theory and Self-Organised
    Criticality below.
  - Complexity Science's early thread now leaves the river beside Catastrophe Theory, not below
    Phase Transitions.
  - Network Science and Evolutionary Game Theory stay at the bottom, and Commons stays beside
    Resilience Thinking.

### The improved search (Wolfgang's decision 2)

**Result: the improved search beats the hand-moved order by about 1360 on every start tried.** Its
best order (7852) was pinned from 2026-10-18 until the early-source order replaced it (top of this file).

**What changed.** `scripts/river/lanes.ts` now holds the lane objective and its search, taken out of
`solveRiver`. With the old settings (`--legacy`) it reproduces the old search to the bit: fresh
seed 3 gives 8938, and the re-anneal from the 2026-10-15 order on seed 3 gives 9525, both as in
section 3. `LANE_SEARCH` in `scripts/river/solve.ts`, which `--reorder` uses, adds three things:

- **Block moves.** A fifth of the steps move a block instead of one band. Half of those move a run
  of up to six bands past the run after it. The other half take a fragment, grown from a band
  through neighbours linked to it by a strand or an Evolution pair, and put it directly above or
  below one of its partners.
- **The ramp.** The Evolution charge starts at 0.02 of its weight and reaches all of it at 60 % of
  the steps, rising in 50 equal steps. The other terms do not ramp: none of them is steep enough to
  wall a band in (strand 1 and kin 0.15 per point per band, against Evolution's 30).
- **Seeds.** The search runs seeds 3–6 and keeps the lowest cost at full charge.

It is deterministic for given seeds. `tests/river/lanes.test.ts` covers four things:

- Block moves keep the set of bands.
- The ramp rises to full charge and holds there.
- A seed reproduces its run.
- A synthetic block that no single move can shift: the one-band search leaves it at 108, block
  moves bring it to 18. Disabling block moves makes this test fail.

**Measured** with `pnpm river-lanes --search`, without the QP, 60 000 steps a seed. Each line gives
the lane cost per seed.

| search | start | seed 3 | seed 4 | seed 5 | seed 6 | best |
|---|---|---|---|---|---|---|
| one band at a time (as before) | braid | 8938 | – | – | – | 8938 (section 3: 8230–9084 over seeds 1–5) |
| one band at a time (as before) | 2026-10-15 order | 9525 | – | – | – | 9525, the block stays at the bottom |
| ramp only | braid | 7891 | 8221 | 7891 | 7963 | 7891 |
| block moves only | braid | 8144 | 7934 | 7914 | 8272 | 7914 |
| block moves only | 2026-10-15 order | 7899 | – | – | – | 7899, the block escapes |
| **both (`LANE_SEARCH`)** | braid | 7916 | 7911 | 8350 | 7889 | **7889** |
| **both** | hand-moved order (H3) | 7889 | 7881 | 7859 | 8061 | **7859** |
| **both** | 2026-10-15 order | 7852 | – | – | – | **7852**, lowest seen |

The ramp and the block moves each get past the barrier on their own; together they spread least
over seeds. One seed in four still lands about 450 higher, which is why the search keeps the best
of four.

**Where the orders put the bands** (`improved-lane-orders.json`, top to bottom):

- **The triple.** All three orders put Complex Adaptive Systems, Complexity Science and Complexity
  Economics below Complexity Sociology, with at most one band between (Complexity &
  Organisation), and directly above Chaos Theory. That
  is the stretch between the Computational Modelling bands and Dynamics that Wolfgang described,
  close to H1.
- **Catastrophe Theory** drops to last or second last.
- **Commons** leaves Resilience Thinking. Started from the braid, it falls to second-from-last (20
  bands away). From either pinned order it moves up beside Agent-Based Modelling, 6 bands away.
- **Evolutionary Game Theory** joins it there from either pinned order. From the braid it stays
  last.

The caveat in section 3 holds: a lower lane cost is a reason to look, not a verdict.

**Cost to see one.** No cheap render exists: the river is drawn from the QP's centrelines. Seeing
one of these orders takes one `pnpm river-solve` on that order:
- about 254 CPU-s, as the kept-order solve took today;
- plus about 95 CPU-s for `--reorder`'s own search.

**Time.** An anneal takes about 24 CPU-s, and a set of four seeds about 95 CPU-s. The braid behind
the start takes 38 CPU-s and is cached by `pnpm river-lanes`. The first ramp re-costed the current
order at every step and took 38 CPU-s an anneal; the stepped ramp brought that back to 24.

**CPU spent**, measured on this machine:

| what | CPU |
|---|---|
| the one kept-order `pnpm river-solve` | 4.2 min |
| anneal-only runs (25 anneals, one braid, scoring) | about 12 min |
