# Refactoring between old and new entries, and the two strands of Social & Relational Complexity

**Complete; its clear cases are carried out** (`overview.md`, “Revised plan”; `docs/data-review.md`).
It uses the names of the time (General & Critical Complexity is Complex Thought & Critical Complexity).
Every number is computed offline from the repository's data and the OpenAlex cache under
`WORK/importance/biblio/cache/`; no request was made. The throwaway scripts that produced them have been deleted.

## The answers

**1. The two strands of Social & Relational Complexity are barely linked: they are two conversations
that share a stance, not one conversation.** The relational half (Actor-Network Theory, Assemblage
Theory & New Materialism, More-than-Human Anthropology) and the complexity-thought half (General &
Critical Complexity, Complexity Sociology, Complexity & Organisation, Cynefin) share no affiliated
person, no work and no canon work, and almost no founder: Morin, Cilliers and Juarrero appear only
on one side, Latour, Deleuze and Haraway only on the other, except in the notes of the two
influences that cross. Those two run from the relational side into the complexity side (2003 and
2005), so 2 of the 12 possible pairs across the halves are linked, against 2 of 3 inside the
relational half and 4 of 6 inside the complexity half. Their literatures are close to the map's
background of unconnected programmes: the sampled works' topics have a cosine of 0.05 across the
halves against 0.41 and 0.35 within them (the background median is 0.015, its 90th percentile
0.19), and where the cache holds a citation measure across the halves it is 0.0–4.0 %, on a handful
of works. What they share is an attitude – the critique of computational, “restricted” complexity –
four sources from other families, and two ancestors read differently (Bateson; Stengers, as
Prigogine's co-author on one side and Latour's ally on the other). **Make them two categories**, as
the audit proposed. The case rests on people, works, founders and literature, not on modularity,
which the split leaves where it is (0.414 against 0.418), because both halves draw mostly from
outside. No other cut does better on both counts. The extension strengthens the split: the screen's
social-science candidates would join the complexity half, and process philosophy would give the
relational half a root of its own.

**2. Seven refactorings are clear, and all fit inside the extension batch.** Evolutionary
Computation takes the genetic algorithm and the classifier system from Complex Adaptive Systems,
with Holland's 1962 influence re-targeted to it. Cognitive Science & Symbolic AI makes Connectionism
& Deep Learning a discipline of neural networks (renamed), with Minsky and Papert moving across and
connectionism carried by two critiques between the two AIs. Population Genetics gives Evolutionary
Game Theory the biological source it lacks. Population Ecology takes May's 1974 population paper
from Dynamical Systems. Systems Ecology and Ecological Economics stay two programmes, joined by a
handover edge, with Costanza moved and one boundary to settle: emergy, which is most of Systems
Ecology's literature since 2000. Collective Behaviour forces the rename of Self-Organisation Theory
but takes none of its literature. Urban Science takes Geoffrey West from Complexity Science. An
eighth, econophysics out of Complexity Economics (a third of its sampled literature since 2000),
is as clear in the data but belongs to the second tier. Systems Biology overlaps neither
Symbiogenesis nor Autopoiesis, and the EES and biosemiotics take nothing from their neighbours. The
discipline layer is consistent and has nothing redundant; by the screen's own argument for a foil,
computation and economics are missing, and Information Theory sits in a family that holds none of
its targets.

## 1. Social & Relational Complexity: how deeply the two strands are linked

### Influences

| | pairs possible | influences | density | strength sum | affinity (layout weights) | affinity per pair |
|---|---|---|---|---|---|---|
| within the relational half (R) | 3 | 2 | 0.67 | 14 | 1.40 | 0.47 |
| within the complexity half (C) | 6 | 4 | 0.67 | 24 | 1.98 | 0.33 |
| between the halves | 12 | 2 | 0.17 | 11 | 1.10 | 0.09 |

The eight influences among the seven, by year:

