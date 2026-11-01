# Audit of the 47 paradigms: refactoring, condensation, deletion

**Complete; its recommendations are carried out** (`overview.md`, “Revised plan”; the decisions in
`docs/data-review.md`). This is the inward-looking half of the landscape overview, on the 47 paradigms
the map held before the extension. Every number below was computed offline from files in the repository: no
OpenAlex request was made. The throwaway scripts that produced the numbers have been deleted. The
measures and their caveats are listed under “Evidence” and “How the numbers were made”.

## Recommendations, ranked by how much they would improve the map

1. **Reclassify Operations Research & Systems Analysis (37) as a discipline, “Operations
   Research”, ongoing.** The method page defines a discipline as a whole field with its own chairs and
   journals. OR fits that definition, and the record itself notes ORSA in 1952. Its query (“operations
   research” OR “operational research”, with medical and institutional namesakes shut out) matches
   essentially the discipline's literature: 34 275 works. That
   makes it the first programme by uptake, with significance 9.5, the highest on the scale. Yet its
   ties are among the thinnest on the map: one source and three targets, with an affinity of 1.35.
   Only Network Science's 1.32 is lower among programmes of significance 8 or more. As a programme it
   draws the river's largest band and tops the significance scale for a field whose complexity content
   is three influences. **This would undo recent decisions**: the 1937 start (2026-10-17) and the
   judging of the 1940s (2026-10-18). The alternative keeps a programme but narrows it to the RAND
   systems-analysis strand, with a new query, which costs about one programme's measurement.
2. **Dissolve the Computational Modelling family.** Agent-Based Modelling, Cellular Automata and
   Artificial Life would go into Complex Systems, and Connectionism & Deep Learning into Mind &
   Cognition. Computational Modelling is the least coherent category: only 33 % of its influence
   weight stays inside it. Connectionism has no influence inside its own family at all, and
   Agent-Based Modelling's ties run mostly to Complex Systems. The move raises the modularity of the
   categories on the influence graph from 0.364 to 0.418. With strength alone, without the type
   weights, it goes from 0.294 to 0.338. It is the largest gain of any regrouping tested, and it frees
   one of the seven colours.
3. **Optionally, spend the freed colour on splitting Social & Relational Complexity.** One half would
   be “Relational & More-than-Human” (Actor-Network Theory, Assemblage Theory & New Materialism,
   More-than-Human Anthropology). The other would be “Complexity in Society & Organisation” (General
   & Critical Complexity, Complexity Sociology, Complexity & Organisation, Cynefin). Louvain separates
   these two groups under every weighting and resolution tried. The first goes with Gaia and
   Symbiogenesis; the second goes with Complex Adaptive Systems and Self-Organisation Theory. The
   river's solved band order keeps them apart as well, and today's category is split into four runs
   there, the most of any category. The split does not raise modularity (0.414 with it against 0.418
   without), because both halves are small and draw mostly from outside. So it is a choice about how
   the map reads, not a finding of the data. Keeping six categories is the other option.
4. **Settle who owns the “complex adaptive systems” literature in management and health care.** 41 %
   of Complexity & Organisation's 3 340 matched works also match the CAS query. That is the largest
   overlap of any measured pair, and it is partly by construction: C&O's query has a branch for
   “complex adaptive system” together with health care or leadership. *Harnessing Complexity* sits in
   both canons. These 1 367 works are counted in both bands. Exclude them from one of the two
   queries, or record the double count as a limit on the method page.
5. **Rename six entries whose names misdescribe their scope.**
   - Self-Organisation Theory (17) → “Dissipative Structures & Synergetics”. The record defines it as
     the Brussels and Stuttgart schools, and its query requires their vocabulary. Self-organisation as
     such runs through several other nodes.
   - Diverse Intelligence (39) → “Basal Cognition & Diverse Intelligence”. The record explicitly
     excludes Templeton's Diverse Intelligences programme from the node's evidence.
   - General & Critical Complexity (48) → “Complex Thought & Critical Complexity”. “Complex thought” is
     the English name of Morin's *pensée complexe* and is one of the node's own search phrases.
   - Cynefin & Anthro-complexity (51) → “Cynefin”. “Anthro-complexity” is Snowden's own coinage, which few
     readers will know; it remains a key concept of the node.
   - Active Inference (12) → “Free Energy Principle & Active Inference”. The record says the node
     covers the FEP.
   - Connectionism & Deep Learning (34), a discipline, → “Neural Networks & Deep Learning”.
     Connectionism names the 1980s research programme in cognitive science, not the field.
