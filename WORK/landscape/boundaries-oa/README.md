# Boundaries from OpenAlex alone: programmes into categories, works into paradigms

**State 2026-11-01: decided (Wolfgang).** The families stay as they are: they follow conceptual connections and the
lineages the histories describe as well as the literature's groupings, and the method page states the reasoning and these
figures. Kitano 2002 touches Network Science; Reynolds 1987, May 1974 and Huxley 1942 stay, each older than the programme it
leans to (`docs/data-review.md`, section 6). The two canon faults it found are corrected (below).
This check uses OpenAlex evidence only. The family analysis of 2026-10-20 (`../categories.md`,
`../families-revisited.md`) took 70 % of its weight from the site's own influences, people and works. This one
asks whether the literature, left to itself, groups the programmes and the shown works as the map does.

On every signal the seven categories score far above random partitions of the same sizes, and reach 76–83 % of
the best modularity Louvain finds. The literature finds four or five groups. It does not separate Complex Systems
from Dynamics & Self-Organisation. It joins Cybernetics & Systems with Social & Organisational Complexity on the
combined signal. It places the Network Approach to Psychopathology with Mind & Cognition and Cultural Evolution
with the Extended Evolutionary Synthesis. On co-citation it splits Symbiosis & Relational Ontologies in two. 150 of
the 168 shown works homed in a programme rank their home, or a paradigm they touch, first.

## Method

Inputs are the 50 programmes' measurement canons (`WORK/importance/biblio/canon.json`, 601 works) and queries
(`queries.json`). Every request went to OpenAlex with the project's API key and no other personal datum. The run
used 2 152 credits and about 25 MB of gzipped transfer; the ledger records each response's transfer from now on.

- **Co-citation** (`cocite.py`) counts the works citing both of two canons, for all 1 225 pairs. Seven pairs share
  eight canon works, which are left out of that pair's count. The count is divided by the geometric mean of the two
  canons' citers (Salton's cosine).
- **Citer topics** and **query topics** (`cocite.py`) are the cosine between the mixes of OpenAlex's 200 commonest
  topics: among a canon's citers, and among a query's matches. Both carry applications: a programme used in
  management shares management's topics.
- **Combined** is the mean of the three similarities' percentile ranks over all pairs, so each weighs the same.
- `analyse.py` scores the seven on a 6-nearest-neighbour graph of each similarity. It compares their modularity
  with 1 000 random partitions of the same sizes and with the best of 180 Louvain runs (resolutions 0.8, 1.0 and
  1.2, 60 seeds each). It cuts the runs' consensus at their commonest number of groups and at seven. Output:
  `report-programmes.txt`; the matrices are in `similarity.json`.
- **Works** (`works_ids.py`, `works_citers.py`, `analyse_works.py`). 226 of the 235 shown papers, books and
  software have an OpenAlex record (`works-ids.json`: 153 through the canon, 17 by a canon title, 52 by title and
  author, four checked by eye). For each, up to 200 citing works are sampled (seed 20261025) with their reference
  lists. Each citer counts for every programme whose canon it cites, the work itself left out of that canon. The
  score is the share p over the square root of the canon's citers in all of OpenAlex. A programme needs 10 citers
  in the sample to rank. The ranking by raw share is reported beside it. Every lean to another category is
  recounted without the top programme's most-cited canon work. Output: `report-works.txt`. The raw samples
  (151 MB) stay in `cache/`, outside git; `works-citers.json` keeps what the analysis reads.

## Programmes into categories

| similarity | modularity of the seven | random partitions | z | seven / best Louvain | groups found | ARI at that number | ARI at seven |
|---|---|---|---|---|---|---|---|
| co-citation | 0.429 | −0.023 ± 0.031 | 14.6 | 0.83 | 5 | 0.43 | 0.47 |
| citer topics | 0.432 | −0.021 ± 0.024 | 18.6 | 0.76 | 5 | 0.51 | 0.54 |
| query topics | 0.416 | −0.027 ± 0.027 | 16.5 | 0.78 | 4 | 0.34 | 0.45 |
| combined | 0.386 | −0.021 ± 0.022 | 18.7 | 0.82 | 4 | 0.50 | 0.57 |

Cohesion on the combined similarity, as the mean within a category over its mean to the rest, is highest for
Mind & Cognition (2.16) and Ecology & Earth Systems (1.97) and lowest for Complex Systems (1.32).

The consensus groupings below are those on co-citation and on the combined similarity, each cut at the number of
groups found and at seven.

1. **Complex Systems and Dynamics & Self-Organisation are one literature.** Co-citation puts sixteen of their
   nineteen programmes in one group, and so does the combined similarity at four groups. No variant cuts them
   along the map's line. Collective Behaviour (Dyn) and Artificial Life (CS) have the third-highest co-citation of
   all 1 225 pairs (0.18). Econophysics (Dyn) is nearest Complexity Economics and Agent-Based Modelling. The three
   Complex Systems programmes outside the block are Evolutionary Game Theory, Cultural Evolution and the Network
   Approach to Psychopathology (items 4, 5 and 7).
