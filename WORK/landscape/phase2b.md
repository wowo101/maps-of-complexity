# Phase 2b: the five new programmes measured

**Done and in the data.** The Extended Evolutionary Synthesis (61), Biosemiotics (62), Ecological Economics
(63), Urban Complexity & Scaling (64) and Collective Behaviour (65) are measured through the importance
pipeline as the other programmes are; their dates and significances follow the measurement
(`docs/data-review.md`, section 1, which has the readings), the influences of the extension and into
Complex Adaptive Systems are judged against citation reach (section 5), and the river is solved for 44
programmes. This file keeps the measurement's evidence.

Starts are the founding works (each emergence lies within five years before them, the pre-start works
being excluded or drawn as ancestors). Significance is the value the record gives each uptake rank among
44. Ecological Economics is measured on query v2, with degrowth and post-growth (the probe in the data
review, section 4); the rows below for it are v1's.

## Queries (`WORK/importance/biblio/queries.json`)

| id | programme | version | precision to1979 / 1980–99 / 2000–26 | matched works | what the versions fixed |
|---|---|---|---|---|---|
| 61 | Extended Evolutionary Synthesis | v2 | 0.25* / 0.60* / 0.91 | 1 669 | v1 caught Martin's pharmacological “biological relativity” (1951–72) and “developmental bias” in immunology and psychology; v2 gates both, and “reciprocal causation”, to evolution or Noble |
| 62 | Biosemiotics | v1 | 1.00 / 0.96 / 0.83 | 2 559 | – |
| 63 | Ecological Economics | v1 | 0.70 / 0.84 / 0.77 | 6 090 | excludes emergy (Systems Ecology's), an Inderscience publisher blurb naming “ecological economics” on some 12 000 records of 2020–26, and the Elgar dictionary's entry blurb |
| 64 | Urban Complexity & Scaling | v3 | –* / 0.83 / 0.71 | 973 | bare “urban scaling” stems to “urban scale”; v1 and v2 took “cities are complex systems” as a framing sentence; v3 gates it to Batty, Portugali or Bettencourt; urban cellular automata stay with Cellular Automata |
| 65 | Collective Behaviour | v2 | –* / 0.74 / 0.96 | 2 474 | v1's “starling flocks” and “flocking” stemmed onto every ornithology record of starlings and flocks; v2 gates flocking to the physics; no bare “collective behaviour” or “active matter”, no swarm robotics, swarm optimisation or micro-robots |

\* fewer than 25 hits, all judged. Top-decile core shares (`noise.json`, case studies at half weight): EES
0.46/0.51 (2000–11/2012–24), Biosemiotics 0.88/0.76/0.63, Ecological Economics (v1) 0.72/0.44/0.38, Urban
0.85/0.82/0.41, Collective Behaviour 0.83/0.58/0.72 (1980–99/2000–11/2012–24); seven eras enlarged to 50.
Canons (`canon_research/group-4.json`, 31 works named by the pages read, two records set by hand): recall
0.70, 0.80, 0.71, 0.45, 0.75. Case studies tagged: 28.

**Overlap with the neighbours' queries** (works matching both queries, raw OpenAlex counts over all years
before exclusions, ledger label `p2b overlap`; each as a share of the smaller programme's matched works in
`series.json`): EES with Symbiogenesis 26 (1.6 %) and Evolutionary Game Theory 16 (1.0 %); Biosemiotics with
Autopoiesis & Enactivism 109 (4.3 %); Ecological Economics with Systems Ecology 23 (0.5 %), Commons 31 (0.5 %),
Planetary Boundaries 55 (1.2 %); Urban with Complexity Science 44 (4.6 %), Cellular Automata 0, Agent-Based
Modelling 20 (2.1 %); Collective Behaviour with Dissipative Structures 24 (1.0 %), Self-Organised Criticality 10
(0.4 %), Agent-Based Modelling 137 (5.6 %), Artificial Life 35 (1.4 %), Phase Transitions 94 (3.8 %). The largest,
5.6 %, is far from a double count of one literature like CAS and Complexity & Organisation's under CAS's v1,
1 367 works and 40.9 % of the smaller side (`audit.md`, section 1), so no query changed for it. Two pairs,
Collective Behaviour–ABM and Urban–Complexity Science, lie above the background's 90th percentile of
vocabulary overlap, 2.7 % (`final-review-data.md`, item 6). “Vicsek model” lets in about 130
consensus-control papers (Jadbabaie et al. 2003 among them), left as they are.

## Artefacts checked

- **Matches before the start**: every one judged (`biblio/exclusions/61–65.txt`): 92, 35, 88, 16, 18 works.
  Precursors include niche-construction theory 1995–2006, Jablonka & Lamb, West-Eberhard; Sebeok's
  zoosemiotics and Thure von Uexküll; Georgescu-Roegen, Daly's steady-state economics, Costanza & Daly 1987;
  Batty's fractal-city papers 1987–93; Deneubourg & Goss 1989, Pitcher 1983, Niwa 1993–94. Records citing the
  canon before its earliest work: 6, 8, 2, 3 wrong or misdated ones taken out of C; the EES's citers of *Niche
  Construction* as forthcoming (1997–2002) stay.
- **Top works over all works**: no programme-year of the five.
- **Canon years' share of G at its maximum**: EES 0.88, Urban 0.93, Collective 0.75, Biosemiotics 0.72,
  Ecological Economics 0.13.
- **Early-decade correction**: each window runs start to start + 9, judged in full or by decade samples.
- **Misdated records**: off-topic in their stated year (1970 placeholders in Biosemiotics and Ecological
  Economics, Noble's 2016 book dated 1920).
- **Books**: “collective motion” in Ngram is mostly the nuclear-physics sense (4.5e-08 in 1960, before the
  programme), so “collective animal behaviour” replaces it (Collective Behaviour's uptake maximum −17 %). A
  fresh fetch of 79 earlier phrases agrees with the kept series in their sums (median ratio 1.000 over
  1990–2022) and differs only year by year in sparse years (`ngram.json`'s note).

## Strengths (`WORK/importance/strength/judgements/part-4.json`, `.md`)

161, 165–203 and the two into CAS (6, measured 6.4 on CAS v2; 181, from a discipline) are judged there.
197 Cellular Automata → Urban is measured near nil by construction (the target's query excludes urban CA)
and rests on the narrative; 191 Biosemiotics → More-than-Human is cited more in reverse (5.7 against 1.8),
its direction kept for the documented act.

## Network

Discipline centres stay a balloon's radius inside the cube, and a person of disciplines only is moved after
every tick along a ray from their balloons' centres to where it leaves the last of them, so no person sits
inside a balloon by construction (`tests/view/layout3d.test.ts`, which failed on the earlier code with a
centre at 313 against 310, and in the dataset without 61–65 with evo-devo's one person at its centre).
