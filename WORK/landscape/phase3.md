# Phase 3: the second tier – econophysics, 4E cognition, cultural evolution, process philosophy

**Done (2026-10-20) and merged.** All four candidates of `second-tier.md` passed the significance check
and are in the data: Econophysics & Sociophysics (66), Embodied & Extended Cognition (67) and Cultural
Evolution (68) as measured programmes, Process Philosophy (69) as a discipline; Complexity Economics (33) is
measured on a query v2 disjoint from econophysics; influences 210–230 are sourced and judged; the river is
solved afresh for 47 programmes. `docs/data-review.md` keeps the decisions and their evidence (sections 1, 2,
4 and 5); this file keeps the evidence of the batch and its open points. 1 881 keyed OpenAlex credits (834 of
them for the strength measurement), no request carrying personal information; one river solve.

## 1. The significance check

**The bar** (Wolfgang, 2026-10-20). A programme passes if its measured uptake would rank above at least the
weakest current programme by the uptake-rank rule the significance values use (the maximum of the uptake
index I over 1925–2024, `WORK/importance/composite/index.json`). A discipline passes if it has at least three
documented, sourced influences to or from current entries.

**The programmes, measured** (I max; the weakest programme, Complexity Sociology, has 0.076):

| candidate | I max | uptake rank of 47 | before measurement (`second-tier.md`'s estimate from P) |
|---|---|---|---|
| Econophysics & Sociophysics | 1.02 | 28 | ~1.64, rank ~19 |
| Embodied & Extended Cognition | 1.85 | 16 | ~1.70, rank ~19 |
| Cultural Evolution | 0.58 | 36 | ~0.73, rank ~33 |

All three pass by a factor of 7.7 or more; the estimates were applied first and held.

**Process philosophy, a discipline: five documented, sourced influences**, each read at the source in
the author's library or at a record:

1. → **Dissipative Structures & Synergetics (17)**: Prigogine & Stengers, *Order Out of Chaos* (Bantam 1984;
   *La Nouvelle Alliance*, Gallimard 1979): ch. III, section “Process and Reality: Whitehead”
   (pp. 93–96), on Whitehead's “philosophy of relation” and “of innovating becoming”, after a section on
   Bergson; and the conclusion (p. 310): “The direction which the microscopic theory of irreversibility takes
   gives a new content to the speculations of Whitehead and Heidegger”. Dated 1984, the edition read: whether
   the French edition of 1979 has the section was not found.
2. → **General Systems Theory (4)**: Bertalanffy 1968, *General System Theory*: the organismic
   conception, developed in the 1920s “with parallel developments in the Anglo-Saxon countries (Whitehead,
   Woodger, Coghill and others)” (p. 208), and “An atom, a crystal, or a molecule are organizations, as
   Whitehead never failed to emphasize” (p. 47); *Science and the Modern World* in the references.
3. → **Actor-Network Theory (45)**: Latour 2004, “Why Has Critique Run out of Steam?” (Crit. Inq. 30:225,
   doi:10.1086/421123): “Of all the modern philosophers who tried to overcome matters of fact,
   Whitehead is the only one who … tried to get closer to them”, on the bifurcation of nature, citing
   Stengers's *Penser avec Whitehead* (2002).
4. → **More-than-Human Anthropology (46)**: Haraway 2008, *When Species Meet*: “I think this is
   what Alfred North Whitehead might have meant by a concrescence of prehensions” (ch. 1), and Whitehead's
   propositions read through Stengers (chs 3 and 10).
5. → **Assemblage Theory & New Materialism (47)**: DeLanda 2002, *Intensive Science and Virtual Philosophy*,
   the multiplicity his reconstruction builds on “makes its first appearance … in 1966 in
   Deleuze's book on Bergson” (ch. 1, n. 1), and “Deleuze was greatly influenced by those philosophers (such as
   Henri Bergson) who were the harshest critics of the reversible and uncreative temporality of classical
   science” (ch. 3); Deleuze's *Le Pli* (1988), ch. 6, on Whitehead's event (`second-tier.md`). With Deleuze
   counted in process philosophy (Wolfgang, 2026-10-20) it is Foundation 8, dated 1997; the evidence is in its
   row of `docs/data-review.md`.

**Result: all four pass.** None is dropped.

## 2. The econophysics split