6. **Keep the overlapping groups separate, and sharpen two summaries.**
   - Bayesian Brain, Predictive Processing and Active Inference have distinct literatures: vocabulary
     Jaccard 0.018–0.059. But Predictive Processing and Active Inference cite each other's canons
     more than any other pair on the map: 38 % and 47 % of each one's works in 2010–24.
   - Cybernetics and Second-order Cybernetics overlap only by the word “cybernetics”. Their uptake
     curves are uncorrelated (−0.05).
   - Systems Thinking and System Dynamics: the System Dynamics Society and the method set System
     Dynamics apart, and the 73 % co-citation between them comes from the shared “bridge” works.
   - Complexity Science and Complex Adaptive Systems: 93 % of CAS's literature and 23 of their 25
     people are distinct. Their summaries both claim “adaptation”, so a reader cannot tell the two
     apart. Drop it from Complexity Science's summary.
7. **Delete nothing, and fold nothing.** Complexity Sociology is the weakest entry by every measure:
   135 matched works, uptake rank 40, 99 % of its generativity at the maximum coming from its canon's
   years, no outgoing influence. But folding it into General & Critical Complexity or into Complexity
   & Organisation would give the merged node 10 or 8 sources against the cap of six. The citation data
   does not bridge them either: no Complexity Sociology work of 2010–24 cites the G&CC canon. Keep it,
   Cynefin and Diverse Intelligence. Mark the programmes with fewer than 500 matched works in the
   Lifecycles view, where the curve is mostly the canon's dates.
8. **Fix two significances that break the method page's own rule.** On the current index, Autopoiesis
   & Enactivism has 8.0 at uptake rank 24, where the value for that rank is 7.0. Social Systems Theory
   has 7.8 at rank 25 (7.0). The rule moves a programme when the two differ by 0.8 or more.

The extension already agreed (`WORK/extension.md`) fits the regrouping in 2 and 3:

- population ecology, evo-devo and the Extended Evolutionary Synthesis go into Living & Earth
  Systems;
- biosemiotics goes into Mind & Cognition, which would then also hold Connectionism.

## Evidence

### How the numbers were made

- **People and works**: the affiliations in `people.json`, and works with their `paradigm_id` and
  `touches` in `works.json`. Works are thin evidence: only 2–7 per paradigm.
- **Influences**: `relationships.json`. Affinity is weighted as the layout weights it:
  - strength out of 10, times a weight for the type of influence (Evolution 1.5, Foundation 1,
    Synthesis 0.9, Application 0.6, Critique 0.3);
  - plus 0.5 for each work that touches another paradigm.
- **Communities**: the repository's own Louvain (`communities` in `src/lib/layout/structure.ts`),
  run through tsx at resolutions 0.8, 1 and 1.2, with and without type weights, and on the
  programmes alone.
- **Literature overlap**: from the cached measurements of influence strength
  (`WORK/importance/strength/raw/full_pairs.json`). For each measured pair A → B, `b_not_a` counts
  the works matching B's query but not A's. Together with `P_all` in `WORK/importance/biblio/series.json`,
  that gives the size of the overlap. Overlap is known only for the 91 programme-to-programme
  influences and the 31 unconnected background pairs; pairs that were never measured (for example
  Complexity Sociology and Complexity & Organisation) have none. “Reach” is the share of the
  target's matched works of 2010–24 that cite the source's canon, and the reverse is the same the
  other way round.
- **Measurement profile**: `WORK/importance/composite/index.json` and `series.json`.
  - *Matched since start* is `P_all` from the stated start to 2024. These are raw query matches,
    net of the excluded works but before precision.
  - *Canon share of G at max* is the part of smoothed generativity in its peak year that comes from
    the canon's publication years (the 0.3 term), rebuilt from the stored `Gt` and `Gc`. The
    rebuild reproduces G to within 0.84–1.02, so these shares are approximate. On them, 28 of the
    40 programmes are above one half, against 29 on the method page.

### Measurement profile of the 40 programmes, smallest literature first

