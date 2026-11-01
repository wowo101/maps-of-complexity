# Categories that fit: families from the evidence graph

**State 2026-10-20: superseded by the decision.** The map's categories are the recommended seven of
`families-revisited.md` (Cybernetics & Systems kept with the systems movement, Mind & Cognition apart,
Systems Biology with the systems lineage), recorded in `docs/data-review.md`; the analysis below is the
proposal as it was put to Wolfgang, and its evidence graph is the one the placement rule refers to. Biosemiotics is treated as in Relational Ontologies (Wolfgang, 2026-10-19).
Every number comes from `WORK/landscape/categories/families.py` (`python3 -I` it; about 75 s), which
reads `src/data/` and, read-only, the measurement files and the OpenAlex cache under
`WORK/importance/`; no network request was made. Its full output is
`WORK/landscape/categories/report.txt`, the figure `WORK/landscape/categories/families.svg` (`figure()` in the script), rendered to `families.png` with Playwright's Chromium.

## The proposal

Seven families, the same seven colours, 46 of the 59 entries staying with the family that continues
their current one. The data find seven groups on their own (the most frequent count across 1 800
community runs). The proposal keeps the data's two most coherent groups (Cybernetics with the Mind
programmes; the physics of dynamics) and the systems group less Cynefin, splits two blocks the data
join along the seams that appear at higher resolution (the Santa Fe line from its social reception;
ecology from Gaia, symbiosis and the relational programmes), and folds two small clusters held
together by disciplines into their nearest neighbours.