Complexity Economics' query v1 held “econophysics” and the minority game. **v2** drops both and excludes every
work the positive terms of the econophysics query match, so the two share no work (counted at OpenAlex: 0).
The minority game goes to econophysics as the statistical physics of the El Farol problem (Challet & Zhang
1997, Physica A); Complexity Economics keeps the El Farol bar problem. **Effect on Complexity Economics:**
matched works 3 905 → 1 604; precision 0.96 / 0.95 (1980–99 / 2000–26, against 0.91 / 0.84); top-decile core
share 0.80 / 0.72 / 0.43 (1980–99 / 2000–11 / 2012–24, the last era enlarged to 50); recall 0.36 (0.46); uptake
maximum 1.18 → 0.81, rank 27 → 32; the measured peak 1994–2005 (the record had 1994–2010), the end still 2015
(D 2018, range 2012–2021, 91 % of resamples end); significance 7.5 kept (rank 32 gives 7.0, under the rule's
0.8). Moved out with it: the key concept “Econophysics” (and “El Farol and minority games” became “El Farol bar
problem”, with “Artificial stock market” added), Mandelbrot's affiliation, the econophysics in Farmer's key note
(Farmer has an affiliation on both now), the Ngram phrase “econophysics” (replaced by “agent-based computational
economics”), two case tags (Tehran stock exchange, the Brexit episode) and the econophysics sentence of the
description. ABM → Complexity Economics (67) rose 7 → 8 on the re-measured reach.

## 3. Placement by the evidence graph

`WORK/landscape/categories/families.py`'s combined graph, with the second-order cybernetics overlap zeroed as in
`families-revisited.md`, and influence strength alone (undirected):

| entry | evidence inside its family | strength inside | alternative tested | modularity (evidence / strength), placed vs alternative |
|---|---|---|---|---|
| 66 in Dynamics & Self-Organisation | 0.51 (0.49 in Complex Systems) | 0.64 | Complex Systems | 0.4485 / 0.370 vs 0.4477 / 0.360 |
| 67 in Mind & Cognition | 0.87 | 0.87 | – | – |
| 68 in Symbiosis & Relational Ontologies | 0.43 (0.42 in Complex Systems) | 0.23 | Complex Systems; Ecology & Earth Systems | 0.4485 / 0.370 vs 0.442 / 0.376; 0.440 / 0.368 |
| 69 in Symbiosis & Relational Ontologies | 0.63 (0.24 Dynamics, 0.13 Cybernetics & Systems) | 0.65 | – | – |

The brief expected econophysics in Complex Systems; both measures put it with the physics it came from, beside
Collective Behaviour. Cultural Evolution splits the measures: its people, works and literature tie it to the EES
(Feldman, Laland; 100 shared works), its influences to Complex Systems (Population Genetics, Evolutionary Game
Theory, Agent-Based Modelling, 0.61 of its strength). It follows the evidence graph, the record's measure; on
strength alone it and Population Ecology (0.24) sat under a quarter. **Decided (Wolfgang, 2026-10-21): Complex
Systems**, by its lineage and method (`cultural-evolution-family.md`; `docs/data-review.md`, section 4).

## 4. Measurement (`WORK/importance/biblio/`)

| id | query | precision to1979 / 1980–99 / 2000–26 | matched works | top-decile core share 1980–99 / 2000–11 / 2012–24 | recall |
|---|---|---|---|---|---|
| 66 | v3 | 1.00* / 0.76 / 0.92 | 7 348 | 0.84 / 0.80 / 0.16 | 0.62 (8/13) |
| 67 | v1 | 0.14* / 0.83 / 0.79 | 17 708 | 0.32 / 0.20 / 0.24 | 0.62 (8/13) |
| 68 | v1 | 0.47* / 0.82 / 0.80 | 3 472 | 0.83 / 0.66 / 0.72 | 0.29 (4/14) |

\* all hits judged or before the programme. What the versions fixed (econophysics): v1's “sociophysical” (the
psychology of the social-physical environment), the rational and median voter models of political economy and
scraped cited-by lists; v2 dropped the term, which stemming still matched through “sociophysics”, so v3 gates
sociophysics to physics, opinion and voting terms. The 4E query excludes cognitive radio, which stemming reaches
from “distributed cognition”; its applied fringe (education, marketing, design) counts as uptake and shows in its
low core share.

**Artefact checks.**

- **Matches before the start**: every one judged (`exclusions/66–68.txt`): 34, 26 and 23 works before 1995, 1991
  and 1981. Precursors: Osborne 1959, Ingber 1984, Galam, Gefen & Shapir 1982, Weidlich 1983–94, the probability
  theory of the voter model (Föllmer 1980, Cox 1989, Cox & Durrett 1991), Brock 1991, Vassilicos et al. 1993;
  Brown, Collins & Duguid 1988–89, Clancey 1989, the Vanderbilt group's anchored instruction (1990), Zhang 1990,
  Silver 1990; Dobzhansky 1967, Cavalli-Sforza & Feldman 1973–79, Durham 1976, Blick 1977, Mundinger 1980,
  Lumsden & Wilson 1980. Records citing the canon before its earliest work: 3, 12 and 6 wrong or misdated ones out
  of C (one of 1923 and fifteen of 1920 lie before the counts); 4E's robotics citers of Brooks's “Intelligence
  without representation” of 1988–90, which circulated before its 1991 printing, stay. Dunn 1970 (Southeast Asian
  prehistory read with population-genetic concepts) stays as an application.