| id | programme | matched since start | top-decile | canon share of G at max | uptake rank | in / out | affinity |
|---|---|---|---|---|---|---|---|
| 49 | Complexity Sociology | 135 | 32 | 0.99 | 40 | 6 / 0 | 2.47 |
| 39 | Diverse Intelligence | 245 | 67 | 0.97 | 38 | 3 / 0 | 1.48 |
| 51 | Cynefin & Anthro-complexity | 355 | 70 | 0.99 | 39 | 6 / 0 | 2.44 |
| 44 | Ecological Anthropology | 1 063 | 226 | 0.89 | 30 | 2 / 1 | 0.93 |
| 41 | Gaia Theory | 1 449 | 193 | 0.95 | 28 | 5 / 2 | 3.80 |
| 13 | Second-order Cybernetics | 1 519 | 377 | 0.93 | 36 | 2 / 3 | 4.05 |
| 16 | Bayesian Brain | 1 555 | 333 | 0.81 | 35 | 1 / 2 | 2.01 |
| 12 | Active Inference | 1 646 | 460 | 0.87 | 29 | 6 / 1 | 4.33 |
| 53 | Dynamic Systems Approach to Development | 2 148 | 639 | 0.70 | 34 | 2 / 1 | 1.95 |
| 18 | Predictive Processing | 2 742 | 724 | 0.53 | 31 | 2 / 1 | 2.11 |
| 43 | Planetary Boundaries & Tipping Points | 3 058 | 933 | 0.85 | 13 | 4 / 0 | 2.90 |
| 50 | Complexity & Organisation | 3 340 | 830 | 0.86 | 33 | 5 / 1 | 2.12 |
| 33 | Complexity Economics | 3 905 | 879 | 0.38 | 27 | 4 / 0 | 2.33 |
| 38 | Systems Ecology | 3 908 | 764 | 0.90 | 17 | 2 / 2 | 2.28 |
| 4 | General Systems Theory | 4 117 | 632 | 0.35 | 9 | 0 / 3 | 2.10 |
| 40 | Symbiogenesis & Holobiont Biology | 4 430 | 1 205 | 0.75 | 32 | 0 / 2 | 1.20 |
| 24 | Catastrophe Theory | 4 509 | 643 | 0.65 | 12 | 1 / 2 | 1.60 |
| 47 | Assemblage Theory & New Materialism | 4 515 | 1 551 | 0.91 | 14 | 4 / 1 | 2.64 |
| 48 | General & Critical Complexity | 4 549 | 194 | 0.99 | 37 | 6 / 4 | 5.08 |
| 46 | More-than-Human Anthropology | 5 769 | 2 279 | 0.90 | 21 | 5 / 0 | 1.92 |
| 32 | Resilience Thinking | 6 040 | 1 971 | 0.76 | 26 | 6 / 1 | 4.17 |
| 28 | Self-Organised Criticality | 6 354 | 1 018 | 0.40 | 23 | 2 / 1 | 2.34 |
| 7 | Complexity Science | 7 567 | 1 547 | 0.68 | 11 | 6 / 5 | 6.88 |
| 27 | Artificial Life | 7 636 | 1 249 | 0.50 | 19 | 2 / 3 | 2.96 |
| 52 | Commons & Polycentric Governance | 7 985 | 2 025 | 0.60 | 20 | 2 / 1 | 1.66 |
| 17 | Self-Organisation Theory | 8 867 | 1 175 | 0.20 | 6 | 2 / 7 | 5.61 |
| 29 | Autopoiesis & Enactivism | 9 226 | 1 717 | 0.81 | 24 | 2 / 7 | 5.07 |
| 9 | Complex Adaptive Systems | 10 902 | 2 505 | 0.72 | 22 | 2 / 5 | 4.02 |
| 45 | Actor-Network Theory | 11 207 | 3 035 | 0.94 | 16 | 2 / 4 | 2.82 |
| 14 | Social Systems Theory | 12 331 | 1 780 | 0.66 | 25 | 3 / 1 | 2.25 |
| 31 | Evolutionary Game Theory | 16 392 | 5 332 | 0.00 | 15 | 1 / 1 | 1.50 |
| 6 | System Dynamics | 16 924 | 3 138 | 0.80 | 18 | 2 / 2 | 2.65 |
| 5 | Systems Thinking | 24 313 | 4 627 | 0.48 | 10 | 4 / 2 | 3.39 |
| 1 | Cybernetics | 24 643 | 3 672 | 0.32 | 4 | 2 / 10 | 7.97 |
| 10 | Network Science | 32 410 | 5 864 | 0.34 | 5 | 2 / 1 | 1.32 |
| 37 | Operations Research & Systems Analysis | 34 275 | 5 493 | 0.11 | 1 | 1 / 3 | 1.35 |
| 26 | Cellular Automata | 37 791 | 5 182 | 0.19 | 8 | 1 / 4 | 3.20 |
| 11 | Agent-Based Modelling | 50 083 | 9 671 | 0.56 | 7 | 4 / 5 | 3.02 |
| 8 | Chaos Theory | 57 299 | 9 349 | 0.05 | 3 | 2 / 4 | 3.72 |
| 22 | Phase Transitions & Critical Phenomena | 98 744 | 15 810 | 0.04 | 2 | 1 / 3 | 3.51 |

