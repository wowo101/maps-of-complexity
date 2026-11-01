# Influence strength from OpenAlex: citation reach (full run 2026-10-14)

**Status: all 91 programme → programme relationships and 30 matched unconnected pairs have been
measured, using 4 210 OpenAlex credits. Citation reach backs the top of the hand scale (every 9,
nine of eleven 8s) but does not order the 5–7 band (Spearman 0.15 over the 79 non-critiques).
30 relationships disagreed with the hand strength by 2 points or more (`disagreements.csv`). On
2026-10-14 the reach was renormalised on the background (`renormalised.md`) and every strength
judged against it and the literature; 57 changed (`judgements/README.md`). On 2026-10-15 the
blind spots of `blind-spots.md` were repaired and 20 influences re-measured for 1 226 credits, and
a second pass moved Varela, Maturana & Uribe 1974 to Autopoiesis & Enactivism's canon only and
re-measured four influences for 55 (`judgements/remeasured.md`). On 2026-10-19 (phase 2b,
`WORK/landscape/phase2b.md`) the 15 programme → programme influences into or out of the five new
programmes, 162–164, Complexity Science → CAS on CAS's query v2 and the pairs whose canon or query had
changed since (Phase Transitions with Landau 1937, CAS v2, four background pairs among them) were measured
for 995 credits (`scripts/full.py --run phase2b`): 104 influences and the 30 pairs, the background's 90th
percentile 2.94 % (2.88 % before). On 2026-10-20 (phase 3, `WORK/landscape/phase3.md`) the 12 programme →
programme influences of the second tier, the four into Complexity Economics on its query v2 and five more (192,
193 and 195 on Ecological Economics' v2; 206 and 207, first measured) took 834 credits (`--run phase3`): 118
influences and the 30 pairs, the 90th percentile still 2.94 %. The files below hold the current values; the findings and the
table describe the run of 2026-10-14.**

## Findings

- **Background.** In the 30 unconnected pairs, reach (the larger of founding and sustained) has a
  median of 0.21 %, a 90th percentile of 2.9 % and a maximum of 4.0 %. Sustained reach alone:
  median 0.16 %, p90 2.8 %. Vocabulary overlap: median 1.2 %, p90 2.7 % (`background.json`).
- **Against the hand strengths.** Share of relationships whose reach exceeds the background's p90,
  by hand strength: 9 → 5/5, 8 → 9/11, 7 → 8/26, 6 → 12/22, 5 → 8/15. The median background
  percentile is 100 for 8 and 9, and 80–90 for 5–7. 22 of the 79 non-critiques sit at or below the
  background's 75th percentile, which makes them indistinguishable from no edge. Comparing only
  relationships into the same target, the order agrees 40 times and disagrees 28. In citation
  terms, strength 7 is the least supported rating.
- **Measured higher than rated** – mostly recent, canon-centred literatures, where every incoming
  canon reaches far: Autopoiesis → Diverse Intelligence (5, reach 16 %), Autopoiesis → Active
  Inference (5, 9 %), Commons → Resilience Thinking (6, 22 % in Resilience's founding years),
  Actor-Network Theory → Assemblage Theory (6, 14 %), Chaos → Self-Organised Criticality (5, 11 %,
  two thirds of it Mandelbrot's *Fractal Geometry of Nature* alone).
- **Measured lower than rated** – founding links before 1980, where OpenAlex is thin
  (Cybernetics → Systems Ecology, OR → Systems Ecology, Phase Transitions → Complexity Science),
  and links into programmes with small or poorly indexed corpora and canons: Complexity Sociology
  has 100 matched works in 2010–24; General & Critical Complexity's canon (Morin) was partly French
  and unresolved until the re-measurement; Cynefin's has 320 works. General & Critical Complexity → Complexity Sociology is
  zero in both windows.
- **Direction.** In five relationships the reverse is cited at least twice as much and above the
  background's p90: Complexity Science → Network Science (1.0 % forward, 4.6 % reverse), Second-order
  Cybernetics → Autopoiesis (0.9 / 4.9), CAS → Resilience Thinking (2.0 / 4.8), Ecological →
  More-than-Human Anthropology (0.5 / 3.9), Dynamic Systems Approach → Autopoiesis (1.6 / 6.3).
- **The background's upper tail reads as missing edges.** Autopoiesis → Predictive Processing
  (4.0 %), Complexity Economics → CAS (3.1 %), More-than-Human Anthropology → Gaia (2.9 %),
  Agent-Based Modelling → Complexity Science (2.8 %), Complexity Science → Dynamic Systems Approach
  (3.8 % founding) and Commons → CAS (2.2 %) out-reach (point estimates) between 41 % (Commons → CAS) and 64 %
  (Autopoiesis → Predictive Processing) of the drawn relationships.
- **Critiques (12), measured but not interpretable by citation alone.** They range from the
  background's 30th percentile (ABM → Actor-Network Theory) to its top (Systems Thinking →
  Complexity & Organisation, Systems Thinking → Cynefin, Complexity & Organisation → Cynefin).
- **Single-work dependence.** In 12 relationships, at least half the citing works cite only the
  source canon's most-cited work: Sterman's *Business Dynamics* for System Dynamics →
  Systems Thinking, von Neumann's *Theory of Self-Reproducing Automata* for CA → Artificial Life,
  *The Fifth Discipline* for Systems Thinking → Complexity & Organisation. Reach without that work
  is the `sustained_without_top` column.

**Reading:** a citation-reach column is reliable as a check on the extremes. A strong rating whose
reach sits inside the background, or a weak one far above it, deserves a reread. It cannot rank
the middle of the scale, and it says nothing about critiques or about links before 1980.

## Largest disagreements (non-critiques, then critiques)

| id | relationship | type | hand | read | reach (window) | bg pct | caveat |
|---|---|---|---|---|---|---|---|
| 97 | Autopoiesis → Diverse Intelligence | Found. | 5 | 9 | 16.3 % (f) | 100 | |
| 83 | Autopoiesis → Active Inference | Found. | 5 | 8 | 9.2 % (f) | 100 | |
| 90 | Chaos → Self-Organised Criticality | Found. | 5 | 8 | 10.8 % (f) | 100 | 65 % one work |
| 126 | Actor-Network Th. → Assemblage Th. | Found. | 6 | 9 | 14.4 % (f) | 100 | |
| 151 | Commons → Resilience Thinking | Synth. | 6 | 9 | 22.0 % (f) | 100 | |
| 4 | System Dynamics → Systems Thinking | Evol. | 9 | 7 | 4.4 % (s) | 100 | 60 % one work |
| 6 | Complexity Science → CAS | Evol. | 9 | 7 | 5.4 % (s) | 100 | |
| 25 | Bayesian Brain → Predictive Processing | Found. | 6 | 8 | 11.4 % (s) | 100 | |
| 42 | Phase Transitions → SOC | Evol. | 9 | 7 | 3.3 % (f) | 93 | |
| 43 | Phase Transitions → Network Science | Appl. | 7 | 5 | 0.6 % (f) | 67 | in background |
| 44 | Phase Transitions → Complexity Science | Found. | 7 | 5 | 0.4 % (s) | 63 | pre-1980 |
| 50 | Cybernetics → Cellular Automata | Found. | 5 | 7 | 4.7 % (f) | 93 | 5 works, pre-1980 |
| 51 | Cellular Automata → Artificial Life | Evol. | 9 | 7 | 6.5 % (f) | 100 | 50 % one work |
| 57 | Second-order Cyb. → Autopoiesis | Evol. | 8 | 6 | 3.8 % (f) | 87 | reverse larger |
| 60 | Autopoiesis → Artificial Life | Found. | 5 | 7 | 3.4 % (s) | 97 | |
| 77 | Cybernetics → Active Inference | Found. | 6 | 8 | 12.2 % (f) | 100 | |
| 88 | Cybernetics → Systems Ecology | Found. | 7 | 5 | 1.0 % (f) | 60 | 1 work, pre-1980 |
| 101 | Autopoiesis → Gaia | Found. | 5 | 7 | 3.6 % (s) | 97 | |
| 108 | System Dynamics → Planetary Boundaries | Found. | 5 | 7 | 3.1 % (f) | 90 | |
| 115 | Cybernetics → Ecological Anthropology | Appl. | 7 | 5 | 0.4 % (s) | 57 | pre-1980 |
| 123 | Self-Organisation → Assemblage Th. | Found. | 7 | 5 | 0.8 % (f) | 57 | 1 work |
| 127 | Cybernetics → General & Critical Cx. | Synth. | 8 | 6 | 1.1 % (s) | 80 | pre-1980 |
| 132 | General & Critical Cx. → Complexity Soc. | Found. | 7 | 5 | 0 % | 3 | corpus < 200 |
| 138 | Actor-Network Th. → Complexity Soc. | Found. | 5 | 7 | 4.0 % (s) | 87 | corpus < 200 |
| 139 | Chaos → Complexity & Organisation | Appl. | 6 | 8 | 9.2 % (f) | 100 | |
| 148 | General & Critical Cx. → Cynefin | Found. | 7 | 5 | 0.9 % (s) | 70 | in background |
| 155 | Assemblage Th. → Cynefin | Found. | 7 | 5 | 0.9 % (f) | 57 | 1 work |
| 156 | Operations Research → Systems Ecology | Appl. | 7 | 5 | 0.9 % (f) | 57 | 1 work, pre-1980 |
| 85 | Operations Research → Systems Thinking | Crit. | 8 | 5 | 0.1 % (s) | 47 | critique |
| 142 | Systems Thinking → Complexity & Org. | Crit. | 6 | 8 | 7.4 % (f) | 100 | critique, 56 % one work |

“read” is the measured reach mapped onto the hand scale (below). f = founding window, s = 2010–24.
All flags are in `disagreements.csv`.

## Method as run

- **Reach** of A → B: works matching B's final query (`../biblio/queries.json`) that cite A's
  canon (`../biblio/canon.json`, aliases included, stripped of IDs B's canon holds), divided by
  B's matched works (`P_all`, `../biblio/series.json`). Where the transmitting work sits in B's canon
  (4 and 44, `BRIDGE` in `scripts/full.py`), it counts for A as well. **Founding**: from max(relationship year,
  B's start) until the window holds at least 100 of B's works and spans ten years.
  **Sustained**: 2010–24. A work stays in the one canon it is in now.
- **Background**: 30 unconnected ordered pairs (no relationship either way), drawn with seed
  20261014. Each draw takes a random relationship as template and matches its same-category status
  and its start-year gap within 5 years (`nulls.json`). A null's founding window starts at the
  target's start.
- **Ranking and reading**: the larger of the two windows' one-sided 90 % Wilson lower bounds, so
  a window with 4 citing works in 104 cannot outrank 400 in 10 000. Its percentile among the
  nulls is `background_percentile`. Its rank among the 79 non-critiques, mapped onto the quantiles
  of their hand strengths, is `measured_strength`, so the read uses the hand scale's own spread.
  Flagged at a difference of 2 or more.
- **Diagnostics per pair**: reverse reach, vocabulary overlap (B's works also matching A's query),
  co-citation share, onset, and reach without the source canon's most-cited work (directions with
  at least 5 citing works).
- **Pending choices are constants** at the top of `scripts/analyse.py`: `WINDOW` (`larger`,
  `founding`, `sustained`, `by_type`), `FLAG_DIFF`, `NOT_BY_CITATION`, the window sizes. A change
  reruns in seconds without requests. The hand values come from `src/data/relationships.json` at
  run time; this run includes the coordinator's changes to ids 144, 147, 148 and 155.

## Credits and traffic

Full run: **4 210 credits** – 3 240 for the core series (432 requests, 3.2 MB) and 970 for the
without-top-work series (97 requests, 0.6 MB). The pilot used 327 earlier the same day. 5 463 of
the day's 10 000 keyed credits remained afterwards. Everything went through `net.py`; the cap in
`scripts/sq.py` stopped nothing.

## Still valid from the pilot

Lift over a field-weighted baseline does not separate nulls from relationships. Removing B's works
that use A's words is wrong where names nest (it cut Second-order Cybernetics' reach from 10.3 %
to 2.4 %). Canon → canon references are anecdote, because canon books mostly lack reference lists.
OpenAlex refuses `group_by=referenced_works`, so every pair needs its own search.

## Open for Wolfgang

1. Does the hand strength mean founding, lasting, or the larger? `WINDOW` switches the reading.
2. Recent canon-centred targets (Active Inference, Diverse Intelligence) get high reach from every
   source. Should reach be read relative to each target's other incoming influences?
3. Five relationships are cited more in reverse, and six unconnected pairs out-reach 41–64 % of
   the drawn edges. Should they go to the data review?
4. Critiques: is hand judgement enough, or is sampled reading of the citing abstracts worth paying for?

## Files and rerun

`results_full.csv` / `.json` (every relationship, both windows, all diagnostics and flags),
`disagreements.csv` (ranked), `background.json` (distribution and the 30 pairs), `nulls.json`,
`raw/full_pairs.json` (every yearly series). Responses are cached in
`../biblio/cache/` under labels starting with `strength`. From this folder:

```
python3 -I scripts/full.py              # assemble from cache; --fetch, --robust to request what is missing
python3 -I scripts/analyse.py           # results, background, disagreements (no requests)
```

The review cards of 2026-10-14 (a page of cards with timeline crops) were superseded by the strength
judgements of the same day (`judgements/README.md`) and are not kept.