| id | source → target | type, strength | year | what carries it | half |
|---|---|---|---|---|---|
| r143 | General & Critical Complexity → Complexity & Organisation | Foundation 5 | 2001 | Richardson & Cilliers, guest editors of *Emergence* 3(1) | C |
| r144 | Complexity & Organisation → Cynefin | Critique 6 | 2002 | Snowden 2002, “Complex acts of knowing” | C |
| r148 | General & Critical Complexity → Cynefin | Foundation 7 | 2002 | Snowden 2002 cites Juarrero and Cilliers | C |
| r155 | Assemblage Theory → Cynefin | Foundation 6 | 2003 | Kurtz & Snowden 2003 cite DeLanda 1997 | **R → C** |
| r126 | Actor-Network Theory → Assemblage Theory | Foundation 7 | 2004 | Bennett 2004 draws on Latour's actants | R |
| r132 | General & Critical Complexity → Complexity Sociology | Foundation 6 | 2005 | Urry 2005, Walby 2007 | C |
| r138 | Actor-Network Theory → Complexity Sociology | Foundation 5 | 2005 | Urry 2005 builds global complexity on Latour 1999 | **R → C** |
| r122 | Actor-Network Theory → More-than-Human Anthropology | Foundation 7 | 2010 | Kirksey & Helmreich 2010 | R |

- **Direction.** Both crossings run from the relational half into the complexity half; nothing runs back.
- **Grounding.** Each crossing rests on one citing work: Kurtz & Snowden's citation of DeLanda, and
  Urry's of Latour. In the citation measure, Cynefin's 320 works of 2010–24 cite the Assemblage canon
  0 times; 4 of Complexity Sociology's 100 cite the ANT canon (table below).
- **Types.** All eight are Foundation or Critique. The only critique among them is inside the
  complexity half (Complexity & Organisation → Cynefin).

### Where each programme's ties go

Affinity as the layout weighs it (strength out of 10 times the type weight, plus 0.5 per work that
touches another paradigm):

| programme | own half | other half | outside the seven | largest outside partners |
|---|---|---|---|---|
| Actor-Network Theory | 1.40 | 0.50 | 0.92 | Gaia 0.80, ABM 0.12 |
| More-than-Human Anthropology | 0.70 | 0 | 1.72 | Symbiogenesis 1.00, Cybernetics 0.45 |
| Assemblage Theory & New Materialism | 0.70 | 0.60 | 1.34 | Dynamical Systems 0.60, Self-Organisation Theory 0.50 |
| General & Critical Complexity | 3.30 | 0 | 3.28 | Cybernetics 0.63, Second-order Cybernetics 0.60 |
| Complexity Sociology | 1.60 | 0.50 | 2.37 | CAS 1.00, Self-Organisation Theory 0.54 |
| Complexity & Organisation | 1.18 | 0 | 2.44 | CAS 0.98, Complexity Science 0.50 |
| Cynefin | 0.88 | 0.60 | 0.96 | CAS 0.60, ABM 0.18 |

Half by half: the relational half holds 1.40 inside, 1.10 to the other half and 3.98 outside; the
complexity half 3.48 inside, 1.10 across and 9.05 outside. Neither half is a closed family – both
draw mostly from outside – which is why the split does not raise modularity.

### Shared sources from other families

| source (family) | into the relational half | into the complexity half |
|---|---|---|
| Self-Organisation Theory (Dynamics) | Assemblage (Foundation 5) | G&CC, Complexity Sociology (Synthesis 6 each), C&O (Application 6) |
| Agent-Based Modelling (Computational) | ANT (Critique 4) | Complexity Sociology, Cynefin (Critique 6 each) |
| Complexity Science (Complex Systems) | Assemblage (Application 4) | G&CC (Critique 7) |
| Cybernetics (Cybernetics & Systems) | More-than-Human (Synthesis 5) | G&CC (Synthesis 7) |
| only into R | Gaia, Symbiogenesis, Ecological Anthropology, Autopoiesis, Dynamical Systems | |
| only into C | | CAS (3 programmes), Systems Thinking (2), Second-order Cybernetics, Connectionism, Social Systems Theory, Chaos, GST |

Four of the sixteen outside sources feed both halves (Jaccard 0.25). Two of the four are critiques
from the computational side (ABM into ANT, Complexity Sociology and Cynefin; Complexity Science into
G&CC): **the one thing the halves share is a position against simulation-led complexity**, which
Latour et al. 2012, Morin 2005, Byrne & Callaghan 2014 and Snowden each take in their own terms (the
descriptions of 45, 48, 49 and 51). CAS, the complexity half's main source, feeds no relational
programme.

Overlap of each pair's whole neighbourhood (sources and targets, Jaccard): 0.04 on average within
the relational half, 0.21 within the complexity half, 0.11 across. The relational programmes share
almost no neighbours with each other apart from ANT: what holds that half together is ANT's two
Foundation 7 edges and a shared literature (below), not common sources.

### People and works