Evolutionary Game Theory's 0.00 is real. Its maximum falls in 2024, the late wave of applications
(`docs/data-review.md`, section 1), where the canon's years contribute nothing.

### 1. Overlap within the candidate groups

| pair (A – B) | influence | shared people | A∩B matched | share of A | share of B | Jaccard | B cites A's canon / A cites B's (2010–24) |
|---|---|---|---|---|---|---|---|
| Bayesian Brain – Predictive Processing | Foundation 7 (r25) | 4 | 78 | 5.0 % | 2.8 % | 0.018 | 11.4 % / 13.9 % |
| Bayesian Brain – Active Inference | Synthesis 9 (r27) | 1 | 57 | 3.7 % | 3.5 % | 0.018 | 16.2 % / 15.9 % |
| Predictive Processing – Active Inference | Synthesis 9 (r82) | 3 | 244 | 8.9 % | 14.8 % | 0.059 | 38.0 % / 47.0 % |
| Complexity Science – Complex Adaptive Systems | Evolution 8 (r6) | 2 | 734 | 9.7 % | 6.7 % | 0.041 | 5.4 % / 5.7 % |
| Complex Adaptive Systems – Complexity & Organisation | Application 8 (r141) | 0 | 1 367 | 12.5 % | 40.9 % | 0.106 | 4.1 % / 3.7 % |
| Cybernetics – Second-order Cybernetics | Evolution 9 (r11) | 6 | 755 | 3.1 % | 49.7 % | 0.030 | 12.2 % / 1.3 % |
| System Dynamics – Systems Thinking | Evolution 8 (r4) | 3 | 1 339 | 7.9 % | 5.5 % | 0.034 | 10.4 % / 5.3 % |
| General Systems Theory – Systems Thinking | Evolution 7 (r3) | 2 | 381 | 9.3 % | 1.6 % | 0.014 | 2.6 % / 3.2 % |
| Operations Research – Systems Thinking | Critique 8 (r85) | 3 | 422 | 1.2 % | 1.7 % | 0.007 | 0.1 % / 1.2 % |
| Operations Research – System Dynamics | Critique 5 (r86) | 0 | 51 | 0.1 % | 0.3 % | 0.001 | 0.0 % / 0.5 % |
| General & Critical Complexity – Complexity Sociology | Foundation 6 (r132) | 0 | 5 | 0.1 % | 3.7 % | 0.001 | 0.0 % / 0.5 % |
| General & Critical Complexity – Complexity & Organisation | Foundation 5 (r143) | 2 | 35 | 0.8 % | 1.0 % | 0.004 | 2.6 % / 0.2 % |
| Complexity & Organisation – Cynefin | Critique 6 (r144) | 0 | 26 | 0.8 % | 7.3 % | 0.007 | 3.8 % / 1.8 % |
| General & Critical Complexity – Cynefin | Foundation 7 (r148) | 1 | 1 | 0.0 % | 0.3 % | 0.000 | 0.9 % / 0.0 % |
| Complex Adaptive Systems – Complexity Sociology | Foundation 5 (r136) | 0 | 3 | 0.0 % | 2.2 % | 0.000 | 2.0 % / 1.4 % |
| Agent-Based Modelling – Complexity Economics | Application 7 (r67) | 8 | 522 | 1.0 % | 13.4 % | 0.010 | 9.4 % / 1.1 % |
| Resilience Thinking – Planetary Boundaries | Synthesis 7 (r106) | 6 | 88 | 1.5 % | 2.9 % | 0.010 | 4.5 % / 6.5 % |
| Actor-Network Theory – Assemblage Theory | Foundation 7 (r126) | 0 | 265 | 2.4 % | 5.9 % | 0.017 | 8.5 % / 5.9 % |
| Active Inference – Diverse Intelligence | Application 7 (r96) | 3 | 15 | 0.9 % | 6.0 % | 0.008 | 10.0 % / 1.6 % |

For scale, the background of 30 unconnected pairs has a vocabulary overlap of median 1.2 % and 90th
percentile 2.7 %, and a reach of median 0.21 % and 90th percentile 2.9 % (`strength/README.md`).

In people, the largest overlaps on the map are these:

- Earth System Science / Planetary Boundaries: 7 shared, Jaccard 0.28. This is a discipline with
  its programme, like Statistical Mechanics with Phase Transitions.
- Agent-Based Modelling / Complexity Economics: 8 shared, Jaccard 0.25. The two canons also share
  two works, Holland & Miller 1991 and Arthur 1994.
- Cybernetics / Second-order Cybernetics: 6 shared, Jaccard 0.24.
- Resilience Thinking / Planetary Boundaries: 6 shared, Jaccard 0.23.