- **Top works over all works**: no programme-year of the four (T never exceeds 0.8 U).
- **Canon years' share of G at its maximum**: 66 0.32, 67 0.71, 68 0.77, 33 0.73. Over the 47 programmes the
  canon years give more than half of G at its highest for 32 (the method page).
- **Early-decade correction**: each window runs start to start + 9, judged in full or by decade samples of 40.
- **Overlaps with the neighbours' queries** (works matching both, all years, as a share of the smaller
  programme's matched works; `biblio/probes/p3-overlap.json`): econophysics with Complexity Economics 0, Phase
  Transitions 306 (4.2 %), Network Science 197 (2.7 %), Self-Organised Criticality 34 (0.5 %), Agent-Based Modelling
  362 (4.9 %), Chaos Theory 63 (0.9 %); 4E with Autopoiesis & Enactivism 750 (6.4 %), the Dynamic Systems Approach
  156 (6.1 %), Predictive Processing 103 (2.3 %), Artificial Life 52 (0.6 %); cultural evolution with the EES 100
  (6.3 %), Evolutionary Game Theory 34 (1.0 %), Ecological Anthropology 1 (0.1 %), Agent-Based Modelling 114
  (3.3 %). The largest, 6.4 %, is far from a double count (CAS and Complexity & Organisation shared 41 % before CAS
  v2).
- **Books**: the eleven new Ngram phrases rise after their programmes' starts (econophysics nil before 1980,
  cliodynamics nil before 2000); “extended mind” has a floor of about 5e-10 in other senses before 1991.

**Dates by the measurement** (`docs/data-review.md`, section 1): 66 1995–2015 (ended in every resample, D 2015),
peak 2000–2007; 67 1991–, peak 2002–2013 (0.73 of its height over 2020–24); 68 1981–, peak 2004–2010 (0.85).
Significance by the uptake-rank rule: 7.0, 7.5, 7.0. The scale pin holds: over 47 programmes the live ratio
s_Gt/s_Gc is 73.2, 5.7 % below the pinned 77.6; no other programme's G moved.

**Changes the pipeline made to other programmes' records**, all refreshes of stale files: `peaks.json` took the
current end years; `canon.json` took Ecological Economics' recall on its v2; Ecological Economics' institutes were
counted on its v2 (its I max 1.311 → 1.307); `trajectories.py` takes the seven current categories.

## 5. Influences and strengths

210–230, sourced in `docs/data-review.md`, section 5, and judged in
`WORK/importance/strength/judgements/part-6.json` (`.md`). Changed from the proposed strengths: Phase
Transitions → Econophysics 7 → 6 (reach inside the background's upper band), Complexity Economics and Network
Science → Econophysics 5 → 6, Artificial Life → Embodied & Extended Cognition 5 → 4 (reach inside the background),
Cultural Evolution → EES 6 → 7. Ecological Economics → Planetary Boundaries (195), measured again on Ecological
Economics' v2, now has its reverse 2.2 points above; its direction is kept for the documented act and flagged.

## 6. River

One `pnpm river-solve`, the band order searched afresh from the pinned one with each new band after its strongest
partner (lane cost 15 854 → 9 571, best of four seeds; 7.6 CPU-minutes). The audit: no gap below 4 px, every band
labelled, closest approach 5.2 px; five bands turn back where three did, and one goes up and down. Looked at in
both readings and both themes, with Econophysics and Cultural Evolution selected, beside the network view
(Process Philosophy selected) and Lifecycles in columns by category. Size: shape and shade is 88 KB gzipped and
5 996 elements, under the 100 KB and 6 300 budgets; a programme adds about 130 elements, so the element budget
holds two more.

## Open points

- **Cultural Evolution's family: Complex Systems** (Wolfgang, 2026-10-21; section 3).
- **Works per entry: settled (Wolfgang, 2026-10-21).** The three programmes show five works each, chosen as
  the most cited and most typical (`docs/data-review.md`, section 6). The measured canon is its own list, frozen
  with the works these programmes showed when it was resolved, so the trim moved no index and no pin
  (`WORK/importance/composite/README.md`, “The canon”).
- **Process Philosophy → the EES or Systems Biology** through Nicholson & Dupré 2018 is not drawn: its uptake in
  either literature was not checked.
- **Prigogine & Stengers' Whitehead section in the French edition of 1979** was not seen; 210 is dated 1984.
- `scripts/top_enlarge.py` selects Ecological Economics' 2000–11 and 2012–24 top-decile eras for enlargement (its
  v2 samples were not enlarged); left as they are, outside this batch.
- Cliodynamics is a concept of Cultural Evolution, not a node (about 200 journal articles since 2010).