2. **Cybernetics & Systems and Social & Organisational Complexity.** On the combined similarity the ten form one
   group at four groups and at seven. On co-citation they split another way. Cybernetics, Second-order Cybernetics
   and Social Systems Theory join the Mind programmes (item 3). General Systems Theory, Systems Thinking and System
   Dynamics join the four social programmes at five groups, and stand alone at seven. Complexity Science and
   Complex Adaptive Systems lean to Social & Organisational Complexity on query topics alone (to Dynamics on citer
   topics, to their own category on co-citation): those are their applications in management, education and
   health. Cynefin's own category is its nearest on every signal but query topics, where Cybernetics & Systems is.
3. **The cybernetic triad and Mind.** On co-citation Cybernetics, Second-order Cybernetics and Social Systems
   Theory join the seven Mind programmes, with Biosemiotics. This is the chain `../families-revisited.md` found
   from other evidence.
4. **Network Approach to Psychopathology** (CS), placed by rule on 2026-10-21, falls with the Mind programmes in
   each of these groupings but co-citation at seven, where it stands alone. It is the least connected programme:
   its largest co-citation is 0.014, with Network Science.
5. **Cultural Evolution** (CS) falls with the Extended Evolutionary Synthesis in each of these groupings. The EES
   is its nearest programme (co-citation 0.11), Evolutionary Game Theory its second.
6. **Symbiosis & Relational Ontologies** holds together on the combined similarity at seven, joined by Ecological
   Anthropology and Cultural Evolution. On co-citation it is two literatures. For each of Actor-Network Theory,
   Assemblage Theory & New Materialism and More-than-Human Anthropology, its mean co-citation with Symbiogenesis,
   Gaia Theory, the EES and Biosemiotics is 6–12 % of its mean with the other two. The biological four are loose
   among themselves (0.006–0.043); on co-citation three of them join Ecology & Earth Systems and Biosemiotics the
   Mind group.
7. **Ecology & Earth Systems** keeps a core of six in each grouping, Ecological Anthropology the member that moves.
   Evolutionary Game Theory joins it on co-citation and stands alone on the combined similarity at seven.

## Works into paradigms

| works homed in | home first | a touched paradigm first | home 2nd or 3rd | another programme of the category | another category | no lean |
|---|---|---|---|---|---|---|
| a programme (168) | 139 (136) | 11 (13) | 12 (14) | 2 (2) | 2 (1) | 2 |
| a discipline (58) | – | 4 | – | 32 | 9 | 13 |

Bracketed: ranked by raw share. A discipline has no canon, so its works are tested for the category their
citers lean to. "No lean": no programme reaches 10 of the sampled citers, or the sample is under 20.

Leans to another category, with what survives the recount without the top canon work:

- **Reynolds's “Flocks, herds and schools”** (1987, Artificial Life) leans to Collective Behaviour: 25 % of its
  citers, 14 % without Vicsek and colleagues' model of 1995. Fewer than 10 of its citers cite Artificial Life's
  canon. Both rankings agree.
- **May's “Biological populations with nonoverlapping generations”** (1974, Population Ecology) leans to Chaos
  Theory: 45 %, and 25 % without his “Simple mathematical models” of 1976. It touches Dynamical Systems only.
- **“Systems Biology: A Brief Overview”** (2002, Systems Biology, CybSys) leans to Network Science: 10 %, 7 %
  without Barabási and Albert. The proposal of 2026-10-20 put the discipline in Complex Systems; the decision put
  it with the systems lineage.
- **Huxley's *Evolution: The Modern Synthesis*** (1942, Population Genetics) leans to the EES: 14 %, and 12 % without
  Pigliucci and Müller's book of 2010. That is the EES's critique of the synthesis; co-citation cannot tell
  critique from kinship.
- **No lean, on inspection.** The neural-network works (Rosenblatt 1958, Minsky and Papert 1969, Hopfield 1982,
  backpropagation 1986, AlexNet 2012) score Cybernetics first on 7–34 % of their citers. Without McCulloch and
  Pitts's paper of 1943 that falls to 1–4 %, so the lean is that one canon work's. Langton's “Computation at the
  edge of chaos” (1990) scores Self-Organised Criticality first, but by raw share Complexity Science, which it
  touches, draws 44 %. Volterra's paper of 1926 leans on 12 to 14 citers.

Within a category the home ranks second or third twelve times, and two works lean to another programme of
their category. They are neighbours along a lineage: Ashby's *Introduction to Cybernetics* (1956) and Buckley's
*Sociology and Modern Systems Theory* (1967) to the other systems programmes, Rao and Ballard (1999) and the
Helmholtz machine (1995) to Active Inference, Haraway's *Staying with the Trouble* (2016) to Assemblage Theory,
Meadows's *Thinking in Systems* (2008) to System Dynamics. The two scorings disagree on several of these.

## For the measurement

Both faults this check found are corrected (2026-11-01; `docs/data-review.md`, section 1): von Foerster's essay of 1979
now has its record in Second-order Cybernetics' canon, the BCL volume of 1974 has none, and the alias audit that the
Self-Organised Criticality fault led to removed 39 wrong aliases across the canon. Work 273 still draws no citer
sample here, because its record is the canon's.

## Reading the evidence

Co-citation shows who reads two programmes together, and topic mixes show where their words are used. A
category built on a shared idea across disciplines, as Symbiosis & Relational Ontologies is, can be right and
still split here. A disagreement marks a placement to defend or revise; on its own it decides nothing. A change
of category also moves the river's regions, which the band order reads, so it calls for a re-solve.