Each of these pairs has distinct institutions and a lifecycle of its own.

Seven canon works sit in two canons:

- von Foerster's “On Self-Organizing Systems” (Cybernetics and Self-Organisation Theory);
- Wolfram 1984 (Cellular Automata and Complexity Science);
- Bak, Tang & Wiesenfeld 1987 (Self-Organised Criticality and Complexity Science);
- *Harnessing Complexity* (CAS and C&O);
- Holland & Miller 1991 and Arthur 1994 (Complexity Economics and ABM);
- *Laws of Form* (Second-order Cybernetics and Social Systems Theory).

**Group verdicts.**

- **Bayesian Brain / Predictive Processing / Active Inference: keep all three.**
  - *For keeping them apart:* their vocabularies are 85–97 % distinct, and their people largely so:
    1 to 4 shared out of 11–16 each. The founding dates are staggered (1995, 1999, 2005), the peaks
    run in succession (2004–13, 2013–22, 2010–26), and that succession is the story the river tells
    in its three top bands.
  - *Against:* Predictive Processing and Active Inference are entangled in citation as no other pair
    on the map is. Their reach is 38 % and 47 % both ways; the next highest in 2010–24 among all 91
    measured influences is Autopoiesis → Diverse Intelligence at 17 %. Their co-citation is 0.47, and their
    generativity curves correlate at 0.93.
  - *If one merge is wanted, it is PP + AI*, as “Predictive Processing & Active Inference” (1999–,
    peak 2010–2022). It would absorb the reverse debt that the record says cannot be drawn: Clark,
    Hohwy and Seth's later debt to Friston. It would also lose the free-energy principle's reach
    beyond the brain, into Diverse Intelligence and Autopoiesis. Bayesian Brain is a different
    literature, the psychophysics of cue integration, and stays separate in any case.
- **Complexity Science / Complex Adaptive Systems: keep, and sharpen.**
  - *What they share:* one institution, near-identical lives (1972 and 1986 to 2010, both last at a
    quarter of G in 2012), neighbouring river bands and an Evolution 8 between them.
  - *What sets them apart:* 90–93 % of each literature is its own, and 23 of their 25 people are
    distinct.
  - *The confusion is in the text.* Complexity Science's summary claims “adaptation”, which is CAS's
    subject.
  - *The merge, if wanted*, would be into Complexity Science, keeping its name and 1972–2010. Its
    in-degree stays at six, because Cellular Automata already feeds both. The cost is about one
    programme's measurement.
- **Cybernetics / Second-order Cybernetics: keep.**
  - Half of Second-order Cybernetics' literature matches the Cybernetics query only because the word
    “cybernetics” is in “second-order cybernetics”. Those works are 3 % of Cybernetics' counts.
  - Their uptake curves are uncorrelated (−0.05): Cybernetics declines while Second-order
    Cybernetics' uptake rises over 1992–2010.
  - The lineages leaving them differ: Social Systems Theory, Autopoiesis and General & Critical
    Complexity grow from Second-order Cybernetics.
- **Systems Thinking / System Dynamics / Operations Research: keep Systems Thinking and System
  Dynamics apart, and move OR to the disciplines** (recommendation 1).
  - System Dynamics → Systems Thinking reaches 10 % and co-cites 73 %. Both figures are inflated by
    construction: *The Fifth Discipline* and *Thinking in Systems* are bridge works counted for the
    source (`BRIDGE` in `full.py`).
  - Their vocabulary overlap is 0.034, and System Dynamics has its own society, journal and method.
  - OR shares almost no literature with either: Jaccard 0.007 and 0.001.
- **General & Critical Complexity / Complexity Sociology / Complexity & Organisation / Cynefin: keep
  all four.**
  - Pairwise vocabulary overlap is 0–7 %, and 0–2 people are shared.
  - Their only common ground is their sources (CAS, Self-Organisation Theory, Cilliers 1998) and
    their lifecycles: all four peak between 1995 and 2014.
  - Merging any two would put the merged node over the six-source cap (below).

### 2. Weak entries

| programme | matched since start | canon share of G at max | uptake rank | sources / targets | verdict |
|---|---|---|---|---|---|
| Complexity Sociology | 135 (100 in 2010–24; precision 0.64) | 0.99 | 40 | 6 / 0 | keep; flag as small |
| Diverse Intelligence | 245 | 0.97 | 38 (uptake still at its maximum) | 3 / 0 | keep, rename |
| Cynefin & Anthro-complexity | 355 | 0.99 | 39 | 6 / 0 | keep, rename |
| General & Critical Complexity | 4 549, of which 194 top-decile (4 %) | 0.99 | 37 | 6 / 4 | keep, rename |
| Ecological Anthropology | 1 063 | 0.89 | 30 | 2 / 1 | keep |
| Second-order Cybernetics | 1 519 | 0.93 | 36 | 2 / 3 | keep |