| family | holds it together | programmes | disciplines |
|---|---|---|---|
| **Cybernetics & Mind** (purple, Mind's) | Feedback, information and the observer: from cybernetics through second-order cybernetics and autopoiesis to the predictive brain and basal cognition | Cybernetics, Second-order Cybernetics, Social Systems Theory, Autopoiesis & Enactivism, Dynamic Systems Approach to Development, Bayesian Brain, Predictive Processing, Free Energy Principle & Active Inference, Basal Cognition & Diverse Intelligence | Control Theory, Information Theory, Cognitive Science, Neural Networks & Deep Learning |
| **Systems Science & Practice** (red, Cybernetics & Systems') | The general-systems lineage and its practice: open systems, feedback models and soft systems in organisations and policy | General Systems Theory, Systems Thinking, System Dynamics | Operations Research & Systems Analysis |
| **Dynamics & Self-Organisation** (olive, unchanged) | The mathematics and physics of change: nonlinear dynamics, criticality and order out of non-equilibrium | Chaos Theory, Catastrophe Theory, Phase Transitions & Critical Phenomena, Self-Organised Criticality, Dissipative Structures & Synergetics, Collective Behaviour | Dynamical Systems, Statistical Mechanics |
| **Complex Systems** (blue, unchanged name) | The Santa Fe line and its methods: adaptive agents, computation, networks and evolutionary games | Complexity Science, Complex Adaptive Systems, Agent-Based Modelling, Cellular Automata, Artificial Life, Network Science, Evolutionary Game Theory, Complexity Economics, Urban Complexity & Scaling | Game Theory, Evolutionary Computation & Swarm Intelligence, Population Genetics, Systems Biology, Social Network Analysis |
| **Social & Organisational Complexity** (magenta, unchanged name) | Complexity taken into sociology, organisations and management, against “restricted” computational complexity | Complex Thought & Critical Complexity, Complexity Sociology, Complexity & Organisation, Cynefin | – |
| **Ecology & Earth Systems** (green, Living & Earth's) | Ecosystems to the planet, and the people who govern them: resilience, boundaries, commons | Systems Ecology, Ecological Anthropology, Resilience Thinking, Commons & Polycentric Governance, Ecological Economics, Planetary Boundaries & Tipping Points | Earth System Science, Population Ecology |
| **Symbiosis & Relational Ontologies** (teal, Relational Ontologies') | Organisms, Earth and societies as made of their relations: symbiosis and Gaia, development and signs, humans among non-humans | Symbiogenesis & Holobiont Biology, Gaia Theory, Extended Evolutionary Synthesis, Biosemiotics, Actor-Network Theory, Assemblage Theory & New Materialism, More-than-Human Anthropology | Evolutionary Developmental Biology |

**Against the current seven**, member by member (13 moves; everything else stays, three families
change name):

| entry | now | proposed | why |
|---|---|---|---|
| Cybernetics | Cybernetics & Systems | Cybernetics & Mind | its strongest ties after Second-order Cybernetics run to Information Theory, Active Inference and Neural Networks; the group it forms with the Mind programmes has a mean co-assignment of 0.97 across runs |
| Second-order Cybernetics | Cybernetics & Systems | Cybernetics & Mind | half its ties are Cybernetics, a quarter Autopoiesis (two influences, evolution 6 and foundation 5, reach both ways, shared people) |
| Social Systems Theory | Cybernetics & Systems | Cybernetics & Mind | tied equally to Second-order Cybernetics and Autopoiesis (0.38 each), 0.16 to General Systems Theory |
| Information Theory * | Cybernetics & Systems | Cybernetics & Mind | feeds Cybernetics, Cognitive Science, Predictive Processing and Active Inference (0.88 of its programme ties) |
| Control Theory * | Cybernetics & Systems | Cybernetics & Mind | feeds Cybernetics (synthesis 9) and System Dynamics (8); by the discipline rule (below) Cybernetics wins, 0.51; the closest call of the thirteen |
| Commons & Polycentric Governance | Complex Systems | Ecology & Earth Systems | 0.53 of its ties are Resilience Thinking (influence, reach, people, works) |
| Gaia Theory | Living & Earth Systems | Symbiosis & Relational Ontologies | Lovelock and Margulis: Symbiogenesis is its strongest partner after Earth System Science, then Actor-Network Theory (Latour) |
| Symbiogenesis & Holobiont Biology | Living & Earth Systems | Symbiosis & Relational Ontologies | 0.58 Gaia, 0.31 More-than-Human Anthropology; no tie to the ecology programmes |
| Extended Evolutionary Synthesis | Living & Earth Systems | Symbiosis & Relational Ontologies | its ties are evo-devo, Systems Biology and Biosemiotics; none to ecology |
| Evolutionary Developmental Biology * | Living & Earth Systems | Symbiosis & Relational Ontologies | its one target is the EES |
| Population Genetics * | Living & Earth Systems | Complex Systems | its targets are Evolutionary Game Theory and Evolutionary Computation (its tie to the EES is a critique) |
| Systems Biology * | Living & Earth Systems | Complex Systems | network biology: 0.46 of its programme ties go to Network Science and Complexity Science |
| Social Network Analysis * | Social & Organisational Complexity | Complex Systems | its one target is Network Science |

\* discipline. Renamed: Mind & Cognition → Cybernetics & Mind; Cybernetics & Systems → Systems
Science & Practice; Living & Earth Systems → Ecology & Earth Systems; Relational Ontologies →
Symbiosis & Relational Ontologies. Complex Systems, Dynamics & Self-Organisation and Social &
Organisational Complexity keep their names.

**The key numbers** (modularity of the categories, higher is a better fit; the audit's measure is
the one in `final-review-data.md`):

| | current seven | proposal |
|---|---|---|
| modularity on the evidence graph (all signals) | 0.414 | 0.453 |
| modularity on the audit's measure (influences typed, works) | 0.395 | 0.462 |
| modularity on influence strength alone | 0.332 | 0.383 |
| entries with under a quarter of their ties inside their family (evidence / audit) | 5 / 4 | 1 / 0 |
| lowest internal share (audit) | Relational Ontologies 0.34 | Social & Organisational Complexity 0.41 |
| colour runs along the river's pinned band order | 23 | 20 |

The proposal beats the current seven under every weighting tried (ten, below), by 0.030 to 0.072.
The data's own consensus seven scores 0.478 on the evidence graph but only 0.463 on the audit's
measure, where the proposal is as good (0.462), and it leaves three entries almost tie-less.

**An alternative, nearly as good: six families.** The first merge the data would make is Systems
Science & Practice with Social & Organisational Complexity (+0.009 in modularity: the two share
management and policy literature, Cynefin's topics sit beside Systems Thinking's at a cosine of
0.68). As one family, “Systems & Social Complexity” – systems and complexity thinking applied to
organisations and society, with its internal arguments (hard against soft systems, systems against
complexity thinking) inside it – it scores 0.462 / 0.461 / 0.390 and frees a colour. I lean to seven,
because the two lineages have different founders and share one person (Le Moigne), and because three
programmes would otherwise be the only systems family on a map that is partly about the systems
movement; but if Wolfgang would rather have six, this is the six.

### Where the data and the narrative disagree, and how the proposal reconciles them

- **Complexity in society inside Complex Systems.** With literature in the graph, the social
  programmes fall into the Santa Fe cluster (their topics are “complexity in education, management,
  health”, close to Complexity Science's and CAS's). On influences alone, or with people doubled,
  they form their own family with CAS and Cynefin; with people doubled they join the systems programmes. The refactoring review found the social half's
  people, founders and canons distinct (`refactoring.md`). The proposal keeps them a family; the data
  allow it (0.452 if merged, 0.453 apart).
- **CAS.** The one move the data prefer against the story: CAS into Social & Organisational
  Complexity raises modularity a little on every measure (+0.002 to +0.004), because it feeds three
  of the four. It is the Santa Fe programme by origin (Complexity Science → CAS, evolution 8), a source
  that feeds a family rather than a member of it; it stays in Complex Systems.
- **Cynefin.** By its literature (management, sense-making) it sits with Systems Thinking and System
  Dynamics (co-assigned 0.77). By its sources it is complexity thought: Complex Thought (Juarrero,
  Cilliers), CAS, Assemblage; its ties to systems thinking are a critique, which the evidence graph
  does not count as a bond. It stays in Social & Organisational Complexity.
- **Dissipative Structures and Collective Behaviour.** The consensus puts them with Complex Systems,
  because they feed its social and urban programmes; with influences on the width curve or without
  literature they return to Dynamics. They are the Brussels–Stuttgart physics and its live successor,
  and keep their place.
- **Relational Ontologies with ecology.** The consensus seven joins ecology, Gaia, symbiosis and the
  relational programmes in one block of thirteen; at higher resolution, without the disciplines and
  in the audit, the block splits exactly along the proposal's line (Gaia, Symbiogenesis, ANT,
  Assemblage, More-than-Human against the ecology and sustainability programmes). Kept apart, the two
  score 0.005 higher than merged, and a reader can tell them apart.
- **Two small clusters of disciplines.** The data find “networks” (Network Science with Systems
  Biology and Social Network Analysis) and “games” (Game Theory, Operations Research and Population
  Genetics around Evolutionary Game Theory): clusters with one programme each, held by the
  disciplines. The proposal puts their programmes where their story is (Network Science and
  Evolutionary Game Theory in Complex Systems) and the disciplines with them, Operations Research
  with the systems family whose soft-systems critics came out of it.
- **The EES.** Its family by the data is a three-member cluster with evo-devo and Biosemiotics, whose
  next partner is the Gaia and relational block (0.39 without the disciplines). Read narratively the
  join holds: reciprocal causation and biological relativity, Noble and Dupré, symbiosis among the
  EES's own themes. A reader looking for “biology” will have to learn that it now lives here; the name
  could say so (“Life & Relational Ontologies”), at the cost of sounding like the ecology family.

## Evidence

### The signals and their weights

The method page says the families group paradigms “by lineage: who learnt from whom, in which setting
and on which topics”. The weights follow that sentence: who learnt from whom, half (influences 0.40,
measured citation 0.10); in which setting, three tenths (people 0.20, works 0.10); on which topics,
a fifth (topic similarity of the sampled literature 0.15, query overlap 0.02, canons 0.03). Each
signal is scaled to unit total before weighting, so a weight is a share of the evidence.

| signal | what it is | weight | pairs tied | modularity of the current seven on it alone | of the proposal |
|---|---|---|---|---|---|
| influences | strength/10 × binding type weight, both directions summed | 0.40 | 143 | 0.360 | 0.432 |
| citations | reach of the source's canon into the target's 2010–24 works, or back, whichever is larger, less the background median (0.21 %); the 104 programme influences and 30 background pairs (`strength/results_full.csv`, `background.json`) | 0.10 | 112 | 0.460 | 0.499 |
| people | each person in k paradigms adds √(w_a·w_b)/(k−1) to each pair, w = 1 for a key affiliation, 0.5 otherwise | 0.20 | 172 | 0.419 | 0.433 |
| works | 1 between a work's home and each paradigm it also shaped, 0.5 between two it shaped | 0.10 | 53 | 0.473 | 0.539 |
| topics | cosine of the OpenAlex topic mix of each programme's on-topic sampled works (precision samples judged yes, top-decile samples judged core or application, final query; 35–200 works each), the part above its 90th percentile over all pairs (0.121) | 0.15 | 95 | 0.380 | 0.378 |
| overlap | works matched by both queries, share of the target, above the background's 90th percentile (2.8 %); measured pairs only | 0.02 | 46 | 0.509 | 0.465 |
| canon | canon works citing another programme's canon, per citing canon work whose references are cached, plus 0.5 per shared canon work | 0.03 | 77 | 0.187 | 0.183 |

**Decisions inside the signals.**

- **Critique does not bind** (weight 0); evolution 1.5, foundation and synthesis 1, application 0.6.
  A critique is engagement across a boundary – Cynefin against systems thinking, Checkland against
  hard OR, the EES against population genetics – and counting it as a family tie would put opponents
  together. Application binds less than foundation because it carries a method into another domain,
  which is how families cross. With the layout's weights (critique 0.3) the consensus is identical
  (ARI 1.00); with every type at 1 it shifts (0.77).
- **Literature signals cover the 44 programmes only**; disciplines are not measured. Operations
  Research has samples but is left out, so that every discipline is treated alike.
- **The canon signal is thin**: the cache holds references for 88 of 528 canon works, mostly where
  ancestry was checked (Diverse Intelligence, Complexity Economics, ALife, ABM). It has the least
  weight and fits no categorisation (0.18–0.19 either way).
- **Topic similarity is the noisiest signal.** Alone it splits the programmes into 13 groups at every
  resolution and agrees with nothing (ARI 0.00); it makes Catastrophe Theory look like social
  complexity (management and education uses of catastrophe models). It enters only above its 90th
  percentile.

### Disciplines: members, or a layer?

Both were tested. **Disciplines as members** (all 59 in the graph) is the main run. **Disciplines as
a layer** clusters the 44 programmes alone. The two agree only moderately on the programmes (ARI 0.46),
because the disciplines are the hubs that hold some families together: without Information Theory,
Cognitive Science and Neural Networks, Cybernetics, Second-order Cybernetics and Social Systems Theory
fall away from the Mind programmes and join the EES and Biosemiotics; without Dynamical Systems and
Statistical Mechanics, the physics programmes merge into the Santa Fe block. What both views share is
the stable core of the proposal (below).

**Rule proposed: a discipline sits with the programmes it is most tied to.** The current data record
groups disciplines “by subject, not by the programmes they fed” (`docs/data-review.md`, the category
paragraph), and that rule is the main reason five entries have almost no tie inside their category
now. Under the proposal every discipline sits in the family that takes the largest share of its ties
to programmes (Information Theory 0.88, Cognitive Science 0.84, Statistical Mechanics 0.78,
Evolutionary Computation 0.74, Neural Networks 0.68, Earth System Science 0.64, Dynamical Systems 0.61,
Game Theory 0.58, Control Theory 0.51, Systems Biology 0.46, Operations Research 0.43, Population
Ecology 0.42; the three with a single target 1.00). The proposal also beats the current seven on the
programme-only graph (0.462 against 0.422; the programme-only consensus 0.497).

### Families found, and how stable they are

Louvain with a random node order (and disconnected communities split, the defect Leiden repairs),
200 runs at each resolution, on the evidence graph with the disciplines:

| resolution | families found (runs) | distinct partitions | modal share | mean ARI between runs |
|---|---|---|---|---|
| 0.6 | 4 (198), 3 (2) | 7 | 0.50 | 0.78 |
| 0.8 | 5 (200) | 6 | 0.72 | 0.88 |
| 0.9 | 6 (198), 5 (2) | 7 | 0.80 | 0.92 |
| 1.0 | 7 (156), 6 (44) | 13 | 0.40 | 0.85 |
| 1.1 | 7 (183), 6 (17) | 11 | 0.39 | 0.91 |
| 1.2 | 7 (180), 6 (14), 8 (6) | 21 | 0.38 | 0.86 |
| 1.3 | 7 (115), 8 (67), 9 (14), 6 (4) | 48 | 0.17 | 0.77 |
| 1.5 | 11 (87), 10 (71), 9 (34) … | 61 | 0.12 | 0.76 |

Seven is the data's own number between resolutions 1.0 and 1.3. The consensus over those runs
(average linkage on how often two entries share a community), cut at seven, with each group's mean
co-assignment:

1. (0.97) **Cybernetics with the Mind programmes**: Cybernetics, Second-order Cybernetics, Social Systems
   Theory, Autopoiesis, the Dynamic Systems Approach, Bayesian Brain, Predictive Processing, Active
   Inference, Basal Cognition, with Information Theory, Cognitive Science and Neural Networks.
2. (0.95) **Physics of dynamics**: Chaos, Catastrophe, Phase Transitions, SOC, with Dynamical Systems,
   Statistical Mechanics and Control Theory.
3. (0.88) **Santa Fe and its social reception**: Complexity Science, CAS, ABM, CA, ALife, Complexity
   Economics, Urban, Collective Behaviour, Dissipative Structures, Complex Thought, Complexity
   Sociology, Complexity & Organisation, Evolutionary Computation.
4. (0.86) **Ecology, Gaia and the relational programmes**: the ecology and sustainability programmes,
   Gaia, Symbiogenesis, Ecological Anthropology, ANT, Assemblage, More-than-Human, with Earth System
   Science and Population Ecology.
5. (1.00) **Systems**: General Systems Theory, Systems Thinking, System Dynamics, Cynefin.
6. (1.00) **Games**: Evolutionary Game Theory with Game Theory, Operations Research, Population Genetics.
7. (0.78) **Networks and evolution**: Network Science, the EES, Biosemiotics, with evo-devo, Systems
   Biology and Social Network Analysis – two triads that part at eight.

**Which groupings recur everywhere** – in both discipline variants and every weighting below: the
Mind core (Active Inference, Bayesian Brain, Predictive Processing, Autopoiesis, Basal Cognition, the
Dynamic Systems Approach; 1.00); General Systems Theory, Systems Thinking and System Dynamics (1.00;
Cynefin joins them only where the literature weighs in); the Cybernetics triad (Cybernetics, Second-order Cybernetics, Social Systems Theory);
Resilience, Systems Ecology, Planetary Boundaries, Ecological Economics and Commons; Gaia,
Symbiogenesis, ANT, Assemblage and More-than-Human; Complex Thought, Complexity Sociology and
Complexity & Organisation; the EES with Biosemiotics; ABM, Complexity Economics and Evolutionary Game
Theory. The proposal never splits one of these.

**Which flip** (co-assignment with their proposed family, against the family the data prefer):
Control Theory (0.00; Dynamics 0.72), Operations Research (0.06; the games cluster), Cynefin (0.09;
Systems 0.77), Dissipative Structures and Collective Behaviour (0.16; the Santa Fe block), Network
Science, Systems Biology and Social Network Analysis (0.18), the games cluster (0.21), the EES,
evo-devo and Biosemiotics (0.33), CAS (0.44; with the social programmes 0.77). Each is discussed under
“Where the data and the narrative disagree”. Ecological Anthropology is the least stable programme
without the disciplines (0.60 with the relational group, 0.40 with ecology); every graph gains
slightly (+0.002) from putting it with ecology, as Vayda & McCay's systems-ecology school.

**Hierarchy: what merges first.** Greedy merging of the proposal's seven by modularity on the evidence
graph: Systems Science & Practice + Social & Organisational Complexity (+0.009), then Ecology & Earth
Systems + Symbiosis & Relational Ontologies (−0.005), then Complex Systems + Dynamics (−0.010), then
the four practice and Earth families together (−0.037); Cybernetics & Mind is the last to join
(−0.278), the most self-contained family on the map. Starting from twelve consensus groups the first
merges are computation into the Santa Fe core (+0.020), then the social programmes into it (+0.012),
Population Ecology into ecology, and networks into dynamics.

### Sensitivity to the weights

| weighting | ARI of its consensus seven with the main one | ARI with the proposal | Q current | Q proposal | Q its own consensus |
|---|---|---|---|---|---|
| main (binding types, linear strength) | 1.00 | 0.54 | 0.414 | 0.453 | 0.478 |
| layout type weights (critique 0.3) | 1.00 | 0.54 | 0.414 | 0.451 | 0.476 |
| every type 1 | 0.77 | 0.51 | 0.402 | 0.432 | 0.454 |
| strength on the width curve | 0.80 | 0.55 | 0.441 | 0.476 | 0.495 |
| influences only | 0.45 | 0.52 | 0.360 | 0.432 | 0.482 |
| no literature | 0.80 | 0.50 | 0.397 | 0.451 | 0.472 |
| literature doubled | 0.95 | 0.52 | 0.420 | 0.452 | 0.485 |
| no people | 0.67 | 0.57 | 0.409 | 0.455 | 0.480 |
| people doubled | 0.88 | 0.56 | 0.416 | 0.451 | 0.474 |
| no works | 0.76 | 0.51 | 0.405 | 0.442 | 0.468 |

The consensus moves with the weights (ARI 0.45–1.00), and the moves are the flips listed above;
the proposal's margin over the current seven does not (+0.030 to +0.072). Influences alone give the
most different picture: the social programmes with CAS and Cynefin as one family, Gaia and
Symbiogenesis with the relational three, and the cybernetic and systems lineages kept apart – all
three closer to the proposal than to the literature-weighted consensus.

### The comparison with the current seven

| scheme | families | Q evidence | Q audit | Q strength | entries under 0.25 inside (evidence / audit) | river colour runs |
|---|---|---|---|---|---|---|
| current seven | 7 | 0.414 | 0.395 | 0.332 | 5 / 4 | 23 |
| **proposal** | 7 | 0.453 | 0.462 | 0.383 | 1 / 0 | 20 |
| six: Systems & Social Complexity | 6 | 0.462 | 0.461 | 0.390 | 1 / 0 | 20 |
| six: Social within Complex Systems | 6 | 0.452 | 0.461 | 0.380 | 1 / 0 | 17 |
| proposal with CAS in Social | 7 | 0.455 | 0.464 | 0.387 | 1 / 0 | 21 |
| seven: Cybernetics & Systems kept, Mind apart | 7 | 0.443 | 0.441 | 0.361 | 0 / 0 | 23 |
| the data's consensus seven | 7 | 0.478 | 0.463 | 0.379 | 0 / 3 | 19 |

The row “Cybernetics & Systems kept, Mind apart” is the nearest to today: it keeps the systems
movement whole and moves only the biology and the disciplines. It recovers about two thirds of the
gain (0.443 / 0.441 / 0.361). Joining Cybernetics to Mind is worth the rest, and is the clearest
single finding of the analysis: Cybernetics' family by every measure is the line through
Second-order Cybernetics and Autopoiesis to the Mind programmes, not General Systems Theory, with
which it shares four people (Ashby, Bogdanov, Deutsch, Gerard) but no influence; the two lineages touch only through Cybernetics → Systems Thinking and General Systems Theory → Social Systems Theory (synthesis and foundation 6).

Internal share (influence weight inside the family; evidence / audit / strength):

| current | members (programmes) | internal | proposed | members (programmes) | internal |
|---|---|---|---|---|---|
| Cybernetics & Systems | 9 (6) | 0.56 / 0.52 / 0.47 | Cybernetics & Mind | 13 (9) | 0.79 / 0.77 / 0.70 |
| Mind & Cognition | 8 (6) | 0.73 / 0.66 / 0.60 | Systems Science & Practice | 4 (3) | 0.52 / 0.51 / 0.45 |
| Dynamics & Self-Organisation | 8 (6) | 0.52 / 0.52 / 0.46 | Dynamics & Self-Organisation | 8 (6) | 0.52 / 0.52 / 0.46 |
| Complex Systems | 12 (10) | 0.59 / 0.65 / 0.61 | Complex Systems | 14 (9) | 0.62 / 0.70 / 0.64 |
| Social & Organisational Complexity | 5 (4) | 0.42 / 0.39 / 0.28 | Social & Organisational Complexity | 4 (4) | 0.43 / 0.41 / 0.29 |
| Living & Earth Systems | 13 (8) | 0.60 / 0.56 / 0.47 | Ecology & Earth Systems | 8 (6) | 0.67 / 0.65 / 0.49 |
| Relational Ontologies | 4 (4) | 0.50 / 0.34 / 0.33 | Symbiosis & Relational Ontologies | 8 (7) | 0.64 / 0.61 / 0.53 |

Entries with under a quarter of their ties inside their family. Now: Social Network Analysis (0.00),
Population Genetics (0.00 / 0.16), Biosemiotics (0.17), Systems Biology (0.21–0.25), Ecological
Anthropology (0.25). Proposed: Operations Research on the evidence graph (0.22, its ties being Game
Theory and the systems programmes about equally); none on the audit's measure. Social &
Organisational Complexity stays the loosest family (0.41): its programmes draw mostly from outside, as
`refactoring.md` found; that is what a reception family looks like.

![The evidence graph, coloured by the proposed families](categories/families.png)

The figure lays out the evidence graph by force (the 170 strongest ties drawn; grey between
families); filled dots are programmes, rings disciplines, dashed circles the thirteen that move.

## Practicalities

**Colours: none change in the palette.** Each proposed family continues one current family and keeps
its colour: Cybernetics & Mind takes Mind's purple (all eight of Mind's members are in it), Systems
Science & Practice the red (four of Cybernetics & Systems' nine), the others their own. The palette is
the shipped one, so it passes the dataviz checker as it does now (checked on all pairs: light, worst
CVD ΔE 8.0 olive–green, normal-vision 15.1 magenta–red; dark, CVD 8.0 as a WARN in the 6–8 floor
band, normal 15.1, both as today). The two closest pairs fall where they do least harm: magenta–red is
Social and Systems, which never touch in the river's band order, and olive–green is Dynamics and
Ecology, which do not either. What changes is which entries wear which colour: Cybernetics,
Second-order Cybernetics, Social Systems Theory, Control Theory and Information Theory turn from red to
purple; Gaia, Symbiogenesis, the EES and evo-devo from green to teal; Commons from blue to green;
Population Genetics and Systems Biology from green to blue; Social Network Analysis from magenta to
blue. The six-family alternative drops one colour; dropping either red or magenta passes on all pairs
in both themes (worst normal-vision rises to 15.2–15.3).

**The river.** Category does not enter the band-order solve: `solveInputs` in
`src/lib/river/pinned.ts` digests the programmes' years, the influences and the measured indices, and
nothing in `scripts/river/` reads a category, so `pinned.json` stays valid and no `pnpm river-solve` is
needed. Seven programmes' bands change colour, and along the pinned order the families fall into 20
colour runs instead of 23. Two caveats: the shade reading decides whether a strand runs over or under
a band by the intensity of their colours (`crossingSide` and `intensity` in `src/lib/river/render.ts`
and `layering.ts`), so recoloured bands can flip a few crossings; and the cached river SVGs rebuild.
After the change: look at both readings, run `node scripts/river-gaps.mjs`, and accept the river
snapshots in `tests/river/` with `vitest -u` only after looking.

**The category bar** would follow the families' affinity, the path with most ties between neighbours:
Ecology & Earth Systems → Symbiosis & Relational Ontologies → Cybernetics & Mind → Dynamics &
Self-Organisation → Complex Systems → Social & Organisational Complexity → Systems Science & Practice
(`CATEGORIES` in `src/lib/config.ts`, which also orders the `--cat-N` tokens; the colours move with
their names).

**Lifecycles grouping** by category: panels per family become 9, 9, 7, 6, 6, 4 and 3 (Complex Systems,
Cybernetics & Mind, Symbiosis, Dynamics, Ecology, Social, Systems) instead of 10, 8, 6, 6, 6, 4 and 4.
The smallest group, Systems Science & Practice with three panels, is a row of its own; in the six-family
alternative it would have seven.

**What names the categories, and would change in the same commit:**

- `src/lib/config.ts`: `CATEGORIES`, `colors.categories` and `colors.categoriesDark` (keys renamed,
  hexes unchanged; `tests/palette.test.ts` then passes as it stands).
- `src/data/paradigms.json`: 13 memberships and the renames of four categories (`model.ts` validates
  against `CATEGORIES`).
- `tests/model.test.ts`: fixtures name “Cybernetics & Systems”, “Mind & Cognition” and “Relational
  Ontologies”.
- `src/lib/view/details.ts` keys its empty panel's swatch to “Complex Systems”, a name the proposal
  keeps.
- `docs/data-review.md`: the category table and the paragraph after it, including the rule “Disciplines
  are grouped by subject, not by the programmes they fed”, which the proposal replaces, and the
  modularity figures there.
- `src/pages/method.astro` lists the families from `CATEGORIES` and calls them lineages “who learnt
  from whom, in which setting and on which topics”; that sentence fits the proposal and could add how
  the disciplines are placed. No description in `src/data/descriptions.json` names a category.
- The network view's layout does not read the category (`layout3d.ts`), so only its colours change.

Found on the way, not part of this proposal: `CLAUDE.md` still describes the timeline view, its lanes
and the layout lab, which commit 1ed7c86a removed (there is no `src/lib/layout/` any more).

## How the numbers were made

- `WORK/landscape/categories/families.py`: the signals, Louvain (random node order, components split,
  multilevel), co-assignment and average-linkage consensus, the schemes and their measures, the
  figure. Modularity on the audit's measure reproduces `final-review-data.md` exactly on the data it
  measured (0.385 typed with works, 0.323 strength only, before influence 204 and with Biosemiotics in
  Mind & Cognition); on today's data with Biosemiotics in Relational Ontologies it is 0.395 / 0.332.
- “Entries under 0.25 inside” is an entry's share of its own evidence weight that stays inside its
  family.
- Co-assignment pools 1 000 runs at resolutions 0.9–1.3 (200 each); the sensitivity table 500 per
  weighting.
- Limits: the literature signals are for programmes only; the canon references are cached for a sixth
  of the canon works; the citation and overlap measures exist only where an influence or a background
  pair was measured, so they mostly re-weight known ties; topic similarity counts what OpenAlex's
  topic classifier sees, which is application domain as much as lineage.

## Open for Wolfgang

1. Seven as proposed, or the six-family alternative (Systems & Social Complexity)?
2. Cybernetics with Mind: the clearest finding, and the largest change to how the map reads – the
   systems movement no longer has cybernetics in its family.
3. The discipline rule (a discipline sits with the programmes it is most tied to) replacing “grouped by
   subject”; Control Theory is its closest call (Cybernetics & Mind 0.51 against Systems).
4. Names: “Systems Science & Practice” (or “Systems Thinking & Practice”) and “Symbiosis & Relational
   Ontologies” (or “Life & Relational Ontologies”, which says the biology lives there).