| | relational half | complexity half | across |
|---|---|---|---|
| people affiliated (per programme) | ANT 7, More-than-Human 10, Assemblage 12 | G&CC 8, Complexity Sociology 8, C&O 15, Cynefin 7 | |
| people in two programmes | 1 (Haraway: More-than-Human, Assemblage) | 3 (Cilliers and Richardson: G&CC, C&O; Juarrero: G&CC, Cynefin) | **0** |
| work links (a work's home and the programmes it also shaped) | 0 | 6 (*The Origins of Order*, *Hidden Order*, *Complexity and Postmodernism*, *Intelligence de la complexité*) | **0** |
| canon works in two canons | 0 | 0 | **0** |

The people of the relational half are affiliated elsewhere only with Gaia and Ecological Anthropology;
those of the complexity half with General Systems Theory, Self-Organisation Theory and Resilience
Thinking.

### Literatures

Citation reach is the share of the target's matched works of 2010–24 that cite the source's canon;
the reverse the same the other way; overlap is the works matched by both queries, from each target's
start to 2024, as a share of the target's. For scale, the background of 30 unconnected pairs has a
reach of median 0.21 % and 90th percentile 2.9 %, and a vocabulary overlap of median 1.2 % and 90th
percentile 2.7 % (`WORK/importance/strength/README.md`). The cache holds the measure for 12 of the 21
pairs among the seven, and for 4 of the 12 cross pairs.

| pair | half | reach | reverse | overlap (share of target) |
|---|---|---|---|---|
| ANT → Assemblage | R | 8.5 % | 5.9 % | 265 (5.9 %) |
| ANT → More-than-Human | R | 7.9 % | 1.6 % | 158 (2.7 %) |
| C&O → Cynefin | C | 3.8 % | 1.8 % | 26 (7.3 %) |
| G&CC → C&O | C | 2.6 % | 0.2 % | 35 (1.0 %) |
| G&CC → Cynefin | C | 0.9 % | 0.0 % | 1 (0.3 %) |
| G&CC → Complexity Sociology | C | 0.0 % | 0.5 % | 5 (3.7 %) |
| ANT → Complexity Sociology | across | 4.0 % (4 of 100 works) | 0.1 % | 5 (3.7 %) |
| Assemblage → Cynefin | across | 0.0 % (0 of 320) | 0.0 % | 0 |
| G&CC → More-than-Human (background pair) | across | 0.1 % | – | 32 (0.6 %) |
| G&CC → Assemblage (background pair) | across | 0.1 % | – | 29 (0.6 %) |

The other eight cross pairs were never measured; filling them would cost about 30 credits each and
was not done here.

**Topics and keywords of the sampled works.** Each of the seven has 49–97 sampled works since 2000
(the precision and top-decile samples, `WORK/importance/biblio/samples/` and `top/samples/`), each
with its OpenAlex topic, subfield and keywords. The cosine similarity of those distributions covers
all 21 pairs:

| | topic | subfield | keywords |
|---|---|---|---|
| within the relational half (3 pairs) | 0.41 | 0.59 | 0.16 |
| within the complexity half (6 pairs) | 0.35 | 0.45 | 0.22 |
| across (12 pairs) | **0.05** | 0.30 | **0.017** |
| all 780 pairs of the 40 programmes: median / 90th percentile | 0.015 / 0.19 | 0.13 / 0.46 | 0.006 / 0.054 |
| for calibration: Predictive Processing – Active Inference | 0.52 | 0.99 | 0.35 |

No cross pair reaches the 90th percentile of topic similarity (the highest is ANT – Complexity &
Organisation, 0.12, on information-systems research), and the halves share no sampled work. Each
programme's nearest neighbours by topic stay in its half or leave the seven: More-than-Human and
Assemblage are each other's nearest (0.71, the highest among the seven), then ANT and Ecological
Anthropology; G&CC and Complexity Sociology are each other's (0.65), then C&O, CAS and Complexity
Science; Cynefin's nearest are Systems Thinking (0.65) and System Dynamics (0.60), then C&O (0.49).
The leading topics say the same: posthumanist ethics, human–animal geographies, information-systems
theory for the relational half; chaos and complexity in education, critical realism, complex systems
and decision making, leadership for the complexity half.

### Founders

Names found in each programme's description, key concepts, people and their notes, works and their
notes, and the notes of its influences:

| founder | relational half | complexity half |
|---|---|---|
| Morin | – | G&CC, Complexity Sociology |
| Cilliers | – | all four |
| Juarrero | – | G&CC, Cynefin |
| Prigogine | – | G&CC, Complexity Sociology, C&O |
| Kauffman, Holland | – (Kauffman only in DeLanda's debt to Complexity Science) | Complexity Sociology, C&O, Cynefin |
| Latour | ANT, Assemblage | Complexity Sociology, only through r138 (Urry citing Latour) |
| Deleuze, DeLanda | Assemblage | Cynefin, only through r155 (Kurtz & Snowden citing DeLanda) |
| Haraway | More-than-Human, Assemblage | – |
| Bateson | More-than-Human (Ingold, Kohn) | G&CC (Morin at the Salk Institute) |
| Stengers | ANT (her cosmopolitics, with Latour) | Complexity Sociology, C&O (Prigogine & Stengers 1984 cited in r134, r140) |
| Strathern, Whitehead | nowhere in `src/data/` | nowhere |

Apart from the two crossing influences, the halves cite disjoint founders. Two ancestors are named
on both sides, and each side takes something different from them: Bateson, through Cybernetics
(Ingold's ecology of mind; Morin's systems epistemology), and Isabelle Stengers, who is the closest
thing to a shared founder – the complexity half cites her as Prigogine's co-author, the relational
half as Latour's ally in cosmopolitics. She is affiliated on the map only with Self-Organisation
Theory, which is also the one outside source that feeds both halves most (four of the seven).
Strathern and Whitehead, both central to the relational programmes' own accounts of their lineage,
are absent from the data altogether, which supports the screen's case for process philosophy as a
discipline (candidate 10); Stengers's *Thinking with Whitehead* would be one of its edges.

**Does the literature treat them as one conversation?** Not on this evidence. The bridges the data
records are individual: Urry's global complexity built on ANT, and Snowden's use of DeLanda. Both are
from the complexity side reaching for relational authors, in 2003–05, and neither left a citation
trace in the receiving literature after 2010. Whether a handbook of the field (for example Byrne &
Callaghan 2014) treats ANT and assemblage theory as part of complexity social science was not
checked here, since it needs the text.

### Categories under each cut

Modularity of the families over the affinity graph (the audit's measure, reproduced: 0.364 for the
current seven and 0.418 with Computational Modelling dissolved):

| scheme | families | modularity (types and works) | strength and works |
|---|---|---|---|
| current | 7 | 0.364 | 0.319 |
| Computational Modelling dissolved (the accepted restructure) | 6 | 0.418 | 0.378 |
| … and Social & Relational split R / C | 7 | 0.414 | 0.376 |
| … no split, More-than-Human Anthropology into Living & Earth Systems | 6 | 0.422 | – |
| … no split, the whole relational half into Living & Earth Systems | 6 | 0.422 | 0.386 |
| … C&O and Cynefin into Cybernetics & Systems | 6 | 0.394 | 0.363 |
| … three-way: R, G&CC + Complexity Sociology, C&O + Cynefin | 8 | 0.400 | 0.365 |

The internal share of the joined category is 48 %; split, the relational half keeps 36 % and the
complexity half 41 %, because the 1.10 of affinity across goes outside both.

**Reading.**

- **Two categories.** Everything except the graph's modularity separates them: people, works,
  canons, founders, topics and citations. The modularity is flat because the halves are small and
  draw mostly from outside, not because they draw on each other. The audit, looking only at modularity,
  called the split a reading choice rather than a finding; the other measures make it a finding.
- **The alternative cut is not better.** Moving More-than-Human Anthropology (or the whole relational
  half) to Living & Earth Systems scores 0.004 higher and follows its strongest tie
  (Symbiogenesis 1.0), but its literature is Assemblage's (topic 0.71) and ANT's, not Ecological
  Anthropology's (0.23), and it would put ANT and new materialism in a natural-science family. The
  three-way cut and moving the practice pair to Cybernetics & Systems both lose modularity, and the
  first needs an eighth colour.
- **Inside the complexity half** there is a seam too: G&CC and Complexity Sociology are a theory pair
  (topic 0.65), C&O and Cynefin a practice pair whose literature sits beside Systems Thinking and
  System Dynamics. But the half is held by three shared people, six work links and its common
  sources (CAS into three of four), and splitting it costs modularity: keep it whole.
- **The extension favours the split.** Of the screen's candidates, Social Network Analysis, Urban
  Science, Sustainability Transitions and Cultural Evolution would go to the complexity half, making it
  the family of complexity in the social sciences; process philosophy would go to the relational
  half as its discipline. Joined, with the second tier, the family would reach 12 entries in two conversations.
- Names, as the audit had them: “Relational & More-than-Human” and “Complexity in Society &
  Organisation”. The colour freed by dissolving Computational Modelling pays for it.

## 2. Refactoring between the old entries and the new

The new entries have no data yet, so for them the evidence is `candidates.md` and
`WORK/extension.md`; for the old ones it is their records, people, works and influences, and the
sampled works of their measured literatures (title, OpenAlex topic and keywords of the precision and
top-decile samples, 70–230 works per programme). A sample share is a rough estimate of how much of a
literature a new query would claim: the samples mix random and top-decile works, and a title is not
an abstract.

### The cases, ranked by how clear they are

**1. Evolutionary Computation & Swarm Intelligence takes the genetic algorithm and the classifier
system from Complex Adaptive Systems. Very clear.**

- *Evidence.* CAS lists “Genetic algorithms” and “Classifier systems” among its key concepts, and
  its query has a branch for “learning classifier system”; 25 of CAS's 149 sampled works (7 of 70
  since 2000) are classifier-system papers (XCS, Pittsburgh classifier systems, symbolic
  regression), which is evolutionary machine learning, not SFI's complex adaptive systems. The
  genetic algorithm (1975) is eleven years older than CAS (1986), and r161, Cellular Automata → CAS
  (Holland 1962, “Outline for a logical theory of adaptive systems”), is an early influence into CAS
  that is really the root of Holland's adaptive-systems line.
- *Change.* CAS drops the two concepts and the classifier-system branch of its query. r161 re-targets
  to Evolutionary Computation (still an early influence, 1962 against a start of 1966 or 1975), and a
  new Evolutionary Computation → CAS (Foundation, 1986: Holland brings genetic algorithms and
  classifier systems to the SFI workshop, as CAS's description says) carries the debt. John Holland
  gains a key affiliation with the new programme; Stephanie Forrest stays on CAS.
- *Also at the boundary.* Artificial Life's query has an “evolutionary robotics” branch: 15 of its
  124 sampled works since 2000 are evolutionary robotics, and 32 of 124 name genetic algorithms,
  evolutionary optimisation or swarm optimisation. Assign evolutionary robotics to one of the two
  queries before measuring, or the new band double-counts a quarter of Artificial Life's.
- *Cost.* CAS's query changes, so CAS is measured again – but its query changes anyway with the
  accepted removal of the CAS / Complexity & Organisation double count, so both edits go into one
  re-measurement (the audit's estimate for one: 300–450 credits and half a day). One edge moved,
  one added, one affiliation.

**2. Cognitive Science & Symbolic AI turns Connectionism & Deep Learning into a discipline of
neural networks, with connectionism as the debate between the two. Very clear.**

- *Evidence.* The node runs from the perceptron (1958) to transformers, peaks in 2012–2026 and is a
  discipline; “connectionism” is the name of the 1980s programme in cognitive science (the audit's
  rename to “Neural Networks & Deep Learning”). Marvin Minsky and Seymour Papert are affiliated with
  it for *Perceptrons* (1969), which their own notes call “the critique behind the lull”: they are
  the symbolic AI the new discipline holds. Herbert Simon, on Complexity Science and OR, is the
  co-founder of symbolic AI with Newell.
- *Change.* Rename to Neural Networks & Deep Learning. Minsky and Papert move to Cognitive Science &
  Symbolic AI. Two critiques between the two disciplines carry what “connectionism” meant
  (a critique's source is the side criticised, as in ABM → Cynefin): Neural Networks → Cognitive
  Science & Symbolic AI (1969, *Perceptrons*) and the reverse (1986, the PDP volumes against rules
  and symbols; both to check at the source). Simon
  gains a key affiliation. Cilliers's debt (r130, connectionist networks as the model of complex
  systems, 1998) stays where it is.
- *Layer.* Mind & Cognition gets two disciplines, the two traditions of AI, which is the split the
  family's programmes position themselves against (enactivism and the dynamical approach against
  cognitivism; predictive processing out of the neural side).
- *Cost.* Disciplines are not measured: two edges, three affiliations, a rename, the timeline lanes.

**3. Population Genetics gives Evolutionary Game Theory its biological source. Very clear.**

- *Evidence.* EGT has one source, Game Theory (Foundation 9, Maynard Smith & Price 1973), though its
  record is biology from the start: inherited strategies, “Frequency-dependent selection” among its
  key concepts, George Price and W. D. Hamilton among its people. Its founding paper is an
  argument about natural selection in game-theoretic form.
- *Change.* Population Genetics → EGT (Foundation, early 1970s; the debt through Hamilton's and
  Price's work to check at the source). Hamilton and Price gain affiliations with Population
  Genetics. The decided Population Ecology discipline adds a third source, replicator dynamics as
  population dynamics (`extension.md` already lists the edge). EGT then reads as what it is, game
  theory meeting evolutionary biology.
- *Not clear:* whether EGT should then move to Living & Earth Systems. Its ties would be split
  between Game Theory and Agent-Based Modelling (Complex Systems after the restructure) and the two
  biological disciplines; leave it until the edges are weighed.
- *Cost.* Two edges and two affiliations; no measurement.

**4. Population Ecology takes May's population models from Dynamical Systems. Very clear.**

- *Evidence.* May 1974, “Biological populations with nonoverlapping generations: stable points,
  stable cycles, and chaos” (w212), has its home in Dynamical Systems, though it is population
  ecology on its face; May's 1976 review is Chaos Theory's. Robert May is affiliated with four
  programmes (Chaos, EGT, Resilience, Complexity Economics) and no discipline. G. Evelyn
  Hutchinson, on Cybernetics and Systems Ecology, is also a founder of population and community
  ecology.
- *Change.* w212's home moves to Population Ecology, touching Dynamical Systems and Chaos Theory;
  May gains a key affiliation there, Hutchinson an affiliation.
- *Name.* “Population & Community Ecology” (or “Theoretical Ecology”, as `extension.md` offers)
  would hold May's stability–complexity work of 1972–73 too, which is community ecology. Keep it
  apart from Population Genetics, as the screen says (different founders and debts), and apart
  from Systems Ecology, which is ecosystem ecology and a programme. Medium clarity on the name.
- *Cost.* One work's home, two affiliations.

**5. Systems Ecology and Ecological Economics: two programmes in succession, not one entry.
Clear on the structure; one boundary to decide.**

- *Evidence.* Systems Ecology runs 1953–1990; Ecological Economics starts in 1989 with the society
  and the journal founded by Costanza, H. T. Odum's doctoral student. The data review already names
  ecological economics as one of Planetary Boundaries' three parents (Costanza 1991, Odum 1989),
  which the map now routes around a missing node (System Dynamics → Planetary Boundaries, r108,
  stands in). Robert Costanza is affiliated with Systems Ecology by a note that describes founding
  ecological economics.
- *Against folding Systems Ecology into a wider entry:* the lifecycles hand over rather than overlap
  (one ends as the other starts), the sources differ (Cybernetics and OR into Systems Ecology; System
  Dynamics, GST and thermodynamics into Ecological Economics), and an entry “Systems Ecology &
  Ecological Economics” would let a literature of 18 000 works by phrase count swamp one of 3 900.
  The map draws such a handover as an Evolution edge (Cybernetics → Second-order Cybernetics is the
  model).
- *Change.* Systems Ecology → Ecological Economics (Evolution or Foundation, 1989); Ecological
  Economics → Planetary Boundaries (Foundation, 2009, the branch the data review names). Costanza's
  key affiliation moves to Ecological Economics; his Planetary Boundaries co-authorship stays. Kate
  Raworth stays on Planetary Boundaries, whose query counts the doughnut; a second affiliation is
  optional.
- *The boundary to decide: emergy.* 42 of Systems Ecology's 73 sampled works since 2000 are emergy
  evaluations, mostly of regional and agricultural sustainability – the bulk of its late literature,
  and exactly what an ecological-economics query would also match. Either Systems Ecology keeps
  emergy, as its description says (Odum's emergy accounting as its last contribution), and the new
  query excludes it; or emergy goes to Ecological Economics, and Systems Ecology's late literature
  shrinks by more than half, which fits its measured end of 1990 but needs it re-measured. The
  first costs nothing; the second 300–450 credits.
- *Further, not clear:* the Beijer Institute ties Ecological Economics to Commons (r151's *Rights
  to Nature* came from its property-rights programme) and to Resilience Thinking. If those edges
  check out, Commons' ties lean to Living & Earth Systems, which the audit found defensible already.

**6. Collective Behaviour & Active Matter makes the rename of Self-Organisation Theory necessary,
and takes nothing else. Clear.**

- *Evidence.* With a programme of self-organisation in flocks, swarms and active matter beside it,
  a node called “Self-Organisation Theory” that ends in 1990 reads as the end of self-organisation
  research. The literatures barely meet: 1 of Self-Organisation Theory's 70 sampled works since 2000
  is active matter (the 2020 roadmap), and none of Phase Transitions' 118 and one of SOC's 120.
- *Change.* The rename already proposed, “Dissipative Structures & Synergetics”. Boids stays Artificial
  Life's work and becomes the edge Artificial Life → Collective Behaviour; Deneubourg's Brussels ant
  work is the edge from Self-Organisation Theory. One caution for the new query: Self-Organisation
  Theory's matches “non-equilibrium self-organization”, which active-matter papers use.
- *Cost.* A rename (the river's label audit with `vitest -u` after a look); no measurement beyond the
  new programme's.

**7. Urban Science & Scaling takes Geoffrey West from Complexity Science. Clear for the people,
medium for the literature.**

- *Evidence.* West is affiliated with Complexity Science for “scaling laws in biology and cities”,
  which is the new programme's core (Bettencourt, Lobo, Helbing, Kühnert & West 2007; West, Brown &
  Enquist 1997 as its sibling). Peter Allen's Brussels urban models are on Self-Organisation Theory.
  Jane Jacobs (1961) stays in Complexity Science's description as an ancestor.
- *Change.* West moves (key); Allen gains an affiliation.
- *Boundary.* 17 of Cellular Automata's 73 sampled works since 2000 are urban growth and land-use
  models, mostly GIS applications. Leave them to Cellular Automata and keep them out of the new
  query, or the two bands double-count.
- *Placement, not clear:* by its sources (Self-Organisation Theory, CA, ABM, Complexity Science,
  Chaos) it belongs in Complex Systems; by its milieu (geography and planning) in the
  complexity-in-society family of question 1. Complex Systems would then hold 12 entries.

**8. Econophysics out of Complexity Economics. Clear in the data, outside this batch.**

Complexity Economics' query has an “econophysics” term, and 31 of its 97 sampled works since 2000
name econophysics or sociophysics (35 of 97 are about markets, prices or finance). The second-tier
split (screen 12) would take about a third of its measured literature and leave the SFI programme
the map describes. It costs a programme's measurement (about 1 000 credits) and a re-measurement of
Complexity Economics; decide it with the second tier, but record now, in node 33, that econophysics
is a distinct community.

### What the new entries do not change

| new entry | old entry it might touch | evidence | verdict |
|---|---|---|---|
| Systems Biology | Symbiogenesis & Holobiont Biology | systems-biology vocabulary (networks, regulation, omics, robustness) in 5 of 172 sampled works, all genomics of endosymbiosis; the programme is evolutionary and ecological (holobionts, microbes) | no overlap: an edge at most |
| Systems Biology | Autopoiesis & Enactivism | 1 of 167, a false hit; autopoiesis is the theory of the living as organisation, systems biology the molecular networks | none |
| Systems Biology | Diverse Intelligence | 1 of 71; Levin's bioelectric networks are a candidate edge (screen, not checked) | an edge at most |
| Systems Biology | Complexity Science | Kauffman's 1969 genetic nets are carried by Complexity Science as a precursor | keep there; Complexity Science → Systems Biology is the edge |
| Extended Evolutionary Synthesis | Symbiogenesis & Holobiont Biology | 0 of 97 sampled works since 2000 use EES or evo-devo vocabulary | separate; Symbiogenesis is a source |
| Biosemiotics | Autopoiesis & Enactivism | semiotic vocabulary in 6 of 167 (2 of 73 since 2000) | separate |
| Collective Behaviour | Phase Transitions, SOC | 0 of 118 and 1 of 120 since 2000 | separate |
| Social Network Analysis | Network Science | a discipline, not measured: no double count; 20 of Network Science's 122 sampled works since 2000 use SNA vocabulary, which is the debt the new edge records | an edge; nothing moves |

Systems Biology is a source, not an absorber: Cybernetics, GST (Mesarović), Control Theory (Csete &
Doyle's robustness), Complexity Science and Network Science into it, which gives Control Theory a
third target.

### The discipline layer

After the restructure and the extension the map has 14 disciplines:

| family | disciplines | programmes with no discipline source now |
|---|---|---|
| Cybernetics & Systems | Control Theory, Operations Research | GST, Second-order Cybernetics, Social Systems Theory |
| Dynamics & Self-Organisation | Dynamical Systems, Statistical Mechanics, Information Theory | SOC |
| Complex Systems | Game Theory | Complexity Science, CAS, Network Science, Complexity Economics; and ABM, CA, ALife from Computational Modelling |
| Mind & Cognition | Neural Networks & Deep Learning, **Cognitive Science & Symbolic AI** | Autopoiesis, Diverse Intelligence |
| Living & Earth Systems | Earth System Science, **Population Ecology, Evo-devo, Population Genetics, Systems Biology** | Symbiogenesis, Ecological Anthropology |
| Social & Relational | **Social Network Analysis** (and process philosophy in the second tier) | five of seven |

It is consistent in one respect: every discipline is a whole field that programmes drew on, and each
sits in the family of the programmes it feeds. It has two kinds – the old formal disciplines
(statistical mechanics, dynamical systems, control, information, games, 1859–1948) and the domain
disciplines that integrate a science (Earth system science, systems biology, operations research,
the two AIs, the three biologies, SNA) – and that is fine, since the method page defines a
discipline by its institutions, not its kind. Nothing is redundant: Earth System Science has one
target but is the node the Planetary Boundaries descent runs through; Population Ecology and
Population Genetics share a journal (*Theoretical Population Biology*, not checked here) but feed
different programmes (Chaos, Resilience; EGT, the EES).

**Missing, by the screen's own argument.** The screen adds Cognitive Science as the foil Mind &
Cognition's programmes defined themselves against, and Population Genetics as the one the EES
rethinks. By that reasoning two more fields are missing, though neither is clear enough to add now:

- **Computation** (theory of computation, computer science). After the restructure, Complex Systems
  holds seven programmes without a discipline source (eight with Evolutionary Computation), among
  them Cellular Automata, Artificial Life and Agent-Based Modelling, whose sources are now Cybernetics (von
  Neumann's Hixon lecture) and each other. Turing is not on the map at all, though his morphogenesis
  paper is the screen's proposed ancestor work for Self-Organisation Theory.
- **Economics.** Complexity Economics, Ecological Economics, Commons and (second tier) evolutionary
  economics and econophysics all define themselves against equilibrium economics, which the map has
  no node for; Game Theory stands in for one corner of it.

**One placement in the layer is off: Information Theory.** It sits in Dynamics & Self-Organisation,
which holds none of its targets (Cybernetics; Predictive Processing and Active Inference). With
Cognitive Science added it gains a Mind & Cognition neighbour. The audit's move to Cybernetics &
Systems raises modularity a little; it is medium clarity and cheap.

### Family sizes, and who gets the freed colour

| family after the restructure and the extension | entries | of which disciplines |
|---|---|---|
| Living & Earth Systems | 13 | 5 |
| Complex Systems | 11 (12 with Urban Science) | 1 |
| Dynamics & Self-Organisation | 9 | 3 |
| Mind & Cognition | 9 | 2 |
| Cybernetics & Systems | 8 | 2 |
| Social & Relational Complexity | 8 (complexity half 5, relational half 3) | 1 |

Living & Earth Systems becomes the largest family, with an evolutionary-developmental group (the
three biologies, the EES, Symbiogenesis, Systems Biology) beside the ecological and planetary one.
That is a second claim on the colour that dissolving Computational Modelling frees. On the evidence
now, the social split is the better use: it rests on measured separation (question 1), while the
new biological entries have no influences yet. Revisit once their edges exist.

## Costs, in the order of the cases

| # | case | data | measurement | effort |
|---|---|---|---|---|
| 1 | EC takes the GA and classifier systems from CAS | two concepts, one query branch, r161 re-targeted, one edge, Holland | folded into the CAS re-measurement already accepted; the ER boundary set before EC is measured | an hour beyond the batch |
| 2 | CogSci & Symbolic AI, NN & DL | rename, two critiques, Minsky, Papert, Simon | none | an hour |
| 3 | Population Genetics → EGT | two edges, Hamilton, Price | none | under an hour |
| 4 | Population Ecology takes May 1974 | one work's home, May, Hutchinson; the name | none | minutes |
| 5 | Systems Ecology → Ecological Economics | two edges, Costanza; the emergy boundary | none if Systems Ecology keeps emergy; 300–450 credits if not | an hour, plus the decision |
| 6 | rename Self-Organisation Theory | name in data, descriptions, method page | none; river label audit | an hour |
| 7 | Urban Science takes West | West, Allen; the urban-CA boundary in the new query | none beyond the new programme | minutes |
| 8 | econophysics (second tier) | a programme and node 33's record | about 1 000 credits plus Complexity Economics re-measured | a day |
| – | Social & Relational split | two category names, seven memberships, palette checked on all pairs | none; cached river SVGs rebuild | an hour on top of the dissolution |

All of 1–7 fit inside the extension batch: they change edges, people and two queries that are being
edited anyway, and none needs its own river solve.