- **Complexity Sociology.** It is the only programme for which every indicator is at the floor.
  - Its generativity is its eleven canon works' publication dates smoothed (0.99 at the maximum).
  - All its six sources rest on four works: Harvey & Reed 1994, Urry 2005, Walby 2007, and Byrne &
    Callaghan 2014.
  - The citation check finds no G&CC reach into it in either window (`strength/README.md`).
  - Folding is blocked by the cap. Into General & Critical Complexity, which already has six
    sources, it would bring four more: ABM (critique, 6), Social Systems Theory (critique, 5), ANT
    (5) and CAS (5). That makes 10. Into Complexity & Organisation, which has five, it would bring
    ABM, Social Systems Theory and ANT, making 8. Either way documented influences would have to go:
    the critiques of Luhmann and of agent-based models, which are the clearest statements of
    sociology's terms for complexity.
  - Keep the node, which carries the reception of complexity in sociology.
  - A wider query could reach the British school's literature, which mostly appears under
    “complexity theory” with “social science(s)” or “case-based methods”. It would cost about 100
    credits plus judging, but I would not spend that until the river shows a need.
- **Diverse Intelligence.** It is small because it is young, not because it is marginal.
  - It starts in 2015 and its uptake is still at its maximum in 2024 (`share_last` 1.0).
  - Its three sources include two of the map's highest reaches: Autopoiesis at 17 % and Active
    Inference at 10 %.
  - `WORK/extension.md` names it as a probable target of biosemiotics. Keep it.
- **Cynefin.** It has the map's largest share of incoming critique: three of its six sources
  (Systems Thinking, ABM, C&O), all of which it defines itself against. That is the map's clearest
  case of “anthro-complexity” against computational complexity. Folding it into C&O would turn a
  critique into an internal relation. Keep it.
- **General & Critical Complexity.** Its literature is not small, but only 4 % of it is top-decile
  (the median programme has 20 %), and core work is judged at 0.04–0.08 after 2000. So its measured
  generativity is all its canon's dates, and its uptake is still at 82 % of its peak in 2024. Its v3 query
  reaches the French, Spanish and Portuguese reception of Morin; how much of the uptake that
  reception supplies was not measured here. It is also the best-connected node of its family:
  affinity 5.08, with six sources and four targets. Keep it.
- **Generativity mostly from the canon's years.** The canon share at the maximum is 0.9 or more for
  eleven programmes:
  - Complexity Sociology, Cynefin, General & Critical Complexity, Diverse Intelligence, Gaia;
  - Actor-Network Theory (0.94, despite 11 207 works), Second-order Cybernetics, Assemblage Theory,
    Systems Ecology, More-than-Human Anthropology, Ecological Anthropology.

  For these, the Lifecycles generativity line mostly shows when the key works appeared. The method
  page says so in general. Only the three smallest are named in Limits.
- **Dates that the measurement contradicts.** Beyond five years, the only departures are the seven
  already decided by judgement and recorded in `docs/data-review.md`, section 1:
  - the peaks of General Systems Theory, Active Inference, Autopoiesis, Evolutionary Game Theory and
    Commons;
  - the 1937 starts of Operations Research and Phase Transitions.

  No new contradiction was found.

### 3. Categories

| scheme | modularity, type-weighted with works | strength only |
|---|---|---|
| current seven | 0.364 | 0.294 |
| Computational Modelling dissolved (ABM, CA, ALife → Complex Systems; Connectionism → Mind & Cognition), six categories | 0.418 | 0.338 |
| the same, with Social & Relational split (seven) | 0.414 | 0.336 |
| the same, plus Information Theory → Cybernetics & Systems | 0.419 | 0.337 |
| the same, plus Commons → Living & Earth Systems | 0.423 | 0.334 |
| Social & Relational split alone (eight, over the palette's ceiling) | 0.360 | 0.291 |
| Louvain's own partition (typed, resolution 1; for reference) | 0.474 | – |

The internal share is the influence weight that stays inside a category:

| category | internal share now |
|---|---|
| Computational Modelling | 33 % |
| Complex Systems | 37 % |
| Social & Relational Complexity | 48 % |
| Dynamics & Self-Organisation | 53 % |
| Cybernetics & Systems | 56 % |
| Living & Earth Systems | 59 % |
| Mind & Cognition | 66 % |

After the dissolution, Complex Systems holds 68 %.

**Programmes whose ties run mainly to another category:**

| programme | own category | its affinity within / to the other | the other |
|---|---|---|---|
| Connectionism | Computational | 0 / 0.86 | Mind & Cognition |
| Agent-Based Modelling | Computational | 0.86 / 1.68 | Complex Systems |
| Information Theory | Dynamics & Self-Organisation | 0.60 / 1.23 | Mind & Cognition |
| Complex Adaptive Systems | Complex Systems | 1.20 / 1.58 | Social & Relational |
| Self-Organisation Theory | Dynamics | 1.77 / 1.94 | Social & Relational |
| Autopoiesis | Mind & Cognition | 1.75 / 2.20 | Cybernetics & Systems |
| Commons | Complex Systems | 0.70 / 0.72 | Living & Earth Systems |
| Complexity & Organisation | Social & Relational | 0.68 / 0.78 | Dynamics |
| Dynamic Systems Approach | Mind & Cognition | 0.45 / 1.50 | Dynamics |

Moving Autopoiesis, the Dynamic Systems Approach, Social Systems Theory or Operations Research
lowers modularity or leaves it level, so they stay where they are. CAS and Self-Organisation Theory
lean towards the social programmes because those programmes are their targets: these are sources
that feed a family, not members of it.

**Communities that hold at every setting:**

- Symbiogenesis, Gaia, ANT, More-than-Human Anthropology and Assemblage Theory;
- Bayesian Brain, Predictive Processing, Active Inference and Diverse Intelligence;
- Second-order Cybernetics, Social Systems Theory and Autopoiesis, with the Dynamic Systems
  Approach or Diverse Intelligence at some settings;
- Chaos, Dynamical Systems, Catastrophe Theory, Resilience, Earth System Science and Planetary
  Boundaries, the regime-shift line;
- General Systems Theory, Systems Thinking and System Dynamics, with Control Theory and, on strength
  alone, Cybernetics and OR;
- General & Critical Complexity, Complexity Sociology, Complexity & Organisation and Cynefin,
  always together and with CAS or Self-Organisation Theory.

**River order.** The pinned band order is solved from the influences without regard to category. It
splits Social & Relational into four runs: More-than-Human beside Gaia; ANT and Assemblage between
Second-order Cybernetics and Cybernetics; Cynefin and G&CC; Complexity Sociology and C&O around
Self-Organisation Theory. Under the proposed seven, the two new families run in two runs each.
Overall the river has 20 colour runs now and 21 under the proposal, because the river order does not
change. The split helps the legend, the network colouring and the Lifecycles grouping by category
more than it helps the river.

**Smaller moves, each optional.**

- Information Theory into Cybernetics & Systems: Shannon and Wiener belong to one milieu, and the
  modularity gain is small but holds under both weightings.
- Commons into Living & Earth Systems: its one target is Resilience, and the modularity gain holds
  only with type weights. Its semantic fit is social-ecological systems, so leaving it is defensible.

### 4. Programme or discipline

- **Operations Research & Systems Analysis is a discipline** by the method page's definition. See
  recommendation 1.
- **Network Science is borderline.** It has its own journals, conferences and departments; their
  dates are to be checked at the source before any change. Its peak (2001–2012) and ongoing
  generativity still read as a programme's. Keep it as a programme and revisit when G declines.
- **Phase Transitions & Critical Phenomena** has the largest literature (98 744 works; its query
  reaches the renormalisation group and spin glasses across physics), but it is a research
  community within statistical mechanics, not a field with chairs of its own. Keep it as a
  programme.
- **Connectionism & Deep Learning is rightly a discipline** (machine learning), but its name is a
  programme's. See recommendation 5.
- **No discipline is really a programme.** Earth System Science's complexity content already lives
  in Gaia and Planetary Boundaries, as the record says.

### 5. Names and scope

| current | proposed | reason |
|---|---|---|
| Self-Organisation Theory | Dissipative Structures & Synergetics | the node is the Brussels and Stuttgart schools (`docs/data-review.md`, composite nodes) and its query requires Prigogine's and Haken's vocabulary; self-organisation is also a key concept of Complexity Science and the subject of Self-Organised Criticality |
| Diverse Intelligence | Basal Cognition & Diverse Intelligence | the record excludes Templeton's Diverse Intelligences programme from the node's evidence; basal and minimal cognition are its query's main terms |
| General & Critical Complexity | Complex Thought & Critical Complexity | “complex thought” is in the node's own query and is the English for *pensée complexe*; “general complexity” is a technical contrast that few readers know |
| Cynefin & Anthro-complexity | Cynefin | “anthro-complexity” is Snowden's own term, which few readers know; it stays a key concept |
| Active Inference | Free Energy Principle & Active Inference | the node covers the FEP (`docs/data-review.md`, composite nodes) |
| Connectionism & Deep Learning (discipline) | Neural Networks & Deep Learning | the discipline's name, not the 1980s programme's |
| Operations Research & Systems Analysis | Operations Research | if reclassified |

Kept, with notes:

- Ecological Anthropology names the ongoing subfield, but the node is the 1963–1985
  systems-ecological school of Rappaport and Vayda. A scope clause in the summary would do.
- Complexity & Organisation also covers health care and policy. Its summary says so; the name may
  stay.

### 6. Significance

Within the rule (`docs/data-review.md`, section 1; the method page, “Start, peak and end”), checked
against the current `index.json`:

- **Autopoiesis & Enactivism** has 8.0 at rank 24, where the value for that rank is 7.0.
- **Social Systems Theory** has 7.8 at rank 25, against 7.0: exactly 0.8, which the rule counts.

Every other programme is within 0.5. Neither was among the significance proposals of 2026-10-14 (`WORK/importance/composite/proposals.json`).

### Stale records found on the way (read-only here)

- `WORK/importance/composite/report.md`, in its “stated” column, still gives:
  - Cybernetics ending in 1980 (now 1985);
  - Second-order Cybernetics ending in 1985 (now 1980);
  - Bayesian Brain ending in 2025 (now ongoing).
- `WORK/importance/composite/README.md`, L8, lists Second-order Cybernetics (1985, 1981) and
  Bayesian Brain (2025) as exceptions to the end rule. Both now follow it.

## Costs, per recommendation

| # | site changes | data and docs | measurement and solves | effort |
|---|---|---|---|---|
| 1 OR → discipline | river loses its largest band (39 programmes); one Lifecycles panel fewer; the network sphere becomes a balloon; the timeline bar becomes thin | `kind`, `end_year: null` in `paradigms.json`; `docs/data-review.md` sections 1, 2 and 4; method page (the OR example of an early start, “29 of the 40” and other hard-coded counts); composite README and precursors notes | composite rerun without OR (the common scale and the significance ranks shift; recheck the 0.8 rule for all), `pnpm river-index`, `pnpm river-solve` (order solved afresh, about 5 CPU-min), the river audit snapshot; check the pinned timeline test with a thin bar; `layout3d` test; no credits | half a day of agent work, plus Wolfgang's look at the river; undoes the decisions of 2026-10-17 and -18 |
| 1′ narrow to Systems Analysis | river band shrinks | new query, canon and description | about one programme's measurement (`WORK/extension.md` puts it near 1 000 credits), strengths of three influences re-measured (about 100 credits), `pnpm river-solve` | a day |
| 2 dissolve Computational Modelling | every view recolours; Lifecycles grouping by category changes; the legend has six entries | `CATEGORIES` and both palettes in `src/lib/config.ts` (one entry removed; rerun the palette checker on all pairs in both modes; `pnpm palette`; `tests/palette.test.ts`); four categories in `paradigms.json`; the table and paragraph in `docs/data-review.md`; `tests/model.test.ts` fixture | no measurement; no river re-solve (categories are not in `solveInputs`), but the cached river SVGs rebuild; the timeline lanes place as pinned (check `tests/layout/pinned.test.ts` and the engine snapshot) | one to two hours |
| 3 split Social & Relational | as 2, with a seventh colour back | two category names, seven memberships; palette checked on all pairs | as 2 | an hour on top of 2 |
| 4 CAS / C&O double count | the CAS and C&O bands thin a little | one query (`queries.json`), method-page Limits | `series`, `fields.py` (about 30 credits), precision and top-decile samples judged again, early tail, composite, `pnpm river-index`, `pnpm river-solve` (order kept, about 5 CPU-min), strength re-measured for the edited programme's 5–7 influences (about 30–40 credits each) | about 300–450 credits and half a day |
| 5 renames | labels in every view; longer names may fail the river's “every band labelled” audit (Free Energy Principle & Active Inference on a thin band) and the timeline's bar labels | `paradigms.json`, `descriptions.json`, `docs/data-review.md`, the method page's Limits (names Cynefin and Diverse Intelligence), `wikipedia.json` where idea keys carry the name, tests that name nodes | none; river snapshot with `vitest -u` after a look | one to two hours |
| 6 sharpen summaries | panel text | `descriptions.json` (Complexity Science) | none | minutes |
| 7 flag small programmes | a note on three Lifecycles panels or on their river bands | method page | none | an hour |
| 8 significances | network sphere sizes | two values in `paradigms.json`, rows in `docs/data-review.md` | none (significance is not in `solveInputs`) | minutes |
