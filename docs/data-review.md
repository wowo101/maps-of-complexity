# Data record: paradigms, relationships, works and people

Current state of `src/data/paradigms.json` and `src/data/relationships.json`: 66 paradigms
(50 programmes, 16 disciplines) in seven categories, 202 relationships (3.1 per node, maximum
in-degree 7, every node connected; three pairs run both ways as cross-pollination, Wolfgang's
ruling of 2026-10-15, and no critique runs both ways); the network view and the panel show all
202, and the river draws the dated ones between programmes. Every paradigm carries a `kind` field,
`"programme"` or `"discipline"`; no view draws a measurement of a discipline, so it has no river band
or Lifecycles panel, and the network view draws it as a balloon. `CATEGORIES` and
`CONFIG.colors.categories` in `src/lib/config.ts` carry the seven names below, in the category bar's
order, and `src/lib/model.ts` validates both files against them. The seven are Wolfgang's of
2026-10-20, the recommendation of `WORK/landscape/families-revisited.md` (the evidence, the schemes
compared and the scripts are there and in `WORK/landscape/categories.md`).

| category | programmes | disciplines |
|---|---|---|
| Mind & Cognition (9) | 12 Free Energy Principle & Active Inference, 16 Bayesian Brain, 18 Predictive Processing, 29 Autopoiesis & Enactivism, 39 Basal Cognition & Diverse Intelligence, 53 Dynamic Systems Approach to Development, 67 Embodied & Extended Cognition | 34 Neural Networks & Deep Learning, 59 Cognitive Science |
| Cybernetics & Systems (10) | 1 Cybernetics, 4 General Systems Theory, 5 Systems Thinking, 6 System Dynamics, 13 Second-order Cybernetics, 14 Social Systems Theory | 2 Control Theory, 3 Information Theory, 37 Operations Research & Systems Analysis, 57 Systems Biology |
| Social & Organisational Complexity (4) | 48 Complex Thought & Critical Complexity, 49 Complexity Sociology, 50 Complexity & Organisation, 51 Cynefin | – |
| Complex Systems (15) | 7 Complexity Science, 9 Complex Adaptive Systems, 10 Network Science, 11 Agent-Based Modelling, 26 Cellular Automata, 27 Artificial Life, 31 Evolutionary Game Theory, 33 Complexity Economics, 64 Urban Complexity & Scaling, 68 Cultural Evolution, 70 Network Approach to Psychopathology | 30 Game Theory, 55 Population Genetics, 58 Social Network Analysis, 60 Evolutionary Computation & Swarm Intelligence |
| Dynamics & Self-Organisation (10) | 8 Chaos Theory, 17 Dissipative Structures & Synergetics, 22 Phase Transitions & Critical Phenomena, 24 Catastrophe Theory, 28 Self-Organised Criticality, 65 Collective Behaviour, 66 Econophysics & Sociophysics, 71 Dynamical Disease & Physiological Complexity | 20 Dynamical Systems, 21 Statistical Mechanics |
| Ecology & Earth Systems (9) | 32 Resilience Thinking, 38 Systems Ecology, 43 Planetary Boundaries & Tipping Points, 44 Ecological Anthropology, 52 Commons & Polycentric Governance, 63 Ecological Economics, 72 Sustainability Transitions | 42 Earth System Science, 54 Population Ecology |
| Symbiosis & Relational Ontologies (9) | 40 Symbiogenesis & Holobiont Biology, 41 Gaia Theory, 45 Actor-Network Theory, 46 More-than-Human Anthropology, 47 Assemblage Theory & New Materialism, 61 Extended Evolutionary Synthesis, 62 Biosemiotics | 56 Evolutionary Developmental Biology, 69 Process Philosophy |

A category is a family of lineages: who learnt from whom, in which setting and on which topics.
Mind & Cognition holds the theories of cognition from enactivism and embodied and extended
cognition to active inference and basal cognition, the neural networks the predictive and Bayesian programmes grew from, and cognitive
science, the computational theory of mind most of them define themselves against; it is the most
self-contained family on the map (0.76 of its evidence weight inside it). Cybernetics & Systems
joins first- and second-order cybernetics and Luhmann's social systems with the systems movement:
they shared one milieu (the Macy conferences, the SGSR, the ASC), to which Shannon's information
theory and control engineering belonged, and the movement drew cybernetics in as one of its levels
(207, Boulding 1956) and as a source of its sociology (206, Parsons 1959 and Buckley 1967). Social & Organisational
Complexity holds the programmes that took complexity into sociology, organisations and management,
drawing mostly from outside the family, as a reception family does. Complex Systems holds the Santa
Fe line with its computational methods, from cellular automata and evolutionary computation to
agent-based models, networks and evolutionary games, and their application to cities, economies,
culture (cultural evolution, which builds culture up from individuals learning from one another) and
mental disorders (the network approach to psychopathology, which models a disorder as a network of
symptoms).
Dynamics & Self-Organisation is the mathematical and physical substrate, with collective behaviour
its live successor in physics and biology, econophysics its route into markets and opinion, and
dynamical disease its route into physiology and medicine. Ecology & Earth Systems is the line from ecosystems to
the planet and the people who govern them, the three parents Rockström et al. 2009 name for
planetary boundaries (the scale of human action against the Earth's capacity, from ecological
economics, with Odum 1989 among its citations; Earth system science; Holling's resilience), with
Ostrom's commons, half of whose ties run to Resilience Thinking, and sustainability transitions, the
study of how societies' energy, food and mobility systems change, which drew on resilience thinking
and feeds the positive tipping points of planetary-boundaries research. Symbiosis & Relational Ontologies
holds organisms, the Earth and societies thought as made of their relations: symbiosis and Gaia
(Margulis on both), development and inheritance beyond genes (the extended evolutionary synthesis
with evo-devo), signs (biosemiotics), and human and
non-human actors, assemblages and multispecies worlds, with process philosophy, the metaphysics of
becoming that the relational programmes name as their source. Ecological Anthropology sits with Systems Ecology, since Vayda & McCay 1975 call it the
systems-ecology approach in anthropology; its Critique edge into More-than-Human Anthropology
crosses the category line where the break happened. Seven is also the ceiling: any band can sit
beside any other, so the palette is checked on all pairs, and no eight-colour palette clears the
dataviz checker's normal-vision floor on all pairs in both themes.

**Placement: a discipline sits with the programmes it is most tied to** (Wolfgang, 2026-10-20). A
discipline is a source that feeds programmes, and it takes the family that holds the largest share
of its ties to them on the evidence graph of `WORK/landscape/categories.md` (influences, critique
not binding, people, works and literature). Social Network Analysis's one target is Network
Science, and Population Genetics feeds Evolutionary Game Theory and Evolutionary Computation (its tie
to the extended evolutionary synthesis is a critique), so both are in Complex Systems. Two calls
are Wolfgang's: Information Theory, tied about equally to Cybernetics & Systems and Mind & Cognition
(0.31 and 0.32 of its evidence; on influence strength alone Mind & Cognition would raise the
modularity by 0.014), stays with cybernetics, its milieu; Systems Biology is placed by its
lineage where the data are indifferent, the systems movement's return to biology (Mesarović's
*Systems Theory and Biology*, 1968, relationship 169; Wiener, control engineering and Tyson's
bifurcation analyses in Kitano 2002, 170, 171 and 208), not the Santa Fe line: it shares a community
with Complexity Science in at most 6 % of runs (`families-revisited.md`, answer b). Measured on influence
strength alone (undirected, strengths summed over a pair), the categories' modularity is 0.375; the
evidence graph gives 0.444 (`WORK/landscape/phase4/families_p4.py`, the cybernetics overlap zeroed), and no entry has under a quarter of its evidence inside its family
(`WORK/landscape/categories/families.py` on the present data; `families-revisited.md`, section 5). On strength
alone three entries do: Complexity Sociology (0.18; its sources are Complex Thought, CAS and a critique
from Luhmann), Information Theory (0.18) and Population Ecology (0.24, its tie to Cultural Evolution
crossing into Complex Systems). The programmes' placements hold under the same check:
moving Urban Complexity & Scaling to Social & Organisational Complexity, Collective Behaviour to
Complex Systems or Evolutionary Computation & Swarm Intelligence to Dynamics & Self-Organisation
lowers modularity. Urban Complexity & Scaling is in Complex Systems (Wolfgang, 2026-10-19), where
four of its five influences, of strength 21 together, tie it to Cellular Automata, Agent-Based
Modelling, Complexity Science and Network Science, the fifth to Dissipative Structures &
Synergetics, and none to Social & Organisational Complexity. Biosemiotics is in Symbiosis &
Relational Ontologies (Wolfgang, 2026-10-19; section 4) by its lineage. The programmes of
2026-10-21 take the family of their largest evidence share (`WORK/landscape/phase4/families_p4.py`):
Dynamical Disease & Physiological Complexity Dynamics & Self-Organisation (0.81), Sustainability
Transitions Ecology & Earth Systems (0.52; Complex Systems 0.29, Symbiosis & Relational Ontologies
0.18; none in Social & Organisational Complexity), and the Network Approach to Psychopathology Complex
Systems (0.46; Ecology & Earth Systems 0.32, Dynamics & Self-Organisation 0.22, none in Mind &
Cognition, its topic's family). The last is a knife edge, kept in Complex Systems by the evidence graph
(Wolfgang, 2026-10-21): placed in Ecology & Earth Systems the evidence modularity is 0.4438 against
0.4440, in Mind & Cognition 0.4402. Grounds that stand from the
grouping of 2026-10-19 (`WORK/landscape/overview.md`, “Revised plan”; the logs are
`WORK/landscape/phase1.md` and `phase2a.md`):

- **Operations Research & Systems Analysis (37) is a discipline**: a whole field with chairs,
  journals and societies (ORSA 1952, TIMS 1953, INFORMS from their merger in 1995), whose query
  matched essentially the field's whole literature (34 275 works) and would have made it the first
  programme by uptake for a field whose complexity content is three influences (`audit.md`,
  recommendation 1). Its dates are in section 2. Its records stay in `WORK/importance/` (queries,
  samples, the judged 1940s and exclusions; `WORK/importance/biblio/scripts/exclusions.py` compiles
  its exclusions with the others'), and it has no measured indices in `src/data/importance.json`.
  Its four influences have the types of a discipline's: Game Theory → OR (84) is a Foundation
  (linear programming built on von Neumann's duality), OR → Systems Thinking (85) and OR → System
  Dynamics (86) are Critiques (a critique's source is the side criticised, and both targets define
  themselves against management science), and OR → Systems Ecology (156) is an Application (Watt
  1966 takes systems analysis into resource ecology largely as it is, as Dynamical Systems → Control
  Theory and Statistical Mechanics → Earth System Science are Applications from disciplines).
- **No category for computational modelling**: Agent-Based Modelling, Cellular Automata and
  Artificial Life are in Complex Systems and Neural Networks & Deep Learning in Mind & Cognition.
  Only a third of such a category's influence weight stayed inside it, and the split raised the
  categories' modularity more than any other regrouping tested (`audit.md`, recommendation 2).
- **The relational and the complexity-thought programmes are two categories.** Actor-Network
  Theory, Assemblage Theory & New Materialism and More-than-Human Anthropology on one side and
  Complex Thought & Critical Complexity, Complexity Sociology, Complexity & Organisation and Cynefin
  on the other share no person, no work and no canon work; 2 of the 12 possible pairs across them
  are linked, against 2 of 3 and 4 of 6 within; their sampled literatures' topic similarity is 0.05
  across against 0.41 and 0.35 within (`WORK/landscape/refactoring.md`, section 1). The names:
  **Symbiosis & Relational Ontologies**, after relational ontologies, the term under which
  anthropology, science studies and human geography discuss actor-networks, assemblages and
  multispecies worlds (the “ontological turn”), with symbiosis, which says that the family's
  biology (symbiogenesis, Gaia, the extended synthesis) lives there too; **Social & Organisational
  Complexity**, the names the sociological and management literatures use for themselves (urban
  science is in Complex Systems and sustainability transitions in Ecology & Earth Systems, by their
  ties; section 4). Rejected names: “Relational & More-than-Human” (no
  noun), “New Materialisms & Science Studies” (leaves out the anthropology), “Complexity in Society
  & Organisation” (longer for the same reading), “Complexity Thinking” (hides that two of the four
  programmes are practices), “Life & Relational Ontologies” (sounds like the ecology family).
- **Colours and order.** Each family keeps the colour of the family it continues: Mind & Cognition
  purple (#8c74e5), Cybernetics & Systems red (#b55e58), Social & Organisational Complexity magenta
  (#a53290), Complex Systems blue (#0f6abc), Dynamics & Self-Organisation olive (#a18a00), Ecology &
  Earth Systems forest green (#3b6912) and Symbiosis & Relational Ontologies teal (#009d91). The
  green was darkened on 2026-10-21 (Wolfgang) to part the two neighbours in the bar, Dynamics and
  Ecology: their CVD distance rose from ΔE 8.0 to 13.6 in both themes. The light palette passes the
  dataviz checker on all pairs against the light surface (lightness band, chroma floor, CVD worst
  pair #009d91/#b55e58 at ΔE 8.2 deutan, normal-vision worst #a53290/#b55e58 at 15.1, contrast);
  the dark palette, derived by `liftPalette`, passes too (CVD worst #1da69a/#bf6761 at 8.1, the green
  #43721e at 3.01:1 on the dark surface). Seven colours leave little room: four other pairs lie
  between 8.2 and 9.1, so a search over both colours, in both themes and with the second inks, found
  no green that parts the neighbours further while every pair stays at 8 or more. The category bar's order, which the Lifecycles view's columns follow, is
  chronological, by the earliest start of each family's programmes (Wolfgang, 2026-11-01): Dynamics &
  Self-Organisation (1937), Cybernetics & Systems (1943), Ecology & Earth Systems (1953), Complex Systems
  (1960), Symbiosis & Relational Ontologies (1967), Mind & Cognition (1972) and Social & Organisational
  Complexity (1977); `tests/model.test.ts` fails when the data no longer give that order.
- **Names say what the literatures are** (`audit.md`, recommendation 5): Dissipative Structures &
  Synergetics (the Brussels and Stuttgart schools; self-organisation runs through several other
  nodes); Basal Cognition & Diverse Intelligence (basal and minimal cognition are its query's main
  terms, and Templeton's Diverse Intelligences programme is outside its evidence); Complex Thought &
  Critical Complexity (Morin's *pensée complexe*, a phrase of its own query); Cynefin
  (anthro-complexity is a key concept); Free Energy Principle & Active Inference (the literature it
  measures); Neural Networks & Deep Learning (the field's name; connectionism was the 1980s
  programme in cognitive science). Older records under `WORK/` use the earlier names
  Self-Organisation Theory, Diverse Intelligence, General & Critical Complexity, Cynefin &
  Anthro-complexity, Active Inference and Connectionism & Deep Learning for the same ids.
- **Complex Adaptive Systems and Complexity & Organisation count different works.** By C&O's
  definition (organisations, health care and policy understood as complex adaptive systems) the
  works its query matches are its own, so CAS's query v2 excludes every one of them (0 shared,
  against 1 704 under v1, 41 % of C&O's matched works). CAS v2 also leaves out learning classifier
  systems, which are evolutionary machine learning and belong to Evolutionary Computation
  (`refactoring.md`, section 2.1). CAS matches 10 450 works on v2; its precision, top-decile and
  early-tail samples were judged on v2 (`WORK/importance/biblio/README.md`).
- **Scope notes** (`overview.md`, “Scope flags”). Phase Transitions & Critical Phenomena (22) holds the
  spin-glass line, which went on after its 2000 end; its description says so, and the later
  spin-glass literature counts as the programme's uptake. Econophysics is a programme
  of its own (66; section 4), a physicists' community with its own name and venues (Farmer, Shubik &
  Smith 2005, “Is economics the next physical science?”, Physics Today: “in the
  past decade or so, physicists have begun to do academic research in economics”, in “an emerging
  field often called econophysics”). Complexity Economics (33) is measured on query v2, which drops
  the econophysics term and the minority game and excludes every work the econophysics terms match,
  so the two queries share no work; its v1 had counted 1 921 econophysics works among its 3 905
  (`second-tier.md` §3). Complex Thought & Critical
  Complexity's 2016 volume, *Critical Complexity*, comes after its end, as uptake (section 3).
  Complexity Science's summary claims no adaptation, the subject of Complex Adaptive Systems
  (`audit.md`, 6).

The extension of 2026-10-19 (`overview.md`, “Revised plan”; the logs are `WORK/landscape/phase2a.md`
and `phase2b.md`) is ids 54–65: seven disciplines (Population Ecology, Population Genetics,
Evolutionary Developmental Biology, Systems Biology, Social Network Analysis, Cognitive Science,
Evolutionary Computation & Swarm Intelligence; section 2) and five programmes (the Extended
Evolutionary Synthesis, Biosemiotics, Ecological Economics, Urban Complexity & Scaling, Collective
Behaviour; section 4), with influences 165–203, each strength judged against citation reach
(section 5). The works and people it placed are recorded with their entries.

The second tier of 2026-10-20 (`WORK/landscape/second-tier.md`; the log is
`WORK/landscape/phase3.md`) is ids 66–69: three programmes (Econophysics & Sociophysics, Embodied &
Extended Cognition, Cultural Evolution; section 4) and a discipline (Process Philosophy; section 2),
each admitted on a significance check: a programme's measured uptake maximum above the weakest
programme's (Complexity Sociology, 0.080; they measure 0.85, 2.02 and 0.66 on the index of 2026-10-22), a discipline with three or
more documented influences to or from the map's entries (Process Philosophy has five, each read at
the source). Their influences are 210–230, each strength judged against citation reach (section 5).

The third extension of 2026-10-21 (Wolfgang's decision; `WORK/landscape/candidates.md`, entries 9, 14
and 15; the log is `WORK/landscape/phase4.md`) is ids 70–72: three programmes (Network Approach to
Psychopathology, Dynamical Disease & Physiological Complexity, Sustainability Transitions; section 4),
whose measured uptake maxima (1.02, 0.99 and 1.00 on the index of 2026-10-22) pass the same check. Their influences are 231–244,
each read at the source and its strength judged against citation reach (section 5).

Scope decisions, each reversible:

- **Helmholtz's unconscious inference is not a node.** A single author with no community
  until the 1990s is not a research programme under the end-date criterion. Helmholtz is
  the concept `Perception as unconscious inference` on Bayesian Brain, which is where
  Knill & Pouget and the Helmholtz machine cite him. The same rule keeps Cilliers,
  Juarrero, Oyama and Jacobs off the chart as nodes: they enter as proponents, concepts,
  or the carriers of edges.
- **Developmental Systems Theory is not a node.** It would be a root with no documented
  in-edge; Oyama enters in the descriptions of 29 and 46, where Varela, Thompson & Rosch
  (1991) and Ingold (2000) cite her. Thompson 2007, *Mind in Life*, takes developmental systems
  theory up in ch. 7, section “Developmental Systems Theory” (p. 187), as “homologous to the
  enactive view”, quoting Oyama 2000.
- **Catastrophe Theory is a node**, with the documented edge to Chaos Theory (id 94); see
  section 5.
- **Proponent lists hold up to six names**, so that the women the record had left out
  (Cartwright, Albert, Mead, De Jaegher, Barrett, Forrest, Esposito) enter without
  displacing anyone.

## 1. Dates and significance

**Criterion.** A programme's start, peak and end mark its generative phase, the years in which
it produced new core work; the uptake that follows is drawn in the river as a lighter extension
(Wolfgang, 2026-10-12). Start and peak follow the composite generative index G in
`WORK/importance/composite/` (core top-decile works as a share of the programme's home fields,
plus its canon's own years), each with a measured range (below; Wolfgang, 2026-10-21). A work is
top-decile when its citations reach the pipeline's own bar, the 90th percentile of its year and
subfield over the articles that carry a reference list, the early years' bars estimated from the
field's bar times the subfield's ratio to it. A non-English work is read against its own language's bar, and a
book chapter or conference paper read in English against its own type's: the 90th percentile of the works of its
type with a reference list in its subfield and year, or, where they are fewer than 100, the articles' bar times
the type's median ratio to it (0.267 for chapters, 0.262 for conference papers); books and the other types keep
the articles' bar (Wolfgang, 2026-10-22; `WORK/importance/top-decile/README.md`,
`WORK/importance/languages/README.md`, `WORK/importance/bar-check/README.md`).
A programme's
start is its founding work, which stays while the range of the year G first holds a tenth of its
maximum for five years begins within five years of it; works older than its start are precursors
(section 6). Its peak lies in the ranges of the run of years in which G stays at 70 % of its maximum.
Its end follows the measured end of the generative phase, read from its core top-decile works alone,
with a confidence and a range (below; Wolfgang, 2026-10-20); `end_year: null` is ongoing. Significance follows the programme's
rank by the maximum of the uptake index: where the two differ by 0.8 or more, the programme takes
the value the record gives that rank, which keeps the spread of the scale. Peak periods lie inside
the paradigm's years. Disciplines keep their own dates (section 2). Every programme's start, peak
and end follows its rule, except three ends that carry an `end_note` (below): Gaia Theory and Complexity
Economics are kept ongoing, and Second-order Cybernetics ends in 1985. The panel gives the record's
years alone; the rules read the ranges in `index.json` (`importance.json` carries them clipped), and the method
page states the rules. The readings below are those of the index over the 50 programmes, with top-decile work
counted on the pipeline's own bar (chapters and conference papers on their type's), Agent-Based Modelling's
2012–2024 top-decile sample at 100 judged works, the abstract drift corrected by each programme's own abstract
coverage and the scales pinned on the 50 (2026-10-22), Ecological Economics and Complexity Economics on their
queries v2.

**The scale constants are pinned on the 50 programmes (Wolfgang, 2026-10-22).** `composite.py`
builds G = smooth(0.7 · Gt/s_Gt + 0.3 · Gc/s_Gc), and every date is read against the programme's own
maximum (emergence at 0.1, peak at 0.7), so a programme's start and peak depend on one number the
scales supply: k = (0.3/0.7) · s_Gt/s_Gc, the canon years' weight in top-decile units. Each scale is
the mean of an indicator's positive values over the programme-years of 1970–2015, so computed afresh
every change of the programme set moves k (the ratio s_Gt/s_Gc was 95.8 over 40 programmes, 83.5 over 39
and 77.6 over 44, with the drift correction then in use) and with it the knife-edge dates of other
programmes. The seven scales (P, C, B, E, N, Gt, Gc) are constants in
`WORK/importance/composite/scale.json`, fixed over the 50 with top-decile work counted on the pipeline's own
bar and the abstract drift corrected by each programme's own abstract coverage, on the matches outside titles
(`WORK/importance/drift/own-coverage.md`), and k is (0.3/0.7) · 35.8/1.286 = 11.9. The bar keeps about
two-fifths of the works OpenAlex's own flag counted, so it moved P's scale by −37.6 % and Gt's by −54.9 %
against the previous pin, past the tripwire; C, B, E, N and Gc did not move
(`WORK/importance/top-decile/README.md`, “The tripwire”). The correction's pooled coverage curve, and the title share it
gives a programme with fewer than ten title matches in 2000–2020, are read over the same reference set,
so a programme added or dropped moves no other programme's factor. With a pin, dropping a programme in a
scratch copy (Collective Behaviour, Urban Complexity & Scaling or the EES in turn, on the pin of the 44)
left every other programme's G identical; without it, the same drop moved two to four other programmes'
G-read dates. Every run of the composite compares the live means with the pin and warns when one, or the
ratio, departs by more than 10 %, and `tests/composite-scale.test.ts` fails there; over the 50 they
agree. The dates the bar and this re-pin moved are listed in `WORK/importance/top-decile/README.md` (“Dates
the rules would move”), and each entry below gives the readings it now rests on. A re-pin (`composite.py --pin`) is a deliberate decision
with every programme's dates re-read in it. A programme's own re-measurement (a query, a canon work)
still moves its own dates.

**The canon's records were corrected on 2026-11-01** (Wolfgang). The alias rule of `canon.py` (title, a shared
author, any year) had taken other works for editions: three other papers by Bak titled “Self-organized criticality”
and the paper of 1988 as editions of Bak, Tang & Wiesenfeld 1987, Gardner's other columns of 1970, encyclopedia
and Scholarpedia entries, and a later book or an earlier essay by the same authors. A judging agent checked the
115 aliases a screen flagged and the 17 records two canon works shared (`WORK/importance/biblio/alias-audit/`):
39 aliases are other works and leave their entries, and four works whose primary record was another canon
work's take their own (Zeeman's *Selected Papers*, Axelrod's book, Arthur's book of 2015 and Byrne &
Callaghan's book, the first three on the review records that hold their citations, as canon.py's carriers do).
Von Foerster's BCL volume *Cybernetics of Cybernetics* (1974) has no record in OpenAlex: its match was the
2003 reprint of his essay of 1979, which now enters Second-order Cybernetics' canon from the histories in its
own name. Two excluded records had changed in OpenAlex since they were judged (one deleted, one redated),
and their exclusions follow (`exclusions/61.txt`, `exclusions/67.txt`). The re-measurement moved uptake or
generativity by more than half a per cent of its peak in 16 programmes, most in Second-order Cybernetics' G
(a fifth of its peak, the essay's year), Complexity Sociology's I (15 %), Catastrophe Theory's G (11 %) and
Complexity Science's I (10 %); no start, peak or end departs from its rule, and the river was solved again in
its band order. If the set grows far from the
reference, the indicators no longer average about 1 and the uptake mix P:C:B drifts from its
weights; the tripwire says when. The end is read from the core top-decile rate, which no scale
enters, so neither the pin nor k bears on it; the bar does, through the counts and the end rule's thin floor
(below). The mechanism is analysed in
`WORK/landscape/final-review-data.md` (“The end-year instability”).

**Readings behind particular values** (`WORK/importance/composite/review.py` proposed the changes
where the record lay far from the measurement, `proposals.json`; Wolfgang's decisions of 2026-10-14
are in `decisions.json`):

- General Systems Theory's peak is 1968–1975, by the rule (Wolfgang, 2026-10-23): G is at its maximum in 1975
  and at 70 % of it over 1971–1979 (ranges 1968–1974 and 1975–1982), the years of Bertalanffy's *General System
  Theory* (1968), Laszlo and Miller. Its earlier rise, 0.62–0.65 of the maximum in 1951–52, stands on works whose
  bars are estimated from step 1, which runs low before 1990; read with that lean corrected, the 1950s no longer
  reach the window. Uncorrected, the two rises stood level (0.99 in 1951–52) and the record of 1949–1955 lay in
  ranges of 1948–1974 and 1951–1982, a reading that tipped at a 3 % change in those bars
  (`WORK/importance/bar-check/README.md`). Significance 8.3, uptake rank 9.
- Systems Thinking and System Dynamics peak where G stays at 70 % (1990–1995 and 1971–1976; each record
  ends a year later, inside its range); their later rise is applications (`resurgence.json`).
- Chaos Theory starts in 1975, when G first holds a tenth of its maximum and Li & Yorke 1975
  named it; Catastrophe Theory in 1970 and Cellular Automata in 1960 (their entries below).
- Operations Research & Systems Analysis's peak 1956–1972 and significance 9.5 were read while it
  was measured as a programme (uptake rank 1); a discipline is ongoing (section 2).

**The five programmes of the extension** (phase 2b). Each start is its founding work, and G first
holds a tenth of its maximum for five years within five years before it (the measured emergence);
each peak is G's 70 % window; each end follows the rule; each significance is the value the record
gives its uptake rank (among 50).

| programme | record | measured |
|---|---|---|
| 61 Extended Evolutionary Synthesis | 2007–, peak 2011–2019; 7.0 | emergence 2007 (2005–2009); G at 70 % 2011–2020 (peak end range 2016–2025), at 0.56 of its maximum in 2024; ongoing; uptake rank 40 |
| 62 Biosemiotics | 1992–, peak 2007–2013; 6.8 | emergence 1992 (1990–1996); G at 70 % 2007–2013, at 0.33–0.34 of its maximum since 2019; ongoing; uptake rank 44 |
| 63 Ecological Economics | 1989–, peak 1992–2000; 7.0 | on query v2 (with degrowth and post-growth): emergence 1989 (1987–1991), G at 70 % 1992–2000, the core top-decile rate over 2020–24 at 0.54 of its 1992–2001 height, ongoing in 89 % of resamples; uptake rank 27, its uptake at 0.62 of its maximum in 2024 |
| 64 Urban Complexity & Scaling | 1994–, peak 2009–2017; 6.5 | emergence 1994 (1992–2005); G at 70 % 2009–2017, last at a quarter in 2021; ongoing (below); uptake rank 46 |
| 65 Collective Behaviour | 1995–, peak 2006–2014; 7.0 | emergence 1995 (1993–1997); G at 70 % 2007–2015, last at a quarter in 2023; ongoing; uptake rank 42 |

Each emergence is its start: works older than each start are excluded from the counts (off-topic and
precursors alike), and the emergence is never read before the start. Batty's fractal-city papers of
1987–93, Daly's steady-state economics, Georgescu-Roegen's entropy law, Sebeok's zoosemiotics and the
niche-construction theory of 1995–2006 are among the precursors
(`WORK/importance/biblio/exclusions/61.txt` to `65.txt`); the river draws the few the programme
cites, at most four ancestors with its canon's (`WORK/small-multiples/precursors.md`, first section).

**The three programmes of the second tier, and Complexity Economics on v2** (phase 3,
`WORK/landscape/phase3.md`). As for the extension: each start is its founding work and the year G first
holds a tenth of its maximum for five years, each peak G's 70 % window, each end the rule's, each
significance the value the record gives its uptake rank (among 50).

| programme | record | measured |
|---|---|---|
| 66 Econophysics & Sociophysics | 1995–2015, peak 2000–2007; 7.0 | emergence 1995 (1993–1997); G at 70 % 1999–2006 (ranges 1997–2001 and 2003–2010); unsettled (declining in 16 % of resamples, ended in 41 %), D 2020 (2014–2019 among the resamples that end), range 2012–2021; uptake rank 36 |
| 67 Embodied & Extended Cognition | 1991–, peak 2002–2013; 7.5 | emergence 1991 (1989–1993); G at 70 % 1996–2013 (ranges 1993–2003 and 2010–2016); unsettled and ongoing in 56 % of resamples, the rate over 2020–24 at 0.37 of its 1994–2003 height; uptake rank 16 |
| 68 Cultural Evolution | 1981–, peak 2004–2010; 7.0 | emergence 1981 (1979–1983); G at 70 % 2004–2011; ongoing, the rate over 2020–24 at its 2015–2024 height; uptake rank 38 |
| 33 Complexity Economics | 1987–, peak 1994–2005; 7.5 (ongoing by its note, below) | on query v2, without econophysics: emergence 1987 (1985–1991); G at 70 % 1994–2003 (ranges 1991–1997 and 1999–2009); unsettled, ended in 57 % of resamples, D 2019 (2014–2019), range 2012–2021; uptake rank 37, its uptake maximum 0.84 |

Complexity Economics keeps 7.5: rank 37's value is 7.0, under the 0.8 the rule needs; its peak lies inside
its ranges. Every emergence is its start, since the matches before each start are judged and excluded (`WORK/importance/biblio/exclusions/66.txt` to `68.txt`): Osborne 1959, Galam, Gefen &
Shapir 1982, Weidlich's sociodynamics and the probability theory of the voter model; Brown, Collins &
Duguid's situated cognition (1989) and the anchored instruction of 1990; Cavalli-Sforza & Feldman's models
of 1973–79, Lumsden & Wilson 1980 and Durham 1976.

**The three programmes of phase 4** (`WORK/landscape/phase4.md`). As before: each start is its founding
work and the year G first holds a tenth of its maximum for five years, each peak G's 70 % window, each
end the rule's, each significance the value the record gives its uptake rank (among 50).

| programme | record | measured |
|---|---|---|
| 70 Network Approach to Psychopathology | 2008–, peak 2016–2024; 7.0 | emergence 2009 (2008–2012); G at 70 % 2017–2024 (2012–2022, 2022–2024); ongoing, the core top-decile rate over 2020–24 at 1.5 times its 2015–2024 height; uptake rank 32, its uptake maximum 1.02 |
| 71 Dynamical Disease & Physiological Complexity | 1977–, peak 1992–2005; 7.0 | emergence 1977 (1977–1983); G at 70 % 1992–2005 (1990–1995, 2002–2008); ongoing in every resample, the rate over 2020–24 at 0.87 of its 2013–2022 height; uptake rank 34, maximum 0.99 |
| 72 Sustainability Transitions | 2002–, peak 2008–2015; 7.0 | emergence 2002 (2002–2006); G at 70 % 2008–2021 (2006–2011, 2015–2024); ongoing, at 0.98 of its 2015–2024 height; uptake rank 33, maximum 1.00 |

Every record lies in its ranges, so no date carries a note; Network Approach to Psychopathology's peak
starts a year before its measured window, and Sustainability Transitions' ends six years before it, in the first year of
its range. The founding works are Borsboom 2008
(“Psychometric perspectives on diagnostic systems”) with Cramer et al. 2010, Mackey & Glass 1977
(“Oscillation and chaos in physiological control systems”) and Geels 2002 (“Technological transitions as
evolutionary reconfiguration processes”). The judged matches before each start are excluded
(`WORK/importance/biblio/exclusions/70.txt` to `72.txt`: 53, 12 and 47 works; precursors 0, 1 and 10,
Mandelbrot & Van Ness 1968 for 71, and for 72 Schot 1994, Schot & Rip 1997 and the strategic niche
management of Kemp, Schot & Hoogma 1998). Dynamical Disease's G holds a tenth of its maximum from 1977, its
start, through the ±4-year smoothing of its founding work (0.09 in 1976); left out of the canon, that
work moves the emergence to 1981.

**Starts and peaks follow the measured range (Wolfgang, 2026-10-21).** The dates read off G carry the
error of the canon they rest on: one canon work more or less moves the 70 % window or the emergence by
three years or more for 20 of the 50 programmes (`dates.py`, the canon works it lists as moving a reading;
`WORK/landscape/canon-size.md` has the analysis on the 47). The rule
(`WORK/importance/composite/dates.py`, run inside `composite.py`) gives each reading a range, as the end
rule does:

- **Readings**: the emergence, the first year G holds a tenth of its maximum for five years, never before
  the start (works older than the start are judged and kept out of the counts); the peak, the run of years
  around G's maximum at 70 % of it.
- **Canon leave-one-out**: each canon work of the programme's own years left out in turn (its year leaves
  the canon years; C, which G does not read, is untouched); the span of every reading met.
- **Resampling**, the end rule's draws: each year's top-decile count redrawn as Poisson and each era's core
  share drawn from its Jeffreys posterior, 200 times, seeded per programme; the 10–90 % span of each reading.
- **Range**: the two spans together, widened by two years either side, as for the end; the rules read these.
  `importance.json` carries each range clipped to the programme's start and to 2024, the last settled year
  (`composite.py`), so Cybernetics' emergence reads 1943–1945 and no peak runs past 2024. The ranges are a
  median 4.5 years wide for the emergence, 5.5 for the peak's first year and 7 for its last; the peaks of Gaia Theory and Commons,
  whose G has two humps that the redrawings can exchange, take ranges of 19 to 30 years, and the last years of Agent-Based Modelling's and Actor-Network Theory's peaks ranges of 19 and 20 years
  (Agent-Based Modelling's G holds just under 70 % after its window; its entry below).
- **The peak**: `peak_start` and `peak_end` each stay where they lie in their range, else take the range's
  year closest to them.
- **The start**: the founding work's year stays while the emergence range begins no more than five years
  after it, else the rule names the range's first year less five. A founding work comes before its
  literature, which needs years to reach a tenth of its height and hold it for five (the five years the
  criterion has always allowed); the emergence never precedes the start, so the range can only lie after it.
  A start is also the seed the indices were measured for (`lifecycle.seed`), so a start the rule moved would
  need the composite run again on it, and its ancestors and pre-start exclusions re-read.
- **The record**: `start_note` or `peak_note` says why a record departs; `tests/start-peak-years.test.ts`
  reads the rule's choice from `dates.py --json` and requires a note on every departure and on no other.
  `index.json` carries the measurement under `derived.lifecycle.dating` (each reading's value, canon span,
  sampling span, range and the canon works that move it by three years or more), and `importance.json` the
  ranges, clipped to the start and to 2024.

Every start follows the rule: every founding work lies within five years of its emergence range. Phase
Transitions' emergence is its start, 1937 (range 1935–1951; its entry below). Twelve peaks lie at an edge
of their range, and none carries a note:

| programme | peak | measured window | range of the first year, of the last |
|---|---|---|---|
| 4 General Systems Theory | 1968–1975 | 1971–1979 | 1968–1974, 1975–1982 |
| 9 Complex Adaptive Systems | 1992–2003 | 1994–2000 | 1992–1997, 1997–2003 |
| 14 Social Systems Theory | 1984–1998 | 1987–2001 | 1984–1991, 1997–2005 |
| 18 Predictive Processing | 2013–2022 | 2013–2024 | 2011–2016, 2022–2026 |
| 24 Catastrophe Theory | 1973–1980 | 1975–1982 | 1973–1978, 1979–1984 |
| 29 Autopoiesis & Enactivism | 2002–2012 | 2005–2016 | 2002–2009, 2012–2021 |
| 32 Resilience Thinking | 2001–2009 | 2002–2013 | 1999–2004, 2009–2017 |
| 38 Systems Ecology | 1967–1974 | 1969–1975 | 1967–1972, 1972–1989 |
| 45 Actor-Network Theory | 1986–2005 | 1989–2002 | 1986–1993, 1997–2017 |
| 49 Complexity Sociology | 2003–2012 | 1998–2010 | 1994–2006, 2007–2012 |
| 50 Complexity & Organisation | 1995–2006 | 1996–2004 | 1993–1999, 2001–2006 |
| 72 Sustainability Transitions | 2008–2015 | 2008–2021 | 2006–2011, 2015–2026 |

Autopoiesis & Enactivism's peak, 2002–2012, the enactive and embodied work of the 2000s (Wolfgang,
2026-10-21), starts at the first year of its range (2002–2009 and 2012–2021): its G's earlier hump, 0.61 of
its maximum in 1992, stays below 70 %, and the maximum is in 2011 (window 2005–2016). Two peaks are set against the single window: Commons & Polycentric Governance's
1990–2012 lies inside its ranges (window 2007–2015; without Ostrom 2009 or either of the 2010 works in her canon the window starts
in 1990; ranges 1988–2011 and 2001–2020), and Social Systems Theory's 1984–1998, Luhmann's years (window
1987–2001), starts at the first year of its range (1984–1991, and 1997–2005 for its end; its entry below). No peak departs. `python3 -I WORK/importance/composite/dates.py --table` prints every
programme's readings, spans and the canon works that decide them.

**Cybernetics' peak is the early window, 1947–1953** (Wolfgang, 2026-10-18). With the
early-decade correction limited to the years its sample judged (`WORK/importance/early-fix/README.md`),
G is at its maximum in 1950 and stays at 70 % of it over 1948–1953; from 1955 to 1973 it holds a
plateau at 0.46–0.55 of it, well below the window's threshold, so the record lies inside narrow ranges
(1945–1950 and 1950–1957). The window holds the Macy conferences and Wiener's *Cybernetics* (1948). On
OpenAlex's flag the plateau stood at 0.68–0.79, a knife edge on which a change of a few hundredths moved the
window's end by two decades.

**End years follow the measured end of the generative phase (Wolfgang, 2026-10-20).** The end is read
from the programme's own notable core work alone (`WORK/importance/composite/ends.py`, run inside
`composite.py`; the analysis is `WORK/landscape/dating.md`):

- **Rate**: core top-decile works per million works of the programme's home fields, smoothed over ±4
  years: the top-decile matches, less the canon works among them (which count in the canon only), times
  the share judged core, the composite's own, the line T draws: each era's judged share (case studies at
  half weight, each work weighted by how far it passes the pipeline's own bar) at the era's midpoint,
  linear between, and the early-tail decades' shares where they apply (Wolfgang, 2026-10-22; variant C of
  `WORK/importance/ends-variant/README.md`). No canon years and no common scale enter it.
- **Height**: the highest mean of the rate over ten consecutive years. **Decline D**: the last year
  the rate is at a third of the height or more.
- **Status**: ongoing while the rate's mean over the last five settled years (2020–2024) is at a third
  of the height or more; ended once it has stayed below a third for five settled years; declining in
  between.
- **Confidence and range**: the same rule on 200 resamples (each era's core share drawn from its
  Jeffreys posterior Beta(k + 0.5, n − k + 0.5), k the summed weights of its n judged works, the shares
  before the start's tenth year held; each year's count redrawn as Poisson; seeded per programme so that
  the programme set moves no draw) gives the
  share of resamples agreeing with the status and the 10–90 % span of D among those that end; the
  range a record may take is that span widened by two years either side.
- **Verdict**: the status, *unsettled* where fewer than 80 % of resamples agree, *thin* where fewer
  than 1.05 core top-decile works a year stand behind the height (Wolfgang, 2026-10-22: the pipeline's
  own bar keeps a median 0.42 of the works at a programme's height, so the floor, 2.5 on OpenAlex's
  flag, scales with it).
- **The record**: ongoing where the verdict is ongoing. Where it is ended, any year in the range, by
  default the nearest five years to D. Where it is declining, unsettled or thin, the measurement
  leads: the year in the range closest to the record, and ongoing only where the measured status is
  ongoing or declining.

`tests/end-years.test.ts` reads the rule's choice from `ends.py --json` and requires every end year to be it, and an
`end_note` on every end that departs from it and on no other. `lifecycle.decline` in `index.json` and
`importance.json` is D. Run `python3 -I WORK/importance/composite/ends.py` after the composite to list
departures (`--write` sets them, `--table` prints the measurement). **Three ends depart, each by its
note:**

- **Gaia Theory** stays ongoing (thin, 0.8 core top-decile works a year at its 1989–1998 height, ended in
  81 % of resamples; the rate below a third of it after 2002, range 1998–2011), because the record has
  generative work after the range: Lenton & Latour's “Gaia 2.0” (2018), which relationship 164 dates, and
  Doolittle 2017 and 2025 and *Phil. Trans. B* 380 (2025).
- **Second-order Cybernetics** ends in 1985, before its range (1999–2021), because its counts measure the
  later uptake of its name more than its generative phase (its entry below).
- **Complexity Economics** stays ongoing (unsettled, ended in 57 % of resamples, D 2019, range 2012–2021, where
  the rule takes 2021), because generative work continues after the measured end – Arthur 2021, Poledna, Miess,
  Hommes & Rabitsch 2023 and Farmer 2024 – and its share fell partly by construction: query v2 leaves every
  work in econophysics' vocabulary to Econophysics & Sociophysics while its home fields nearly doubled
  (Wolfgang, 2026-10-22; its entry below).

**The bar holds in the subfields of the late core work, read by type** (`WORK/importance/bar-check/README.md`;
Wolfgang, 2026-10-22). Its reference class, articles with a reference list, holds: the articles without one lie
outside the citing literature (a median of 0 citations in the samples of 2010 and 2020). The judged work's type
decides, so chapters and conference papers take their own type's bar (above). On it, and with Agent-Based Modelling's 2012–2024 sample at 100 judged
works, Agent-Based Modelling, Complexity Sociology and Cynefin read ongoing and follow the rule without a note
(their entries below).

Social Systems Theory ends in 2010, as the rule gives it, and System Dynamics in 2020, the last year of its range
(Wolfgang, 2026-10-22; their entries below). Systems Thinking and Autopoiesis & Enactivism follow the rule,
ongoing, and carry no note; Complex Adaptive Systems and Complex Thought & Critical Complexity are ongoing by it
(82 % and 96 % of resamples), their entries below.

**Evolutionary Game Theory's peak is 1980–1990, by the rule (Wolfgang, 2026-10-22).** G is at its
maximum in 1981–82 and stays at 70 % of it over 1978–1986 (ranges 1976–1981 and 1983–1991); it rises
again to 0.70 in 1996–97, falls to 0.28–0.29 in 2013–15 and climbs to 0.49 in 2024. The end rule finds it
ongoing in 98 % of resamples, the rate over 2020–24 at 0.89 of its 1979–1988 height (4.8 core
top-decile works a year). **The late rise is real growth, mostly application.** Of the 32 top-decile works
judged from 2018 on, one is off-topic (`biblio/noise.json`). The volume is real: the matches OpenAlex flags
as top-decile rose from 221 (2016) to 456 (2024) while the home fields stayed level (1.11 and 1.06 million
works). But it is mostly application, “evolutionary game analysis” of supply chains, carbon subsidies,
platforms and farmers' choices: 12 of those 32 works are core (0.38), against 9 of 18 in 2012–17. Few of
them reach the pipeline's own bar, many sitting in subfields such as sociology, where OpenAlex's flag is lenient: the
judged works of 2012–2024 pass it with a mean weight of 0.28, and the era's core share weighted by the bar
is 0.10 (0.42 by the judgements); its median T/U over its drawn years fell by 74 %, from 0.23 to 0.06
(`WORK/importance/top-decile/README.md`). The abstract-drift correction does not lift the wave
either: by EGT's own abstract coverage its factor is 0.92–1.08 in 2016–24, against 1.26–1.39 in 1978–90
(`WORK/importance/drift/own-coverage.md`). A correction by the ratio of title-and-abstract to title-only
matches, the form the drift review rejected (`drift/review-2026-10.md`), raised 2020–24 by 1.30–1.36 and
made them G's maximum on OpenAlex's flag, because this wave puts the term in its titles: EGT's title-only
matches doubled from 211 (2018) to 444 (2019).

**Bounded programmes (17).** “The rate” is the core top-decile rate the end is read from (above); its
decline D is the last year it is at a third of its ten-year height, with the 10–90 % range of D.
Where the verdict is not plainly ended, the entry gives it with the share of resamples agreeing.

- **Cybernetics 1943–1975**, by the rule (Wolfgang, 2026-10-22). Ended in 98 % of resamples: 1.3 core
  top-decile works a year at the rate's 1946–1955 height, and its decline in 1978 (1975–2009; range
  1973–2011), which holds the record's 1975. Wikipedia (Cybernetics) dates the fragmentation to the 1960s–70s as AI
  absorbed funding, and the BCL closed in 1976, just after the record's end.
  Second-order Cybernetics (13) and Autopoiesis (29) carry the tradition forward.
- **General Systems Theory 1949–1985, peak 1968–1975.** Starts with Bertalanffy's "Zu einer allgemeinen
  Systemlehre", written in 1945 for Blätter für deutsche Philosophie but unpublished there, and
  first printed in Biologia Generalis 19:114–129 (1949) (Bertalanffy Center bibliography). Thin: 0.5 core
  top-decile works a year at the rate's 1970–1979 height, ended in 90 % of resamples, the decline in 1990
  (1983–1995; range 1981–1997). The Society for General Systems Research renamed itself ISSS in 1988 to
  reflect a broader scope (Wikipedia, ISSS), an institutional marker inside the range; the end is 1985
  (Wolfgang, 2026-10-20), which the range also holds; Systems Thinking (5) is the successor.
- **System Dynamics 1956–2020**, the last year of its range (Wolfgang, 2026-10-22: one half-weighted case study
  is too thin a basis for ongoing). Thin: 1.0 core top-decile works a year at the rate's 1989–1998 height, the
  rate over 2020–24 at 0.72 of it, ongoing in 81 % of resamples (the rest end, D 2004–2018; range 2002–2020), and
  a thin verdict lets the record take any year in the range. None of the 25 judged top-decile works of 2012–2024
  is core: two of its 21 applications are case studies, at half weight, and one of them, a book chapter of 2017,
  passes its type's bar, so the era's core share is 0.05 by the judgements and 0.024 weighted by the bar; the
  rate's late level rests on that one work. En-ROADS (MIT Sloan and Climate Interactive) and the climate and
  policy models since 2010 apply Forrester's method; its uptake stands at three fifths of its peak in 2024.
- **Phase Transitions & Critical Phenomena 1937–2000.** Start 1937 (Wolfgang, 2026-10-18), set by
  judgement: Landau's theory of phase transitions (Zh. Eksp. Teor. Fiz. 7:19–32 and 7:627; Phys.
  Z. Sowjetunion 11:26 and 11:545), the general order-parameter theory, appeared that year beside
  Mayer's condensation theory and the van der Waals centenary congress in Amsterdam, and Kadanoff
  dates from 1937 the displacement of mean-field theory that Wilson completed in 1971. Landau 1937
  is in the canon (one work in two parts, with the English translation of 1965 as an
  alias), before Kramers & Wannier 1941 and Onsager 1944. Ising 1925 and Peierls 1936 are its
  ancestors, and of the matched works before the start Tapp, Steacie & Maass 1933 and Booth &
  Willson 1935 (critical points of a vapour and of a gas mixture) are precursors; the other three
  of 1935 are off-topic (ignition limits in combustion, a proceedings list). **The measured
  emergence is the start, 1937**: G holds a tenth of its maximum from 1936 to 1941 (0.11–0.16, the
  smoothing of Landau 1937 reaching back a year), falls below it over 1942–47 (to 0.05) and holds it again
  from 1948, so the resamples put it anywhere from 1937 to 1949 (range 1935–1951). A second hump, around
  Onsager's magnetisation and Yang & Lee 1952, reaches 0.19 in 1952 before G falls below a tenth in 1957. Evidence
  and the other candidate years (1944, the 1965 conference): `WORK/phase-transitions-start.md`. End 2000:
  the rate is at a third of its 1975–84 height last in 2002 (1996–2010; range 1994–2012), ended in 91 % of
  resamples, and the record keeps 2000, inside the range. Parisi's 2021 Nobel comes after it, and his spin-glass paper of 1979 within it;
  Self-Organised Criticality (28) and Complexity Science (7) carry criticality on.
- **Catastrophe Theory 1970–1985.** After the Zahler–Sussmann critique (Nature 1977;
  Synthese 1978) and Smale's 1978 review of Zeeman, the field was absorbed into bifurcation
  and singularity theory (Wikipedia; Aubin & Dahan Dalmedico 2002); Arnold's 1984 monograph
  is the closing statement, and the rate's decline is 1985 (1983–1989; range 1981–1991). Chaos Theory (8) and
  Resilience Thinking (32) carry its modelling practice forward. Peak 1973–1980: G stays at 70 % of its
  maximum over 1975–1982, and the record's first year lies at the edge of its range (1973–1978) and its last inside
  its range (1979–1984), the years nearest the sources' 1973–1979. Start 1970: G holds a tenth of its maximum from 1970 (0.11; 0.05 in 1969),
  with Thom's Stabilité structurelle et morphogenèse and Arnold's normal forms (both 1972) its first canon
  works. Thom's lectures at the IHÉS in 1965 (Arnold 1984, preface; Papadopoulos 2022,
  arXiv:2208.12756) and the morphogenesis theory presented in 1966, its book essentially
  written before 1968 (Aubin & Dahan Dalmedico 2002, §2.3), are its prehistory.
- **Systems Ecology 1953–2020, peak 1967–1974**, as measured (Wolfgang, 2026-10-21). The IBP (1964–74) was
  the peak of ecosystem-scale modelling: G stays at 70 % of its maximum over 1969–1975, and the peak starts
  in 1967, the first year of its range (1967–1972). The core top-decile rate is thin (0.7 works a year at its
  1973–1982 height) and ended in 81 % of resamples. After H. T. Odum's emergy accounting (Environmental
  Accounting, 1996; emergy kept with Systems Ecology) the composite's T holds at about two-fifths of its 1978
  maximum (0.48 in 2000, 0.42 in 2005); the rate's decline is 2010 (2001–2018; range 1999–2020), and the
  record keeps 2020, the range's last year. Both Odums died in 2002. Resilience Thinking (32) and Ecological
  Economics (63) carry the ecosystem-systems idea.
- **Ecological Anthropology 1963–1985.** Rappaport's enlarged Pigs for the Ancestors (1984),
  with its epilogue, is the last core product (the rate's decline 1988, 1987–2001; range 1985–2003); Vayda & McCay 1975
  (Annu. Rev. Anthropol. 4) criticised its equilibrium assumptions and Biersack 1999 (Am. Anthropol. 101:5)
  recounts its replacement by symbolic, historical and political ecologies. More-than-Human
  Anthropology (46) grew partly from its critique.
- **Chaos Theory 1975–2000.** Start 1975: G holds a tenth of its maximum from 1975, and Li &
  Yorke 1975 (Amer. Math. Monthly 82:985) named the field. Cartwright & Littlewood 1945, Lorenz
  1963, Smale 1967 and Ruelle & Takens 1971 are its precursors, drawn on Dynamical Systems (20),
  and May 1974 on Population Ecology (54). The last core results are chaos control (Ott, Grebogi, Yorke 1990) and
  synchronisation (Pecora, Carroll 1990); Gleick's 1987 book marks the popular peak; the rate is
  unsettled (74 % of resamples end), its decline 1999 (1998–2001; range 1996–2003), which holds the record's 2000; Complexity Science (7) is the successor on the chart.
- **Dissipative Structures & Synergetics 1967–1995**, by the rule (2026-10-21). Order out of Chaos (1984)
  and the HKB model (1985) are its last landmarks, and the rate holds a third of its 1972–81 height until
  1994 (1990–1999; range 1988–2001), ended in every resample; the record's 1995 lies in the range. Prigogine died in 2003, and Haken's
  Principles of Brain Functioning (1996) and the revised Information and Self-Organization (2006) come
  after it. Complexity Science (7) carries the formal
  programme; the philosophical line runs into Assemblage Theory (47), Complex Thought &
  Critical Complexity (48), Complexity Sociology (49) and Complexity & Organisation (50), each of
  which cites Prigogine or Prigogine & Stengers (section 5), and through Stengers to Latour
  and Tsing, whose debts are recorded without an edge.
- **Second-order Cybernetics 1968–1985, by its `end_note`** (Wolfgang, 2026-10-20). G peaks over 1973–1979,
  but the measured output rises only from the 1990s, when the term spread retrospectively, through radical
  constructivism and *Kybernetes*, and became a banner in titles (0.3 matches a year that OpenAlex flags as
  top-decile in the 1970s, about 15 in 2005–18). The rate's height is 1989–1998 (1.7 core top-decile works a
  year) and its last year at a third of it 2003; unsettled, ended in 74 % of resamples (D 2001–2019), so the rule
  would take 1999, the year of its range (1999–2021) nearest the record. The counts see the programme's
  later uptake of the name more than its generative phase, which runs from Mead's keynote of 1967 and the BCL
  through von Foerster's “Cybernetics of Cybernetics” (1979) to the mid-1980s; the record ends it in 1985,
  with Pask's conversation theory, von Glasersfeld's radical constructivism and Maturana's biology of cognition
  in place. Pask died in 1996, von Foerster in 2002; the later journals (Constructivist Foundations) read as
  curating rather than extending the theory. Autopoiesis & Enactivism (29) is the generative successor.
- **Social Systems Theory 1951–2010, peak 1984–1998, by the rules** (Wolfgang, 2026-10-22). With its
  German work read against the German bar and its German terms in the query (`WORK/importance/languages/README.md`),
  the measurement reads Luhmann's years: G is at its maximum in 1994 and at 70 % of it over 1987–2001, and the
  record's 1984–1998 lies in its ranges (1984–1991 and 1997–2005). The core top-decile rate is ended in 87 % of
  resamples: 5.0 works a year at its 1989–1998 height, D 2012 (2009–2016), range 2007–2018, and the rule takes
  2010, the nearest five years to D. The judged core keeps a core share of 0.19 weighted by the bar in 1980–1999 and 0.08 in 2012–2024,
  against 0.45 and 0.23 by the judgements, its works sitting in sociology, whose bar over articles with
  references is about 82 citations in 2010. Luhmann's Die Gesellschaft der Gesellschaft (1997) and death (1998) close his own work. His students continue the school: Baecker and Stichweh, and Esposito,
  Luhmann's doctoral student, whose observation (*L'operazione di osservazione*, 1992), social memory (2001),
  fashion (2004), probability (*Die Fiktion der wahrscheinlichen Realität*, 2007) and financial futures (*The
  Future of Futures*, 2011) are the school's own work (Wikipedia, Elena Esposito). Her algorithms work belongs
  to another field. “Artificial Communication? The Production of Contingency by Algorithms” (Z. Soziol. 46(4):249–265,
  2017) and *Artificial Communication: How Algorithms Produce Social Intelligence* (MIT Press, 2022; both at
  Crossref) take Luhmann's concept of communication into the social science of digital technology: they read
  machine learning as artificial communication, not intelligence, and her ERC Advanced Grant PREDICT (2018, no.
  833749, Bologna and Bielefeld) studies the social consequences of algorithmic forecasting in insurance,
  medicine and policing; the 2026 Balzan Prize names that field, the social science of digital technology
  (CORDIS). No paradigm on the map holds it: Neural Networks & Deep Learning (34) is the technology she
  observes, not her field, and Complexity Sociology (49) defines itself against Luhmann's closed systems (edge
  137). So she stays a key proponent of Social Systems Theory for her work of 1992–2011, and the 2022 book counts
  as the theory carried into another field after the record's end, not as generative work of the programme.
- **Cellular Automata 1960–2015.** Start 1960: G holds a tenth of its maximum from 1962, with
  Moore's and Ulam's 1962 papers in Proc. Symp. Appl. Math. 14; von Neumann's Hixon lecture
  (1948) and his self-reproducing automaton, published by Burks in 1966, are its precursors.
  Wolfram's A New Kind of Science (2002) and Cook's Rule 110 universality proof (presented at
  CA98 in 1998, published 2004) are the last core results; the rate's decline is 2014 (2002–2016; range
  2000–2018), unsettled (ended in 61 % of resamples), and the record's 2015 lies in the range.
  Artificial Life (27) and ABM (11) carry the method forward.
- **Artificial Life 1987–2010.** Bedau et al. 2000 (Artificial Life 6:363) set the field's
  agenda as fourteen open problems; the last core results on that agenda are the Avida
  demonstration of evolved complex features (Lenski, Ofria, Pennock & Adami, Nature 2003)
  and the protocell programme (Rasmussen et al., Science 2004); the rate's decline is 2007 (2004–2015; range
  2002–2017), and the record's 2010 lies in it.
  Aguilar et al. 2014 (Frontiers in Robotics and AI) is a retrospective survey, and the 2015 open-ended
  evolution workshop (Taylor et al. 2016) restates Bedau's problems as still open rather
  than reporting new theory. Lenia (2019) and ASAL (2024) are new substrates and search
  tools, not a new theoretical core, and the generative line of evolved bodies runs on into
  Basal Cognition & Diverse Intelligence (39) through Bongard.
- **Self-Organised Criticality 1987–2005.** The rate's decline is 2003 (2002–2004; range 2000–2006), and the
  programme's own markers fit 2005, inside the range. Bak died in 2002; the critical brain hypothesis (Beggs & Plenz 2003) is the last new direction,
  and the query counts the later critical-brain literature (“neuronal avalanches”, “critical brain
  hypothesis”) without its holding the rate up; Wikipedia records foundational questions open and the 2016
  retrospective (Watkins et al.) reads as a closing survey; Phase Transitions (22) and Complexity Science (7)
  carry criticality on.
- **Econophysics & Sociophysics 1995–2015.** Unsettled: 12.4 core top-decile works a year at the rate's height
  (1999–2008), 0.29 of it over 2020–24 and at a third of it last in 2020, so it reads declining, which 16 % of
  resamples agree with (41 % end, their decline in 2014–2019); the range, 2012–2021, holds the record's 2015. Most of its later
  top-decile matches apply its methods – multifractal and random-matrix analyses of one market or one episode –
  rather than develop them (`WORK/importance/biblio/top/judgements/66.v3.txt`: 4 of 25 core in 2012–24, against
  20 of 25 in 2000–11).
- **Dynamic Systems Approach to Development 1987–2000, peak 1994–2000**, by the rules (Wolfgang,
  2026-10-22). Ended in every resample: 2.0 core top-decile works a year at the rate's 1991–2000 height and
  its decline in 2001 (2000–2005; range 1998–2007), which holds the record's 2000. G stays at 70 % of its
  maximum over 1992–1998, and the peak the sources gave, 1994–2000, lies in its ranges (1990–1995 and
  1995–2001). Thelen, Schöner, Scheier & Smith 2001 (BBS) and Smith & Thelen 2003 come just after the
  end, Thelen died in 2004, and Schöner & Spencer's Dynamic Thinking (OUP 2015) is later still. Autopoiesis &
  Enactivism (29) carries the approach on: Thompson 2007 builds embodied dynamicism on Thelen & Smith 1994
  (edge 154).
- **Complexity & Organisation 1991–2012**, by the rule (2026-10-21). Unsettled (65 % of resamples end): 2.9
  core top-decile works a year at the rate's 1997–2006 height, its decline in 2014 (2012–2016; range
  2010–2018), its core share after 2011 resting on three core works in 24 judged, as Complex Adaptive
  Systems' rests on one; the record's 2012 lies in the range, two years after the judged end of 2010. The NASSS framework (Greenhalgh
  et al. 2017) and Uhl-Bien & Arena 2018 come after it.

**Ongoing programmes (33).** Twenty-eight are measured ongoing, the rate over 2020–24 at a third of its ten-year
height or more in at least 80 % of resamples, among them Evolutionary Game Theory (97 %; above), Agent-Based
Modelling, Complex Adaptive Systems, Complex Thought & Critical Complexity, Urban Complexity & Scaling and
Ecological Economics (below). One is unsettled and leans ongoing, which the rule lets stay ongoing without a
note: Embodied & Extended Cognition (ongoing in 56 % of resamples). Two are thin and measured ongoing, which
the rule lets stay ongoing too: Complexity Sociology (80 %) and Cynefin (83 %) (below).
Two are ongoing by their notes against a measured end: Gaia Theory (above) and Complexity Economics (above and
below).

- **Agent-Based Modelling**, by the rule. Ongoing in 91 % of resamples: 24.9 core top-decile works a year at the
  rate's 2009–2018 height, the rate over 2020–24 at 0.76 of it. Its late era rests on 100 judged works of the
  6 730 OpenAlex flags as top-decile in 2012–2024: 10 core, 69 applications (three of them case studies, at half
  weight), 14 off-topic and 7 unclear, a core share of 0.12 by the judgements and 0.048 weighted by the bar,
  which the judged works pass with a mean weight of 0.37. Four of the ten core works pass: an article of 2014
  and, on their own type's bar, conference papers of 2017, 2019 and 2023. Its peak, 1996–2013, lies in its
  ranges (1993–1999 and 2000–2019): G is at its maximum in 1999 and at 70 % of it over 1996–2005, and holds
  0.65–0.69 over 2006–2012, so leaving out any one of five canon works of 1994–1999 ends the window in 2011 or
  2012.
- **Complex Adaptive Systems.** Measured on query v2, which leaves complex adaptive systems in organisations and
  health care to Complexity & Organisation (50) and classifier systems out. Ongoing in 82 % of resamples: 1.5
  core top-decile works a year at the rate's 1991–2000 height, the rate over 2020–24 at 0.73 of it. The late
  rate rests on one core work among the 18 judged of 2012–2024 (a core share of 0.11 by the judgements, 0.06
  weighted by the bar), and none among the 19 of 2000–2011. Holland 2012 (Signals and Boundaries) is among its
  later works, and Agent-Based Modelling (11) carries the method.
- **Complex Thought & Critical Complexity.** G peaks over 2000–2006. Ongoing in 96 % of resamples: 1.3 core
  top-decile works a year at the rate's 2013–2022 height, just over the thin floor, the rate over 2020–24 at
  0.90 of it; the height rests on two core works among the 25 judged of 2012–2024 (a core share of 0.18 by the
  judgements, 0.14 weighted by the bar). Woermann, Human & Preiser 2018 falls in it, and Morin died in 2026.
- **Complexity Economics**, by its `end_note` (Wolfgang, 2026-10-22). Measured on query v2, without
  econophysics: unsettled, 2.6 core top-decile works a year at its 1999–2008 height, the rate over 2020–24 at
  0.28 of it; ended in 57 % of resamples, D 2019 (2014–2019), range 2012–2021, where the rule takes 2021.
  Generative work continues: Arthur's “Foundations of complexity
  economics” (Nature Reviews Physics 3(2):136–145, January 2021; Crossref), Poledna, Miess, Hommes & Rabitsch,
  “Economic forecasting with an agent-based model” (European Economic Review 151:104306, 2023; Crossref), a
  data-driven agent-based macro model of Austria whose forecasts compete with the standard models, and Farmer's *Making Sense of
  Chaos: A Better Economics for a Better World* (Yale University Press and Allen Lane, 2024; Crossref). The share
  fell partly by construction: v2 excludes every work the econophysics terms match (1 921 of v1's 3 905 matched
  works), so agent-based finance written in econophysics' vocabulary counts for Econophysics & Sociophysics (66),
  while the home fields grew from about 195 000 works a year in 2004 to 365 000 in 2022
  (`WORK/importance/composite/fields.json`). Book-length statements are outside the top-decile counts.
- **Complexity Sociology**, by the rule. Thin: 0.1 core top-decile works a year at the rate's 2002–2011 height,
  the rate over 2020–24 at 0.73 of it, ongoing in 80 % of resamples (the rest end, D 2010–2017; range
  2008–2019). Its late era is judged whole, all 18 works OpenAlex flags as top-decile in 2012–2024: 4 core, a
  core share of 0.25 by the judgements and 0.11 weighted by the bar, which its two core chapters, of 2021 and
  2024, pass on their type's bar; its core articles sit in sociology, whose bar over articles with references
  is about 82 citations in 2010.
- **Cynefin**, by the rule. Thin: 0.2 core top-decile works a year at the rate's 2004–2013 height, the rate over
  2020–24 at 0.74 of it, ongoing in 83 % of resamples (the rest end, D 2011–2017; range 2009–2019). Of the 54
  works OpenAlex flags as top-decile in 2012–2024, 25 are judged: 2 core and two applications that are case
  studies, a core share of 0.13 by the judgements and 0.04 weighted by the bar, carried by a chapter of 2024 on
  its type's bar.

Urban Complexity & Scaling is ongoing in every resample: 2.6 core top-decile works a year stand behind its
2012–2021 height, and the rate over 2020–24 stands at 0.87 of it. The field is active: Bettencourt's *Introduction to Urban Science: Evidence
and Theory of Cities as Complex Systems* (MIT Press, 2021), Ribeiro & Rybski's review “Mathematical models to
explain the origin of urban scaling laws” (Physics Reports 1012:1–39, 2023; Crossref) and the Routledge volume
*Urban Scaling* (2024; Crossref, Ribeiro & Rybski's chapter on urban CO₂ emissions), and its uptake stood at 0.90
of its maximum in 2024 (`share_last` in `WORK/importance/composite/index.json`).

Ecological Economics is ongoing on query v2 in 89 % of resamples: its rate over 2020–24 stands at 0.54 of its
1992–2001 height, carried by degrowth and post-growth economics (its entry, section 4). Complexity Science (0.98 of its 2015–2024 height,
ongoing in 93 % of resamples; the 2021 physics Nobel for complex physical systems falls in its tail) is
ongoing by margin. The others each have recent
generative work: the Extended Evolutionary Synthesis (Laland et al. 2015 and the Templeton project's tests),
Biosemiotics and Collective Behaviour (1.04 and 0.69 of their heights), Bayesian Brain (Pouget et al.
2013, Nature Neuroscience, reviewed it, beside Predictive Processing (18) and
Free Energy Principle & Active Inference (12), which took up much of it); Network Science (higher-order
networks, Battiston et al. 2020); Agent-Based Modelling (NetLogo, epidemic ABMs, LLM generative
agents 2023); Autopoiesis & Enactivism (Di Paolo et al. 2017, 2018); Evolutionary Game Theory
(Allen et al., Nature 2017); Resilience Thinking (Scheffer et al., Nature 2009; IPCC AR6 2022
definition); Predictive Processing
(Millidge, Seth, Buckley 2021; Clark 2023); Free Energy Principle & Active Inference (MIT Press book 2022, Bayesian
mechanics 2022–23); Basal Cognition & Diverse Intelligence (Xenobots 2020, TAME 2022, the 2021 Phil Trans B double
issue, anthrobots 2023; section 4); Symbiogenesis & Holobiont Biology (the hologenome debate,
Rosenberg & Zilber-Rosenberg 2018); Gaia Theory (Doolittle 2017 and 2025, Lenton & Latour 2018,
Phil Trans B 380, 2025); Planetary Boundaries & Tipping Points (Richardson et al. 2023,
Planetary Health Check 2025, Global Tipping Points Reports 2023 and 2025); Actor-Network Theory
(Latour's Modes of Existence 2012–13 and the Gaia papers 2017–19; Mol); More-than-Human
Anthropology (Environmental Humanities since 2012; Field Guide to the Patchy Anthropocene 2024);
Assemblage Theory & New Materialism (DeLanda 2016; COST Action IS1307, 2014–18); Complexity Sociology (CECAN
from 2016; Castellani's map, revised 2018 and 2021); Cynefin (estuarine mapping 2022, on Juarrero 2023);
Commons & Polycentric Governance (McGinnis & Ostrom 2014; Thiel, Blomquist & Garrick (eds) 2019, Governing
Complexity). Embodied & Extended Cognition, Cultural Evolution and the three programmes of phase 4 have theirs in
their entries (section 4).

**Peaks that run to the present.** Basal Cognition & Diverse Intelligence (39) and Free Energy Principle & Active
Inference (12) peak to 2024, the last settled year, and the discipline Neural Networks & Deep Learning (34) to
2026; the figures are in their entries (sections 2–4); Free Energy Principle & Active Inference's G stays at 70 %
of its maximum from 2011 to 2024, and Basal Cognition's over 2020–2024. Planetary Boundaries & Tipping Points (43) peaks over 2020–2024,
where G is at its maximum in the last year with settled counts. Predictive Processing (18)
peaks over 2013–2022, inside its ranges (G at 70 % 2013–2024; range of the last year 2022–2026). Network
Science's (10) G is at its maximum in 2005 and at 70 % of it from 2002 to 2023, at 0.69 in 2024; its peak,
2001–2017, lies in its ranges (2000–2004 and 2011–2026).

## 2. Disciplines

All sixteen are ongoing and keep peak and significance; no view draws a discipline's significance.

- **Statistical Mechanics (1859–).** A branch of physics with its own chairs and journals;
  the chart's source of entropy, mean-field methods and criticality.
- **Information Theory (1948–).** An engineering and mathematical discipline (IEEE
  Transactions since 1953); Kolmogorov complexity, network and quantum information continue.
- **Dynamical Systems (1881–).** A branch of mathematics; KAM, Smale and hyperbolic
  dynamics are its own results, not a research programme in complexity.
- **Game Theory (1928–).** A discipline of economics and mathematics with Nobel recognition
  from 1994; the chart uses it as the root of EGT and OR.
- **Operations Research & Systems Analysis (1937–).** A discipline (above). Bawdsey's operational research of 1937 and the wartime
  groups start it; Dantzig's simplex method, Morse & Kimball and RAND's systems analysis made it a
  field with its own societies (ORSA 1952, TIMS 1953, INFORMS 1995) and journals. Peak 1956–1972,
  the years in which its G stays at 70 % of its maximum when it is measured as a programme; G is
  last at a quarter in 1993, but a discipline is ongoing. Its measurement is in `WORK/importance/`
  and is not drawn: its query matched 34 275 works, and every matched work of the 1940s was judged
  (`WORK/importance/biblio/early/judgements/37.v3.txt`: 21 core, 4 applications, 21 off-topic). Systems Thinking (5) and System Dynamics (6) define themselves against
  its management science (edges 85 and 86), and Systems Ecology (156) took its systems analysis.
- **Control Theory (1868–).** An engineering discipline from Maxwell's governors to robust
  and optimal control; the root of Cybernetics and System Dynamics.
- **Neural Networks & Deep Learning (1958–).** The discipline of machine learning; the
  2024 physics Nobel cites its statistical-physics lineage and the 2024 chemistry Nobel went
  to AlphaFold. Peak 2012–2026: use of the term deep learning per million journal articles
  rose from 2,662 in 2019 to 14,304 in 2025 (OpenAlex).
- **Earth System Science (1983–).** A discipline with departments (UC Irvine's from 1989),
  international programmes (IGBP 1987–2015, Future Earth from 2015) and the 2021 physics
  Nobel to Manabe and Hasselmann. Start 1983, when NASA formed the Earth System Sciences
  Committee to design the programme (Barton 2023, Soc. Stud. Sci. 53:49), whose Overview and
  Bretherton diagram launched it in 1986; peak 2001–2015, from the Amsterdam Declaration to the end of the
  IGBP. Much of it (general circulation models, biogeochemistry) is not a complexity
  programme; its complexity content lives in Gaia (41) and Planetary Boundaries (43), as
  Statistical Mechanics feeds Phase Transitions. Whether it descends from Gaia is disputed:
  Steffen et al. 2020 (Nat. Rev. Earth Environ. 1:54) name Gaia as one inspiration, while
  Barton 2023 (Soc. Stud. Sci. 53:49), working from the NASA archives, finds no trace of Gaia
  in the committee's work; edge 102 is dated by its 1997 carriers.

- **Population Ecology (1925–), id 54, Ecology & Earth Systems** (`WORK/landscape/phase2a.md`). The mathematical ecology of populations and communities. Start 1925,
  Lotka's *Elements of Physical Biology* (reviewed in J. Am. Stat. Assoc. 20:452 and Nature 116:461,
  1925), with Volterra 1926 (Nature 118:558, doi:10.1038/118558a0) and Gause 1934 (Science 79:16).
  Peak 1957–1976, from Hutchinson's niche (Cold Spring Harb. Symp. Quant. Biol. 22:415, 1957) and
  Holling's functional response (Can. Entomol. 91:293, 1959) through MacArthur & Wilson 1967 to May
  1972 (Nature 238:413), 1973 (*Stability and Complexity in Model Ecosystems*), 1974 (Science
  186:645) and 1976. Named for populations, not “Theoretical Ecology”: the field's founders and the
  debts the map draws are population dynamics, and May's stability–complexity result of 1972–73,
  which is community ecology, is carried in its description and works. Kept apart from Population
  Genetics (other founders and debts) and from Systems Ecology (ecosystem ecology, a programme).
  Significance 8.0, not drawn. May 1974 (work 212) is anchored here, touching Dynamical Systems
  (`WORK/landscape/refactoring.md`, case 4); May and Hutchinson have key affiliations, Holling
  an affiliation. Edges 165–167 and 204, Population Ecology → Resilience Thinking (Holling 1973 grew
  from his predator–prey work; drawn under the cap of seven sources, with 133, Complex Thought →
  Resilience).

- **Population Genetics (1918–), id 55, Complex Systems.** The theory of
  evolution as changing gene frequencies; the Modern Synthesis is its content, not its name or a
  programme (`WORK/landscape/boundaries.md`, question 2): the map's programmes are complexity
  programmes, the synthesis would be the river's only non-complexity band, and any end year would take
  a side in the debate over it, while a discipline is ongoing, the neutral position. Not
  “Evolutionary Biology”, which the extended synthesis and evo-devo claim as their own field. Start
  1918, Fisher's “The correlation between relatives on the supposition of Mendelian inheritance”
  (read 1918; Trans. R. Soc. Edinb. 52:399, Crossref's issue date 1919); Hardy 1908 (Science 28:49)
  is a precursor. Peak 1930–1947, from Fisher 1930, Wright 1931 (Genetics 16:97) and Haldane 1932
  (*The Causes of Evolution*, Longmans, Green) through Dobzhansky 1937 (Columbia UP), Mayr 1942
  (Columbia UP) and Huxley 1942 (Allen and Unwin), each checked through Crossref records of the book
  or its reviews. Significance 8.5, not drawn. Hamilton and Price have affiliations (`refactoring.md`,
  case 3). In Complex Systems, where its two drawn targets are (the placement rule, above). Edge 168 into Evolutionary Game Theory; its Critique of the Extended Evolutionary
  Synthesis and its edge into Evolutionary Computation are listed with those entries.

- **Evolutionary Developmental Biology (1981–), id 56, Symbiosis & Relational Ontologies.** A
  discipline-scale field of developmental and evolutionary biology (`WORK/extension.md`), with a
  journal (*Evolution & Development*, 1999, opened by Raff, Arthur, Carroll, Coates and Wray's
  editorial “Chronicling the birth of a discipline”, 1:1). Start 1981, the Dahlem workshop in Berlin,
  reported in Bonner (ed.) 1982 (Springer, doi:10.1007/978-3-642-45532-2), which Love (ed.) 2015,
  *Conceptual Change in Biology* (Boston Studies, doi:10.1007/978-94-017-9412-1), presents as the
  conference that inspired the research programme now known as evo-devo (Springer's description,
  from a search summary); Gould 1977 and Alberch, Gould, Oster & Wake 1979 (Paleobiology 5:296) are
  precursors. Other accounts date the field to the homeobox (1984) or to Raff & Kaufman 1983; the
  workshop is the earliest of these. Peak 1984–2005, from the homeobox (McGinnis et al. 1984, Nature
  308:428) through Hall 1992 and Shubin, Tabin & Carroll 1997 (Nature 388:639). Significance 7.5,
  not drawn. Its influence into the Extended Evolutionary Synthesis is listed with that entry.

- **Systems Biology (2000–), id 57, Cybernetics & Systems.** The data-driven
  field (`WORK/landscape/boundaries.md`, question 1): departments, institutes and journals (the
  Institute for Systems Biology, Seattle, and the first International Conference on Systems Biology,
  Tokyo, both 2000; Harvard's department 2003; *Molecular Systems Biology* 2005; `candidates.md` §1),
  most of whose work, omics and parameter fitting, is not complexity research, as with Earth System
  Science. Start 2000, ISB and ICSB. Peak 2002–2012, from Kitano 2002 (Science 295:1662), Csete &
  Doyle 2002 and Milo et al. 2002 through Barabási & Oltvai 2004 and Alon 2007 (Nat. Rev. Genet.
  8:450). Its description names the two streams of O'Malley & Dupré 2005 (BioEssays 27:1270).
  Noble's systems-theoretic strand is not a programme of its own: one thinker and a website (the
  Third Way of Evolution, 2014), venues shared with the Extended Evolutionary Synthesis, and the
  method page's rule for single thinkers (Cilliers, Juarrero); he is a person here and key on the
  EES. Mesarović 1968 and Kauffman 1969 are precursors. It overlaps none of its neighbours'
  literatures (`refactoring.md`, “What the new entries do not change”). Significance 8.0, not drawn.
  In Cybernetics & Systems by its lineage (the placement rule, above): Mesarović's systems symposium,
  Wiener, control engineering and Tyson's bifurcation analyses (169–171, 208), while network biology
  (173) ties it to Complex Systems. Edges 169–173 and 208 in; its influences into the EES (187) and
  into Basal Cognition & Diverse Intelligence (209) are listed with those entries.

- **Social Network Analysis (1934–), id 58, Complex Systems.**
  A field of sociology, anthropology and communication with its own society (INSNA, founded by
  Wellman in 1977, from insna.org and the Sage encyclopedia entry seen in a search summary) and
  journal (*Social Networks*, 1978, edited by Freeman; its first volume at Crossref). A source rather than a complexity programme, so a discipline
  (`candidates.md` §2). Start 1934, Moreno's *Who Shall Survive?* (Crossref, doi:10.1037/10648-000),
  not 1977 (INSNA): sociometry is the field's own origin in its history (Freeman 2004). Peak
  1973–1994, from Granovetter 1973 through White, Boorman & Breiger 1976 and Freeman 1978 to
  Wasserman & Faust 1994. In Complex Systems with its one target, Network Science (the placement
  rule, above). Significance 7.5, not drawn. Edge 174.

- **Cognitive Science (1956–), id 59, Mind & Cognition.** The field of the
  computational theory of mind, with symbolic AI as its content, not in its name
  (`WORK/landscape/boundaries.md`: “Cognitive Science & Symbolic AI” joins a field and a programme,
  as the Modern Synthesis case does); Mind & Cognition's first discipline and the foil its
  programmes define themselves against. Society incorporated 1979, first conference La Jolla, August
  1979 (the society's pages, seen in a search summary); journal *Cognitive Science* from 1977 (its
  first issue at Crossref, January 1977; the society's history page gives 1976). Start 1956, the
  Dartmouth summer project (proposal of 31 August 1955, AI Mag. 27(4):12, 2006,
  doi:10.1609/aimag.v27i4.1904), Newell & Simon's Logic Theory Machine (IRE Trans. Inf. Theory 2:61,
  September 1956) and Miller 1956 (Psychol. Rev. 63:81). Peak 1975–1990, from Fodor 1975 and Newell
  & Simon 1976 (Commun. ACM 19:113) to the expert systems of the 1980s and Fodor & Pylyshyn 1988.
  Significance 8.5, not drawn. Minsky and Papert are affiliated here, not with Neural Networks & Deep
  Learning (`refactoring.md`, case 2); *Perceptrons* (1969) is its work touching Neural Networks, and
  Simon has a key affiliation. Of the two critiques between the two AIs the
  case proposes, one is drawn: the schema refuses a pair that runs both ways with a critique, and
  the one that fits the Critique test is Cognitive Science → Neural Networks (177, 1986): the PDP
  volumes define connectionism against rules and symbols. The other direction, *Perceptrons* against
  the perceptron, is symbolic AI attacking, not defining itself against, its rival, so it is carried
  in the edge's note, the work and the descriptions. Edges 175–179.

- **Evolutionary Computation & Swarm Intelligence (1966–), id 60, Complex Systems.** One discipline, not a programme or two (`WORK/landscape/boundaries.md`, question 5):
  an optimisation and computing field with its own conferences and journals (*Evolutionary
  Computation* from 1993 and *IEEE Transactions on Evolutionary Computation* from 1997, both first
  volumes at Crossref; ICGA 1985 and GECCO 1999 from `candidates.md` §6), whose literature is the
  largest in sight and barely cites the modelling programmes; evolutionary computation and swarm
  intelligence share their citers. It solves problems where the modelling programmes explain
  systems. Start 1966, Fogel, Owens & Walsh, *Artificial Intelligence through Simulated Evolution*
  (Wiley; library records), the first book of the field; Holland 1962 and Rechenberg's work of the
  1960s are earlier but are a paper and a report. Peak 1989–2005, from Goldberg 1989 and Koza 1992
  through particle swarms (1995) and the ant system (1996) to the merged GECCO. Significance 8.0,
  not drawn. In Complex Systems, whose programmes (CAS, Artificial Life, Cellular Automata) are its
  neighbours. The genetic algorithm and classifier systems are this node's key concepts, not Complex
  Adaptive Systems' (`refactoring.md`, case 1; CAS has Holland's building blocks and “Tags and
  aggregation”, the other half of its theory, unlinked: no article covers it); 161 runs here, and 181
  carries the debt into CAS; Holland has a key affiliation and *Adaptation in Natural and Artificial
  Systems* (1975) is this node's work. Artificial Life's evolutionary-robotics branch is Artificial
  Life's. Edges 161, 180–184; 182 and 183 run both ways between
  this node and Artificial Life, cross-pollination carried by dated works (Sims 1994; Kennedy &
  Eberhart 1995).
- **Process Philosophy (1929–), id 69, Symbiosis & Relational Ontologies** (`WORK/landscape/phase3.md`,
  `WORK/landscape/second-tier.md` §1). The metaphysics of becoming: Whitehead's philosophy of organism and
  Bergson's duration, with Hartshorne, Rescher and the process turn in biology (Seibt, “Process Philosophy”,
  *Stanford Encyclopedia of Philosophy*, 2012, revised 2022), and Deleuze's process ontology of difference and
  becoming (*Le Bergsonisme*, 1966; *Différence et répétition*, 1968; *Le Pli*, 1988, ch. 6 on Whitehead's
  event), which Seibt counts as “French process thought” and DeLanda 2002 calls “Deleuze's process ontology”
  (p. 3). Deleuze is a key person, third after Whitehead and Bergson (Wolfgang, 2026-10-20), and through
  DeLanda's reconstruction the source of Assemblage Theory's ontology (214, strength 8). A discipline by its role, as the Modern
  Synthesis is in Population Genetics (`boundaries.md`, question 2): the relational programmes and
  Prigogine's school name it as their source, and no one counts it as complexity research; it is a school
  within philosophy with one journal (*Process Studies*, founded 1971 by Lewis Ford and John Cobb, Center for
  Process Studies, Claremont) rather than a field with chairs. It passed the significance check with five
  documented influences out (210–214), each read at the source (`phase3.md`, section 1). Start 1929, *Process
  and Reality* (Macmillan), from the Gifford Lectures of 1927–28 (Fetz 2025, Whitehead-Handbuch,
  doi:10.1007/978-3-476-06012-9_9); Bergson's *L'Évolution créatrice* (1907) and Whitehead's *Science and the
  Modern World* (1925) are earlier and enter through their authors. Peak 1929–1948, from *Process and
  Reality* to Hartshorne's *The Divine Relativity* (Yale 1948). Significance 6.5, not drawn. In Symbiosis &
  Relational Ontologies, which holds 0.63 of its evidence weight (Actor-Network Theory, More-than-Human
  Anthropology, Assemblage Theory), against 0.24 in Dynamics & Self-Organisation and 0.13 in Cybernetics &
  Systems. Not drawn: Process Philosophy → the EES or Systems Biology through Nicholson & Dupré's *Everything
  Flows* (2018), a work of this node, whose uptake in either literature was not checked; Dupré has an
  affiliation. Edges 210–214.

## 3. Composite nodes

Each of these nodes stands for more than one named school; the record states what it is
composed of.

- **Predictive Processing, id 18** covers predictive coding and the philosophical synthesis.
  Starts 1999 with Rao & Ballard (Nature Neuroscience); peak 2013–2022 from Clark's BBS
  article and Hohwy's book to Seth's Being You. Proponents: Rao, Ballard, Clark, Hohwy,
  Seth. Concepts combine the mechanism (hierarchical prediction, prediction error
  minimisation, precision weighting, generative models) with the
  synthesis (controlled hallucination, interoceptive inference). The edge to FEP runs
  18 → 12 (id 82): Friston 2005 names Rao & Ballard 1999 as the seminal predictive-coding
  paper and the most detailed treatment of extra-classical effects, and the FEP starts six
  years later. Clark, Hohwy and Seth's later debt to Friston is real but is the reverse
  direction and cannot be drawn without a reverse pair; it is recorded here instead.
- **Free Energy Principle & Active Inference, id 12** covers the FEP, active inference and
  the variational-inference lineage that supplies its objective. Starts 2005 (Friston, Phil
  Trans B); peak 2010–2024, from the Nature Reviews Neuroscience review through the MIT Press
  book (2022) to the applied and AI work since: citations of Friston 2010 rose 68% from 2019
  to 2025 against 27% for the literature, IWAI submissions rose from 54 (2024) to 76 (2025),
  and VERSES launched Genius in 2025. Use of the term free energy principle peaked in 2022.
  Proponents: Friston, Parr, Pezzulo, Ramstead, Buckley. Concepts: variational free energy
  (ELBO) and the Helmholtz machine from the variational side; surprise minimisation and
  Markov blankets from the FEP; expected free energy (with its epistemic and pragmatic
  value) and policy selection from active inference; Bayesian mechanics for the 2022–23 work. The
  variational-inference programme in machine learning (Hinton & van Camp 1993; Dayan,
  Hinton, Neal & Zemel 1995; Neal & Hinton 1998; Jordan, Ghahramani, Jaakkola & Saul 1999;
  Blei et al. 2017) is not a separate node: on this chart its only role is as the source of
  the FEP's objective, which Friston 2005, 2010 and 2013 all cite explicitly. Hinton and
  Dayan are not listed as proponents, since neither advocated the FEP; their contribution is
  carried by the Helmholtz-machine concept and by the edges Neural Networks → 12 (92) and
  Information Theory → 12 (91), which are the variational lineage's two roots. The programme
  starts in 2005, not 1993: the 1993–1999 variational work was a machine-learning programme,
  and Friston 2002 (Prog. Neurobiol. 68:113) and 2003 (Neural Netw. 16:1325) use the
  free-energy bound of EM inside predictive coding under empirical Bayes (18); Friston 2005 is
  the first to state free-energy minimisation as the principle behind cortical responses, and
  Mann, Pain & Kirchhoff 2022 (Biol. Philos. 37:33) date the general principle to 2006. Dayan stays on Bayesian Brain (16), where the Helmholtz
  machine is a founding text.
- **Dissipative Structures & Synergetics, id 17** covers dissipative structures and synergetics.
  Starts 1967 (Prigogine's Brussels centre and the term); peak 1971–1985 (Glansdorff &
  Prigogine 1971, Nobel 1977, Synergetics 1977, Order out of Chaos 1984, HKB 1985).
  Proponents: Prigogine, Nicolis, Haken, Stengers, Kelso. Concepts pair the Brussels
  vocabulary (dissipative structures, non-equilibrium thermodynamics, entropy production)
  with the Stuttgart one (order parameters, slaving principle, non-equilibrium phase
  transitions, pattern formation). Keller & Segel 1970 (J. Theor. Biol. 26:399), the
  canonical model of self-organised aggregation, belongs to the same pattern-formation
  vocabulary without belonging to either school.
- **Symbiogenesis & Holobiont Biology, id 40** covers serial endosymbiosis and holobiont
  biology. Start 1967, Sagan (Margulis), J. Theor. Biol. 14:225; molecular confirmation from
  Zablen, Kissil, Woese & Buetow 1975 (PNAS 72:2418) and Schwartz & Dayhoff 1978 (Science
  199:395). The holobiont phase runs from Rosenberg et al. 2007 (Nat. Rev.
  Microbiol. 5:355), Zilber-Rosenberg & Rosenberg 2008 (FEMS Microbiol. Rev. 32:723),
  Gilbert, Sapp & Tauber 2012 (Q. Rev. Biol. 87:325), McFall-Ngai et al. 2013 (PNAS 110:3229)
  and Bordenstein & Theis 2015, ending with the critiques of Moran & Sloan 2015 and Douglas &
  Werren 2016; G peaks within it, over 2014–2019 (section 1). One node, because the claim (the organism as a consortium) and the people carry
  across: Gilbert et al. cite Sagan 1967 and Margulis 1970 and 1981, and Margulis coined
  holobiont (1990–91, independently of Meyer-Abich 1943; Baedke et al. 2020). The Russian
  precursors (Mereschkowski 1905, 1910; Famintsyn; Kozo-Polyansky 1924) and Wallin reached the
  programme through Margulis's citations and editions (Khakhina 1992; Kozo-Polyansky 2010)
  and are not a node. Gilbert, Sapp & Tauber's title echoes Latour but cites him nowhere.
- **More-than-Human Anthropology, id 46** covers multispecies ethnography, the ontological
  strand and Ingold's relational ecology. Start 2000, Ingold's The Perception of the
  Environment; the naming by Kirksey & Helmreich 2010 (Cult. Anthropol. 25:545). Peak
  2013–2020, from Kohn 2013 through Tsing 2015, de la Cadena 2015, Haraway 2016 and Patchy
  Anthropocene (Curr. Anthropol. 60 S20, 2019) to Feral Atlas (2020). Tsing's
  nonscalability (Common Knowledge 18:505, 2012) targets business scalability, the
  plantation and population genetics, not network or CAS scaling; no edge is drawn for it.
- **Complex Thought & Critical Complexity, id 48** covers Morin's pensée complexe and the
  Stellenbosch school of critical complexity, which studied Morin from 2009 and defines
  itself by his distinction of general from restricted complexity (Human & Cilliers 2013,
  TCS 30:24; Woermann, Human & Preiser 2018, E:CO 20(2)). Start 1977, La Méthode vol. 1; peak
  1999–2007, round the years 2000–2006 in which G stays at 70 % of its maximum (section 1), among landmarks from
  Introduction à la pensée complexe (1990) through Cilliers 1998, Juarrero 1999 and
  Morin 2005. Preiser (ed.), Critical Complexity (De Gruyter 2016), Cilliers's collected essays,
  comes after the peak, as uptake of the Stellenbosch line, like Woermann, Human & Preiser 2018. The community: the
  MCX/APC network (from the 1986 Montpellier colloquium), the Multiversidad Mundo Real Edgar
  Morin (Hermosillo, 2002), the Stellenbosch centres, and the journal Emergence / E:CO (from
  1999), where Juarrero, Cilliers and Snowden all published. Juarrero has no school of her
  own and enters here as a proponent. Morin died on 29 May 2026 (La Presse; CNRS).
- **Complexity & Organisation, id 50** covers Stacey's Hertfordshire school of complex
  responsive processes, complexity in health care and complexity leadership. Start 1991,
  Stacey's The Chaos Frontier; peak 1995–2006, inside its measured ranges (section 1), from the Complexity & Management Centre and
  Stacey 1995 (Strateg. Manag. J. 16:477) through Edgeware (1998), Emergence (1999), Stacey,
  Griffin & Shaw 2000, the BMJ series (Plsek & Greenhalgh 2001, BMJ 323:625) and Glouberman &
  Zimmerman 2002 (Romanow Commission discussion paper 8); Uhl-Bien, Marion & McKelvey 2007
  (Leadersh. Q. 18(4)) and ODI Working Paper 285 (Ramalingam, Jones, Reba & Young 2008) follow it. The
  Hertfordshire school is not split out; its critique of systems thinking is carried as edge
  142. Zimmerman's simple, complicated and complex triad (2002) predates Snowden & Boone by
  five years. The description's account of the school's later work rests on Mowles, “Remembering Ralph
  Stacey” (Group-analytic Contexts, 2021; complexityandmanagement.com, 3 December 2021: Elias's process
  sociology, Mead's theory of mind, self and society, the complexity sciences “interpreted by analogy”),
  the Complexity & Management Centre's statement of its approach (complexityandmanagement.com/about:
  organisations as iterated communicative interaction in which power relations emerge, against a
  discourse of organisations as systems) and Routledge's records of Stacey 2001 and 2010. Luoma,
  Hämäläinen & Saarinen 2011 (J. Oper. Res. Soc. 62:3) answer that the two perspectives are
  complementary. That Stacey dropped the Stacey matrix rests on Wikipedia alone, so the description
  leaves it out.
- **Chaos Theory, id 8** includes fractal geometry. Mandelbrot is among the proponents;
  self-similarity and fractal dimension are among the concepts; the fractal input to SOC is
  drawn as Chaos → SOC (id 90).

## 4. Nodes with their own rationale

- **Operations Research & Systems Analysis, id 37, Cybernetics & Systems, a discipline, 1937–, peak
  1956–1972, significance 9.5** (section 2). Work begun at Bawdsey in 1937, the term following after the July 1938 exercise (Beasley, OR-Notes); Blackett's Circus 1940–41;
  Dantzig's simplex 1947 and von Neumann's LP–minimax duality the same year; ORSA 1952;
  Churchman, Ackoff and Arnoff's textbook 1957; RAND systems analysis codified by Hitch and
  McKean 1960 and PPBS 1961–65. Proponents: Blackett, Morse, Dantzig, Churchman, Hitch.
  Edges: Game Theory → OR (84), OR → Systems Thinking (85), OR → System Dynamics (86), OR →
  Systems Ecology (156).
- **Systems Ecology, id 38, Ecology & Earth Systems, 1953–2020, peak 1967–1974, significance 7.0.**
  E. P. Odum's Fundamentals of Ecology (1953) put energy flow at the centre; H. T. Odum's
  Silver Springs monograph (1957) is the first complete ecosystem energy budget; Van Dyne's
  ORNL report (1966), the IBP (1964–74), Patten's four-volume Systems Analysis and Simulation
  in Ecology (1971–76) and Odum's Environment, Power and Society (1971) are the peak.
  Proponents: E. P. Odum, H. T. Odum, Patten, Van Dyne, Jørgensen. Edges: GST → 38 (87),
  Cybernetics → 38 (88), 38 → Resilience Thinking (89), 38 → Ecological Anthropology (114).
  Its cybernetic reading of the ecosystem (Patten & Odum 1981) is also what Lenton 1998 cites
  for Gaia; that edge is not drawn (section 5).
- **Basal Cognition & Diverse Intelligence, id 39, Mind & Cognition, 2015–, peak 2020–2024, significance
  7.0.** The programme around Michael Levin's Tufts group and the basal-cognition community:
  cognition and agency as properties of cells and tissues, bioelectric control of
  morphogenesis, and the engineering of new bodies and minds. Start 2015, when three founding
  statements appeared in one year: Pezzulo & Levin, Re-membering the body (Integrative
  Biology 7:1487), which recasts regeneration as a top-down cognitive process; Lyon, The
  cognitive cell (Frontiers in Microbiology 6:264); and Friston, Levin, Sengupta & Pezzulo,
  Knowing one's place (J R Soc Interface 12:20141383). Levin's bioelectric work is older
  (Levin 2012, 2014) but became a theory of agency only with these. Peak from 2020 to the
  present: Xenobots (Kriegman, Blackiston, Levin & Bongard, PNAS 117:1853, 2020;
  self-replication 2021), the Phil Trans B double issue Basal cognition (376:1820–1821, 2021,
  edited by Lyon, Keijzer, Arendt & Levin), Technological Approach to Mind Everywhere (Levin,
  Frontiers in Systems Neuroscience 16:768201, 2022), anthrobots (Advanced Science, 2023),
  the phrase diverse intelligence in 4 journal articles in 2022 and 32 in 2025
  (OpenAlex), coverage in Quanta, New Scientist and New York Magazine (2026) and Levin's BBS
  commentary on AI and consciousness (vol. 49, 2026). The node stays centred on Levin and
  basal cognition: Templeton's Diverse Intelligences programme and its summer institute
  (DISI) span animal, human and machine intelligence and were led by others, so they are not
  its evidence. Proponents: Levin, Bongard, Lyon, Fields, Keijzer. Concepts: bioelectric
  morphogenesis, basal cognition, Xenobots, the multi-scale competency architecture of Levin's
  technological approach to mind everywhere (TAME, 2022) and the cognitive light cone (Levin
  2019, Frontiers in Psychology 10:2688). Category: Mind & Cognition, beside Free Energy
  Principle & Active Inference and Autopoiesis & Enactivism, two of its four parents; Artificial Life supplies
  its engineering (the Xenobot pipeline cites Sims 1994, Lipson &
  Pollack 2000 and Bongard 2006). Edges: Artificial Life → 39 (95), Free Energy Principle & Active Inference → 39 (96),
  Autopoiesis & Enactivism → 39 (97), Systems Biology → 39 (209).
  **Matches before the start:** all 67 works the programme's query matches before
  2015 were judged (OpenAlex records, authors, venues, and whether the canon or the later works
  cite them). 26 are false matches, six of them among the ten works of 1968–92 behind the early
  bumps in the works-per-million panel (an orthodontics paper on Wolff's law, a linguistics
  record, a pharmacology paper, two records on microbial differentiation, one on calcium
  signalling, several carrying other records' keywords); 37 are precursors – the bioelectric control of
  regeneration and form from Rose's Tubularia work (American Zoologist, 1970; cited by Levin,
  Buznikov & Lauder 2006) to Levin's papers of 2006–14, and minimal cognition from Lanz &
  McFarland (1995) and Keijzer (2003) to van Duijn, Keijzer & Franken (2006). Both are out of
  the counts; Levin 2007 and Blackiston and others 2010, the precursors its works cite most, are drawn as
  ancestors on the river beside the canon's two (Lyon 2006, van Duijn, Keijzer & Franken 2006); four
  applications of 2013–14 are counted. The start is 2015, as argued above. Evidence per work:
  `WORK/small-multiples/precursors.md`; the list: `WORK/importance/biblio/exclusions/39.txt`.
- **Gaia Theory, id 41, Symbiosis & Relational Ontologies, 1972–, peak 1979–1991, significance 7.0.**
  Pre-history in Lovelock 1965 (Nature 207:568) and Hitchcock & Lovelock 1967 (Icarus
  7:149), the atmospheric-disequilibrium argument, with Dian Hitchcock first author. Start
  1972, Gaia as seen through the atmosphere (Atmos. Environ. 6:579), then Lovelock & Margulis
  1974 (Tellus 26:2) and Margulis & Lovelock 1974 (Icarus 21:471). Peak from Gaia (OUP 1979)
  through the Darwinian critiques (Doolittle 1981; Dawkins 1982), Daisyworld (Watson &
  Lovelock 1983, Tellus 35B:284), The Ages of Gaia (1988) and the first AGU Chapman
  conference (San Diego 1988; Kirchner 1989, Rev. Geophys. 27:223) to Scientists on Gaia
  (Schneider & Boston (eds), MIT 1991). Ongoing: Lenton 1998 (Nature 394:439), Doolittle's
  Darwinizing Gaia (J. Theor. Biol. 434:11, 2017; MIT Press 2025), Lenton & Latour 2018,
  Phil Trans B 380 (2025); Earth System Science does not carry this work, so the successor
  clause does not apply. Two Gaias sit in the node: Lovelock's cybernetic homeostat (Gaia,
  ch. 4) and Margulis's autopoietic Gaia (Margulis & Sagan 1986; Big trouble in biology,
  c. 1990; Clarke 2020, Gaian Systems). Edges: 40 → 41 (98), Cybernetics → 41 (99),
  Statistical Mechanics → 41 (100), Autopoiesis → 41 (101).
- **Planetary Boundaries & Tipping Points, id 43, Ecology & Earth Systems, 2000–, peak
  2020–2024, significance 7.5.** Start 2000, Crutzen & Stoermer in the IGBP Global Change
  Newsletter (41:17), then Crutzen 2002 (Nature 415:23), the Great Acceleration (Steffen et
  al. 2004, 2015) and Held & Kleinen 2004 (GRL 31:L23207). G peaks over 2020–2024 (section 1); the landmarks run from Lenton et al. 2008
  (PNAS 105:1786), which named tipping elements, and Rockström et al. 2009 (Nature 461:472;
  Ecol. Soc. 14(2):32) through Steffen et al. 2015 (Science 347:1259855), Lenton et al. 2019
  (Nature 575:592), Armstrong McKay et al. 2022 (Science 377:eabn7950) and Richardson et al.
  2023 (Sci. Adv. 9:eadh2458, six of nine boundaries crossed) to the Global Tipping Points
  Reports (2023, 2025) and the Planetary Health Check 2025 (seven of nine). The stratigraphic
  Anthropocene was rejected by the Subcommission on Quaternary Stratigraphy in March 2024;
  the Earth-system usage continues. Rockström et al. 2009 name three branches of inquiry,
  the scale of human action against the Earth's capacity (ecological economics, Costanza
  1991, with Odum 1989 and Boulding 1966), Earth system science, and Holling's resilience,
  and build on the limits to growth; edges 105–108 and, from ecological economics, 195.
- **Ecological Anthropology, id 44, Ecology & Earth Systems, 1963–1985, peak 1968–1979,
  significance 6.5.** Start 1963, Geertz's Agricultural Involution; peak from Rappaport's
  Pigs for the Ancestors (1968) and Vayda & Rappaport's Ecology, cultural and noncultural
  (1968) through Ritual, sanctity, and cybernetics (Am. Anthropol. 73:59, 1971) and the
  journal Human Ecology (1972) to Ecology, Meaning and Religion (1979). End in section 1.
  Edges: Systems Ecology → 44 (114), Cybernetics → 44 (115), 44 → 46 (116, Critique).
- **Actor-Network Theory, id 45, Symbiosis & Relational Ontologies, 1986–, peak 1986–2005,
  significance 7.5.** Built at the Centre de Sociologie de l'Innovation (École des Mines) by
  Callon, Akrich and Latour with Law; Callon & Latour 1981 is the antecedent, Callon 1986
  (the scallop study, in Law (ed.), Power, Action and Belief) the start. Peak from Science in
  Action (1987) to Reassembling the Social (2005). Latour 1991 (We Have Never Been Modern)
  calls the network more supple than the notion of system; Latour et al. 2012 (Br. J.
  Sociol. 63:590, with physicists of the IXXI complex-systems institute) set a one-level
  standpoint against agent-based models. Latour died in 2022; Mol and the Gaia work keep it
  ongoing; set `end_year: 2020` if his death is taken to close the core.
- **Assemblage Theory & New Materialism, id 47, Symbiosis & Relational Ontologies, 1997–, peak
  2006–2016, significance 7.8.** Start 1997, DeLanda's A Thousand Years of Nonlinear History;
  Deleuze & Guattari (1980) and Guattari's Chaosmose (1992) are antecedents, not members.
  The programme's ontology is Deleuze's, rebuilt: the 1997 book stands in his and Guattari's
  line, Intensive Science and Virtual Philosophy (2002) reconstructs “Deleuze's process
  ontology” (p. 3), and A New Philosophy of Society (2006) builds assemblage theory, “created by
  the philosopher Gilles Deleuze” (p. 3), on that reconstruction; Process Philosophy, where
  Deleuze is a key person, carries it as influence 214 (Foundation 8, 1997). Peak from A New Philosophy of Society (2006) through Barad (Signs 28:801, 2003; Meeting the
  Universe Halfway, 2007), Bennett's Vibrant Matter (2010) and Dolphijn & van der Tuin
  (2012) to DeLanda's Assemblage Theory (2016). DeLanda and Braidotti coined new materialism
  independently in the late 1990s. DeLanda's realism about emergent wholes is what Latour
  denies; one node, because the community (COST Action IS1307) is one.
- **Complexity Sociology, id 49, Social & Organisational Complexity, 1992–, peak 2003–2012,
  significance 6.5.** Start 1992, Reed & Harvey, The New Science and the Old (J. Theory Soc.
  Behav. 22:353), then Harvey & Reed 1994 on dissipative social systems. Peak from Byrne 1998
  and Urry's Global Complexity (2003) through the complexity turn (TCS 22(5), 2005) and Walby
  2007 (Philos. Soc. Sci. 37:449), ending in 2012, the last year of the measured range nearest the
  record's 2014 (section 1); after it Byrne & Callaghan 2014, who contrast a European
  tradition anchored in Prigogine and Stengers with a Santa Fe style and adopt Morin's general
  complexity; Castellani & Hafferty 2009 name a British school.
- **Cynefin, id 51, Social & Organisational Complexity, 1999–, peak
  2002–2009, significance 6.8.** Start 1999 at IBM Global Services (first reference in
  Snowden's Liberating Knowledge, CBI 1999; first published form in Despres & Chauvel (eds)
  2000). Cynthia Kurtz joined IBM's Institute for Knowledge Management in 2001 and co-created
  the 2003 form with its four domains (Kurtz & Snowden 2003, IBM Syst. J. 42(3):462); the IBM
  Cynefin Centre was founded in 2002 and Cognitive Edge in 2005. G peaks over 2002–2009
  (section 1), with Snowden & Boone 2007 (Harvard Business Review, November) within it; the
  landmarks continue through the Cynefin book (2020) to the EU Joint
  Research Centre's field guide (Snowden & Rancati 2021, JRC123629). The documented sources
  are Boisot 1998, Juarrero 1999, Klein 1998, Cilliers 1998, Clark 1997, DeLanda 1997 and
  anthropology (Douglas 1966; Keesing & Strathern). Anthro-complexity names complexity in
  human systems, which carry identity, intentionality and intelligence, in contrast to
  agent-based computational complexity (cynefin.io).
- **Commons & Polycentric Governance, id 52, Ecology & Earth Systems, 1961–, peak 1990–2012,
  significance 7.0.** Start 1961, V. Ostrom, Tiebout & Warren, The Organization of Government
  in Metropolitan Areas (Am. Polit. Sci. Rev. 55:831), which introduced polycentricity; the
  Ostroms founded the Bloomington Workshop on it in 1973. The NRC Panel on Common Property
  Resource Management and its Annapolis conference (1985) led to the IASCP (1989) and
  Governing the Commons (1990).
  Peak from Governing the Commons through Ostrom, Gardner & Walker 1994, Dietz, Ostrom & Stern
  2003 (Science), the SES framework (Science 325:419, 2009) and the 2009 Nobel lecture,
  Beyond Markets and States: Polycentric Governance of Complex Economic Systems, to Ostrom's
  death in 2012. The lecture argues for dealing with complexity and ties the IAD framework to
  game models and agent-based models; Science 325:419 appeared in a run of network and
  complex-systems papers. Ongoing: McGinnis & Ostrom 2014 (Ecol. Soc. 19(2):30), Thiel,
  Blomquist & Garrick (eds) 2019. The reverse of edge 151, Resilience → Commons via Anderies,
  Janssen & Ostrom 2004 (Ecol. Soc. 9(1):18), is documented but undrawable.
- **Dynamic Systems Approach to Development, id 53, Mind & Cognition, 1987–2000, peak
  1994–2000, significance 6.5.** Start 1987, Thelen, Kelso & Fogel (Dev. Rev. 7:39). Peak from
  Thelen & Smith 1994 (MIT Press) through Port & van Gelder (eds) 1995, Beer 1995 (Artif.
  Intell. 72:173) and van Gelder 1998 (BBS); Thelen, Schöner, Scheier & Smith 2001 (BBS) and
  Smith & Thelen 2003 (TiCS 7:343) follow the measured end. End in section 1.

- **Extended Evolutionary Synthesis, id 61, Symbiosis & Relational Ontologies, 2007–, peak 2011–2019,
  significance 7.0, measured in phase 2b** (section 1: G at 70 % of its maximum 2011–2020, uptake
  rank 40). A programme in the map's sense (`WORK/extension.md`): a manifesto, a
  workshop, a funded project and shared questions, built on reciprocal causation. Start 2007, Pigliucci,
  “Do we need an extended evolutionary synthesis?” (Evolution 61:2743); the 18th Altenberg Workshop
  in Theoretical Biology, “Toward an Extended Evolutionary Synthesis” (Konrad Lorenz Institute,
  10–13 July 2008, organised by Pigliucci and Müller; KLI's event page, seen in a search summary)
  led to Pigliucci & Müller (eds) 2010 (MIT Press). Peak 2011–2019, from Laland et al. 2011 on proximate and ultimate causation and 2014 (Nature
  514:161) and 2015 (Proc. R. Soc. B 282:20151019) through the Royal Society and British Academy
  meeting of 7–9 November 2016 (Interface Focus 7(5), 2017) and the John Templeton Foundation's grant
  of $8m (the project's funders page; its years not stated there). Ongoing. Noble's biological
  relativity is a key concept and Noble a key person (`boundaries.md`, question 1): his strand has a
  hard core but no community or institutions apart from the EES's, so it is the EES's radical wing,
  not a programme; Shapiro is a person. Niche construction, multilevel selection and major
  transitions stay concepts (`extension.md`, grain 3). It takes nothing from its neighbours'
  literatures: none of Symbiogenesis & Holobiont Biology's 97 sampled works since 2000 uses EES or
  evo-devo vocabulary (`refactoring.md`). Sources: Evolutionary Developmental Biology (185), the
  Critique from Population Genetics (186) and Systems Biology (187); no complexity programme is a
  documented source (the 2010 volume has no chapter by Kauffman or from Santa Fe; Newman's
  dynamical patterning modules is the nearest), so `extension.md`'s guess of Complexity Science and
  CAS is not drawn. Target: Biosemiotics (with that entry).

- **Biosemiotics, id 62, Symbiosis & Relational Ontologies, 1992–, peak 2007–2013, significance 6.8, measured in
  phase 2b** (section 1: G at 70 % 2007–2013, uptake rank 44). A programme with a community and
  institutions (`WORK/extension.md`, grain 4): the Gatherings in Biosemiotics every year since 2001,
  the *Journal of Biosemiotics* (2005) and *Biosemiotics* (Springer, 2008; first volume at Crossref),
  both edited by Barbieri, Emmeche, Hoffmeyer, Kull and Markoš, and the International Society for
  Biosemiotic Studies (2005), from Wikipedia's history of the field, whose own sources are the
  society's pages. Start 1992, Sebeok & Umiker-Sebeok (eds), *Biosemiotics: The Semiotic Web 1991*
  (Mouton de Gruyter, doi:10.1515/9783110871388), the first volume under the field's name in the
  Copenhagen–Tartu line; Uexküll 1909 and Sebeok's zoosemiotics are precursors, and Hoffmeyer &
  Emmeche's code-duality paper of 1991 was not checked; Barbieri 2009, “A Short History of Biosemiotics”, has Sebeok meet Hoffmeyer in 1990 and Kull in 1992, and cites *Signs of Meaning in the Universe* as Hoffmeyer 1996, as Hoffmeyer's own chapter in *A Legacy for Living Systems* (2008) does. Peak 2007–2013, from the society and the
  journals of 2005–08 through the theses of 2009 (Biol. Theory 4:167). Ongoing. In Symbiosis &
  Relational Ontologies (Wolfgang, 2026-10-19): “that’s where its influences – process philosophy, semiotics and
  Umwelt – all agree: it’s about relationships.” Peirce's sign is a relation of three terms, Uexküll's
  Umwelt the world an organism's perceiving and acting make of its surroundings, and the field reads
  life as a web of such relations, the stance the category's other programmes take towards actors,
  assemblages and multispecies worlds; its target, More-than-Human Anthropology (191), is in the
  category. Mind & Cognition would hold it by its themes alone (meaning and sense-making), with an
  affinity of 0 inside it: its sources are Cybernetics and General Systems Theory (Cybernetics &
  Systems) and the Extended Evolutionary Synthesis, in its own family. On strength alone, its family
  gives the categories 0.010 more modularity than Mind & Cognition, 0.009 more than Ecology & Earth
  Systems and 0.001 more than Cybernetics & Systems. Its literature does overlap Autopoiesis & Enactivism's: 109 works match both queries, 4.3 % of Biosemiotics'
  (`phase2b.md`), though semiotic vocabulary appears in only 6 of 167 sampled Autopoiesis &
  Enactivism works (`refactoring.md`). Terrence Deacon is a key person; his *Incomplete Nature*
  (2011) is not a work here, since its links to Dissipative Structures & Synergetics and to Complex
  Thought & Critical Complexity would fall after those programmes ended. Barbieri's code biology is a
  concept, not a node. Edges 188–191; the link to the Extended Evolutionary Synthesis is Noble 2021
  (190), as `boundaries.md` proposed, run from the EES into Biosemiotics since Noble brought the
  EES's argument to the biosemioticians' journal. Not drawn: Biosemiotics → Basal Cognition &
  Diverse Intelligence (“probably”, `extension.md`; no documenting work found) and Autopoiesis &
  Enactivism → Biosemiotics, checked at the source and not documented as an influence on the
  programme: its statement, Kull, Deacon, Emmeche, Hoffmeyer & Stjernfelt's “Theses on
  biosemiotics” (2009, Biol. Theory 4:167, doi:10.1162/biot.2009.4.2.167), cites neither Maturana
  nor Varela among its 25 references (Crossref), and De Jesus 2016 (“From enactive phenomenology to
  biosemiotic enactivism”, Adaptive Behavior 24(2):130, doi:10.1177/1059712316636437) proposes a
  synthesis of the two because autopoietic enactivism and biosemiotics, with similar aims, had had
  little exchange (abstract; its references hold Thompson 2007 and Weber 2001 beside Hoffmeyer, Kull
  and Emmeche). The two met after the programme's founding, from the enactivist side, so this
  influence gave Mind & Cognition no anchor.

- **Ecological Economics, id 63, Ecology & Earth Systems, 1989–, peak 1992–2000, significance 7.0,
  measured in phase 2b, ongoing on query v2** (section 1: G at 70 % 1992–2000, uptake rank 27; the core
  top-decile rate over 2020–24 at 0.55 of its height, ongoing). A programme: the
  International Society for Ecological Economics and its journal (1989), founded by Costanza, H. T.
  Odum's doctoral student, whose “What is ecological economics?” opens the journal (Ecol. Econ. 1:1,
  February 1989, doi:10.1016/0921-8009(89)90020-7); Boulding 1966, Georgescu-Roegen 1971 (Harvard
  UP, doi:10.4159/harvard.9780674281653) and Daly 1977 are its precursors. Peak 1992–2000, from
  Costanza (ed.) 1991 and the journal's first decade to Costanza et al. 1997 (Nature 387:253); after
  2000 much of its top-decile work turns to applications of valuation and natural capital, and its own
  theory moves to the growth critique, degrowth and post-growth economics, which query v1 missed. **The degrowth
  probe (`WORK/importance/biblio/probes/`):** “degrowth” matches 4 353 works, 231 of them in v1; of
  25 sampled among the works v1 misses, 19 are relevant, 4 off-topic (shrinking cities, a German bibliography,
  passing mentions) and 2 unclear, and of 25 missed top-decile works 10 are core (the growth critique: socially
  sustainable degrowth, green growth against degrowth, the growth imperative), 11 applications (tourism,
  housing, fashion, organisations) and 4 off-topic, a core share of 0.40 against v1's 0.38 in 2012–24. The
  post-growth terms (post-growth in an economic sense, postgrowth economy or society, prosperity without
  growth, ecological macroeconomics) match 1 399, 119 in v1, 21 of 25 relevant and 8 of 25 top-decile works
  core. Query v2 adds both (`queries.json`, with v1 in its history): 1 105 works OpenAlex flags as top-decile in 1989–2024, 1 046
  of them in 2012–24; “de-growth” and “décroissance” stay out (another sense in Spanish and French: 15 of 25
  off-topic with them). Under v2 the 2000–11 and 2012–24 top-decile samples, judged afresh, give core shares of
  0.46 and 0.42, and the 2000–2026 precision is 0.76 (v1 0.77); the 29 works v2 adds before 1989 are off-topic,
  mostly the biological sense of degrowth (tissue lost in starvation). The end rule finds it ongoing (in 85 % of
  resamples; section 1), its uptake at 0.62 of its maximum in 2024. It is one of the three branches Rockström et al. 2009 build
  on (Planetary Boundaries, above; edge 195). Systems Ecology and Ecological Economics stay two programmes joined by
  a handover (192, Evolution, as Cybernetics → Second-order Cybernetics): one ends as the other
  starts, their sources differ, and a joint entry would let some 18 000 works by phrase swamp some
  3 900 (`refactoring.md`, case 5). Costanza's key affiliation is here; his Systems Ecology note
  gives his doctorate. **Emergy stays with Systems Ecology** (decided by the evidence in
  `refactoring.md`, case 5): it is Odum's own extension of his energy systems language, its
  community is his Florida group and its successors, not the society of ecological
  economics, and it is already counted in Systems Ecology's measured literature (42 of 73 sampled
  works since 2000) as the late rise of its G (section 1, Systems Ecology). Keeping it costs no re-measurement;
  moving it would cost 300–450 credits and shrink Systems Ecology's late literature by more than
  half. Phase 2b's query for Ecological Economics therefore excludes emergy, so the two bands do not
  count the same works. Not drawn: General Systems Theory → Ecological Economics (Boulding, a person
  on both, wrote spaceship Earth as an economist; a shared person, not a documented debt of the
  field) and Ecological Economics → Commons & Polycentric Governance and → Resilience Thinking
  through the Beijer Institute (not checked; Resilience Thinking has seven sources, the cap).

- **Urban Complexity & Scaling, id 64, Complex Systems, 1994–, peak 2009–2017, significance 6.5,
  measured in phase 2b** (section 1: G at 70 % 2009–2017, uptake rank 46; ongoing in every resample, section 1). One programme holding both
  schools (`WORK/landscape/boundaries.md`, question 3): the urban-modelling line of Wilson, Allen,
  Batty, Portugali and Pumain and the Santa Fe scaling line of Bettencourt and West, which argue in
  one literature (Arcaute et al. 2015 test Bettencourt et al.'s laws on thousands of city
  definitions and do not corroborate them; Youn, one of its authors, is on SFI's own collaborator
  list). Named “Urban Complexity & Scaling”, not “Urban Science”, which names a data-driven field a
  query would swallow. Start 1994, Batty & Longley's *Fractal Cities* (Academic Press; reviews in
  Town Plan. Rev. 66:459 and Geogr. J. 162:113); Wilson 1970 and Allen & Sanglier 1979 (Geogr. Anal.
  11:256) are precursors; CASA's founding in 1995 rests on secondary pages and is not used. Peak
  2009–2017, in the decade after Bettencourt et al. 2007 (PNAS 104:7301), through Batty 2008 (Science 319:769),
  Portugali et al. (eds) 2012 and Bettencourt 2013 (Science 340:1438) to Arcaute et al. 2015 and the scaling debate it opened.
  In Complex Systems (Wolfgang, 2026-10-19: where it is most densely connected): four of
  its five sources, of strength 21 together, are there (Cellular Automata, Agent-Based Modelling,
  Complexity Science, Network Science), the fifth is Dissipative Structures & Synergetics, and none is
  in Social & Organisational Complexity, where its milieu, geography and planning, would have put it. Geoffrey West's key affiliation is here (`refactoring.md`, case 7); in Complexity
  Science he is a person, for SFI's presidency and the biological scaling of West, Brown & Enquist
  1997, a work of Complexity Science (Science 276:122); biological scaling is inside Complexity
  Science (concept “Allometric scaling”, linked to the metabolic theory of ecology), whose summary
  names scaling beside emergence (`overview.md`, “Scope flags”). Allen has an affiliation. The urban-growth
  CA and land-use models among Cellular Automata's sampled works (17 of 73 since 2000) are Cellular
  Automata's and outside this query.
  Edges 196–200.

- **Collective Behaviour, id 65, Dynamics & Self-Organisation, 1995–, peak 2006–2014, significance
  7.0, measured in phase 2b** (section 1: G at 70 % 2007–2015, uptake rank 42). The physics and biology
  of collective motion, flocks, schools and swarms ordered by local rules (`WORK/landscape/boundaries.md`,
  question 4): Vicsek 1995 is the shared root (47 % of the citers of Couzin 2002 cite it, and 25 % of
  those of Marchetti 2013), while the animal studies and soft active matter barely meet after it
  (under 2 % of Marchetti's citers cite Couzin). One programme, with active matter named in the
  description and kept out of its canon, since it has become condensed-matter physics; revisit if the
  measured canon shows the physics half leaving. Start 1995, Vicsek et al. (PRL 75:1226) and Toner &
  Tu (PRL 75:4326). Peak 2006–2014, from Sumpter 2006, Ballerini et al.
  2008 and Cavagna et al. 2010 to Vicsek & Zafeiris 2012. Ongoing. In Dynamics & Self-Organisation,
  beside Phase Transitions and Dissipative Structures & Synergetics, its two strongest sources. Named
  “Collective Behaviour”, not “Collective Behaviour & Active Matter”; Dissipative Structures &
  Synergetics does not read as all of self-organisation, and Collective Behaviour takes none of its
  literature (1 of its 70 sampled works since 2000 is on active matter,
  `refactoring.md`, case 6). Its query has neither bare “collective behavior” nor bare “active
  matter”, and the swarm-robotics and multi-agent consensus literature that cites Vicsek (Jadbabaie,
  Lin & Morse 2003) stays out. Not drawn: Self-Organised Criticality → Collective Behaviour (it shares
  criticality, not self-tuning), and Collective Behaviour → Evolutionary Computation & Swarm
  Intelligence (swarm intelligence began in 1989–96, before or with this programme, from the Brussels
  ant models, edge 184). Edges 201–203.

- **Econophysics & Sociophysics, id 66, Dynamics & Self-Organisation, 1995–2015, peak 2000–2007, significance
  7.0, measured in phase 3** (section 1: uptake rank 36; the end in section 1). The statistical physics of
  markets and of social dynamics, split out of Complexity Economics, whose query v1 counted it
  (`WORK/landscape/second-tier.md` §3; the scope note above). One programme named for both: sociophysics is
  older (Galam, Gefen & Shapir 1982, J. Math. Sociol. 9:1) but shares its people, venue (*Physica A*) and
  methods, the reading of Castellano, Fortunato & Loreto 2009 (Rev. Mod. Phys. 81:591). Start 1995, Mantegna &
  Stanley (Nature 376:46) and the second Statphys-Kolkata conference, organised by Bikas Chakrabarti, at which
  Stanley coined the name (Wikipedia, “Econophysics”, History; Chakrabarti & Chakraborti 2010,
  arXiv:1010.3401); its proceedings appeared in *Physica A* in 1996. Peak 2000–2007, from the random-matrix and kinetic-exchange work
  of 1999–2000 through Sornette's *Why Stock Markets Crash* and Bouchaud & Potters' *Theory of Financial Risk and
  Derivative Pricing* (both 2003).
  In Dynamics & Self-Organisation by the evidence graph (0.51 of its evidence there, 0.49 in Complex Systems;
  0.73 of its influence strength), beside Phase Transitions, its strongest source, and Collective Behaviour,
  physics' other route out: with it in Complex Systems the categories' modularity would be 0.448 against
  0.4485 on the evidence graph and 0.360 against 0.370 on strength alone. Its query (v3) gates sociophysics to
  physics, opinion and voting terms, since stemming takes it to the “sociophysical” environment of
  psychology, counts the voter model only with opinion, consensus and physics terms, and excludes political
  economy's median and pivotal voter models and scraped cited-by lists (“Cross Ref”). The minority game is
  this programme's (Challet & Zhang 1997, Physica A 246:407, built on Arthur's El Farol problem, edge 219);
  Complexity Economics keeps the El Farol bar problem, and the two queries share no work. Mandelbrot is
  affiliated here (1963, the founding paper's starting point) and with Chaos Theory; Farmer has affiliations
  on both.
  Stanley, Mantegna, Bouchaud, Galam, Zhang and Castellano are key. Edges 215–220.

- **Embodied & Extended Cognition, id 67, Mind & Cognition, 1991–, peak 2002–2013, significance 7.5, measured in
  phase 3** (section 1: uptake rank 16). The embodied, embedded, extended and distributed camps of the 4E
  label, which arose at meetings of 2006–07 (Newen & Gallagher, “4E Cognition”, *Open Encyclopedia of
  Cognitive Science*, MIT Press 2026), as a programme beside Autopoiesis & Enactivism, which keeps the enactive
  strand: widening 29 would have more than doubled its literature and set its dates by embodied psychology
  (`second-tier.md` §4). Named “Embodied & Extended Cognition”, not “4E Cognition”, since most of its
  literature is embodied and grounded cognition in psychology and education and the label dates only from
  2006–07. Start 1991, Brooks's “Intelligence without representation” (Artif. Intell. 47:139), the year of
  *The Embodied Mind* (29's canon); Brown, Collins & Duguid's situated cognition (1989), Clancey (1989) and the
  anchored instruction of 1990 are precursors, the first drawn as an ancestor. Peak 2002–2013, from Wilson
  2002 and Gallagher 2005 through Clark's *Supersizing the Mind* (2008) to Menary's special issue (2010).
  Ongoing. In Mind & Cognition, which holds 0.87 of its evidence. Its query shares 750 works with Autopoiesis
  & Enactivism's (6.4 % of the smaller) and 156 with the Dynamic Systems Approach's (6.1 %), and excludes
  cognitive radio, since stemming takes “distributed cognition” to “distributed cognitive radio”. Andy Clark
  is key here (rank 1) and on Predictive Processing. Edges 221–225.

- **Cultural Evolution, id 68, Complex Systems, 1981–, peak 2004–2010, significance 7.0,
  measured in phase 3** (section 1: uptake rank 38). Culture as a second system of inheritance, modelled with
  population genetics: dual inheritance theory, transmission biases, cumulative culture, cultural group
  selection and cultural phylogenetics, with cliodynamics as a concept, too small for a node of its own
  (`second-tier.md` §2). Start 1981, Cavalli-Sforza & Feldman's *Cultural Transmission and Evolution*
  (Princeton, doi:10.1515/9780691209357), which the Cultural Evolution Society's history names with Boyd &
  Richerson 1985 as the modern foundation; the society was created in 2016 and met first in Jena in 2017. Their
  models of 1973–79 are precursors, two of them drawn as ancestors. Peak 2004–2010, from Henrich 2004 and
  Mesoudi, Whiten & Laland 2006 to Henrich's and Laland's books. Ongoing. The anthropological “cultural
  evolution” of the neo-evolutionists is a namesake: the query takes the phrase only with Darwinian,
  transmission, inheritance, phylogenetic and population-genetic terms. **In Complex Systems, by its lineage
  and method (Wolfgang, 2026-10-21; `WORK/landscape/cultural-evolution-family.md`).** Every founding and
  canonical work read (Cavalli-Sforza & Feldman 1981, Boyd & Richerson 1985 and 1992, Henrich 2004, Mesoudi,
  Whiten & Laland 2006, *Not by Genes Alone*) explains culture as the summed effects of individuals learning
  under named biases, with the mathematics of population genetics or evolutionary games; Lewens 2015 calls it a
  “kinetic” theory (pp. 2–3). Its collective topics (cultural group selection, institutions,
  Turchin's asabiya) are derived from individual interactions, the multilevel individualism of complex adaptive
  systems and agent-based models, not an ontology of relations. It learnt from Population Genetics (226),
  Evolutionary Game Theory (227) and Agent-Based Modelling (229), all in Complex Systems (18 of its 30 strength
  points), Feldman co-organised the Santa Fe Institute's Complex Adaptive Systems workshop of 1986 (Waldrop 1992,
  p. 149), and Turchin published in Princeton Studies in Complexity. The relational thinkers the
  other family would set beside it (Ingold, Dupré, Oyama, Griffiths and Gray) are its critics: Ingold 2007
  (*Anthropology Today* 23(2), via Lewens pp. 27, 107–108) answers the 2006 manifesto that its humans are
  “but the means by which traits propagate themselves”. The evidence graph puts it nearer the extended
  evolutionary synthesis (0.51 of its evidence in Symbiosis & Relational Ontologies, 0.37 in Complex Systems),
  but all of that share is one partner, through Feldman and Laland and niche construction (230, Laland,
  Odling-Smee & Feldman 2000, built on two-locus population-genetic models, p. 134), and it has
  no tie to any other programme of that family. The move lowers the evidence modularity from 0.452 to 0.446 and
  raises the strength modularity from 0.371 to 0.377 (`families.py` on the 47 programmes of phase 3). The description
  names the niche-construction export and the critics (Ingold, via Lewens). Its query shares 100 works with the
  EES's (6.3 % of the smaller). Feldman and Laland have affiliations on both. Edges 226–230.

- **Network Approach to Psychopathology, id 70, Complex Systems, 2008–, peak 2016–2024, significance 7.0,
  measured in phase 4** (section 1: uptake rank 32; `WORK/landscape/phase4.md`). Mental disorders as networks
  of symptoms that cause one another, not as the common effects of a latent disease, with network psychometrics
  as its method and alternative stable states, hysteresis and early warnings as its dynamics. Start 2008,
  Borsboom's “Psychometric perspectives on diagnostic systems” (J. Clin. Psychol. 64:1089), in which disorders
  are “causal networks consisting of symptoms and direct causal relations between them” (abstract); Cramer et
  al. 2010 (Behav. Brain Sci. 33:137) on comorbidity followed. Peak 2016–2024, from Borsboom 2017 (World
  Psychiatry 16:5) and Epskamp, Borsboom & Fried 2018 on through the measured end of the record. Ongoing.
  Its query (v2) takes the field's own names (symptom networks, network psychometrics, psychological networks,
  bridge symptoms) and a network approach, model or theory only with psychopathology, mental or psychiatric
  disorder and symptom terms; precision 0.83 after 2012, its 53 matches before 2008 judged and excluded, none a
  precursor. **In Complex Systems by the evidence graph, a knife edge kept there (Wolfgang, 2026-10-21)** (above): 0.46 of its
  evidence there (Network Science, its strongest source, 231), 0.32 in Ecology & Earth Systems (Resilience
  Thinking, through Scheffer and the early warnings of 232) and 0.22 in Dynamics & Self-Organisation
  (Statistical Mechanics' Ising models and Catastrophe Theory's cusp, 233 and 234), none in Mind & Cognition,
  where its topic lies: no programme of that family is among its documented sources, and the Dynamic Systems
  Approach to Development's tie rests on one citation (section 5, left out). Its query shares 136 works with
  Network Science's (2.2 % of the smaller). Borsboom, Cramer, van der Maas, Wichers, Fried and McNally are key;
  Scheffer has affiliations here and on Resilience Thinking. Edges 231–234.

- **Dynamical Disease & Physiological Complexity, id 71, Dynamics & Self-Organisation, 1977–, peak 1992–2005,
  significance 7.0, measured in phase 4** (section 1: uptake rank 34). Disease as a change in the dynamics of
  a physiological control system, and health as a complex, fractal variability that disease and ageing lose:
  the Montreal line of Glass and Mackey and the Boston line of Goldberger, Lipsitz, Peng and Stanley, with
  their measures (detrended fluctuation analysis, approximate and multiscale entropy) and network physiology.
  Start 1977, Mackey & Glass, “Oscillation and chaos in physiological control systems” (Science 197:287).
  Peak 1992–2005, from Lipsitz & Goldberger's loss of complexity with ageing (JAMA 1992) through Goldberger et
  al. 2002 (PNAS 99 suppl. 1:2466). Ongoing in every resample (section 1). Its query
  (v4) takes “dynamical disease” only with dynamical terms, since stemming takes it to the everyday “dynamic
  disease”, and physiological complexity only with ageing, entropy, fractal and variability terms; precision
  0.95 for 2000–2011 and 0.92 after. Its top-decile core rule: a test of the claim that disease and ageing
  change physiological dynamics and complexity is core, the same measures used for another field's question
  (diagnostic features, interfaces, endocrinology, training) application. In Dynamics & Self-Organisation,
  which holds 0.81 of its evidence (Chaos Theory, Dynamical Systems and Statistical Mechanics). Its query shares
  685 works with Chaos Theory's (7.8 % of the smaller: heart-rate chaos and fractal work), above phase 3's
  largest (6.4 %, Embodied & Extended Cognition with Autopoiesis & Enactivism) and far from a double count. Glass, Mackey, Goldberger, Peng, Ivanov and Stanley are key; Stanley has
  affiliations here and on Econophysics & Sociophysics. Edges 235–239.

- **Sustainability Transitions, id 72, Ecology & Earth Systems, 2002–, peak 2008–2015, significance 7.0,
  measured in phase 4** (section 1: uptake rank 33). The long-term change of energy, food and mobility systems
  towards sustainability, analysed as the co-evolution of technologies, users, markets, policies and
  institutions: the multi-level perspective, strategic niche management, transition management and
  technological innovation systems, the four frameworks Markard, Raven & Truffer 2012 name. Start 2002, Geels's
  multi-level perspective (Res. Policy 31:1257); strategic niche management (Schot 1994, Schot & Rip 1997,
  Kemp, Schot & Hoogma 1998) and the Dutch studies before 2002 are precursors, the first of them drawn as an
  ancestor. Peak 2008–2015, from the Sustainability Transitions Research Network (2009) and the journal
  *Environmental Innovation and Societal Transitions* (2011) to the field's reviews. Ongoing. Its query (v4)
  takes “sustainability transition(s)” only with the field's frameworks, names and venues, since stemming
  takes it to any sustainable transition, socio-technical transitions and regimes and strategic niche
  management alone, and transition management, the multi-level perspective and technological innovation
  systems only with the field's terms; precision
  0.71 for 2000–2011 and 0.76 after. **In Ecology & Earth Systems, not the provisional Social & Organisational
  Complexity**, where it has no tie: 0.52 of its evidence there (Resilience Thinking, 242, and Planetary
  Boundaries & Tipping Points, 244), 0.29 in Complex Systems (Complex Adaptive Systems and Agent-Based
  Modelling, 241 and 243) and 0.18 in Symbiosis & Relational Ontologies (Actor-Network Theory, 240). Its query
  shares 49 works with Ecological Economics' (0.8 % of the smaller). Geels, Rotmans, Loorbach, Kemp, Schot and
  Markard are key. Edges 240–244.

## 5. Relationships

Types are tests, applied in this order; the first that fits gives the type. **Critique**: the
target defines itself partly against the source; the target's programme is shaped by what it
rejects, and the edge is dated by the work where the rejection is made. **Evolution**: the
target grows out of the source's own community, whose people or institutions carry the work
on (a successor, or a branch beside a parent that continues). **Synthesis**: the target
explicitly unifies several programmes and names the source among its strands, or an umbrella
takes the source in as one of its parts. **Application**: the target takes the source's
methods, models or concepts into its own domain largely as they are. **Foundation**: the
target builds its own theory on the source's concepts or results and reworks them.

Evidence grades: **documented** means an explicit citation, acknowledgement or historical
account of influence from source to target; **plausible** means shared people or concepts
without such an account. Plausible edges carry strength 5 or less. Edges graded weak are not
in the dataset (list at the end of this section).

**Strength** is a narrative estimate N from the documented acts of influence, blended with the
measured citation reach M (the share of the target's literature citing the source's canon, on a
log scale anchored on unconnected pairs; `WORK/importance/strength/renormalised.md`): half and half
where M is reliable, three quarters N where it is partly reliable (before 1980, a small corpus, one
work dominating), N alone for critiques and influences from or into disciplines
(`WORK/importance/strength/judgements/README.md`, `BRIEF.md`). “Re-measured canon” is the
measurement after the canons' blind spots were repaired (`judgements/remeasured.md`,
`../blind-spots.md`); the judgements of
phase 2b are in `judgements/part-4.json`, those of 204 and 205 in `part-5.json`, those of phase 3 in
`part-6.json` and those of phase 4 (231–244) in `part-7.json`. A row without a
strength line carries the hand value the review left standing.

| id | source → target | type | str | grade | year | justification and source |
|---|---|---|---|---|---|---|
| 1 | General Systems Theory → Social Systems Theory | Foundation | 6 | documented | 1967 | Buckley 1967 (*Sociology and Modern Systems Theory*) is general systems theory applied to sociology, and *Soziale Systeme* (1984) opens by placing Luhmann's theory against the open systems for which Bertalanffy stands (Einleitung): a stage the theory passes through and reworks. Strength: N 7; measured 3.4, partly reliable (founding window 1967–76, before 1980, with no citing work; 58 % of 2010–24 citers cite only Bertalanffy 1968; the target canon is half German); 0.8 % in 2010–24, inside the background; reverse 4.0. Blend 0.75 × 7 + 0.25 × 3.4 = 6.1. (Citation reach, renormalised; Citation reach per window, without the top work, reverse) |
| 2 | Control Theory → Cybernetics | Synthesis | 9 | documented | 1943 | Rosenblueth, Wiener & Bigelow 1943 and Wiener 1948 come from wartime servo work; Ashby's regulator is control theory |
| 3 | General Systems Theory → Systems Thinking | Evolution | 7 | documented | 1969 | Checkland 1981 (Systems Thinking, Systems Practice) derives SSM from Bertalanffy; Churchman was an SGSR founder-generation figure; Emery (ed.) 1969 (Systems Thinking, Penguin) opens the field's first reader with Bertalanffy 1950 on open systems |
| 4 | System Dynamics → Systems Thinking | Evolution | 8 | documented | 1980 | Meadows, a member of Forrester's MIT group, gave Whole Earth Models and Systems in Budapest in November 1980 (editor's note in CoEvolution Quarterly 34:98, 1982): computer-free systems thinking with feedback loops, leverage and system traps, adapted into Thinking in Systems (drafted 1993, Chelsea Green 2008); Senge, Forrester's doctoral student (1978), followed with The Fifth Discipline (1990); Forrester 1994 (Syst. Dyn. Rev. 10:245) places US systems thinking on the periphery of system dynamics. Evolution for the SD-periphery lineage of Systems Thinking; the Churchman–Checkland–Ackoff lineage has other parents (3, 85, 159), so system dynamics is a major input, not a pillar of the whole. Strength: N 8.5; measured 7.4 on the re-measured canon, reliable (top work 36 %) and an upper bound: the transmitting works, *The Fifth Discipline* and *Thinking in Systems*, sit in the target's own canon and are counted for the source as well (10.4 % of the target's 2010–24 works cite the source with them, 4.4 % without them, 7.3 % without *The Fifth Discipline*); reverse 6.1. Blend ½ × 8.5 + ½ × 7.4 ≈ 8. (Canon lists per programme; Citation reach, renormalised; Citation reach per window, without the top work, reverse) |
| 5 | Chaos Theory → Complexity Science | Foundation | 7 | documented | 1986 | Waldrop 1992 recounts Farmer and Packard bringing the Santa Cruz chaos programme to SFI; the edge of chaos frames the early programme; Farmer, Kauffman & Packard 1986 (“Autocatalytic replication of polymers”, Physica D 22:50) is the first joint work. Strength: N 8; measured 5.8, reliable (founding window 1986–95, 188 works, 6.4 %; 4.8 % in 2010–24; top work 14 %); reverse 3.2. Blend 6.9. (Citation reach, renormalised) |
| 6 | Complexity Science → Complex Adaptive Systems | Evolution | 8 | documented | 1986 | Holland's CAS is SFI's core theoretical product (Holland 1992; Waldrop 1992); Holland “was accordingly given star billing at one of the institute's first attempts at a large-scale meeting, the Complex Adaptive Systems workshop organized in August 1986 by Jack Cowan and Stanford biologist Marc Feldman” (Waldrop 1992, p. 149, the meeting that brought Kauffman to Santa Fe, p. 134). Kauffman, Gell-Mann and Holland founded the CAS programme inside Santa Fe's complexity science, but CAS's machinery – genetic algorithms, classifier systems – comes from Holland's Michigan years before SFI. Strength (phase 2b, `WORK/importance/strength/judgements/part-4.json`): N 8; measured 6.4 on CAS's query v2, partly reliable (the founding window 1986–96 holds 116 target works, 10 citing); reverse 6.1, so the two literatures are entangled rather than one feeding the other. Blend 0.75 × 8 + 0.25 × 6.4 = 7.6, kept at 8. (Citation reach, renormalised; Citation reach per window, without the top work, reverse) |
| 7 | Complex Adaptive Systems → Agent-Based Modelling | Application | 7 | documented | 1991 | Holland & Miller 1991 (Am. Econ. Rev. 81:365) propose artificial adaptive agents first; Axelrod came from Holland's Michigan group; Epstein & Axtell 1996 (Growing Artificial Societies) and Swarm make CAS computational; Miller & Page 2007 teach CAS through agent-based models. Strength: measured 4.8, reliable (founding window 1991–2000, 773 works, 2.5 %; top work 22 %); reverse 5.4, 0.6 above forward, under the 2-point rule. Blend 6.2; agent-based modelling's corpus (41 593 works in 2010–24, individual-based ecology and engineering multi-agent systems among them) dilutes every source, so its four sources are read against one another (CAS 4.8, EGT 4.7, ALife 4.4, CA 3.7): CAS is the strongest, so 7. (Canon lists per programme; Citation reach, renormalised) |
| 8 | Complexity Science → Network Science | Foundation | 6 | documented | 1998 | Watts was SFI postdoc 1998–99 and Small Worlds (1999) appeared in Princeton Studies in Complexity; Newman was at SFI until 2002 (Wikipedia, Duncan J. Watts; Mark Newman). The founding papers (Watts & Strogatz 1998, Nature 393:440; Barabási & Albert 1999) came from applied mathematics and statistical physics; SFI gave Watts and Newman a home and *Small Worlds* a series. Strength: N 6; measured 5.3, reliable (founding window 1998–2007, 2 738 works, 3.7 %; 1.0 % in 2010–24; top work 3 %); reverse 5.7, cited more in 2010–24 (4.6 % against 1.0 %) but only 0.4 points above forward and nil at network science's founding: it records network science's later uptake inside complexity science. Blend (6 + 5.3) / 2 = 5.7. (Citation reach, renormalised; Citation reach per window, without the top work, reverse) |
| 11 | Cybernetics → Second-order Cybernetics | Evolution | 9 | documented | 1967 | Von Foerster's turn to the observer within the ASC and BCL (Wikipedia, Second-order cybernetics); Mead's keynote at the ASC's first annual symposium (Gaithersburg, 26–27 October 1967; Wikipedia, American Society for Cybernetics), Cybernetics of cybernetics, published in Purposive Systems (Spartan, 1968); precedes its target's start |
| 12 | Second-order Cybernetics → Social Systems Theory | Foundation | 6 | documented | 1984 | Luhmann's observing systems rest on von Foerster, whom *Soziale Systeme* (1984) cites throughout (“On Self-Organizing Systems and Their Environments” with its order-from-noise principle and “On Constructing a Reality”, Einleitung, p. 25, nn. 17–18; “Notes pour une épistémologie des objets vivants”; “The Curious Behavior of Complex Systems”). The transmitting work is von Foerster's “Cybernetics of Cybernetics” (work 273; Krippendorff (ed.), *Communication and Control in Society*, Gordon and Breach, New York 1979, pp. 5–8, verified in its reprint in *Understanding Understanding*, 2003, p. 283), which defines second-order cybernetics as “the cybernetics of observing systems” and calls social cybernetics second-order; Luhmann cites it at p. 634, n. 63, where deduction and causality become distinctions an observer draws. The BCL volume of that title (work 64, 1974) is not cited and touches nothing (Wolfgang, 2026-10-20). Strength: N 7 (second-order observation runs through the mature theory), measured 4.0 and partly reliable (inside the background, 0.28 % of the 2010–24 literature; no citing work among the 485 of the founding window 1984–93; a German-language school that cites its master rather than his sources), ¾ × 7 + ¼ × 4.0 ≈ 6 |
| 17 | Dissipative Structures & Synergetics → Complexity Science | Foundation | 6 | documented | 1982 | Waldrop 1992 recounts Arthur's reading of Prigogine at IIASA in 1979, the root of the increasing-returns programme he brought to SFI; dissipative structures and synergetics belong to complexity science's vocabulary of self-organisation. Dated by Haken's International Symposium on Synergetics at Schloss Elmau, Bavaria, 26 April – 1 May 1982 (Wolfgang, 2026-10-15), whose proceedings (Haken (ed.), Evolution of Order and Chaos in Physics, Chemistry, and Biology, Springer 1982; chapters by Kauffman, Crutchfield & Packard and Farmer, doi:10.1007/978-3-642-68808-9_3, _19, _20, Crossref) carry the three; Waldrop 1992, p. 131, says only that Kauffman met Farmer “during a conference in Bavaria in 1982”, the first act by which self-organisation theory reached the people who founded complexity science; 1979 dates relationship 160 (`WORK/importance/strength/rereads.md`) |
| 25 | Bayesian Brain → Predictive Processing | Foundation | 7 | documented | 1999 | Rao & Ballard 1999 (Nat. Neurosci. 2:79) derive predictive coding from a hierarchical generative model and cite the Helmholtz machine (Dayan et al. 1995); Clark 2013 (“Whatever next?”, BBS 36:181) frames PP inside the Bayesian brain and cites Knill & Pouget 2004. Strength: measured 7.5, reliable (2010–24, 2 653 works, top work 37 %): (7 + 7.5)/2 ≈ 7. The reverse is as large (7.8) because the two literatures interleave; the founding direction is clear. |
| 27 | Bayesian Brain → Free Energy Principle & Active Inference | Synthesis | 9 | documented | 2005 | Friston 2005 (“A theory of cortical responses”, Phil. Trans. R. Soc. B 360:815) rests on empirical Bayes and cites Lee & Mumford 2003 and Kersten, Mamassian & Yuille 2004; Friston 2010 (Nat. Rev. Neurosci. 11:127) cites Knill & Pouget 2004 and presents the free-energy principle as a Bayesian brain theory: approximate Bayesian inference is the principle's content. Strength: measured 9.3, reliable (2005 window, top work 33 %): (8.5 + 9.3)/2 ≈ 8.9. The reverse is large (8.1) because the Bayesian brain literature cites Friston. |
| 29 | Dynamical Systems → Chaos Theory | Foundation | 9 | documented | 1963 | Lorenz, Ruelle and Smale work in Poincaré's qualitative theory (Aubin & Dahan Dalmedico 2002); Lorenz 1963 (J. Atmos. Sci. 20:130) cites Birkhoff 1927 and Nemytskii & Stepanov 1960 |
| 33 | Information Theory → Cybernetics | Synthesis | 7 | documented | 1950 | Shannon at Macy 1950; Ashby's 1956 textbook rests on information theory |
| 34 | Control Theory → System Dynamics | Foundation | 8 | documented | 1956 | Forrester came from MIT's Servomechanisms Laboratory (INFORMS profile) |
| 35 | Dynamical Systems → Control Theory | Application | 7 | documented | 1944 | Lur'e & Postnikov 1944 (Prikl. Mat. Mekh. 8) bring Lyapunov's second method into control, the origin of absolute-stability theory, and Kalman & Bertram 1960 (J. Basic Eng. 82:371) make it general; Kalman's state-space theory treats the controlled plant as a dynamical system, and Lyapunov stability remains the stability tool of nonlinear control. Strength (no measurement: both ends are disciplines): a major input plainly visible in the lasting literature, so 7, not 6; classical frequency-domain control (Nyquist, Bode) came from circuit theory, which keeps it below 8. Application: the method was taken largely as it stood. |
| 36 | Statistical Mechanics → Information Theory | Foundation | 6 | documented | 1948 | Shannon 1948 (Bell Syst. Tech. J. 27:379) derives his entropy from a few requirements on a measure of choice and then remarks, with a footnote to Tolman 1938 (footnote 8), that it has the form of entropy in statistical mechanics; channel capacity and the coding theorems owe nothing further to it, and the strong traffic later runs the other way (Jaynes 1957, Phys. Rev. 106:620, rebuilds statistical mechanics as inference). Strength (no measurement: a discipline): a recognised formal identity, not a derivation; a real but secondary input, N alone. |
| 37 | Statistical Mechanics → Dissipative Structures & Synergetics | Evolution | 9 | documented | 1967 | Prigogine's Nobel lecture grounds dissipative structures in Onsager and non-equilibrium statistical physics |
| 38 | Statistical Mechanics → Phase Transitions | Evolution | 9 | documented | 1925 | Ising, Onsager, Landau: a direct continuation |
| 41 | Statistical Mechanics → Neural Networks & Deep Learning | Foundation | 7 | documented | 1974 | Little 1974 (Math. Biosci. 19:101) proposes an Ising-spin network memory, which Hopfield 1982 (PNAS 79:2554) acknowledges; 2024 physics Nobel |
| 42 | Phase Transitions → Self-Organised Criticality | Evolution | 8 | documented | 1987 | Bak, Tang & Wiesenfeld 1987 (“Self-organized criticality: An explanation of the 1/f noise”, PRL 59:381) define SOC as criticality without tuning; named so in the founding paper by condensed-matter physicists, its literature works in exponents, scaling and universality. Strength: measured 6.1 on the re-measured canon, with percolation theory in the source canon (6.2 % of SOC's founding-window works, 1987–96, 45 of 721, cite it); reliable; blend ½ × 9 + ½ × 6.1 ≈ 8. |
| 43 | Phase Transitions → Network Science | Application | 6 | documented | 1999 | Network science took percolation theory: Newman & Watts 1999 (“Scaling and percolation in the small-world network model”, Phys. Rev. E 60:7332) bring scaling and percolation to the small-world model first; Callaway, Newman, Strogatz & Watts 2000 (PRL) is percolation on networks; Albert & Barabási 2002 (“Statistical mechanics of complex networks”, Rev. Mod. Phys., in the target's canon) cites Stauffer & Aharony; Dorogovtsev, Goltsev & Mendes 2008 (“Critical phenomena in complex networks”, Rev. Mod. Phys. 80:1275) review the critical phenomena. Strength: measured 4.3 on the re-measured canon, with percolation's founding works in the source canon (Broadbent & Hammersley 1957, Stauffer 1979, Stauffer & Aharony, Kesten 1982): 1.8 % of the target's founding-window works (1999–2008, 63 of 3 576) and 0.5 % in 2010–24 cite it; reverse 4.2. Reliable: blend ½ × 7 + ½ × 4.3 ≈ 6. (Canon lists per programme; Citation reach, renormalised) |
| 44 | Phase Transitions → Complexity Science | Foundation | 6 | documented | 1972 | Anderson's “More Is Different” (1972, Science 177:393) is a broken-symmetry argument for levels; Anderson spoke at SFI's founding workshops (1984) and sat on its Steering Committee until 2001; Langton 1990 (“Computation at the edge of chaos: phase transitions and emergent computation”, Physica D 42:12) reads the edge of chaos as a phase transition. Strength: N 7; measured 4.5 on the re-measured canon, partly reliable: “More Is Different” sits in complexity science's own canon and is counted for the source as well, beside percolation theory in the source canon (2.0 % of the target's 2010–24 works cite them, 0.6 % without Anderson); the founding window before 1980 holds no citing work; reverse 3.8. Blend ¾ × 7 + ¼ × 4.5 ≈ 6.4. (Canon lists per programme; Citation reach, renormalised) |
| 45 | Dynamical Systems → Catastrophe Theory | Foundation | 8 | documented | 1965 | Thom's structural stability comes from Andronov–Pontryagin and Smale (Aubin & Dahan Dalmedico 2002, section 2.3) |
| 46 | Dynamical Systems → Dissipative Structures & Synergetics | Application | 7 | documented | 1971 | Bifurcation theory carries the analysis in Nicolis & Prigogine 1977, and Haken's slaving principle is centre-manifold reduction (Haken 1977, *Synergetics: An Introduction*; Haken 1983); Glansdorff & Prigogine 1971 already cast their stability criterion as a Lyapunov functional. Strength (no measurement: a discipline): a major input visible in the founding works, not a secondary one, N alone. |
| 50 | Cybernetics → Cellular Automata | Foundation | 5 | documented | 1948 | Von Neumann's 1948 Hixon lecture builds automata from McCulloch–Pitts neurons |
| 51 | Cellular Automata → Artificial Life | Evolution | 8 | documented | 1984 | Langton's loops (“Self-reproduction in cellular automata”, Physica D 10:135, January 1984) and edge of chaos (Physica D 1990) are CA results; Studying artificial life with cellular automata (Physica D 22:120, 1986); precedes its target's start. Self-reproduction is the field's founding problem and Langton came to it through cellular automata, but the field soon widened to boids, Tierra, evolved creatures and robotics, where cellular automata play no part, and the citation is homage more than use. Strength: N 9; measured 6.1, partly reliable (50 % of citing works cite only von Neumann's *Theory of Self-Reproducing Automata*; without it 4.1 % founding, 2.0 % in 2010–24); 6.5 % founding; reverse 4.3. Blend 0.75 × 9 + 0.25 × 6.1 = 8.3. (Citation reach, renormalised; Citation reach per window, without the top work, reverse) |
| 52 | Cellular Automata → Agent-Based Modelling | Foundation | 5 | documented | 1996 | Epstein & Axtell 1996 cite Schelling's 1971 checkerboard and Conway's Life as ancestors, and a cellular-automata strand runs through social simulation (Hegselmann 1996, “Understanding Social Dynamics: The Cellular Automata Approach”, in Social Science Microsimulation, pp. 282–306); but agent-based models move, differ and adapt where cells do not, and Schelling's model sits in the target's own canon. Strength: N 6; measured 3.7, reliable (founding window 1996–2005, 3 346 works, 1.1 %; 0.75 % in 2010–24; top work 30 %); reverse 3.5. Agent-based modelling's corpus dilutes every source; of its four sources (CAS 4.8, EGT 4.7, ALife 4.4, CA 3.7) CA is the weakest. Blend (6 + 3.7) / 2 = 4.9. (Canon lists per programme; Citation reach, renormalised) |
| 54 | Artificial Life → Agent-Based Modelling | Application | 6 | documented | 1996 | Swarm was written in Langton's SFI group (Minar et al. 1996); boids come from ALife and are a standard agent model. Strength: N 6.5; measured 4.4, partly reliable (80 % of citing works cite only Reynolds's boids; without it 1.0 % founding, 0.2 % in 2010–24); 2.0 % founding; reverse 3.7. Blend 0.75 × 6.5 + 0.25 × 4.4 = 6.0. (Citation reach, renormalised; Citation reach per window, without the top work, reverse) |
| 55 | Artificial Life → Complexity Science | Synthesis | 6 | documented | 1991 | Kauffman 1993 (Origins of Order) cites Langton 1990 for the edge of chaos; Kauffman & Johnsen 1991 (J. Theor. Biol. 149:467) already take the edge of chaos from Langton |
| 56 | Self-Organised Criticality → Complexity Science | Synthesis | 6 | documented | 1991 | Kauffman & Johnsen 1991 (J. Theor. Biol. 149:467) build coevolutionary avalanches on Bak; Bak & Sneppen 1993 answer with an NK-style model |
| 57 | Second-order Cybernetics → Autopoiesis & Enactivism | Evolution | 6 | documented | 1968 | Maturana taught von Foerster's heuristics course at the BCL with him and Herbert Brün in 1968–69 (“Heinz von Foerster's heuristics course: a factor in the development of second-order cybernetics in the United States”, Kybernetes 40(7/8), 2011); Maturana's introduction to Autopoiesis and Cognition (1980, pp. xvi–xvii) has him go to von Foerster's Biological Computer Laboratory at Urbana in September 1968 and speak at the Wenner-Gren symposium on the anthropology of cognition in Chicago in March 1969, from which “the essay ‘Biology of Cognition’ arose as an expansion of my presentation”; Biology of Cognition is BCL Report 9.0 (1970; the book heads it “(1970)” and gives neither the report number nor a month); precedes its target's start. Varela's self-reference calculus extends Spencer-Brown; but enactivism, the larger lasting half, draws on phenomenology and barely cites second-order cybernetics (0.9 % in 2010–24): a strong founding act that left little trace. Strength: N 6.5; measured 4.6, partly reliable (pre-1980, under 5 works): ¾ × 6.5 + ¼ × 4.6 ≈ 6. With *Autopoiesis and Cognition* and Varela, Maturana & Uribe 1974 in the autopoiesis canon only, the reverse is larger by 2.7 points (7.3: 9.3 % of second-order cybernetics' 2010–24 works cite the autopoiesis canon); the forward strength stands, because the documented act runs forward and the reverse reach is second-order cybernetics' later uptake of Maturana, drawn as its own influence (163). |
| 58 | Autopoiesis & Enactivism → Social Systems Theory | Foundation | 8 | documented | 1982 | The turning point of the programme (Wolfgang, 2026-10-20): Luhmann moved from a functional to an autopoietic theory of social systems. First in “Autopoiesis, Handlung und kommunikative Verständigung” (Z. Soziol. 11(4):366–379, 1982, doi:10.1515/zfsoz-1982-0403, Crossref); then *Soziale Systeme* (1984), whose Vorwort (p. 11) takes up “Ansätze zu einer Theorie selbstreferentieller, »autopoietischer« Systeme” because sociology itself offers no model, whose Einleitung (pp. 24–27) presents the move as the second paradigm shift of systems theory, from open to self-referential systems, and whose chapter 1 (p. 60, n. 64) credits Maturana and Varela with the term and carries it from life to communication. Maturana rejected the transfer (Luhmann, *Einführung in die Systemtheorie*, 2002, pp. 112–113). Foundation: the theory is Luhmann's own and reworks the concept, its elements being communications. Strength: N 9 (the programme's peak period and two of its five key concepts, autopoiesis and operational closure with structural coupling, rest on it; the functional differentiation and the Parsonian line before 1982 do not), measured 6.0 and reliable, ½ × 9 + ½ × 6.0 = 7.5 ≈ 8 (¾ × 9 + ¼ × 6.0 ≈ 8 if partly reliable) |
| 60 | Autopoiesis & Enactivism → Artificial Life | Foundation | 5 | documented | 1974 | Varela, Maturana & Uribe 1974 tessellation model (BioSystems 5:187); Varela co-edited the first ECAL proceedings (Bourgine & Varela 1992); McMullin & Varela 1997; precedes its target's start |
| 61 | Game Theory → Evolutionary Game Theory | Foundation | 9 | documented | 1973 | Maynard Smith & Price 1973 define the ESS as Nash equilibrium for populations |
| 62 | Evolutionary Game Theory → Agent-Based Modelling | Foundation | 6 | documented | 1984 | Axelrod 1984, The Evolution of Cooperation, and The Complexity of Cooperation 1997; Nowak & May 1992 (Nature 359:826) spatial games, the first work inside its target's years; precedes its target's start |
| 63 | Complex Adaptive Systems → Resilience Thinking | Application | 7 | documented | 1998 | Levin 1998 (“Ecosystems and the Biosphere as Complex Adaptive Systems”, Ecosystems 1:431) recasts ecosystems as complex adaptive systems, and the social-ecological literature adopts the frame (Walker et al. 2004; Preiser, Biggs, De Vos & Folke 2018, Ecol. Soc. 23(4):46). Strength: measured 6.4, reliable (1998 window, 282 works): (7.5 + 6.4)/2 ≈ 7. The reverse is close (5.8, and larger in 2010–24) because CAS writing cites Holling; resilience predates CAS, so the forward direction stands. |
| 65 | Catastrophe Theory → Resilience Thinking | Application | 5 | documented | 1976 | The cusp is applied to fisheries and budworm: Jones & Walters 1976 (“Catastrophe Theory and Fisheries Regulation”, J. Fish. Res. Board Can. 33:2829) and Ludwig, Jones & Holling 1978 (“Qualitative Analysis of Insect Outbreak Systems: The Spruce Budworm and Forest”, J. Anim. Ecol. 47:315); Scheffer, Carpenter, Foley, Folke & Walker 2001 (“Catastrophic shifts in ecosystems”, Nature 413:591) keep the fold language, but the lasting work routes it through bifurcation theory (110) rather than Thom. Strength: measured 2.4, partly reliable (pre-1980, inside the background): ¾ × 5.5 + ¼ × 2.4 ≈ 4.7. |
| 66 | Complexity Science → Complexity Economics | Evolution | 7 | documented | 1987 | SFI's 1987 economics workshop; Anderson, Arrow & Pines 1988. SFI's workshop and economics programme gave the field its institution and name, but Arthur's increasing-returns programme predates SFI (1979, see 160), and the workshop was convened with Arrow and Anderson from economics and physics. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 6.2 on Complexity Economics' query v2, which leaves econophysics out, reliable; reverse 4.7. N 7: the 1987 SFI economics workshop. Blend 6.6, so 7. |
| 67 | Agent-Based Modelling → Complexity Economics | Application | 8 | documented | 1994 | Arthur et al. 1997 artificial stock market; Tesfatsion's agent-based computational economics; Palmer, Arthur, Holland, LeBaron & Tayler 1994 (Physica D 75:264) is the first publication. Strength (phase 3): Re-measured on Complexity Economics' query v2: M 8.4, reliable (top work 2 %), reverse 3.8. Without econophysics the programme's literature is agent-based computational economics, artificial stock markets and agent-based macroeconomics, built on agent-based modelling. N 7. Blend 7.7, so 8. |
| 68 | Network Science → Complexity Economics | Application | 6 | documented | 2009 | Schweitzer et al. 2009 (Science 325:422); Haldane & May 2011 (Nature 469:351). Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 5.9 on query v2, partly reliable (39 % of citing works cite only the source's top work); reverse 2.6. N 6. Kept at 6. |
| 71 | Cybernetics → Neural Networks & Deep Learning | Foundation | 7 | documented | 1958 | Rosenblatt 1958 cites McCulloch & Pitts 1943, Hebb and Ashby |
| 77 | Cybernetics → Free Energy Principle & Active Inference | Foundation | 7 | documented | 2010 | Friston 2010 cites Ashby 1947; Friston 2013 (“Life as we know it”, J. R. Soc. Interface 10:20130475) cites Ashby's self-organising system (1947) and the good-regulator theorem (Conant & Ashby 1970, “Every good regulator of a system must be a model of that system”, Int. J. Syst. Sci. 1:89), and the homeostatic, regulator reading of active inference is explicit (Seth, “The Cybernetic Bayesian Brain”, in *Open MIND*, MIT Press). Strength: measured 7.5, reliable (2010 window, 491 works, no single-work dependence): (6.5 + 7.5)/2 = 7. |
| 80 | Information Theory → Predictive Processing | Foundation | 6 | documented | 1999 | Rao & Ballard 1999 cite Attneave, Barlow, Atick and Srinivasan, Laughlin & Dubs 1982 as the information-theoretic roots of predictive coding |
| 82 | Predictive Processing → Free Energy Principle & Active Inference | Synthesis | 9 | documented | 2005 | Friston 2005 (Phil. Trans. R. Soc. B 360:815) is predictive coding under empirical Bayes and calls Rao & Ballard 1999 the seminal paper and the most detailed analysis of extra-classical effects under predictive coding; predictive coding remains active inference's process theory. Strength: measured 10, reliable but inflated by shared vocabulary (15 %) and co-citation (47 %): (9 + 10)/2 = 9.5, rounded down for that overlap. The reverse is equally large; the founding direction is clear and the reverse is recorded as undrawable. |
| 83 | Autopoiesis & Enactivism → Free Energy Principle & Active Inference | Foundation | 6 | documented | 2013 | Friston 2013, “Life as we know it” (J. R. Soc. Interface 10:20130475), cites Maturana & Varela 1980 and recasts autopoiesis with Markov blankets; Kirchhoff, Parr, Palacios, Friston & Kiverstein 2018 (“The Markov blankets of life”, J. R. Soc. Interface 15:20170792) build autonomy into the free-energy account; much of the citing work is enactivist debate with the principle. Strength: measured 7.0, reliable (2013 window, 1 040 works): (6 + 7)/2 = 6.5, rounded down because every canon reaches this target far (the caution on canon-centred targets in `WORK/importance/strength/README.md`). |
| 84 | Game Theory → Operations Research & Systems Analysis | Foundation | 6 | documented | 1947 | Dantzig's account of the 1947 meeting with von Neumann (Linear Programming, history chapter); RAND housed both |
| 85 | Operations Research & Systems Analysis → Systems Thinking | Critique | 8 | documented | 1968 | Churchman, Ackoff and Checkland left OR for systems thinking; Ackoff 1979 (JORS 30:93); Churchman, co-author of the 1957 OR textbook, opens the field with The Systems Approach (1968) |
| 86 | Operations Research & Systems Analysis → System Dynamics | Critique | 5 | documented | 1961 | Industrial Dynamics opens with a critique of the management science of its day, and Forrester stepped away from MS/OR (Lane 2022, Syst. Dyn. Rev. 38:292); Lane & Sterman 2011 find no precedent for its principles in OR |
| 88 | Cybernetics → Systems Ecology | Foundation | 6 | documented | 1946 | Hutchinson, “Circular causal systems in ecology”, given at the New York Academy of Sciences conference on teleological mechanisms, 21–22 October 1946 (Kline 2015, The Cybernetics Moment, p. 24 and n. 68, from the printed programme; ASC Macy conference summary), published 1948 (Ann. N. Y. Acad. Sci. 50:221), grounds the Odums' systems ecology (Taylor 1988, “Technocratic optimism, H. T. Odum, and the partial transformation of ecological metaphor after World War II”, J. Hist. Biol. 21:213; Hammond 1997, Environ. Hist. 3:197): Taylor documents the cybernetic metaphor in H. T. Odum's energy circuits, and Patten & Odum 1981 (“The Cybernetic Nature of Ecosystems”, Am. Nat. 118:886) argue the cybernetic case outright; precedes its target's start. Strength: measured 2.4, partly reliable (one citing work, pre-1980); the lasting literature cites the cybernetics canon very little (0.3 % in 2010–24): ¾ × 7 + ¼ × 2.4 ≈ 5.9. |
| 89 | Systems Ecology → Resilience Thinking | Evolution | 6 | documented | 1966 | Holling 1966, The strategy of building models of complex ecological systems, in Watt (ed.), Systems Analysis in Ecology (the reference as given in Evans et al. 2013), takes up systems-ecology modelling seven years before the term resilience: Holling comes out of the systems-analysis-in-ecology community. Holling 1973 (“Resilience and Stability of Ecological Systems”, Annu. Rev. Ecol. Syst. 4:1) names it, citing Walters 1971, “Systems ecology: the systems approach and mathematical models in ecology”, the systems-ecology chapter of Odum's Fundamentals of Ecology (3rd edn, Saunders; Holling's reference 39); Holling 1986 builds the adaptive cycle on Odum 1969 (“The Strategy of Ecosystem Development”, Science 164:262), partly against its equilibrium view of succession; precedes its target's start. Strength: measured 3.3, partly reliable (pre-1980, 67 % on Odum 1969): ¾ × 6.5 + ¼ × 3.3 ≈ 5.7. |
| 90 | Chaos Theory → Self-Organised Criticality | Foundation | 6 | documented | 1987 | Bak, Tang & Wiesenfeld 1987 (PRL 59:381) offer SOC as the origin of fractal structure and 1/f noise: fractals are SOC's explanandum. Strength: measured 7.3, but single-work dependence (65 % of citing works cite only Mandelbrot's *Fractal Geometry of Nature*; 1.4 % without it) makes it partly reliable: ¾ × 5.5 + ¼ × 7.3 ≈ 6. |
| 91 | Information Theory → Free Energy Principle & Active Inference | Synthesis | 7 | documented | 2006 | Friston, Kilner & Harrison 2006 (“A free energy principle for the brain”, J. Physiol. Paris 100:70) formulate the principle in information-theoretic quantities with the energy term as surprise; Friston 2010 (Nat. Rev. Neurosci. 11:127) defines free energy as a bound on Shannon surprise plus a KL divergence and cites information theory as one of its two roots, and expected free energy splits into information gain and pragmatic value: information-theoretic quantities are the principle's definitions, not a passing borrowing. Strength (no measurement: a discipline): N alone. |
| 92 | Neural Networks & Deep Learning → Free Energy Principle & Active Inference | Application | 6 | documented | 2005 | Friston 2005, 2010 and 2013 cite Hinton & van Camp 1993, Neal & Hinton 1998 and the Helmholtz machine (Dayan et al. 1995) as the origin of the variational formulation |
| 93 | Neural Networks & Deep Learning → Bayesian Brain | Foundation | 5 | documented | 1995 | The Helmholtz machine (Dayan, Hinton, Neal & Zemel 1995) is a Bayesian-brain paper by Hinton's group and Dayan is a proponent of 16; no account of the Bayesian brain community citing it as its origin |
| 94 | Catastrophe Theory → Chaos Theory | Foundation | 5 | documented | 1971 | Ruelle & Takens 1971 (“On the nature of turbulence”, Commun. Math. Phys. 20:167) thank Thom for discussion and draw inspiration from his forthcoming book; Aubin & Dahan Dalmedico 2002 (Historia Math. 29:273) argue catastrophe theory survived in the modelling practice that produced the Ruelle–Takens theory, and Eckmann 1981 called the new approach a concretisation of Thom's theory; but chaos theory's lasting literature barely cites Thom (0.2 % in 2010–24): a strong founding act that left little trace. Strength: measured 3.5, partly reliable (pre-1980 window, under 5 citing works): ¾ × 6 + ¼ × 3.5 ≈ 5.4. |
| 95 | Artificial Life → Basal Cognition & Diverse Intelligence | Application | 6 | documented | 2020 | Kriegman, Blackiston, Levin & Bongard 2020 (PNAS 117:1853) |
| 96 | Free Energy Principle & Active Inference → Basal Cognition & Diverse Intelligence | Application | 7 | documented | 2015 | Friston, Levin, Sengupta & Pezzulo 2015 (J. R. Soc. Interface 12:20141383); equals target start |
| 97 | Autopoiesis & Enactivism → Basal Cognition & Diverse Intelligence | Foundation | 7 | documented | 2005 | Lyon, The biogenic approach to cognition, online 19 October 2005 (Cognitive Processing 7:11, March 2006; Crossref, Europe PMC), builds the biogenic approach on Maturana's account of cognition; Lyon 2015 (The cognitive cell, Front. Microbiol. 6:264) carries it into basal cognition; TAME (Levin 2022) cites Maturana & Varela 1980 and Di Paolo (OpenAlex reference list); precedes its target's start. Strength: N 6; measured 7.9, reliable (founding 2015, 245 works, no single-work dependence) and the highest of the target's three sources, spread over The Embodied Mind, Mind in Life and the enactivist canon. Blend about 7. The caution that canon-centred young targets draw high reach from every source applies, but autopoiesis out-reaches active inference here, so the order holds within the target. |
| 98 | Symbiogenesis & Holobiont Biology → Gaia Theory | Foundation | 7 | documented | 1974 | Margulis & Lovelock 1974 (Icarus 21:471) and Lovelock & Margulis 1974 (Tellus 26:2): Margulis's microbial mechanisms of atmospheric regulation |
| 99 | Cybernetics → Gaia Theory | Foundation | 7 | documented | 1974 | Lovelock & Margulis 1974 (Tellus 26:2) define Gaia as an active adaptive control system keeping the atmosphere in homeostasis; Lovelock 1979, Gaia, ch. 4 Cybernetics |
| 100 | Statistical Mechanics → Gaia Theory | Foundation | 5 | documented | 1974 | Lovelock & Margulis 1974 (Tellus 26:2) cite Denbigh's thermodynamics of the steady state (the equation of continuity for entropy “(Denbigh, 1951)” in the theoretical basis, and Denbigh 1951, The Thermodynamics of the Steady State, Methuen, in the references); Lovelock 1965 (Nature 207:568) takes entropy reduction as the physical sign of life |
| 101 | Autopoiesis & Enactivism → Gaia Theory | Foundation | 5 | documented | 1987 | Sagan & Margulis 1987, Gaia and the evolution of machines, first join Gaia to autopoiesis; Margulis, Big trouble in biology (c. 1990, in Slanted Truths 1997); Clarke 2020, Gaian Systems |
| 102 | Gaia Theory → Earth System Science | Foundation | 6 | documented | 1997 | von Bloh, Block & Schellnhuber 1997 (Tellus B 49:249) run Daisyworld as a geophysiological model; Schellnhuber 1999 (Nature 402:C19) cites Lenton 1998; Barton 2023 (Soc. Stud. Sci. 53:49) finds no trace of Gaia in the NASA committee archives |
| 103 | Chaos Theory → Earth System Science | Foundation | 6 | documented | 1976 | Hasselmann 1976 (Tellus 28:473) builds stochastic climate models on Lorenz, citing Lorenz 1965 and 1968 (Ravishankara, Randall & Hurrell 2022, PNAS 119:e2120669119); precedes its target's start |
| 104 | Statistical Mechanics → Earth System Science | Application | 5 | documented | 1976 | Hasselmann 1976 stochastic climate models, on Brownian motion (Wang & Uhlenbeck 1945); Benzi, Parisi, Sutera & Vulpiani 1982 (Tellus 34:10), stochastic resonance and glacial cycles; precedes its target's start |
| 105 | Earth System Science → Planetary Boundaries & Tipping Points | Evolution | 9 | documented | 2000 | Crutzen & Stoermer 2000 (IGBP Global Change Newsletter 41:17); Rockström et al. 2009 (Ecol. Soc. 14(2):32) name Earth system science their second branch; equals target start |
| 106 | Resilience Thinking → Planetary Boundaries & Tipping Points | Synthesis | 7 | documented | 2009 | Rockström et al. 2009 (Ecol. Soc. 14(2):32; Nature 461:472) take resilience (Holling 1973; Gunderson & Holling 2002) as their third branch: the boundaries were drawn at the Stockholm Resilience Centre with Folke, Walker and Scheffer as co-authors; the tipping-points half (Lenton, Held) owes less to it. Strength: measured 6.3, reliable (2009 window, 889 works): (8 + 6.3)/2 ≈ 7. The reverse is equal (6.4), the resilience literature citing Rockström; the founding direction is clear. |
| 107 | Dynamical Systems → Planetary Boundaries & Tipping Points | Application | 7 | documented | 2004 | Held & Kleinen 2004 (“Detection of climate system bifurcations by degenerate fingerprinting”, Geophys. Res. Lett. 31:L23207) detect climate bifurcations; Livina & Lenton 2007; tipping elements are modelled as bifurcations and detected by critical slowing down (Lenton et al. 2008, PNAS 105:1786), half of what the node is about. Strength (no measurement: a discipline): a major input applied as it is; N alone. |
| 108 | System Dynamics → Planetary Boundaries & Tipping Points | Foundation | 5 | documented | 2009 | Rockström et al. 2009 build on and extend the limits to growth (Meadows et al. 1972, 2004) |
| 110 | Dynamical Systems → Resilience Thinking | Foundation | 8 | documented | 1973 | Holling 1973 (Annu. Rev. Ecol. Syst. 4:1) defines resilience on domains of attraction in the phase plane, citing May 1971–72, Rosenzweig & MacArthur 1963 and Minorsky 1962 (its references 23–26 and 33: May 1971, Math. Biosci. 12:59; May 1972, Science 177:900 and Nature 238:413; Minorsky 1962, Nonlinear Oscillations, Van Nostrand); Scheffer et al. 2009 (“Early-warning signals for critical transitions”, Nature 461:53) build early warning on bifurcation theory; the basin picture remains the field's definition (Walker, Holling, Carpenter & Kinzig 2004, “Resilience, Adaptability and Transformability in Social-ecological Systems”, Ecol. Soc. 9(2):5); equals target start. Strength (no measurement: a discipline): central in founding and lasting work; N alone. |
| 112 | Gaia Theory → Actor-Network Theory | Foundation | 4 | documented | 2011 | Latour, Waiting for Gaia, lecture at the French Institute, London, November 2011; Facing Gaia, Gifford Lectures 2013; Lenton & Latour 2018, Gaia 2.0 (Science 361:1066): a real and documented late turn, part of what keeps ANT ongoing; but ANT was founded in 1986 without Gaia and its wider literature (information systems, accounting, geography, education) does not use it. Strength: N 5; measured 1.0, reliable (founding 1986, 6 550 works in 2011–20), at the background's 30th percentile: 2 citing works in 6 550. Blend 3; set to 4 because the Gaia work belongs to the programme's founder and is ANT's only drawn incoming influence. The reverse (3.5: the Gaia literature citing Latour) is larger but below 5. |
| 113 | Symbiogenesis & Holobiont Biology → More-than-Human Anthropology | Foundation | 5 | documented | 2008 | Haraway 2008, When Species Meet, builds companion species on Margulis & Sagan's Acquiring Genomes and symbiogenesis; Staying with the Trouble (2016, OpenAlex W4235281224), ch. 3, joins sympoiesis to it, citing Gilbert, Sapp & Tauber 2012, “A Symbiotic View of Life”, among the “two transformative papers” for holobionts (p. 66, n. 21; also the epigraph of ch. 2). Haraway is central to the target; beyond her the multispecies literature uses holobiont and symbiosis as images more than it builds on the biology. Strength: N 5; measured 2.1, reliable (founding 2000, 967 works in 2008–17) and inside the background (4 citing works; 46 % of them cite only McFall-Ngai et al. 2013). Blend about 3.5; set to 5 because sympoiesis travels through Haraway rather than by citing the symbiogenesis canon, which the measurement cannot see. |
| 114 | Systems Ecology → Ecological Anthropology | Application | 7 | documented | 1963 | Geertz 1963, Agricultural Involution, compares generalised and specialised ecosystems; Rappaport 1968 cites Odum 1959; Vayda & McCay 1975 call it the systems-ecology approach in anthropology; equals target start |
| 115 | Cybernetics → Ecological Anthropology | Application | 6 | documented | 1968 | Rappaport 1968, Pigs for the Ancestors, casts Maring ritual as a homeostat in cybernetic terms; “Ritual, sanctity, and cybernetics” (Am. Anthropol. 73:59, 1971) makes the cybernetic reading explicit, and it is what the critics attacked; but it is Rappaport's strand more than Geertz's or Vayda's. Strength: measured 1.9, partly reliable (pre-1980, inside the background): ¾ × 6.5 + ¼ × 1.9 ≈ 5.3, rounded up because the measure cannot see a programme that closed in 1985. |
| 116 | Ecological Anthropology → More-than-Human Anthropology | Critique | 5 | documented | 1992 | Ingold 1992, Culture and the perception of the environment, in Croll & Parkin (eds), Bush Base: Forest Farm, criticises Rappaport's split between cognized and operational models, reprinted in The Perception of the Environment (2000); Biersack 1999 (Am. Anthropol. 101:5) on the new ecologies; precedes its target's start |
| 118 | Agent-Based Modelling → Actor-Network Theory | Critique | 4 | documented | 2011 | Latour, Jensen, Venturini, Grauwin & Boullier, posted on Latour's website on 8 October 2011 (Wayback Machine, December 2011) and published 2012 (Br. J. Sociol. 63:590), set a one-level standpoint against multi-agent models, citing Epstein & Axtell 1996 and Schelling 1971 |
| 119 | Cybernetics → More-than-Human Anthropology | Synthesis | 5 | documented | 2000 | Ingold 2000, The Perception of the Environment, builds on Bateson's ecology of mind; Kohn 2013, How Forests Think, draws on Bateson with Peirce and Deacon; equals target start |
| 120 | Autopoiesis & Enactivism → More-than-Human Anthropology | Critique | 4 | documented | 2016 | Haraway 2016, Staying with the Trouble, sets sympoiesis (Dempster 1998) against self-making autopoiesis |
| 122 | Actor-Network Theory → More-than-Human Anthropology | Foundation | 7 | documented | 2010 | Kirksey & Helmreich 2010 (Cult. Anthropol. 25:545) place multispecies ethnography at the meeting with STS; de la Cadena 2010 (Cult. Anthropol. 25:334) takes up cosmopolitics |
| 123 | Dissipative Structures & Synergetics → Assemblage Theory & New Materialism | Foundation | 5 | documented | 1997 | DeLanda 1997, A Thousand Years of Nonlinear History, reads cities and economies as dissipative structures, and DeLanda 2002 reads the virtual through far-from-equilibrium thermodynamics – a founding act for DeLanda's half of the node – but Barad, Bennett and Braidotti do not build on Prigogine; equals target start. Strength: N 6; measured 2.2, partly reliable (founding corpus 127), while the 2010–24 window is large and still near zero (3 citing works in 4 467). Blend about 5: a strong founding act that left little trace. |
| 124 | Dynamical Systems → Assemblage Theory & New Materialism | Foundation | 6 | documented | 1997 | DeLanda 1997, A Thousand Years of Nonlinear History, works with static, periodic and chaotic attractors and bifurcations; Intensive Science and Virtual Philosophy (2002), ch. 1, models Deleuze's virtual on state spaces, attractors and bifurcations, the core of his realist reading; the new-materialist strand (Barad, Bennett) does not depend on it; equals target start. Strength (no measurement: a discipline): a founding act for DeLanda that stays narrow, so 6, one above 123 because the dynamical-systems vocabulary is the frame in which DeLanda places Prigogine's results. |
| 125 | Complexity Science → Assemblage Theory & New Materialism | Application | 4 | documented | 2002 | DeLanda 2002 draws on Kauffman's autocatalytic sets; Philosophy and Simulation (2011) works through cellular automata, artificial chemistries and multi-agent systems; narrow and confined to DeLanda. Strength: N 4; measured 4.0, partly reliable and inflated: two thirds of the citing works cite only Jane Jacobs's Death and Life of Great American Cities, which sits in the complexity-science canon; without it the 2010–24 reach is 0.07 %. Kept as the node's only link to the Santa Fe programme. |
| 126 | Actor-Network Theory → Assemblage Theory & New Materialism | Foundation | 7 | documented | 2004 | Bennett 2004, The force of things (Political Theory 32:347, OpenAlex W2159272757), and Vibrant Matter (2010) build thing-power on Latour's actants, and the assemblage literature reads DeLanda beside ANT throughout; DeLanda himself departs from Latour. Strength: N 7; measured 7.7, reliable (founding 2004–13, 291 works, 14 % citing; Reassembling the Social 44 %, under half). Blend 7. Reverse 6.3, high but below the forward value: much of it is ANT citing Deleuze & Guattari 1980, which the measurement files in this node's canon though the record treats it as an antecedent. |
| 127 | Cybernetics → Complex Thought & Critical Complexity | Synthesis | 7 | documented | 1968 | Morin 1973, Le paradigme perdu, avant-propos: in 1968 Jacques Robin's Groupe des Dix, where Jacques Sauvan and Henri Laborit showed him cybernetics as an introduction to complexity; Bateson through Anthony Wilden at the Salk Institute (1969–70); von Neumann's automata and von Foerster's order from noise through Henri Atlan after his return; La Méthode builds on it; Blay & Piqueira 2024 (The Emergence of Edgar Morin's Complex Thinking, An. Acad. Bras. Ciênc.) argue that Wiener's cybernetics, von Bertalanffy's general system theory and Shannon's information theory are the chief sources of Morin's complex thought; precedes its target's start. Strength: N 8; measured 3.6 on the re-measured canon, partly reliable: founding window from 1977 (2 citing works in 103). The query takes in the French, Spanish and Portuguese reception and the six volumes of La Méthode are resolved; that reception's reference lists stay thin, and Complexity and Postmodernism resolves to a 2002 edition. Three quarters N gives about 7. The Morin literature cites Morin, not his sources. |
| 128 | Second-order Cybernetics → Complex Thought & Critical Complexity | Foundation | 6 | documented | 1972 | Von Foerster, Notes pour une épistémologie des objets vivants, at the Royaumont colloquium on the unity of man, September 1972, where he took part, published 1974 in Morin & Piattelli-Palmarini (eds), L'Unité de l'homme. Read at the source in the Spanish editions (Internet Archive; Spanish pages): Le paradigme perdu (1973), born of the colloquium (prologue, p. 12), takes up the paper, then in press, on the description of the describer (p. 245); La Méthode 1 (1977) calls von Foerster “nuestro Sócrates electrónico, de quien soy deudor en muchas de mis ideas fuente” and the source of the *auto* and the subject (p. 44), puts his recursion at the centre and Wiener's feedback as derived from it (p. 217), and draws self-reference from him (p. 245), citing Cybernetics of Cybernetics (1974); its bibliography lists On Constructing a Reality (1973), which the text does not cite; La Méthode 3 (1986) quotes Observing Systems (p. 31) and the Royaumont paper (p. 117); Morin 2005/2007 on non-trivial machines (Morin 2007, Restricted complexity, general complexity, in Gershenson, Aerts & Edmonds (eds), Worldviews, Science and Us, §13) and On Complexity (2008, pp. 55, 89); von Foerster's side in Understanding Understanding (p. 247 n.); precedes its target's start (`WORK/landscape/deferred-data.md`, section 1). Strength: N 8; measured 1.0 on the re-measured canon, partly reliable (before 1980) and inside the background: with Autopoiesis and Cognition and Varela, Maturana & Uribe 1974 in the autopoiesis canon only, 2 of the programme's 3 787 works in 2010–24 cite the source, the scale's floor (a reach of 2.9 with them in this canon was Maturana and Varela's, not von Foerster's, whose Royaumont paper resolves to 59 citations in all). Three quarters N and a quarter M give 6.25, so 6, below cybernetics (127) on the measurement though Morin's own texts weigh von Foerster's recursion above Wiener's feedback. |
| 129 | Dissipative Structures & Synergetics → Complex Thought & Critical Complexity | Synthesis | 6 | documented | 1977 | Morin 1977, La Méthode 1, grounds organisation from disorder in Prigogine's dissipative structures and Bénard convection; Juarrero 1999, Dynamics in Action, grounds intentional causation in them; equals target start |
| 130 | Neural Networks & Deep Learning → Complex Thought & Critical Complexity | Synthesis | 5 | documented | 1998 | Cilliers 1998, Complexity and Postmodernism, chs 2–3 take connectionist networks as the model of complex systems |
| 131 | Complexity Science → Complex Thought & Critical Complexity | Critique | 7 | documented | 2005 | Morin, Restricted complexity, general complexity (Cerisy 2005; 2007): the Santa Fe programme as restricted complexity, still inside the epistemology of classical science |
| 132 | Complex Thought & Critical Complexity → Complexity Sociology | Foundation | 6 | documented | 2005 | Urry 2005 (The Complexity Turn, Theory Cult. Soc. 22(5):1) and Walby 2007 (Philos. Soc. Sci. 37:449) cite Cilliers 1998; Byrne & Callaghan 2014 adopt Morin's general complexity; a major input. Strength: N 7; measured 1.0 (no citing work in either window), an artefact of a 100-work corpus with almost no reference lists – every source into this target totals 1–4 citing works – but it cannot support an 8. Three quarters N gives about 5.5; set to 6. |
| 133 | Complex Thought & Critical Complexity → Resilience Thinking | Foundation | 4 | documented | 2013 | Cilliers, Biggs, Blignaut, Choles, Hofmeyr, Jewitt & Roux 2013 (“Complexity, Modeling, and Natural Resource Management”, Ecol. Soc. 18(3):1); Preiser, Biggs, De Vos & Folke 2018 (Ecol. Soc. 23(4):46): Cilliers's complexity thinking enters through the Stellenbosch social-ecological group, a narrow strand of a large field. Strength: measured 2.3 on the re-measured canon (0.3 % of 3 959 works, inside the background), reliable since the query and canon take in Morin's French reception: ½ × 4 + ½ × 2.3 ≈ 3.2, kept at 4 because inside the background the scale cannot tell 3 from 4. A weak influence (Wolfgang, 2026-10-15): the river draws it as a weak line on selection. |
| 134 | Dissipative Structures & Synergetics → Complexity Sociology | Synthesis | 6 | documented | 1992 | Reed & Harvey 1992, The New Science and the Old (J. Theory Soc. Behav. 22:353): they “review the work of the Nobel Laureate Ilya Prigogine and his colleagues (Prigogine, 1955, 1980; Prigogine and Stengers, 1984; Nicolis and Prigogine, 1989)” and argue that his scientific ontology and Bhaskar's philosophical one together found a social ontology (pp. 353–354; both authors at the University of Nevada, Reno, Reed in economics, Harvey in sociology); equals the target's start; Harvey & Reed 1994 (J. Soc. Evol. Syst. 17:371) on dissipative social systems; Byrne & Callaghan 2014 set Prigogine & Stengers against the Santa Fe style |
| 135 | Agent-Based Modelling → Complexity Sociology | Critique | 6 | documented | 2014 | Byrne & Callaghan 2014, Complexity Theory and the Social Sciences, define their programme against restricted complexity as micro-emergence by simulation |
| 136 | Complex Adaptive Systems → Complexity Sociology | Foundation | 5 | documented | 2005 | Urry 2005 (The Complexity Turn) cites Holland and Kauffman; Walby 2007 cites Holland 1995 and Kauffman 1993; but the programme's mature statement (Byrne & Callaghan 2014) sets itself against the Santa Fe style, so CAS enters as vocabulary more than foundation. Strength: N 5; measured 3.6, partly reliable (2 citing works in 100–103); the reverse (4.1) is larger but below 5. Three quarters N gives 5. |
| 137 | Social Systems Theory → Complexity Sociology | Critique | 5 | documented | 2005 | Urry 2005, The Complexities of the Global (Theory Cult. Soc. 22(5):235), contrasts Luhmann's complexity-reducing systems with complex relationality; Walby 2007 (Philos. Soc. Sci. 37:449) revises the concept of system through complexity against Luhmann |
| 138 | Actor-Network Theory → Complexity Sociology | Foundation | 5 | documented | 2005 | Urry 2005, The Complexities of the Global (Theory Cult. Soc. 22(5):235), builds global complexity on Latour 1999, On Recalling ANT |
| 139 | Chaos Theory → Complexity & Organisation | Application | 7 | documented | 1991 | Stacey 1991, The Chaos Frontier: the programme starts with it, and chaos was its first frame before complex adaptive systems took over; equals target start. Strength: N 7; measured 6.5, reliable (founding 1991–2001, 9 % of 120 works citing; Fractal Geometry only 5 %). Blend about 7, below CAS (141), which out-reaches chaos in 2010–24 (4.1 % against 2.0 %). |
| 140 | Dissipative Structures & Synergetics → Complexity & Organisation | Application | 6 | documented | 1995 | Stacey 1995 (Strateg. Manag. J. 16:477) cites Prigogine & Stengers 1984 and Nicolis & Prigogine 1989 |
| 141 | Complex Adaptive Systems → Complexity & Organisation | Application | 8 | documented | 1995 | Stacey 1995 proposes a complex adaptive systems perspective on strategy, citing Kauffman 1993 and Gell-Mann 1994; Plsek & Greenhalgh 2001 (BMJ 323:625) and Uhl-Bien, Marion & McKelvey 2007 cite Holland 1995 |
| 142 | Systems Thinking → Complexity & Organisation | Critique | 6 | documented | 2000 | Stacey, Griffin & Shaw 2000, Complexity and Management: Fad or Radical Challenge to Systems Thinking? |
| 143 | Complex Thought & Critical Complexity → Complexity & Organisation | Foundation | 5 | documented | 2001 | Richardson & Cilliers 2001, guest editors of What is complexity science? (Emergence 3(1)); Uhl-Bien, Marion & McKelvey 2007 cite Cilliers 1998 |
| 144 | Complexity & Organisation → Cynefin | Critique | 6 | documented | 2002 | Snowden 2002 (J. Knowl. Manag. 6(2):100) sets Stacey 2001 apart as an extreme position; Snowden (Twelvetide 20:07, December 2020) counts his disagreement with Stacey among the strongest influences on Cynefin; Kurtz & Snowden 2003 cite Stacey for systems thinking being confused with complexity theory |
| 145 | Systems Thinking → Cynefin | Critique | 6 | documented | 2003 | Kurtz & Snowden 2003 (IBM Syst. J. 42(3):462) place systems thinking and the learning organisation in the knowable domain |
| 146 | Agent-Based Modelling → Cynefin | Critique | 6 | documented | 2003 | Kurtz & Snowden 2003 set out challenges to agent-based simulation of human behaviour: people hold several identities and act with intent |
| 147 | Complex Adaptive Systems → Cynefin | Foundation | 6 | documented | 2002 | Snowden 2002 already sets out the four domains with probe–sense–respond and credits the model to the science of complex adaptive systems; Kurtz & Snowden 2003 cite Holland 1998, Kauffman 2000 and Axelrod & Cohen 1999, the first complexity book Snowden read (Twelvetide 20:07, 2020); but the programme later names itself against computational CAS (anthro-complexity), which tempers the dependence. Strength: N 7; measured 4.6, partly reliable (4 citing works in 108; 0.9 % in 2010–24). Three quarters N gives about 6.4, so 6. |
| 148 | Complex Thought & Critical Complexity → Cynefin | Foundation | 7 | documented | 2002 | Snowden 2002 cites Juarrero 1999; Snowden took the complex–complicated distinction from Cilliers 1998 (Twelvetide 20:07, 2020); Kurtz & Snowden 2003 cite both; the enabling and governing constraints are a debt to Juarrero acknowledged later, not in the 2003 paper. Strength 7 by Wolfgang's judgement (2026-10-15): Snowden built the first systematisation of his thought on Juarrero's constraints framework, which the record places in Complex Thought & Critical Complexity. Measured 4.1 on the re-measured canon: with Juarrero 1999 in the source canon and the programme's French, Spanish and Portuguese reception in its query, 2.8 % of Cynefin's founding-window works (2002–15, 3 of 108) cite the source, Juarrero in 40 % of the citing works; partly reliable (a corpus of 108 to 320 works), ¾ × 7 + ¼ × 4.1 ≈ 6.3, which counts her citations only since her book entered the canon (`WORK/importance/strength/judgements/remeasured.md`) |
| 149 | Game Theory → Commons & Polycentric Governance | Foundation | 7 | documented | 1990 | Ostrom, Gardner & Walker 1994, Rules, Games, and Common-Pool Resources, build the IAD framework's action situations on game theory; Governing the Commons (1990) starts from the prisoner's dilemma and the logic of collective action |
| 150 | Agent-Based Modelling → Commons & Polycentric Governance | Application | 4 | documented | 2006 | Janssen & Ostrom 2006 (“Empirically based, agent-based models”, Ecol. Soc. 11(2):37) and Poteete, Janssen & Ostrom 2010, *Working Together*, take agent-based models in as one method beside case studies, experiments and large-N comparison, carried mainly by Janssen. Strength: N 5; measured 3.2, reliable (founding window 2006–15, 2 905 works, top work 8 %) and inside the background: 0.8 % of the programme's works cite the agent-based canon at its founding, 0.7 % in 2010–24; reverse 3.8. Blend (5 + 3.2) / 2 = 4.1. Minor; kept as the programme's only link to computational modelling. (Citation reach, renormalised) |
| 151 | Commons & Polycentric Governance → Resilience Thinking | Synthesis | 8 | documented | 1996 | Hanna, Folke & Mäler (eds) 1996, Rights to Nature, from the Beijer Institute's property-rights programme with Ostrom and Holling among the contributors; Berkes & Folke (eds) 1998: the social-ecological turn comes from that programme, and Ostrom's SES framework (“A General Framework for Analyzing Sustainability of Social-Ecological Systems”, Science 325:419, 2009) and polycentric governance run through adaptive governance (Folke 2006, “Resilience: The emergence of a perspective for social–ecological systems analyses”, Glob. Environ. Change 16:253). Strength: measured 8.5, reliable (1996 window, 150 works, no single-work dependence, overlap 1 %): (7 + 8.5)/2 ≈ 7.8. The reverse traffic is Anderies, Janssen & Ostrom 2004 (Ecol. Soc. 9(1):18). |
| 152 | Dissipative Structures & Synergetics → Dynamic Systems Approach to Development | Foundation | 8 | documented | 1987 | Thelen, Kelso & Fogel 1987 (“Self-organizing systems and infant motor development”, Dev. Rev. 7:39) treat infant motor development as a self-organising system, and Kelso brings synergetics (HKB) into it; Schöner's dynamic field theory, DSA's modelling arm, comes from Haken's school (Thelen, Schöner, Scheier & Smith 2001, “The dynamics of embodiment”, BBS 24:1): a founding pillar named by the founders; equals target start. Strength: measured 6.9, reliable (1987 window, 106 works, no single-work dependence): (8.5 + 6.9)/2 ≈ 7.7. |
| 153 | Dynamical Systems → Dynamic Systems Approach to Development | Foundation | 7 | documented | 1987 | Thelen, Kelso & Fogel 1987 take a dynamical systems approach to motor development; attractors, stability, phase shifts and nested timescales are DSA's working vocabulary from 1987 to Smith & Thelen 2003 (“Development as a dynamic system”, Trends Cogn. Sci. 7:343); equals target start. Strength (no measurement: a discipline): a major input visible in founding and lasting works, N alone. |
| 154 | Dynamic Systems Approach to Development → Autopoiesis & Enactivism | Synthesis | 6 | documented | 2007 | Thompson 2007, Mind in Life, builds embodied dynamicism on Thelen & Smith 1994, Kelso 1995 and Port & van Gelder 1995; outside that book the enactive literature cites DSA little (1.6 % in 2010–24). Strength 6 (Wolfgang, 2026-10-23): the programme passed into enactivism, as DSA's description says, and that is the influence; the measurement, 4.4, reliable (2007 window, 3 231 works), sees only its share of citations. The reverse is 1.9 points larger, just under the rule: DSA's own literature cites *The Embodied Mind* and Noë often, which may be a missing influence back (not verified: OpenAlex holds no reference list for Thelen & Smith 1994). |
| 155 | Assemblage Theory & New Materialism → Cynefin | Foundation | 6 | documented | 2003 | Kurtz & Snowden 2003 cite DeLanda 1997 for the distinction between order and un-order; Snowden 2021, Naturalising narrated, calls DeLanda's assemblage reading of Deleuze central to his work. Strength 6 (Wolfgang, 2026-10-15; the measured reach is partly reliable for Cynefin's small corpus), level with the agent-based critique (146) |
| 156 | Operations Research & Systems Analysis → Systems Ecology | Application | 6 | documented | 1966 | Watt (ed.) 1966, Systems Analysis in Ecology, ties the approach to operations research applied to natural resources, with Holling among the contributors; Patten (ed.) 1971–76, Systems Analysis and Simulation in Ecology: both bring systems analysis and simulation into ecology largely as they are, and the IBP biome models ran on them; the canon (Bellman's *Dynamic Programming* and kin) is hardly cited. Strength: measured 2.3, partly reliable (pre-1980, one work): ¾ × 6.5 + ¼ × 2.3 ≈ 5.5, rounded up for the methods' visible role in the IBP period. |
| 157 | Cellular Automata → Complexity Science | Foundation | 6 | documented | 1984 | Wolfram, Complex systems theory, at the Santa Fe Institute's founding workshop, October 1984 (Pines (ed.) 1988, Emerging Syntheses in Science) |
| 159 | Cybernetics → Systems Thinking | Synthesis | 6 | documented | 1950 | Churchman & Ackoff 1950, “Purposive Behavior and Cybernetics” (Soc. Forces 29:32, Crossref 10.2307/2572754), cites Rosenblueth, Wiener & Bigelow 1943 and Rosenblueth & Wiener 1950 (OpenAlex reference list; the text was not read); Ackoff & Emery 1972, On Purposeful Systems, calls itself the third version of that Churchman–Ackoff programme and follows Rosenblueth and Wiener and Sommerhoff (publisher's preview); Emery (ed.) 1969, Systems Thinking, reprints Ashby's Self-Regulation and Requisite Variety (van Eijnatten 1992 bibliography); Flood & Jackson 1991, Creative Problem Solving: Total Systems Intervention, makes Beer's viable system model one of its core methodologies; precedes its target's start. A documented, real input, but secondary beside general systems theory and system dynamics, which carry the field's systems and feedback ideas. Strength: N 7; measured 5.0 on the re-measured canon, partly reliable (founding window 1968–81 rests on 5 citing works; 1.7 % in 2010–24, with Bateson's *Steps to an Ecology of Mind* in the source canon); reverse 4.4. Blend 0.75 × 7 + 0.25 × 5.0 = 6.5. Open: whether Churchman & Ackoff 1950 argue against cybernetics. (Citation reach, renormalised) |
| 160 | Dissipative Structures & Synergetics → Complexity Economics | Foundation | 5 | documented | 1979 | Waldrop 1992 recounts Arthur's reading of Prigogine in 1979, during his IIASA years, as the origin of his increasing-returns programme (pp. 29–34: the beach in Hauula, Oahu, during an eight-week sabbatical from IIASA in April 1979, is where Arthur read Judson's *The Eighth Day of Creation*; back at IIASA from June, he turned to condensed matter in September and “was most impressed with the writings of the Belgian physicist Ilya Prigogine”, and at Prigogine's suggestion that the economy might be a self-organising system “Arthur sat up immediately”); Arthur's preface to Increasing Returns and Path Dependence in the Economy (1994, p. xiv) names the trigger as well: “back in Vienna, in the fall of 1979”, Mark Cantley “lent me Ilya Prigogine's essay ‘Order through Fluctuation: Self-Organization and Social System’”, and he also studied Haken; the approach “fell into place in a few weeks in October and November 1979”; precedes its target's start. The field's literature seldom cites the self-organisation canon: an inspiration a founder names more than a theory the programme builds on. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 4.1 on query v2, partly reliable (the founding window rests on fewer than 5 citing works); reverse 2.2. N 5: Arthur read Prigogine at IIASA in 1979. Kept at 5. |
| 161 | Cellular Automata → Evolutionary Computation & Swarm Intelligence | Foundation | 4 | documented | 1962 | Holland 1962, “Outline for a Logical Theory of Adaptive Systems” (J. ACM 9:297, Crossref 10.1145/321127.321128), the root of the genetic algorithm, cites von Neumann's Hixon lecture and his manuscript on the theory of automata, Burks on growing automata and Holland's own iterative circuit computers (reference list; the text was not read), which Burks 1969 (Michigan report 08226-11-T) counts among cellular automata; precedes its target's start. The influence runs to Evolutionary Computation, whose node holds the genetic algorithm (`refactoring.md`, case 1); its debt to CAS is carried by 181. Strength (phase 2b, `WORK/importance/strength/judgements/part-4.json`; a discipline, so no measurement): N 4, cellular automata being a minor root of the genetic algorithm beside population genetics (180). The same evidence documents a Cellular Automata → CAS link that is not drawn: *Adaptation in Natural and Artificial Systems* (1992 edn, p. 168) cites Burks 1970, Essays on Cellular Automata; Holland 1998, Emergence (ch. 7), tests its constrained generating procedures on cellular automata and Conway's Life; Holland 1995, Hidden Order (ch. “Simulating Echo”, p. 144), sets Echo beside “von Neumann's (1966) rigorous demonstration of a self-reproducing machine” and lists Holland 1976 on self-replicating systems in cellular automata among its references; after 1986 cellular automata illustrate CAS without supplying its machinery (genetic algorithms, classifier systems, tags), whose population dynamics come from Fisher; measured into CAS 3.1, reliable and inside the background (founding window 1986–95: 1 citing work in 137; 0.6 % in 2010–24), reverse 3.5. |
| 162 | General Systems Theory → Complex Thought & Critical Complexity | Synthesis | 5 | documented | 1969 | Morin's foreword to *Le paradigme perdu* (1973) dates his survey of general systems theory to his year at the Salk Institute (1969–70), through Anthony Wilden; *La Méthode* 1 (1977) acknowledges the debt in a footnote (p. 149 of the Spanish Cátedra edition) for the system as a whole irreducible to its parts and for the open system; Morin ranks it below cybernetics (127, 128), so 5 (Wolfgang, 2026-10-15; `WORK/importance/strength/rereads.md`) |
| 163 | Autopoiesis & Enactivism → Second-order Cybernetics | Foundation | 5 | documented | 1972 | von Foerster 1972, Notes on an Epistemology for Living Things, cites Maturana 1970 and Maturana & Varela 1972 (reference list of the 2003 reprint, doi:10.1007/0-387-21722-3_10, Crossref); the reverse of 57 is the larger reach (8.4 % of second-order cybernetics' 2010–24 works cite the autopoiesis canon); drawn under Wolfgang's cross-pollination ruling (2026-10-15), running both ways with 57 (`WORK/importance/strength/cycles-and-reversals.md`) |
| 164 | Actor-Network Theory → Gaia Theory | Foundation | 4 | documented | 2018 | Lenton & Latour 2018, Gaia 2.0 (Science 361:1066, Crossref), cites Facing Gaia and brings Latour's reading into Earth system thinking; 10 of 840 Gaia works in 2010–24 cite the ANT canon; drawn under Wolfgang's cross-pollination ruling (2026-10-15), running both ways with 112 |
| 165 | Population Ecology → Chaos Theory | Foundation | 7 | documented | 1974 | May 1974 (Science 186:645) finds stable points, cycles and chaos in a population difference equation, and May 1976 (Nature 261:459) reviews the logistic map for chaos theory, whose canon it is; Chaos Theory's description already names it. Precedes its target's start. Strength (phase 2b): Source a discipline, so no M. N 7: May 1974 and 1976 put the logistic map at the centre of chaos theory; May 1976 is in its canon and its description names it. |
| 166 | Population Ecology → Evolutionary Game Theory | Foundation | 5 | documented | 1981 | Hofbauer 1981, “On the occurrence of limit cycles in the Volterra-Lotka equation” (Nonlinear Anal. 5:1003, doi:10.1016/0362-546X(81)90059-6), relates the replicator equation for n + 1 strategies to the Lotka–Volterra equation for n species (as later accounts state it; the paper's text not read); replicator dynamics as population dynamics (`WORK/extension.md`). Strength (phase 2b): Source a discipline, so no M. N 5: replicator dynamics are equivalent to Lotka–Volterra dynamics (Hofbauer 1981), a documented but secondary input to a theory founded on game theory and genetics. |
| 167 | Population Ecology → Agent-Based Modelling | Application | 5 | documented | 2005 | Grimm et al. 2005, “Pattern-Oriented Modeling of Agent-Based Complex Systems: Lessons from Ecology” (Science 310:987, doi:10.1126/science.1116681), cites Grimm & Railsback 2005, *Individual-Based Modeling and Ecology*, and brings ecology's individual-based models to agent-based modelling, where pattern-oriented modelling is a key concept. Strength (phase 2b; a discipline, so no measurement): N 5: individual-based ecology is one of agent-based modelling's documented roots (two of its precursors of 1989 are ecology's, `WORK/importance/biblio/README.md`). |
| 168 | Population Genetics → Evolutionary Game Theory | Foundation | 7 | documented | 1973 | Maynard Smith & Price 1973 (Nature 246:15) cite Hamilton 1967, “Extraordinary sex ratios” (Science 156:477), and Price 1972, “Extension of covariance selection mathematics” (Ann. Hum. Genet. 35:485) – reference list read at Crossref; the founding paper is an argument about natural selection in game form, and EGT had no biological source (`refactoring.md`, case 3). Strength (phase 2b): Source a discipline, so no M. N 7: the founding paper argues about natural selection in game form and cites Hamilton 1967 and Price 1972; Price's covariance and Hamilton's kin selection run through the programme. |
| 169 | General Systems Theory → Systems Biology | Foundation | 5 | documented | 1968 | Mesarović (ed.) 1968, *Systems Theory and Biology* (Springer, doi:10.1007/978-3-642-88343-9), the III Systems Symposium at Case Institute of Technology; Mesarović is a person on GST. Precedes its target's start. Strength (phase 2b): Target a discipline, so no M. N 5: Mesarović's 1968 symposium is the field's named ancestor, cited in its programmatic papers, though the data-driven field of 2000 owes it little method. |
| 170 | Cybernetics → Systems Biology | Foundation | 4 | documented | 2002 | Kitano 2002 (Science 295:1662), the field's programmatic overview, opens its reference list with Wiener's *Cybernetics* (Crossref): a gesture to an ancestor more than a working debt. Strength (phase 2b; both ends unmeasured, the target a discipline): N 4. |
| 171 | Control Theory → Systems Biology | Application | 6 | documented | 2002 | Csete & Doyle 2002, “Reverse engineering of biological complexity” (Science 295:1664, doi:10.1126/science.1069981), read robustness and fragility in cells as in engineered control systems; Kitano 2002 cites it and puts robustness first. Strength (phase 2b): Disciplines at both ends, no M. N 6: robustness and fragility as in engineered control (Csete & Doyle 2002) are one of systems biology's organising ideas. |
| 172 | Complexity Science → Systems Biology | Foundation | 5 | documented | 2005 | Huang, Eichler, Bar-Yam & Ingber 2005 (PRL 94:128701, doi:10.1103/PhysRevLett.94.128701) take up Kauffman's cell types as attractors of gene networks and cite *The Origins of Order* (1993) (Crossref reference list); Kauffman 1969 is cited by Watts & Strogatz 1998 too. Strength (phase 2b): Target a discipline, no M. N 5: Kauffman's cell types as attractors of gene networks, taken up by Huang et al. 2005; a real but secondary line in the field. |
| 173 | Network Science → Systems Biology | Application | 7 | documented | 2000 | Jeong, Tombor, Albert, Oltvai & Barabási 2000, “The large-scale organization of metabolic networks” (Nature 407:651, doi:10.1038/35036627), and Barabási & Oltvai 2004, “Network biology” (Nat. Rev. Genet. 5:101); network biology is the systems-biology vocabulary in 20 of Network Science's 122 sampled works since 2000 (`refactoring.md`). Strength (phase 2b): Target a discipline, no M. N 7: network biology (Jeong et al. 2000; Barabási & Oltvai 2004) is a major strand of systems biology. |
| 174 | Social Network Analysis → Network Science | Foundation | 6 | documented | 1998 | Watts & Strogatz 1998 (Nature 393:440) cite Milgram 1967, Kochen (ed.) 1989 and Wasserman & Faust 1994 (Crossref reference list); Barabási & Albert 1999 (Science 286:509) cite Wasserman & Faust and Milgram (`candidates.md` §2). Freeman 2008 (J. Soc. Struct. 9) argues that the physicists took centrality from the field with little acknowledgement: documented and contested, so 6, not more. Strength (phase 2b): Source a discipline, no M. N 6: Watts & Strogatz and Barabási & Albert cite Milgram and Wasserman & Faust; documented and contested (Freeman 2008). |
| 175 | Cybernetics → Cognitive Science | Foundation | 6 | documented | 1956 | The Dartmouth proposal of 31 August 1955 (AI Mag. 27(4):12, 2006) lists neuron nets among its topics, and Shannon, a Macy conference speaker, is one of its four authors; the split from cybernetics is the lineage the screen names (`candidates.md` §8). Plausibly Evolution, but the field's psychologists and linguists did not come from cybernetics' community, so Foundation. Strength (phase 2b): Target a discipline, no M. N 6: feedback, information and the Macy circle were among cognitive science's sources, with the computer more central. |
| 176 | Information Theory → Cognitive Science | Foundation | 6 | documented | 1956 | Miller 1956 (Psychol. Rev. 63:81, doi:10.1037/h0043158) measures the span of absolute judgement and of immediate memory in bits; Newell & Simon's Logic Theory Machine appeared in the IRE Transactions on Information Theory (2:61, doi:10.1109/TIT.1956.1056797). Strength (phase 2b): Disciplines at both ends, no M. N 6: Miller's bits and channel capacity in 1956. |
| 177 | Cognitive Science → Neural Networks & Deep Learning | Critique | 6 | documented | 1986 | Rumelhart, McClelland & the PDP Research Group 1986 (MIT Press, doi:10.7551/mitpress/5236.001.0001) define parallel distributed processing against the rule-and-symbol models of cognitive science (Nilsson 2010, The Quest for Artificial Intelligence, §25.5.1: the UCSD group of the late 1970s “headed by cognitive psychologists” Rumelhart and McClelland, “came to be known as the PDP group”, its view “quite at odds with” Newell and Simon's physical symbol system hypothesis, its research called “connectionist”); Minsky & Papert 1969 is the symbolic side's earlier critique, and Fodor & Pylyshyn 1988 (Cognition 28:3) its reply. The only edge between the two AIs (above). Strength (phase 2b): Critique between disciplines, N alone: connectionism defined itself against rules and symbols (Fodor & Pylyshyn 1988 the reply). |
| 178 | Cognitive Science → Autopoiesis & Enactivism | Critique | 7 | documented | 1991 | Varela, Thompson & Rosch 1991, *The Embodied Mind: Cognitive Science and Human Experience* (work 104), defines enaction against cognitivism; `candidates.md` §8. Strength (phase 2b): Critique, N alone: The Embodied Mind (1991) sets enactivism against cognitivism throughout; the programme defines itself by it. |
| 179 | Cognitive Science → Dynamic Systems Approach to Development | Critique | 6 | documented | 1995 | van Gelder 1995, “What might cognition be, if not computation?” (J. Philos. 92:345, doi:10.2307/2941061), the template of the dynamical critique of cognitivism; van Gelder is a key person on the target. Strength (phase 2b): Critique, N alone: Thelen & Smith 1994 and van Gelder 1995 argue the dynamic approach against computational cognitive science. |
| 180 | Population Genetics → Evolutionary Computation & Swarm Intelligence | Foundation | 6 | documented | 1962 | Holland 1962 (J. ACM 9:297) cites Fisher, *The Genetical Theory of Natural Selection* (Dover 1958), and Wright 1960 on the genetics of populations (Crossref reference list); the population dynamics of the genetic algorithm come from Fisher (as for 161). Precedes its target's start. Strength (phase 2b; disciplines at both ends, no measurement): N 6. |
| 181 | Evolutionary Computation & Swarm Intelligence → Complex Adaptive Systems | Foundation | 7 | documented | 1986 | Holland's genetic algorithm and classifier systems are CAS's machinery (`refactoring.md`, case 1; CAS's description); *Hidden Order* (1995, work 115) builds the theory on them. The 1986 date is the SFI workshop, as for 6: Waldrop 1992, p. 149, gives Holland star billing at the Complex Adaptive Systems workshop of August 1986, once the institute's programme had become “not just complex systems, but complex adaptive systems” and Holland's agenda the institute's. Strength (phase 2b): Source a discipline, so no M. N 7: the genetic algorithm and classifier systems are Holland's machinery, recast as CAS at Santa Fe from 1986. |
| 182 | Evolutionary Computation & Swarm Intelligence → Artificial Life | Application | 5 | documented | 1994 | Sims 1994, “Evolving virtual creatures” (SIGGRAPH ’94, doi:10.1145/192161.192167): morphologies and neural controllers “generated automatically using genetic algorithms” (abstract, OpenAlex). Strength (phase 2b): Source a discipline, no M. N 5: Sims 1994 evolved virtual creatures with a genetic algorithm; evolutionary robotics continues it. |
| 183 | Artificial Life → Evolutionary Computation & Swarm Intelligence | Foundation | 5 | documented | 1995 | Kennedy & Eberhart 1995 (doi:10.1109/ICNN.1995.488968) cite Reynolds 1987, Heppner 1990 on bird flocks and Millonas 1994 (Crossref reference list) and, by their abstract, describe the relations of particle swarm optimisation to artificial life and genetic algorithms. Two-way with 182. Strength (phase 2b): Target a discipline, no M. N 5: Kennedy & Eberhart 1995 take the particle swarm from Reynolds's boids. |
| 184 | Dissipative Structures & Synergetics → Evolutionary Computation & Swarm Intelligence | Foundation | 5 | documented | 1996 | Dorigo, Maniezzo & Colorni 1996 (doi:10.1109/3477.484436) cite Deneubourg & Goss 1989, “Collective patterns and decision-making” (Ethol. Ecol. Evol. 1:295), and their own 1991 ECAL paper (Crossref reference list); Deneubourg's Brussels line begins with “Application de l'ordre par fluctuations à la description de certaines étapes de la construction du nid chez les Termites” (Insectes Soc. 24:117, 1977, doi:10.1007/bf02227166), Prigogine's order through fluctuations applied to insects. After its source's end. Strength (phase 2b): Target a discipline, no M. N 5: ant-colony optimisation rests on Deneubourg's self-organisation models of ant trails. |
| 185 | Evolutionary Developmental Biology → Extended Evolutionary Synthesis | Foundation | 8 | documented | 2007 | Müller 2007, “Evo–devo: extending the evolutionary synthesis” (Nat. Rev. Genet. 8:943, doi:10.1038/nrg2219); the 2010 volume's chapters on evolvability (Wagner & Draghi), facilitated variation (Kirschner & Gerhart), epigenetic innovation (Müller) and dynamical patterning modules (Newman), from its chapter records at Crossref; Fábregas-Tejeda & Vergara-Silva 2018 on evo-devo's place in the EES (`boundaries.md`). Strength (phase 2b): Source a discipline, no M. N 8: Müller 2007 and the 2010 volume make evo-devo the EES's main source; developmental bias and plasticity are evo-devo's questions. |
| 186 | Population Genetics → Extended Evolutionary Synthesis | Critique | 8 | documented | 2007 | The EES defines itself against the gene-centred framework of the Modern Synthesis, which population genetics carries (SEP, “Population Genetics”, rev. 2022; `boundaries.md`, question 2): Pigliucci 2007 (doi:10.1111/j.1558-5646.2007.00246.x), Laland et al. 2014 (doi:10.1038/514161a), 2015. The first Critique from a discipline; the definition allows it, since a critique's source is the side criticised. Strength (phase 2b): Critique, N alone: the EES defines itself against the Modern Synthesis's population-genetic core (Pigliucci 2007; Laland et al. 2014, 2015). |
| 187 | Systems Biology → Extended Evolutionary Synthesis | Foundation | 5 | documented | 2013 | Noble 2013 (Exp. Physiol. 98:1235, doi:10.1113/expphysiol.2012.071134) asks for “a new synthesis between evolutionary theory and experimental physiology”, from Noble 2012 (Interface Focus 2:55); Noble 2015 (J. Exp. Biol. 218:7): the Modern Synthesis “requires either extension or replacement” (`boundaries.md`, question 1). Strength (phase 2b): Source a discipline, no M. N 5: Noble's integrative physiology and biological relativity, the EES's radical wing. |
| 188 | Cybernetics → Biosemiotics | Foundation | 6 | documented | 2008 | Hoffmeyer (ed.) 2008, *A Legacy for Living Systems: Gregory Bateson as Precursor to Biosemiotics* (Springer, doi:10.1007/978-1-4020-6706-8): the volume's title claims Bateson, a key person on Cybernetics, for the field. Earlier transmissions (Hoffmeyer's code duality) not checked. After its source's end. Strength (phase 2b): M 6.5, reliable (founding window 2008–17, 875 target works, no single-work dependence); reverse 2.3. N 6: Bateson's difference that makes a difference, Hoffmeyer's Legacy for Living Systems presenting Bateson as precursor. Blend 6.25. |
| 189 | General Systems Theory → Biosemiotics | Foundation | 4 | plausible | 2009 | Pattee & Kull 2009, “A biosemiotic conversation: between physics and semiotics” (Sign Syst. Stud. 37:311, doi:10.12697/SSS.2009.37.1-2.12); Pattee is on General Systems Theory for *Hierarchy Theory* (1973), and his semantic closure is a narrow line: a shared person more than a documented debt of the field. Strength (phase 2b): measured 2.6, partly reliable and inside the background (64 % of citing works cite only Bertalanffy 1968); N 4; blend 3.7, so 4. Minor. |
| 190 | Extended Evolutionary Synthesis → Biosemiotics | Foundation | 5 | documented | 2021 | Noble 2021, “The Illusions of the Modern Synthesis” (Biosemiotics 14:5, doi:10.1007/s12304-021-09405-3), a target article with commentaries (Shapiro, 14:73) and Noble's reply (14:683) (`boundaries.md`, question 1): one exchange. Strength (phase 2b): measured 6.1 (founding window 2021–24, 575 target works; 3.7 % of biosemiotics works cite the EES canon since 2010); reverse 3.8; N 4; blend 5.05, so 5. |
| 191 | Biosemiotics → More-than-Human Anthropology | Foundation | 4 | documented | 2013 | Kohn 2013, *How Forests Think* (work 177), relies on Peirce and Terrence Deacon as its semiotic foundation (Magnus 2014, “Eduardo Kohn's guide to forest thinking”, Sign Syst. Stud. 42:157, read); Deacon is a co-author of the theses on biosemiotics (2009); multispecies ethnography otherwise rarely cites biosemiotics. One of More-than-Human Anthropology's six sources. Strength (phase 2b): measured 1.8, reliable and inside the background; the reverse is 5.7 (5 % of biosemiotics works cite the more-than-human canon). N 5; blend 3.4, raised to 4 for the documented founding act. Direction: biosemiotics took up Kohn later, but the documented act runs from it. |
| 192 | Systems Ecology → Ecological Economics | Evolution | 6 | documented | 1989 | Costanza, H. T. Odum's doctoral student (his Systems Ecology affiliation), founds the journal and opens it (Ecol. Econ. 1:1, 1989); a handover from one programme's community to the next (`refactoring.md`, case 5). Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 4.7 on Ecological Economics' query v2; reverse 5.4, under the two-point rule, though the reverse is cited more (4.0 % against 0.7 %). N 7: Costanza was H. T. Odum's student and energy analysis is the society's first method. Blend 5.85, so 6. |
| 193 | System Dynamics → Ecological Economics | Foundation | 5 | documented | 1989 | Costanza 1989 cites Meadows et al. 1972 and Daly 1977 (Crossref reference list: Barnett 1963, Daly 1977, a work of 1984, Kümmel 1989, Meadows 1972). Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 4.7 on query v2; reverse 2.1. N 5: Limits to Growth and Meadows's world models are among the society's starting points. Blend 4.85, so 5. |
| 194 | Statistical Mechanics → Ecological Economics | Foundation | 5 | documented | 1971 | Georgescu-Roegen 1971 makes the entropy law a limit on economic processes, and Daly, his student, built steady-state economics on it; Kümmel 1989 (Ecol. Econ. 1:161, doi:10.1016/0921-8009(89)90003-7) brings energy and entropy into the journal's first volume. A discipline-to-programme edge on thermodynamics, as Statistical Mechanics → Gaia (100). Precedes its target's start. Strength (phase 2b): Source a discipline, no M. N 5: Georgescu-Roegen's entropy law; the economy as an entropic process. |
| 195 | Ecological Economics → Planetary Boundaries & Tipping Points | Foundation | 5 | documented | 2009 | Rockström et al. 2009 (Ecol. Soc. 14(2):32) name ecological economics among their three branches of inquiry, citing Costanza (ed.) 1991 (section 4). Planetary Boundaries' fifth source. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 4.7; reverse 6.9 on Ecological Economics' query v2, 2.2 points above, over the two-point rule, since degrowth and post-growth work cites the planetary-boundaries canon (8.2 % against 1.7 %). The direction is kept for the documented act, which runs from ecological economics to Rockström et al. 2009 (the scale of human action), and flagged. N 6: Rockström et al. 2009 name ecological economics among their three branches. Blend 5.35, so 5. |
| 196 | Dissipative Structures & Synergetics → Urban Complexity & Scaling | Foundation | 6 | documented | 1979 | Allen & Sanglier 1979 (Geogr. Anal. 11:256, doi:10.1111/j.1538-4632.1979.tb00693.x), from Allen's years in Prigogine's group (his affiliation on 17); Portugali 2000, *Self-Organization and the City* (Springer Series in Synergetics, doi:10.1007/978-3-662-04099-7), builds on Haken (`candidates.md` §4, from Turner's JASSS review). Precedes its target's start. Strength (phase 2b): M 4.5, partly reliable (the founding window rests on 4 citing works in 113). N 6: Allen's Brussels urban models and Portugali's self-organising cities. Blend 5.6. |
| 197 | Cellular Automata → Urban Complexity & Scaling | Application | 6 | documented | 1993 | White & Engelen 1993, “Cellular automata and fractal urban form” (Environ. Plan. A 25:1175, doi:10.1068/a251175); Batty 2005, *Cities and Complexity*, whose subtitle names cellular automata. Precedes its target's start. Strength (phase 2b): M 1.4 does not measure it: Urban Complexity & Scaling's query leaves urban cellular automata to Cellular Automata (the boundary set in phase 2a), so the works that would cite the CA canon are outside the target's literature by construction. N alone, 6: White & Engelen 1993 and Batty 2005 (Cities and Complexity, with cellular automata in its title). |
| 198 | Agent-Based Modelling → Urban Complexity & Scaling | Application | 4 | documented | 2005 | Batty 2005, *Cities and Complexity: Understanding Cities with Cellular Automata, Agent-Based Models, and Fractals* (MIT Press; reviews in Pap. Reg. Sci. 2006, doi:10.1111/j.1435-5957.2006.00077_1.x). Strength (phase 2b): M 1.8, reliable and inside the background (no citing work in the founding window 2005–14; the target query does not exclude agent-based modelling). N 5: Batty 2005 and the agent-based urban models of Portugali and others. Blend 3.4, raised to 4 for Batty 2005. |
| 199 | Complexity Science → Urban Complexity & Scaling | Foundation | 7 | documented | 2007 | Bettencourt et al. 2007 (doi:10.1073/pnas.0610172104) cite West, Brown & Enquist 1997 (Crossref reference list); SFI's project “Cities, scaling, & sustainability” (`boundaries.md`, question 3). Strength (phase 2b): M 6.0, partly reliable (66 % of citing works cite only Jacobs's Death and Life of Great American Cities, in Complexity Science's canon). N 7: Bettencourt, West and Santa Fe's cities project. Blend 6.75. |
| 200 | Network Science → Urban Complexity & Scaling | Application | 4 | documented | 2008 | Batty 2008 (Science 319:769, doi:10.1126/science.1151419): an integrated theory “linking urban economics and transportation behavior to developments in network science”, citing Newman, Barabási & Watts, *The Structure and Dynamics of Networks* (Crossref reference list). One citing work, hence 4. Strength (phase 2b): M 4.9, reliable; reverse 2.4. N 4: Batty 2008 and the network turn in the science of cities. Blend 4.45. |
| 201 | Dissipative Structures & Synergetics → Collective Behaviour | Foundation | 6 | documented | 2001 | Camazine, Deneubourg, Franks, Sneyd, Theraulaz & Bonabeau 2001 (Princeton UP; JSTOR record doi:10.2307/j.ctvzxx9tx), with Deneubourg of the Brussels school (his affiliation on 17); Sumpter 2006 (doi:10.1098/rstb.2005.1733): “Inspiration comes from patterns seen in physical systems, such as spiralling chemical waves”, citing Nicolis & Prigogine 1977 (Crossref reference list). After its source's end. Strength (phase 2b): M 6.2, partly reliable (57 % of citing works cite only Bonabeau, Dorigo & Theraulaz's Swarm Intelligence). N 6: Deneubourg's self-organisation of animal groups and Camazine et al. 2001. Blend 6.05. |
| 202 | Phase Transitions & Critical Phenomena → Collective Behaviour | Foundation | 7 | documented | 1995 | Vicsek et al. 1995 (doi:10.1103/PhysRevLett.75.1226), a “novel type of phase transition”, cite Stanley 1971 and Ma 1976 on critical phenomena (Crossref reference list); Toner & Tu 1995 (doi:10.1103/PhysRevLett.75.4326) treat the flock as a dynamical XY model; Parisi is on both. Strength (phase 2b): M 4.8, partly reliable (founding window 1995–2007: 112 target works, 5 citing). N 8: the Vicsek transition and Toner–Tu's dynamical XY model are phase-transition theory, and Parisi's group carried it to the starlings; but the programme cites the critical-phenomena canon (Ising, Onsager, the renormalisation group) little. Blend 7.2, so 7. |
| 203 | Artificial Life → Collective Behaviour | Foundation | 6 | documented | 2002 | Couzin et al. 2002 (doi:10.1006/jtbi.2002.3065) cite Reynolds 1987, boids (work 93), beside Czirók and Vicsek (Crossref reference list). Strength (phase 2b): M 8.5, partly reliable (95 % of citing works cite only Reynolds's boids). N 5: boids is the model the animal studies start from (Couzin et al. 2002 cite it). Blend 0.75 × 5 + 0.25 × 8.5 = 5.9, so 6. |
| 204 | Population Ecology → Resilience Thinking | Evolution | 7 | documented | 1973 | Holling 1973, “Resilience and Stability of Ecological Systems” (Annu. Rev. Ecol. Syst. 4:1, doi:10.1146/annurev.es.04.110173.000245), defines resilience on the dynamics of populations: about two thirds of its 37 references in OpenAlex (W2011303397) are population ecology – predator–prey and host–parasite theory and experiments (Nicholson & Bailey 1935; Huffaker, Shea & Herman 1963; Rosenzweig 1971; May 1972), Holling's own predation and functional-response papers (1961, 1965, 1966), fish stock and recruitment (Ricker 1954, 1963) and spruce budworm outbreaks (Morris 1963). Holling, a population ecologist (the functional response), carried his predator–prey work on under the question of persistence, hence Evolution. Equals target start. Resilience Thinking's seventh source, under the cap of seven (Wolfgang, 2026-10-19; `WORK/landscape/phase2a.md`). Strength (`WORK/importance/strength/judgements/part-5.json`; a discipline, so no measurement): N 7: the founding paper is built on population dynamics; the lasting social-ecological literature owes it less, so 7, not 8, and the domains of attraction are Dynamical Systems' (110). |
| 205 | Information Theory → Complexity Science | Foundation | 6 | documented | 1989 | Zurek (ed.) 1990, *Complexity, Entropy and the Physics of Information* (Addison-Wesley, Redwood City; Santa Fe Institute Studies in the Sciences of Complexity, Proceedings vol. 8; LCCN 90000643; reissued by CRC Press 2018, doi:10.1201/9780429502880), from the Santa Fe Institute's workshop of that name at St John's College, Santa Fe, 29 May – 2 June 1989 (the book's description at Routledge; the series and the publisher from the Library of Congress record through Open Library; the contents from the SFI Press reissue of 2023): Bennett's “How to Define Complexity in Physics, and Why” and, in the section “Complexity & Evolution”, Crutchfield & Young's “Computation at the Onset of Chaos” and Lloyd's “Valuable Information” build measures of complexity on Shannon entropy and algorithmic information, beside Zurek on algorithmic information and physical entropy. Dated by the workshop, the event. Complexity Science's seventh source, under the cap of seven (Wolfgang, 2026-10-19). Strength (`WORK/importance/strength/judgements/part-5.json`; a discipline, so no measurement): N 6: the measures of complexity – logical depth, statistical complexity, thermodynamic depth – are one of the programme's strands (its key concept “Complexity measures”) and were gathered at Santa Fe's own workshop, but the programme's core, Kauffman's landscapes, the edge of chaos and scaling, owes them little; level with its other foundations from neighbouring fields (17, 44, 157) and below Chaos Theory (5, at 7). |
| 206 | Cybernetics → Social Systems Theory | Foundation | 6 | documented | 1959 | Parsons 1959, “An Approach to Psychological Theory in Terms of the Theory of Action”, in Koch (ed.), *Psychology: A Study of a Science*, vol. 3 (Internet Archive, open), pp. 659–660: “the value system is the focus of a set of cybernetic control mechanisms which regulate the relations between the given parts”, the word's only use in the chapter; Parsons 1961, introduction to part four of *Theories of Society*, vol. 2 (open), p. 965: “This scale of levels is a special case of the hierarchy of control, in the cybernetic sense”, and p. 966: “This also is a cybernetic hierarchy”; *Societies* (1966), read in its Spanish edition (Trillas 1974, pp. 19, 22–23, 167), builds on “la jerarquía cibernética de control” and credits Wiener's *Cybernetics* in a footnote; *The Social System* (1951) does not name cybernetics, so the year is not earlier. Buckley 1967, *Sociology and Modern Systems Theory*, reworks feedback, information and variety into a theory of society (preface, p. vii, and p. 47, read as quoted at Wikiquote; the book has no open copy), which Buckley restates in his own words in 1968 (pp. 490–491) and Bertalanffy 1968 quotes in part (pp. 7–8); relationship 1 records the same book's debt to general systems theory. Social Systems Theory's fourth source, under the cap of seven (Wolfgang, 2026-10-20; `WORK/landscape/families-revisited.md`, A1). Precedes its target's start. Strength: M 4.4, partly reliable (the founding window lies before 1980, where coverage is thin, and rests on fewer than 5 citing works); reverse 3.0. N 6 (Wolfgang, 2026-10-21): Parsons's hierarchy of control and Buckley's sociology, two lines into social systems theory. Blend 5.6, so 6 (`WORK/landscape/deferred-data.md`, section 2). |
| 207 | Cybernetics → General Systems Theory | Synthesis | 5 | documented | 1956 | Boulding 1956, “General Systems Theory – The Skeleton of Science” (Manage. Sci. 2(3):197, doi:10.1287/mnsc.2.3.197, Crossref), builds its hierarchy of systems with “the control mechanism or cybernetic system, which might be nicknamed the level of the thermostat” as the third level: “The theory of control mechanisms (‘thermostats’) has established itself as the new discipline of cybernetics” (open copy at panarchy.org, read). The umbrella takes cybernetics in as one of its parts, hence Synthesis. General Systems Theory's first source (Wolfgang, 2026-10-20; `families-revisited.md`, A2). Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 5.6, partly reliable (the founding window lies before 1980, where coverage is thin); reverse 4.0. N 5, a single documented source (Boulding 1956); the two lineages otherwise share people (Ashby, Bogdanov, Deutsch, Gerard) rather than influences. Blend 5.2, so 5. |
| 208 | Dynamical Systems → Systems Biology | Application | 6 | documented | 1998 | Borisuk & Tyson 1998, “Bifurcation Analysis of a Model of Mitotic Control in Frog Eggs” (J. Theor. Biol. 195:69, doi:10.1006/jtbi.1998.0781), and Chen, Csikasz-Nagy, Gyorffy, Val, Novak & Tyson 2000, “Kinetic Analysis of a Molecular Model of the Budding Yeast Cell Cycle” (Mol. Biol. Cell 11:369, doi:10.1091/mbc.11.1.369), take bifurcation analysis to the cell cycle's regulatory network; Kitano 2002, the field's programmatic overview (Science 295:1662), cites both (Crossref reference list); Tyson, Chen & Novak 2003, “Sniffers, buzzers, toggles and blinkers” (Curr. Opin. Cell Biol. 15:221, doi:10.1016/S0955-0674(03)00017-6), reads signalling pathways by their dynamics. The methods are used largely as they are, hence Application. Precedes its target's start. Systems Biology's sixth source, under the cap of seven (Wolfgang, 2026-10-20; `families-revisited.md`, A3). Strength (into a discipline, so no measurement): N 6, several documented works and the field's overview citing them. |
| 209 | Systems Biology → Basal Cognition & Diverse Intelligence | Application | 5 | documented | 2021 | Biswas, Manicka, Hoel & Levin 2021, “Gene regulatory networks exhibit several kinds of memory: Quantification of memory in biological and random transcriptional networks” (iScience 24:102131, doi:10.1016/j.isci.2021.102131), measure memory in systems biology's gene-regulatory network models, citing Kauffman 1969, Wang et al. 2012 (“Boolean modeling in systems biology”, Phys. Biol.), Helikar et al. 2012 on the Cell Collective (BMC Syst. Biol.) and Tyson's group (2019; Crossref reference list); Levin's TAME (2022) cites Noble's “The aims of systems biology” and “Biophysics and systems biology” (Crossref reference list). Basal Cognition & Diverse Intelligence's fourth source, under the cap of seven (Wolfgang, 2026-10-20; `families-revisited.md`, A4). Strength (from a discipline, so no measurement): N 5, one research line's use of the models. |
| 210 | Process Philosophy → Dissipative Structures & Synergetics | Foundation | 5 | documented | 1984 | Prigogine & Stengers, *Order Out of Chaos* (1984; *La Nouvelle Alliance*, 1979), ch. III, section “Process and Reality: Whitehead” (pp. 93–96), on Whitehead's “philosophy of relation” and “of innovating becoming”, after a section on Bergson's duration; the conclusion (p. 310): “The direction which the microscopic theory of irreversibility takes gives a new content to the speculations of Whitehead and Heidegger”. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): Source a discipline, so no M. N 5: Order Out of Chaos gives Whitehead and Bergson a chapter section each and closes on irreversibility as a new content for Whitehead's speculation, and Prigogine named his 1980 book From Being to Becoming; a frame of the programme's self-understanding rather than a scientific input, and Stengers's later Penser avec Whitehead (2002) is her own turn. |
| 211 | Process Philosophy → General Systems Theory | Foundation | 4 | documented | 1949 | Bertalanffy's general system theory, first printed in 1949, grew from the organismic conception which, he writes in *General System Theory* (1968), he developed in the 1920s “with parallel developments in the Anglo-Saxon countries (Whitehead, Woodger, Coghill and others)” (p. 208), and “An atom, a crystal, or a molecule are organizations, as Whitehead never failed to emphasize” (p. 47); *Science and the Modern World* in the references. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): Source a discipline, so no M. N 4: Bertalanffy names Whitehead among the parallel developers of the organismic conception his systems theory grew from, and cites Science and the Modern World; a named affinity, not a transmitted method. |
| 212 | Process Philosophy → Actor-Network Theory | Foundation | 4 | documented | 2004 | Latour 2004, “Why Has Critique Run out of Steam? From Matters of Fact to Matters of Concern” (Crit. Inq. 30:225): “Of all the modern philosophers who tried to overcome matters of fact, Whitehead is the only one who … tried to get closer to them”, on the bifurcation of nature, citing Stengers's *Penser avec Whitehead* (2002); the Spinoza lectures of 2005 (*What Is the Style of Matters of Concern?*, 2008) continue it. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): Source a discipline, so no M. N 4: Latour's turn to Whitehead (2004, the 2005 Spinoza lectures) is documented and shaped his late work, but actor-network theory's founding core of the 1980s does not depend on it. |
| 213 | Process Philosophy → More-than-Human Anthropology | Foundation | 5 | documented | 2008 | Haraway 2008, *When Species Meet*, ch. 1: “I think this is what Alfred North Whitehead might have meant by a concrescence of prehensions”; Whitehead's propositions and Stengers's cosmopolitics, “in the idiom of Whitehead's philosophy”, in chs. 3 and 10. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): Source a discipline, so no M. N 5: Haraway reads companion species through Whitehead's prehension and concrescence and Stengers's Whitehead (When Species Meet, 2008; Staying with the Trouble, 2016), and Ingold's lines of becoming have the same root; a real but secondary input beside the ethnographic ones. |
| 214 | Process Philosophy → Assemblage Theory & New Materialism | Foundation | 8 | documented | 1997 | The line runs through Deleuze, counted in process philosophy (Wolfgang, 2026-10-20; Seibt's SEP entry, rev. 2022, names him in “French process thought” and “continental process philosophy”). DeLanda 1997, *A Thousand Years of Nonlinear History*, the programme's founding book, sketches “a renewed materialist philosophy of history in the tradition of Fernand Braudel, Gilles Deleuze, and Félix Guattari” (Zone Books' description, Princeton University Press's page); its hierarchies and meshworks are “strata and consistencies, to use DG's terms” (Protevi, “Deleuze, Guattari, and Emergence”, Paragraph 29(2), 2006, the author's draft). DeLanda 2002, *Intensive Science and Virtual Philosophy*, is “a reconstruction of his philosophy, using entirely different theoretical resources” (p. 2) and names its object “Deleuze's process ontology” (p. 3), “a universe of becoming without being”, since “Deleuze was greatly influenced by those philosophers (such as Henri Bergson) who were the harshest critics of the reversible and uncreative temporality of classical science” (p. 84); its multiplicity “makes its first appearance … in 1966 in Deleuze's book on Bergson” (ch. 1, n. 1). DeLanda 2006, *A New Philosophy of Society*: “A theory of assemblages … was created by the philosopher Gilles Deleuze”, and “I have elsewhere reconstructed the whole of Deleuzian ontology, including those parts that bear directly on assemblage theory” (pp. 3–4, n. 4 citing DeLanda 2002); DeLanda 2016, *Assemblage Theory*, opens on *agencement*, given “half a dozen different definitions by its creators, Gilles Deleuze and Félix Guattari” (Introduction). Braidotti, the other coiner of new materialism, wrote in 1991 that “the new materiality proposed by Deleuze” is “a point of no return for feminist theory” (quoted in Dolphijn & van der Tuin 2012, p. 20). Dated 1997, the target's start, since the founding book already stands in Deleuze's line; Deleuze's *Le Pli* (1988), ch. 6, “Qu'est-ce qu'un événement ?”, ties his ontology to Whitehead's event. Foundation: DeLanda reworks the ontology in analytic terms rather than taking it as it stands. Strength (source a discipline, so no M): N 8, central in the founding and lasting works, as Dynamical Systems → Resilience Thinking (110) is: the programme's ontology and its namesake concept are Deleuze's, rebuilt; not 9, because Barad's agential realism, the other pillar of new materialism, rests on Bohr (Dolphijn & van der Tuin 2012), and Bennett's thing-power on Latour's actants (126). |
| 215 | Phase Transitions & Critical Phenomena → Econophysics & Sociophysics | Foundation | 6 | documented | 1995 | Mantegna & Stanley 1995 (Nature 376:46) find the S&P 500's price changes scaling over three decades of time, and Stanley et al. 1996 (Physica A 224:302) read finance with the scaling and universality of critical phenomena; Stanley's *Introduction to Phase Transitions and Critical Phenomena* (1971) is in this programme's canon. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 4.8, reliable (founding window 1995-2004), inside the background's upper band; reverse 3.4. N 7: Mantegna & Stanley's scaling and Stanley et al. 1996 carry the scaling and universality of critical phenomena into finance, and Stanley's 1971 textbook is in the source's canon; but econophysics' literature, much of it multifractal and random-matrix analysis of markets, cites the critical-phenomena canon little. Blend 5.9, so 6. |
| 216 | Statistical Mechanics → Econophysics & Sociophysics | Foundation | 6 | documented | 1982 | Galam, Gefen & Shapir 1982, “Sociophysics: a new approach of sociological collective behaviour. I. Mean-behaviour description of a strike” (J. Math. Sociol. 9:1), a mean-field model of a social group; Drăgulescu & Yakovenko 2000, “Statistical mechanics of money” (Eur. Phys. J. B 17:723), the Boltzmann–Gibbs distribution for money. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): Source a discipline, so no M. N 6: sociophysics begins with Galam's mean-field model of a strike (1982), and the kinetic exchange models treat money as energy in a gas (Drăgulescu & Yakovenko 2000). |
| 217 | Chaos Theory → Econophysics & Sociophysics | Foundation | 5 | documented | 1995 | Mantegna & Stanley 1995 (Nature 376:46) start from Mandelbrot 1963, “The variation of certain speculative prices” (J. Business 36:394), and the stable Lévy distributions of prices; Lux & Marchesi 1999 (Nature 397:498) cite it too. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 4.7, partly reliable (71 % of citing works cite only The Fractal Geometry of Nature); reverse 1.9. N 5: Mandelbrot's stable distributions of prices (1963) are the founding paper's starting point. Blend 4.9, so 5. |
| 218 | Self-Organised Criticality → Econophysics & Sociophysics | Foundation | 4 | documented | 1995 | Mantegna & Stanley 1995 (Nature 376:46) cite Bak, Tang & Wiesenfeld 1987 and Olami, Feder & Christensen 1992; Bak, Paczuski & Shubik 1997, “Price variations in a stock market with many agents” (Physica A 246:430). Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 4.5, reliable; reverse 4.0. N 4: Mantegna & Stanley 1995 cite Bak, Tang & Wiesenfeld 1987, and Bak, Paczuski & Shubik 1997 model a market at criticality; a narrow dependence. Blend 4.25, so 4. |
| 219 | Complexity Economics → Econophysics & Sociophysics | Foundation | 6 | documented | 1997 | Challet & Zhang 1997 (Physica A 246:407) build the minority game from Arthur's El Farol problem, “Inductive reasoning and bounded rationality” (1994), the first of their three references; Lux & Marchesi 1999 (Nature 397:498) cite the SFI artificial stock market (Palmer, Arthur, Holland, LeBaron & Tayler 1994). Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 7.2, reliable (founding window 1995-2004, top work 2 %); reverse 5.3. N 5: the minority game is built on Arthur's El Farol problem, and the agent-based market models econophysics took up came from the SFI artificial stock market. Blend 6.1, so 6. |
| 220 | Network Science → Econophysics & Sociophysics | Application | 6 | documented | 2009 | Castellano, Fortunato & Loreto 2009, “Statistical physics of social dynamics” (Rev. Mod. Phys. 81:591), review opinion, cultural and language dynamics on small-world and scale-free networks. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 7.0, reliable (sustained window, top work 12 %); reverse 4.4. N 5: opinion and consensus models on small-world and scale-free networks are a large part of sociophysics (Castellano, Fortunato & Loreto 2009). Blend 6.0, so 6. |
| 221 | Autopoiesis & Enactivism → Embodied & Extended Cognition | Synthesis | 7 | documented | 2010 | Menary 2010, “Introduction to the special issue on 4E cognition” (Phenomenol. Cogn. Sci. 9:459): the enactive strand joins the embodied, embedded and extended under one name; Clark & Chalmers 1998 cite Varela, Thompson & Rosch 1991. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 7.3, reliable (top work 39 %), reverse 6.9, equal within the two-point rule. N 7: the enactive strand is one of the four Es (Menary 2010) and The Embodied Mind is cited by Clark & Chalmers 1998. Blend 7.15, so 7. |
| 222 | Cognitive Science → Embodied & Extended Cognition | Critique | 7 | documented | 1991 | Brooks 1991, “Intelligence without representation” (Artif. Intell. 47:139), against the central representations of AI; Hutchins 1995, *Cognition in the Wild*, against cognition as computation inside the individual. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): A critique, so N alone: the extended, distributed and behaviour-based camps define themselves against cognition as computation over central representations (Brooks 1991; Hutchins 1995; Clark & Chalmers 1998). |
| 223 | Dynamic Systems Approach to Development → Embodied & Extended Cognition | Foundation | 6 | documented | 1998 | Clark & Chalmers 1998, “The Extended Mind” (Analysis 58:7), cite Thelen & Smith 1994, *A Dynamic Systems Approach to the Development of Cognition and Action*, and van Gelder 1995, “What might cognition be, if not computation?”. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 6.1, reliable (top work 41 %); reverse 5.8. N 6: Clark & Chalmers 1998 cite Thelen & Smith 1994 and van Gelder 1995. Blend 6.05, so 6. |
| 224 | Artificial Life → Embodied & Extended Cognition | Foundation | 4 | documented | 1999 | Pfeifer & Scheier 1999, *Understanding Intelligence* (MIT Press; doi:10.7551/mitpress/6979.001.0001), embodied cognitive science built on behaviour-based robots and artificial agents, “also known as … ‘new AI’”; Brooks 1991 among them. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 3.6, reliable and inside the background; reverse 4.4. N 5: Pfeifer & Scheier 1999 build embodied cognitive science on behaviour-based robots and artificial agents. Blend 4.3, so 4: a narrow dependence, drawn as the minor influence it is. |
| 225 | Embodied & Extended Cognition → Predictive Processing | Foundation | 6 | documented | 2013 | Clark 2013, “Whatever next? Predictive brains, situated agents, and the future of cognitive science” (Behav. Brain Sci. 36:181), brings the situated and extended mind of Clark & Chalmers 1998 into predictive processing. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 5.9, reliable; reverse 4.9. N 6: Clark 2013 brings the situated and extended mind into predictive processing. Blend 5.95, so 6. |
| 226 | Population Genetics → Cultural Evolution | Foundation | 8 | documented | 1981 | Cavalli-Sforza & Feldman 1981, *Cultural Transmission and Evolution*, model culture “similar to how population geneticists have created models of genetic evolution” (the Cultural Evolution Society's history); Mesoudi, Whiten & Laland 2006 cite Fisher 1930, Crow & Kimura 1970 and Hartl & Clark. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): Source a discipline, so no M. N 8: the founding books model cultural transmission as population geneticists model genes (the Cultural Evolution Society's history), and Mesoudi, Whiten & Laland 2006 cite Fisher 1930, Crow & Kimura 1970 and Hartl & Clark. |
| 227 | Evolutionary Game Theory → Cultural Evolution | Application | 6 | documented | 1992 | Boyd & Richerson 1992, “Punishment allows the evolution of cooperation (or anything else) in sizable groups” (Ethol. Sociobiol. 13:171), cite Axelrod & Hamilton 1981, Axelrod 1984 and the evolutionarily stable strategies of the repeated prisoner's dilemma. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 5.5, reliable (top work 28 %); reverse 4.1. N 6: Boyd & Richerson 1992 build on Axelrod & Hamilton and evolutionarily stable strategies; the cooperation models of cultural group selection are game-theoretic. Blend 5.75, so 6. |
| 228 | Population Ecology → Cultural Evolution | Application | 5 | documented | 2003 | Turchin 2003, *Historical Dynamics: Why States Rise and Fall* (Princeton Studies in Complexity), models the interaction of population dynamics and sociopolitical instability, after his *Complex Population Dynamics* (2003). Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): Source a discipline, so no M. N 5: Turchin's cliodynamics applies the population dynamics of his Complex Population Dynamics to history, a strand of the programme. |
| 229 | Agent-Based Modelling → Cultural Evolution | Application | 4 | documented | 2000 | Kohler & Gumerman (eds) 2000, *Dynamics in Human and Primate Societies: Agent-Based Modeling of Social and Spatial Processes* (SFI series), cited by Mesoudi, Whiten & Laland 2006. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 3.9, reliable and inside the background; reverse 3.3. N 4: agent-based simulation of social and spatial processes (Kohler & Gumerman 2000), cited by Mesoudi et al. 2006. Kept at 4. |
| 230 | Cultural Evolution → Extended Evolutionary Synthesis | Foundation | 7 | documented | 2000 | Laland, Odling-Smee & Feldman 2000, “Niche construction, biological evolution, and cultural change” (Behav. Brain Sci. 23:131), from gene–culture coevolution models to niche construction; Laland et al. 2015 (Proc. R. Soc. B 282:20151019) cite Cavalli-Sforza & Feldman 1981, Boyd & Richerson 1985 and models of cultural niche construction. Strength (phase 3, `WORK/importance/strength/judgements/part-6.json`): M 8.4, reliable (founding window 2007-2016, top work 4 %); reverse 6.3, under the two-point rule. N 6: niche construction came from gene-culture models (Laland, Odling-Smee & Feldman 2000), and Laland et al. 2015 cite Cavalli-Sforza & Feldman 1981, Boyd & Richerson 1985 and cultural niche construction. Blend 7.2, so 7. |
| 231 | Network Science → Network Approach to Psychopathology | Foundation | 7 | documented | 2010 | Cramer, Waldorp, van der Maas & Borsboom 2010, “Comorbidity: A network perspective” (Behav. Brain Sci. 33:137), explain comorbidity by direct relations between the symptoms of several disorders, citing Watts & Strogatz 1998, Barabási & Albert 1999, Albert & Barabási 2002 and Boccaletti et al. 2006; Borsboom, Cramer, Schmittmann, Epskamp & Waldorp 2011, “The Small World of Psychopathology” (PLoS ONE 6:e27407), find that the connections between the symptoms of DSM-IV conform “to a small world structure”. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 6.2, reliable (founding window 2010-2019, 45 of 667 target works cite the source's canon; top work 26 %), reverse 2.8. N 7: Cramer et al. 2010 build comorbidity on network structure, citing Watts & Strogatz 1998 and Barabási & Albert 1999, and Borsboom et al. 2011 measure the small-world structure of DSM-IV; the programme's statistics are graphical models rather than network science's, which tempers the dependence. Blend 6.6, so 7. |
| 232 | Resilience Thinking → Network Approach to Psychopathology | Application | 4 | documented | 2013 | van de Leemput et al., “Critical slowing down as early warning for the onset and termination of depression”, published online on 9 December 2013 (PNAS 111:87, 2014), with Scheffer, find the indicators of critical slowing down in the self-recorded emotions of healthy people and patients before a shift into or out of depression, citing Scheffer et al. 2009 and Scheffer's *Critical Transitions in Nature and Society* (2009); Cramer et al. 2016, “Major Depression as a Complex Dynamic System” (PLoS ONE 11:e0167490), also with Scheffer, name tipping points “preceded by early warning signals, most notably critical slowing down”. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 2.6, reliable (founding window 2013-2022, 9 of 1 757 target works; top work 8 %) and inside the background; reverse 1.8. N 6: critical slowing down and alternative stable states come from Scheffer's work (van de Leemput et al. 2014, with Scheffer; Cramer et al. 2016), and Borsboom 2017 defines disorders as alternative stable states; but the bulk of the programme, cross-sectional symptom networks, does not cite it. Blend 4.3, so 4. |
| 233 | Statistical Mechanics → Network Approach to Psychopathology | Application | 5 | documented | 2014 | van Borkulo, Borsboom, Epskamp, Blanken, Boschloo, Schoevers & Waldorp 2014, “A new method for constructing networks from binary data” (Sci. Rep. 4:5918), estimate symptom networks with an approach “based on Ising models as used in physics”, citing Ising 1925; Cramer et al. 2016 (PLoS ONE 11:e0167490) fit their model of depression with it. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): From a discipline, N alone. The Ising model, “as used in physics”, is the model behind the programme's estimation of networks from binary symptom data (van Borkulo et al. 2014, IsingFit) and its link to item response theory; a method taken largely as it is. N 5. |
| 234 | Catastrophe Theory → Network Approach to Psychopathology | Application | 4 | documented | 2016 | Cramer, van Borkulo, Giltay, van der Maas, Kendler, Scheffer & Borsboom 2016, “Major Depression as a Complex Dynamic System” (PLoS ONE 11:e0167490), read their simulated symptom networks “within the context of the cusp catastrophe model”, stress the normal and connectivity the splitting variable, citing Zeeman 1977 and Gilmore 1981; Borsboom 2017, “A network theory of mental disorders” (World Psychiatry 16:5), calls hysteresis “a hallmark of phase transitions”, citing van der Maas & Molenaar 1992, “Stagewise cognitive development: an application of catastrophe theory” (Psychol. Rev. 99:395). Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 1.8, reliable (founding window 2016-2024, 7 of 3 107 target works) and inside the background; reverse 2.2, 0.4 above, under the two-point rule. N 4: the cusp in Cramer et al. 2016 and hysteresis, which Borsboom 2017 takes from van der Maas & Molenaar 1992, a narrow line through van der Maas. Blend 2.9; kept at the map's floor of 4 for the documented application (Wolfgang, 2026-10-21). |
| 235 | Chaos Theory → Dynamical Disease & Physiological Complexity | Foundation | 8 | documented | 1977 | Mackey & Glass 1977, “Oscillation and Chaos in Physiological Control Systems” (Science 197:287), find limit cycles and “apparently aperiodic or ‘chaotic’ solutions” in delay equations for respiration and blood-cell production, citing Li & Yorke 1975 and May 1974 and 1976; Lipsitz & Goldberger 1992 (JAMA 267:1806) propose “measures of complexity based on chaos theory and the related geometric concept of fractals” for ageing. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 7.9, partly reliable (founding window 1977-1994 before 1980, 20 of 117 target works; top work 31 %), reverse 4.6. N 8: Mackey & Glass 1977 found chaos in physiological control models, citing Li & Yorke and May, and the programme's measures of complexity and fractality come from chaos theory (Lipsitz & Goldberger 1992). Three quarters narrative: 8. |
| 236 | Dynamical Systems → Dynamical Disease & Physiological Complexity | Foundation | 7 | documented | 1977 | Mackey & Glass 1977 (Science 197:287) study “first-order nonlinear differential-delay equations describing physiological control systems”, citing Hayes 1950, “Roots of the transcendental equation associated with a certain difference-differential equation”; Glass & Mackey 1979, “Pathological conditions resulting from instabilities in physiological control systems” (Ann. N.Y. Acad. Sci. 316:214), and Guevara, Glass & Shrier 1981, “Phase locking, period-doubling bifurcations, and irregular dynamics in periodically stimulated cardiac cells” (Science 214:1350); Glass 2015, “Dynamical disease: Challenges for nonlinear dynamics and medicine” (Chaos 25:097603), describes its models as analysed through “the stability and bifurcations of attractors”. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): From a discipline, N alone. A dynamical disease is defined by a change in the qualitative dynamics of a control system: delay equations, limit cycles and bifurcations (Mackey & Glass 1977; Glass & Mackey 1979; Guevara, Glass & Shrier 1981; Glass 2015 on “the stability and bifurcations of attractors”). N 7. |
| 237 | Statistical Mechanics → Dynamical Disease & Physiological Complexity | Application | 6 | documented | 1993 | Peng, Mietus, Hausdorff, Havlin, Stanley & Goldberger 1993, “Long-range anticorrelations and non-Gaussian behavior of the heartbeat” (Phys. Rev. Lett. 70:1343), find “scale-invariant, long-range anticorrelations” in heartbeat intervals; Stanley, Amaral, Goldberger, Havlin, Ivanov & Peng 1999, “Statistical physics and physiology: monofractal and multifractal approaches” (Physica A 270:309); Goldberger et al. 2002 (PNAS 99:2466): “Scaling techniques adapted from statistical physics reveal the presence of long-range, power-law correlations”. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): From a discipline, N alone. Stanley's group brought the scaling methods of statistical physics to heartbeat, gait and other signals (Peng et al. 1993 and 1995, detrended fluctuation analysis; Stanley et al. 1999; Goldberger et al. 2002), the programme's main measuring tools after 1993. N 6. |
| 238 | Network Science → Dynamical Disease & Physiological Complexity | Application | 4 | documented | 2012 | Bashan, Bartsch, Kantelhardt, Havlin & Ivanov 2012, “Network physiology reveals relations between network topology and physiological function” (Nat. Commun. 3:702), build networks of interacting organ systems across the stages of sleep, citing Albert & Barabási 2002, Newman 2003 and Boccaletti et al. 2006. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 3.0, reliable (founding window 2012-2021, 25 of 3 911 target works; top work 30 %) and inside the background; reverse 2.1. N 5: network physiology (Bashan et al. 2012; Ivanov 2021) is the programme's latest form and is built on network science, but a small part of its literature. Blend 4.0, so 4. |
| 239 | Resilience Thinking → Dynamical Disease & Physiological Complexity | Application | 4 | documented | 2013 | Scheffer, van den Berg & Ferrari 2013, “Migraine Strikes as Neuronal Excitability Reaches a Tipping Point” (PLoS ONE 8:e72514), read the onset of migraine as a critical transition, beside “a large literature starting in the 1970’s linking mathematics of dynamical systems to diseases”; Olde Rikkert et al. 2016, “Slowing Down of Recovery as Generic Risk Marker for Acute Severity Transitions in Chronic Diseases” (Crit. Care Med. 44:601), with Glass, Scheffer, Dakos and van Nes, propose critical slowing down as a warning of attacks in asthma, arrhythmia, migraine, epilepsy and depression. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 1.4, partly reliable (founding window 2013-2022 on fewer than 5 citing works) and inside the background; reverse 1.0. N 4: critical slowing down taken to migraine (Scheffer, van den Berg & Ferrari 2013) and to attacks in chronic disease with Glass (Olde Rikkert et al. 2016), a recent and small line. Three quarters narrative 3.4; kept at the map's floor of 4 for the documented application (Wolfgang, 2026-10-21). |
| 240 | Actor-Network Theory → Sustainability Transitions | Foundation | 5 | documented | 2002 | Geels 2002, “Technological transitions as evolutionary reconfiguration processes: a multi-level perspective and a case-study” (Res. Policy 31:1257), cites Latour 1991, “Technology is society made durable”, Law & Callon 1992 on the life and death of an aircraft and Callon (ed.) 1998, *The Laws of the Market*; Geels 2020, “Micro-foundations of the multi-level perspective on socio-technical transitions” (Technol. Forecast. Soc. Change 152:119894), section 2.1: “The MLP accommodates several core notions of SCOT, and the field of Science and Technology Studies (STS) more broadly”, with Callon's technology as “society in the making” and Latour's “society made durable”. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 5.6, reliable (founding window 2002-2011, 26 of 513 target works; top work 19 %), reverse 2.8. N 5: the multi-level perspective takes socio-technical configurations as heterogeneous networks from science and technology studies, Callon's and Latour's among them (Geels 2002; Geels 2020, section 2.1), beside evolutionary economics, which is its larger root. Blend 5.3, so 5. |
| 241 | Complex Adaptive Systems → Sustainability Transitions | Foundation | 5 | documented | 2005 | van der Brugge & van Raak 2007, “Facing the adaptive management challenge: insights from transition management” (Ecol. Soc. 12(2):33): “Both AM and TM have roots in complex adaptive systems theory (see Folke (2006) for AM, van der Brugge (2005) for TM)”, van der Brugge's “Complexity theory and societal transitions” at the conference of the European Society for Ecological Economics, Lisbon, 2005; Rotmans & Loorbach 2009, “Complexity and Transition Management” (J. Ind. Ecol. 13:184), cite Holland's *Hidden Order* (1995), and Loorbach 2010 (Governance 23:161) Holland and Gell-Mann. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 3.7, reliable (founding window 2005-2014, 13 of 1 008 target works; top work 4 %), reverse 3.2. N 6: transition management calls itself complexity-based and has its roots in complex adaptive systems theory (van der Brugge & van Raak 2007; Rotmans & Loorbach 2009; Loorbach 2010), but the multi-level perspective and innovation-system halves do not draw on it. Blend 4.9, so 5. |
| 242 | Resilience Thinking → Sustainability Transitions | Foundation | 4 | documented | 2007 | Kemp, Loorbach & Rotmans 2007, “Transition management as a model for managing processes of co-evolution towards sustainable development” (Int. J. Sustain. Dev. World Ecol. 14:78), cite Gunderson & Holling (eds) 2002, *Panarchy*; van der Brugge & van Raak 2007 (Ecol. Soc. 12(2):33) set transition management beside adaptive management and the multi-level framework beside panarchy, “the interaction of adaptive cycles at various scale levels (Gunderson and Holling 2002)”. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 4.3, reliable (founding window 2007-2016, 30 of 1 463 target works; top work 7 %), reverse 3.7. N 4: transition management sets itself beside adaptive management and panarchy (van der Brugge & van Raak 2007; Kemp, Loorbach & Rotmans 2007), a parallel more than a foundation. Blend 4.2, so 4. |
| 243 | Agent-Based Modelling → Sustainability Transitions | Application | 4 | documented | 2008 | Bergman, Haxeltine, Whitmarsh, Köhler, Schilperoord & Rotmans 2008, “Modelling Socio-Technical Transition Patterns and Pathways” (J. Artif. Soc. Soc. Simul. 11(3):7), simulate Geels and Schot's transition pathways with a model that “combines agent-based modelling techniques and system dynamics”. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 2.9, reliable (founding window 2008-2017, 12 of 1 800 target works; top work 29 %) and inside the background; reverse 1.9. N 4: agent-based models of transition pathways (Bergman et al. 2008) are a small modelling strand of the field. Blend 3.5; kept at the map's floor of 4 for the documented application (Wolfgang, 2026-10-21). |
| 244 | Sustainability Transitions → Planetary Boundaries & Tipping Points | Foundation | 4 | documented | 2018 | Tàbara, Frantzeskaki, Hölscher, Pedde, Kok, Lamperti, Christensen, Jäger & Berry 2018, “Positive tipping points in a rapidly warming world” (Curr. Opin. Environ. Sustain. 31:120), with Frantzeskaki and Hölscher of the Dutch Research Institute for Transitions, cite Loorbach et al. 2016 and Rosenbloom 2017; Lenton et al. 2022, “Operationalising positive tipping points towards global sustainability” (Glob. Sustain. 5:e1), on the evidence of past socio-technical transitions: “That is the foundation of ‘Transitions Management’ theory (Rotmans, Kemp, & van Asselt, 2001) and the associated ‘Multi-Level Perspective’ (Geels, 2002)”. Strength (phase 4, `WORK/importance/strength/judgements/part-7.json`): M 3.7, reliable (sustained window, 35 of 3 011 target works; top work 19 %), reverse 5.0, 1.3 above, under the two-point rule and flagged. N 5: the positive tipping points rest on transitions research (Tàbara et al. 2018 with the Dutch Research Institute for Transitions; Lenton et al. 2022 name transition management and the multi-level perspective as their foundation for socio-technical change), a recent and growing line. Blend 4.4, so 4. |

**Open.** Not yet confirmed at the source: Holland 1962's text (161); Meadows's teaching
before 1980 (4); whether Lyon 2004 already carries the biogenic approach (97, which would move to 2004);
Buckley 1967's pages vii and 47, read only as quoted on Wikiquote (206)
(`src/data/CONTENT-DRAFT.md`).

**Year.** `year` on each relationship is the year the source's ideas took hold in the
target: the earliest documented transmission (paper, book, talk, course, workshop or
institution) through which the influence entered, not the peak of the influence. Talks and
events count from the day they were given, and a paper that appeared online before its print
issue counts from the online date. It lies no earlier than the
source's start and no later than the target's end, which the schema enforces. It may precede
the target's start, where the transmission came before the target's programme began
(Hutchinson's “Circular causal systems in ecology”, given in 1946, seven years before systems
ecology, 88). It may lie after the source's end, since a
closed programme is still cited (77, 95, 119). `year_note` carries the work or event and its
citation, as the reading panel shows it. Fifty-three years equal the target's
start, thirty-one precede it (11, 29, 38, 45, 50, 51, 57, 60, 62, 88, 89, 94, 97, 103, 104,
116, 127, 128, 159, 160, 161, 162, 165, 169, 180, 194, 196, 197, 208, 216, 230) and 118 lie later.

**Not drawn.** Graded weak and excluded: Statistical Mechanics → FEP, Cellular Automata → SOC, Complex Adaptive Systems →
Complexity Economics, Chaos Theory → Network Science, Neural Networks → Predictive Processing,
Control Theory → Bayesian Brain, Autopoiesis → Predictive Processing (drawn to FEP instead,
id 83), Information Theory → Gaia (Shannon & Weaver cited in passing in 1974), and any edge
for Tsing's nonscalability (section 3). Left out as resting on a single or unverifiable citation (the connection audit): Gaia →
Planetary Boundaries (Rockström et al. 2009 cite Lovelock 1979 once, and 41 → 42 → 43
carries it), Symbiogenesis → Basal Cognition & Diverse Intelligence (Lyon 2006 cites Margulis 2001 once),
Dissipative Structures & Synergetics → Actor-Network Theory (a personal debt to Stengers), Dissipative Structures & Synergetics →
More-than-Human Anthropology (one endnote in Tsing 2015: ch. 11, n. 13, p. 305, where she evokes Prigogine and Stengers's “new alliance” and writes “The gauntlet they lay down inspires my efforts”), and General Systems Theory → Systems Ecology (Wolfgang, 2026-10-15), since
no text of E. P. Odum 1964 or the early editions of *Fundamentals of Ecology* could be read to
confirm that Odum cites Bertalanffy; only the fifth edition (Odum & Barrett 2005) credits him.
Documented at strength 4 or less and left
out to hold the density: Systems Ecology → Gaia (Lenton 1998 cites Patten & Odum 1981), Gaia → Artificial
Life (Downing & Zvirinsky 1999, Artif. Life 5:291), Cellular Automata → Gaia (von Bloh et al.
1997), Cybernetics → ANT (Latour 2017 on the vaguely cybernetic Earth system), Phase
Transitions → Resilience (Scheffer et al. 2009 cite Solé et al. 1996; carried by 110),
Self-Organised
Criticality → Complex Thought & Critical Complexity (Cilliers 1998, ch. 6), Social Systems Theory →
Complex Thought & Critical Complexity (Cilliers 1998 opens with Luhmann), Dissipative Structures & Synergetics →
Cynefin (Kurtz & Snowden 2003 cite Nicolis & Prigogine 1989), Catastrophe Theory → Cynefin
(Boisot brought in Thom's fold between the simple and chaotic domains, c. 2006: Snowden,
Origins of Cynefin, part 2, 2010), Complexity Science → Cynefin (Kurtz & Snowden 2003 cite
Holland, Kauffman and Lewin; carried by 147), Complexity Science →
Complexity & Organisation (Stacey 1995 cites Kauffman), Network Science → Complexity
Sociology (Urry 2005 cites Watts and Barabási), Chaos Theory → More-than-Human Anthropology
(Strathern 1991 takes Mandelbrot's Cantor dust as the image of the fractal person). Left out in
phase 4 (`WORK/landscape/phase4.md`): Dynamic Systems Approach to Development → Network Approach to
Psychopathology (Borsboom 2008 cites Smith & Thelen once; the mutualism model's dynamics come from
ecology and van Geert, outside the source), Dynamical Disease & Physiological Complexity → Resilience
Thinking (Scheffer et al. 2009 cite seizure prediction among their examples; Resilience Thinking already
has seven sources), Information Theory → Dynamical Disease (approximate entropy rests on the
Kolmogorov–Sinai entropy of dynamical systems, not on Shannon), and Systems Thinking and Complexity
Science → Sustainability Transitions (single citations in Loorbach 2010 and Rotmans & Loorbach 2009,
whose context was not read). Documented
but undrawable: FEP → Predictive Processing (reverse of 82) and FEP → Bayesian Brain via the
Helmholtz machine (reverse of 27), both recorded in section 3; Resilience → Commons (reverse
of 151, Anderies, Janssen & Ostrom 2004); Gaia's critique of Earth System Science (Lenton,
Dutreuil & Latour 2020, Anthropocene Rev. 7:248; reverse of 102); Cynefin → Complexity &
Organisation (ODI 2008 and Snowden's 2026 Stacey Unresolved; reverse of 144).

## 6. Works, events and people

`src/data/works.json` holds 252 landmark works and events (149 papers, 84 books, 17 events,
2 pieces of software: Swarm and NetLogo), two to five per paradigm and six on Dynamical
Systems, which carries Chaos Theory's precursors: the founding work or
event, the one that set the peak, and one or two more, preferring works named in an
influence's `year_note` and works that shaped other paradigms. They are chosen for the reader: the
measured canon is its own list (`WORK/importance/composite/README.md`, “The canon”), so a work shown or
dropped here moves no measurement. A fourth enters only where a
key proponent of the first ranks, or the peak itself, would otherwise have no work, or where
the field's most decisive work was missing (Levin 2022 for Basal Cognition & Diverse Intelligence, Hopfield 1982
and Rumelhart, Hinton & Williams 1986 for Neural Networks, Meadows 2008
for Systems Thinking). Each is anchored on the
paradigm it is most associated with and lists in `touches` the other paradigms it
demonstrably shaped while both existed, so the map draws each link as a vertical line; a
link to a paradigm that began later went through another paradigm and is not listed. An
event reaches any paradigm its span overlaps. The map labels a paper or book by its
authors' surnames and year, an event by its host and name (`short`), and software by its name.

`src/data/people.json` holds 630 people with 856 affiliations: 171 people belong to two or more
paradigms (128 to two, 36 to three, 4 to four, May to five, and Farmer and von Neumann to six). Both
files were drafted by one research pass per category and the affiliations checked person by person;
the works of the extension, of the second tier and of phase 4 were each checked at Crossref, a publisher or
the record of a review (`WORK/landscape/phase2a.md`, `WORK/landscape/phase3.md`, `WORK/landscape/phase4.md`). Both are drafts (`src/data/CONTENT-DRAFT.md`).

- Every work and every affiliation carries a one-line `note` with its source; the notes are
  the record, so they are not repeated here.
- A work's year lies inside its anchor's lifetime, which the schema enforces. Canonical texts
  that predate a paradigm's start (Weaver 1948 and Simon 1962 for complexity science, McCulloch &
  Pitts 1943 for neural networks) appear through their authors as people, not as works; Holland
  1975 is a work of Evolutionary Computation & Swarm Intelligence, the discipline it founded. A programme's precursors that the record keeps as
  works are anchored on the paradigm they were written in, with the programme named in the
  note: Ising 1925 on Statistical Mechanics (Phase Transitions), von Neumann's Hixon lecture of 1948 on Cybernetics (Cellular
  Automata), Cartwright & Littlewood 1945, Lorenz 1963, Smale 1967 and Ruelle & Takens 1971 on
  Dynamical Systems (Chaos Theory), and May 1974 on Population Ecology (Chaos Theory). Kitano 2002 (work 229) stays on
  Systems Biology and touches Network Science, whose canon a tenth of its citers also cite (Barabási & Albert above all;
  `WORK/landscape/boundaries-oa/README.md`; Wolfgang, 2026-11-01). Three other works whose citers lean to another category
  stay where they are, because each predates the programme they lean to: Reynolds 1987 (Collective Behaviour, from 1995),
  May 1974 (Chaos Theory, from 1975) and Huxley 1942 (the extended evolutionary synthesis, from 2007). A work lies within its anchor's years,
  which the schema enforces; the river draws a programme's canon works older than its start, and the few judged
  precursors it cites, as ancestors, marks on a thread before its band (`ancestors` in `src/data/importance.json`).
- **The second tier's works, five each** (Wolfgang, 2026-10-21: the most cited and the most typical of the
  programme as a whole). Citations are OpenAlex's counts for each work's primary record, as cached in
  `WORK/importance/biblio/canon.json`.
  - Econophysics & Sociophysics, the five most cited of seven: Mantegna & Stanley 1995 (1 752; the founding
    paper and the start), Challet & Zhang 1997 (924; the minority game, built on Arthur's El Farol problem,
    edge 219), Laloux, Cizeau, Bouchaud & Potters 1999 (1 243; random-matrix theory of correlations), Mantegna &
    Stanley's *An Introduction to Econophysics* (1999, 2 342; the first textbook) and Castellano, Fortunato &
    Loreto 2009 (4 107; the sociophysics side). Dropped: Stanley et al. 1996 (234; the name in print) and
    Gallegati, Keen, Lux & Ormerod 2006 (221; economists' critique).
  - Embodied & Extended Cognition: Brooks 1991 (4 849; the start, embodiment in behaviour-based robotics,
    edge 222), Hutchins 1995 (10 764; distributed cognition), Clark & Chalmers 1998 (5 482; the extended mind),
    Barsalou 1999 (6 868; grounded cognition) and Wilson 2002 (4 764; the six views of embodied cognition, in
    psychology, where most of its literature lies, at the peak's start). Dropped: Menary 2010 (339) and *The
    Oxford Handbook of 4E Cognition* (2018, 1 359), which name the union of the strands rather than add one.
    *The Embodied Mind* (Varela, Thompson & Rosch 1991) stays under Autopoiesis & Enactivism and touches this
    programme, which Clark & Chalmers 1998 cite it for, so the enactive side of embodiment is in its panel under
    “Also shaped by”.
  - Cultural Evolution: Cavalli-Sforza & Feldman 1981 (2 059; the start, the formal transmission models, edge
    226), Boyd & Richerson 1985 (7 034; dual inheritance and transmission biases), Boyd & Richerson 1992 (1 480;
    cultural group selection as an account of cooperation, edge 227, touching Evolutionary Game Theory), Turchin
    2003 (366; cliodynamics) and Mesoudi, Whiten & Laland 2006 (865; the unified science, inside the peak). The
    fifth is the most cited of the rest. Dropped: Gray & Atkinson 2003 (1 100; cultural phylogenetics), Henrich
    2004 (1 070; cumulative culture and population size) and the Cultural Evolution Society's founding (2016).
- **Phase 4's works, five each**, chosen as the second tier's were (founding work, the peak, the works the
  influences name):
  - Network Approach to Psychopathology: Borsboom 2008 (the start), Cramer, Waldorp, van der Maas & Borsboom
    2010 (comorbidity, edge 231), van de Leemput et al. 2014 (critical slowing down in depression, with
    Scheffer, edge 232), Borsboom 2017 (the network theory of mental disorders, inside the peak) and Epskamp,
    Borsboom & Fried 2018 (network psychometrics' accuracy tutorial).
  - Dynamical Disease & Physiological Complexity: Mackey & Glass 1977 (the start, edges 235 and 236), Glass &
    Mackey's *From Clocks to Chaos* (1988), Lipsitz & Goldberger 1992 (loss of complexity with ageing, the
    peak's start), Goldberger et al. 2002 (fractal dynamics in physiology, edge 237) and Bashan et al. 2012
    (network physiology, edge 238).
  - Sustainability Transitions: Geels 2002 (the start and the multi-level perspective, edge 240), the
    Sustainability Transitions Research Network's inauguration (2009), Loorbach 2010 (transition management,
    touching Complex Adaptive Systems, edge 241), the first issue of *Environmental Innovation and Societal
    Transitions* (2011) and Markard, Raven & Truffer 2012 (the field's four frameworks).
  - People: 28 new, with Scheffer affiliated also to the Network Approach and Stanley also to Dynamical
    Disease; the key proponents are named in section 4.
  - The descriptions and the influences' `year_note`s still name the second tier's dropped works. No affiliation rests on a
    work being shown, since the data link no person to a work and each note documents the person's own work in
    the programme, so every person stays. Newen, Menary, Gray and Atkinson are cited by a dropped work alone, and
    Ormerod by the critique, which he co-wrote.
- `key: true` with a `rank` marks the key proponents the panel lists; the others fold away
  behind a count. Rumelhart is key in Neural Networks, Kelso in the Dynamic Systems Approach;
  Glanville is not key in Second-order Cybernetics, nor Hartley, a 1928 precursor, in
  Information Theory. Luhmann ranks first in Social Systems Theory, Barad and Bennett above
  Braidotti in Assemblage Theory, Greenhalgh and Uhl-Bien above Zimmerman in Complexity &
  Organisation, and Deleuze third in Process Philosophy, after Whitehead and Bergson.
- Key status in the 51 measured paradigms follows the citation rule (`WORK/people/rulings.py`): the key people
  are the affiliated people with the most citations in the paradigm's literature, as many as it has, in that
  order as `rank`. A key person outside the rule's top k and a person inside it who is not key each carry a
  `key_note`, and no one else does; `tests/key-status.test.ts` holds this. 162 departures: 66 keys kept because
  the description names them for a contribution (named editorially for specific contributions relevant to the
  shape of the field; the verdicts are in `WORK/people/named.json`), 12 kept for the notes' reasons (no work of
  theirs uses the paradigm's words, or the affiliation's note gives a founding or organising part), 2 kept and 2
  left out by editorial judgement (Baecker over Teubner in Social Systems Theory, Schellnhuber over Folke in
  Planetary Boundaries & Tipping Points; Wolfgang, 2026-12-09), 1 who takes a place a precursor's note left, 76
  left out to hold the count and 3 left out as a precursor or a critic. The people who were key before and stay key
  keep their relative order by their judged rank, and those made key follow them in the rule's order (Wolfgang,
  2026-12-09). The 56 cases that were open are
  ruled in `WORK/people/my-rulings.json`; the 82 key flags of the 15 unmeasured disciplines stay as judged.
- People who worked before a paradigm began (Bogdanov, Hartley, Schelling, McCulloch and Pitts,
  Mereschkowski, and Deleuze and Guattari in Assemblage Theory) are listed as non-key
  affiliations, as sources.
- A person's affiliation is only recorded where the note names their work or role in that
  paradigm; a person counted in several categories is merged by name. An affiliation means the
  person worked in the programme; a borrowing is an influence. So Luhmann is affiliated with Social
  Systems Theory and Second-order Cybernetics, whose constructivist epistemology he wrote within,
  but not with Autopoiesis & Enactivism: his reception of autopoiesis is influence 58, and
  Maturana rejected it (Wolfgang, 2026-10-20).

The Ideas lists (`key_concepts`) hold 428 ideas, five to eight per paradigm in order of
centrality, and 390 of them link to Wikipedia (`src/data/wikipedia.json`). A link goes to an
article or section that covers the idea as the paradigm means it. A section of a person's or a
book's article counts where it discusses the idea by name; a generic Work or Career section
counts only where it sets the idea out at length and nothing else covers it (Stacey's for
complex responsive processes, Kohn's for semiosis beyond the human). An idea without such an
article was trimmed, merged or replaced by a more central one, unless it is central and nothing
covers it. The 38 unlinked ideas are of that kind: tags and aggregation (9); expected free energy and Bayesian mechanics
(12); basal cognition, the multi-scale competency architecture and the cognitive light cone
(39); autopoietic Gaia (41); the one-level standpoint, ANT's answer to complexity (45);
patchiness and nonscalability (46); intensive processes and virtual attractors, and vibrant
matter and distributive agency (47); general versus restricted complexity, critical complexity
and context-sensitive constraints (48); complex realism and case-based complexity (49);
simple, complicated and complex problems, and complexity leadership theory (50); distributed
ethnography and anthro-complexity (51); stability and complexity (54); inclusive inheritance (61);
code duality (62); urban cellular automata and self-organising cities (64); long-range order in
flocks (65); the artificial stock market (33); opinion dynamics (66); cultural phylogenetics (68); the creative
advance into novelty and the bifurcation of nature (69); symptom networks, bridge symptoms, disorders as
alternative stable states and network psychometrics (70); dynamical disease and the loss of complexity with
ageing (71); strategic niche management (72). Traps that look like links: Biosemiotics (not Kohn's),
Complex adaptive leadership (Obolensky's, not Uhl-Bien's), Microbial intelligence (not basal
cognition), Critical realism (without complexity), Luís Bettencourt (a musician; the scientist is
Luís M. A. Bettencourt), Sui Huang (a badminton player), Thomas Lux (a poet), Margaret Wilson (a politician),
Daniel Nicholson (a footballer), Robert Boyd (a disambiguation page; the anthropologist's article is Robert Boyd
(anthropologist)), Sociophysics (a redirect to Pentland's social physics), Kevin Laland (under his present name, Kevin
Lala).

## 7. Sources consulted

Wikipedia: Operations research · Systems ecology · Howard T. Odum · Eugene Odum · Ilya
Prigogine · Hermann Haken · Self-organized criticality · Cellular automaton · Artificial
life · Niklas Luhmann · Second-order cybernetics · Chaos theory · Catastrophe theory ·
Bayesian approaches to brain function · Predictive coding · Free energy principle ·
International Society for the Systems Sciences · Cybernetics · Systems analysis · Ecological
resilience · Variational Bayesian methods · International Biological Program · George Van
Dyne · Duncan J. Watts · Mark Newman · Xenobot · Econophysics · Social physics · Kinetic exchange models of
markets · Dual inheritance theory · Lawrence W. Barsalou (the second tier, read 2026-10-20).

The second tier (2026-10-20, `WORK/landscape/phase3.md`): Seibt, “Process Philosophy”, *Stanford Encyclopedia
of Philosophy* (rev. 2022) · Newen & Gallagher, “4E Cognition”, *Open Encyclopedia of Cognitive Science* (MIT
Press 2026) · the Cultural Evolution Society's history page · Princeton University Press's page for Turchin's
*Historical Dynamics* · Chakrabarti & Chakraborti 2010, arXiv:1010.3401 · in the author's library:
Prigogine & Stengers 1984, Bertalanffy 1968, Latour 2004, Haraway 2008, DeLanda
2002, 2006 and 2016, Protevi 2006, Dolphijn & van der Tuin 2012, Whitehead
1938 · Princeton University Press's page for DeLanda 1997 (Zone Books) · Crossref records and OpenAlex reference lists of the works and influences
named in the entries (Mantegna & Stanley 1995, Challet & Zhang 1997, Lux & Marchesi 1999, Clark & Chalmers
1998, Mesoudi, Whiten & Laland 2006, Boyd & Richerson 1992, Laland et al. 2015, Castellano, Fortunato &
Loreto 2009).

Phase 4 (2026-10-21, `WORK/landscape/phase4.md`): in the author's library, Borsboom 2017, World
Psychiatry 16:5, Geels 2020, Technol. Forecast. Soc. Change 152:119894, Geels 2011, Environ.
Innov. Soc. Transit. 1:24 and Gleick 1987, *Chaos* · open full texts through Europe PMC and PubMed
Central: Fried et al. 2017 (PMC5226976), Borsboom et al. 2011 (PMC3219664), van Borkulo et al. 2014
(PMC4118196), Cramer et al. 2016 (PMC5145163), van der Maas et al. 2017, J. Intell. 5:16 (PMC6526461), Goldberger
et al. 2002 (PMC128562), Scheffer, van den Berg & Ferrari 2013 (PMC3757026), Ivanov 2021 on network physiology
(PMC10013018), Otto et al. 2020 on social tipping (PMC7007533) and Borsboom 2017 (PMC5269502, beside the copy in print) · Robinaugh et al. 2020, Psychol.
Med., the network approach's review of 2008–2018 (Cambridge abstract page) · Köhler et al. 2019, Environ. Innov. Soc. Transit. 31:1 (accepted
manuscript, Cardiff repository) · van der Brugge & van Raak 2007, Ecol. Soc. 12(2):33 · Lenton et al. 2022,
Glob. Sustain. 5:e1 · Bergman et al. 2008, JASSS 11(3):7 · Bashan et al. 2012, Nat. Commun. 3:702 · Crossref
records and OpenAlex reference lists of the works and influences named in the entries · Wikipedia's articles on
the Mackey–Glass equations, Leon Glass, Michael Mackey, approximate entropy, sample entropy, detrended
fluctuation analysis, technological transitions and synchronization (network physiology).

Primary and secondary literature: Ackoff 1979, JORS 30:93 (doi 10.1057/jors.1979.22) ·
Hitch & McKean 1960, RAND R-346 · Dantzig, Linear Programming (history of the 1947 von
Neumann meeting) · Van Dyne 1966, ORNL-3957 · H. T. Odum 1957, Ecol. Monogr. 27:55 ·
Patten & Odum 1981, Am. Nat. 118:886 · Holling 1986 adaptive cycle (Resilience Alliance) ·
Jones & Walters 1976, J. Fish. Res. Board Can. 33:2829 · Scheffer et al. 2001, Nature
413:591 · Scheffer et al. 2009, Nature 461:53 · Pouget et al. 2013, Nat. Neurosci. 16:1170 ·
Rao & Ballard 1999, Nat. Neurosci. 2:79 (reference list read from the authors' PDF) ·
Friston, Kilner & Harrison 2006, J. Physiol. Paris 100:70 (PDF from the author's UCL page) ·
Shannon 1948, Bell Syst. Tech. J. 27:379 (footnote 8) · Lorenz 1963, J. Atmos. Sci. 20:130
(reference list) · Emery (ed.) 1969, Systems Thinking (Penguin; WorldCat contents) · Farmer,
Kauffman & Packard 1986, Physica D 22:50 · Holland & Miller 1991, Am. Econ. Rev. 81:365 ·
Palmer, Arthur, Holland, LeBaron & Tayler 1994, Physica D 75:264 · Newman & Watts 1999, Phys.
Rev. E 60:7332 · Glansdorff & Prigogine 1971, Thermodynamic Theory of Structure, Stability and
Fluctuations · Luhmann 1982, Z. Soziol. 11:366 (doi 10.1515/zfsoz-1982-0403) · Mead 1968,
Cybernetics of cybernetics, in von Foerster et al. (eds), Purposive Systems (ASC archive) ·
Minar, Burkhart, Langton & Askenazi 1996, SFI working paper 96-06-042 · Waldrop 1992,
Complexity (Arthur's IIASA years, 1979; the August 1986 SFI Complex Adaptive Systems workshop) ·
Friston 2005, Phil Trans B 360:815 (PDF from the author's UCL page) · Friston 2010, Nat.
Rev. Neurosci. 11:127 · Friston 2013, J. R. Soc. Interface 10:20130475 · Kirchhoff et al.
2018, J. R. Soc. Interface 15:20170792 · Dayan, Hinton, Neal & Zemel 1995, Neural Comput.
7:889 · Hinton & van Camp 1993, COLT · Kingma & Welling 2013, arXiv:1312.6114 · Blei et al.
2017, JASA 112:859 · Millidge, Seth & Buckley 2021, arXiv:2107.12979 · Clark 2013, BBS
36:181 · Clark 2023, The Experience Machine · Ott, Grebogi & Yorke 1990, PRL 64:1196 ·
Pecora & Carroll 1990, PRL 64:821 · Ruelle & Takens 1971, Commun. Math. Phys. 20:167
(numdam PDF, acknowledgements and references) · Aubin & Dahan Dalmedico 2002, Historia
Mathematica 29:273 (sections 2.3–2.4) · Sussmann & Zahler 1978, Synthese 37:117 · Arnold
1984, Catastrophe Theory (Springer) · Kalman & Bertram 1960, J. Basic Eng. 82:371 ·
Kauffman & Johnsen 1991, J. Theor. Biol. 149:467 · Haken 1996, Principles of Brain
Functioning; 2006, Information and Self-Organization 3rd ed. · Wolfram 1983, Rev. Mod. Phys.
55:601 · Langton 1990, Physica D 42:12 · Bedau et al. 2000, Artificial Life 6:363 · Lenski,
Ofria, Pennock & Adami 2003, Nature 423:139 · Rasmussen et al. 2004, Science 303:963 ·
Aguilar, Santamaría-Bonfil, Froese & Gershenson 2014, Front. Robot. AI 1:8 · Taylor et al.
2016, Artificial Life 22:408 · Physics World obituary of Per Bak (2002) · Holland 2012,
Signals and Boundaries · Page 2018, The Model Thinker · Arthur 2021, Nat. Rev. Phys. 3:136 ·
Allen et al. 2017, Nature 544:227 · Battiston et al. 2020, Phys. Rep. 874:1 · Di Paolo,
Cuffari & De Jaegher 2018, Linguistic Bodies · Jackson 2019, Critical Systems Thinking and
the Management of Complexity · Nobel Prize in Physics 2021 press release · ISAL (alife.org)
and Sakana AI ASAL (arXiv:2412.17799) · MIT Sloan on En-ROADS · INFORMS profiles of
Forrester and RAND · Wolpert, Ghahramani & Jordan 1995, Science 269:1880 · Körding & Wolpert
2004, Nature 427:244 · Pezzulo & Levin 2015, Integr. Biol. 7:1487 · Lyon 2006, Cogn.
Process. 7:11 · Lyon 2015, Front. Microbiol. 6:264 · Friston, Levin, Sengupta & Pezzulo
2015, J. R. Soc. Interface 12:20141383 · Levin 2019, Front. Psychol. 10:2688 · Kriegman,
Blackiston, Levin & Bongard 2020, PNAS 117:1853 (reference list via Semantic Scholar) ·
Kuchling, Friston, Georgiev & Levin 2020, Phys. Life Rev. 33:88 · Lyon, Keijzer, Arendt &
Levin (eds) 2021, Phil Trans B 376:1820–1821 · Levin 2022, Front. Syst. Neurosci. 16:768201
(reference list via Semantic Scholar) · Fields, Friston, Glazebrook & Levin 2022, Prog.
Biophys. Mol. Biol. 173:36 · the Levin lab publication list (drmichaellevin.org).

Living and earth systems: Sagan 1967, J. Theor. Biol. 14:225 (full text) · Zablen, Kissil,
Woese & Buetow 1975, PNAS 72:2418 · Schwartz & Dayhoff 1978, Science 199:395 · Rosenberg et
al. 2007, Nat. Rev. Microbiol. 5:355 · Zilber-Rosenberg & Rosenberg 2008, FEMS Microbiol. Rev.
32:723 · Gilbert, Sapp & Tauber 2012, Q. Rev. Biol. 87:325 (full text) · McFall-Ngai et al.
2013, PNAS 110:3229 · Moran & Sloan 2015, PLoS Biol. · Douglas & Werren 2016, mBio · Baedke et
al. 2020 on the holobiont · Lovelock 1965, Nature 207:568 · Hitchcock & Lovelock 1967, Icarus
7:149 · Lovelock 1972, Atmos. Environ. 6:579 · Lovelock & Margulis 1974, Tellus 26:2 ·
Margulis & Lovelock 1974, Icarus 21:471 · Lovelock 1979, Gaia · Doolittle 1981, CoEvolution
Quarterly · Watson & Lovelock 1983, Tellus 35B:284 · Kirchner 1989, Rev. Geophys. 27:223 ·
Lenton 1998, Nature 394:439 · von Bloh, Block & Schellnhuber 1997, Tellus B 49:249 ·
Schellnhuber 1999, Nature 402:C19 · Doolittle 2017, J. Theor. Biol. 434:11 · Lenton & Latour
2018, Science 361:1066 · Lenton, Dutreuil & Latour 2020, Anthropocene Rev. 7:248 · Clarke
2020, Gaian Systems · Steffen et al. 2020, Nat. Rev. Earth Environ. 1:54 · Barton 2023, Soc.
Stud. Sci. 53:49 (Europe PMC full text) · Hasselmann 1976, Tellus 28:473 · Benzi, Parisi,
Sutera & Vulpiani 1982, Tellus 34:10 · Ravishankara, Randall & Hurrell 2022, PNAS
119:e2120669119 · Crutzen & Stoermer 2000, Global Change Newsletter 41:17 · Crutzen 2002,
Nature 415:23 · Held & Kleinen 2004, GRL 31:L23207 · Lenton et al. 2008, PNAS 105:1786 ·
Rockström et al. 2009, Nature 461:472 and Ecol. Soc. 14(2):32 (full text) · Steffen et al.
2015, Science 347:1259855 · Richardson et al. 2023, Sci. Adv. 9:eadh2458 · PIK and SRC on the
Planetary Health Check 2025 · Geertz 1963, Agricultural Involution · Rappaport 1968, Pigs for
the Ancestors (1984 edition) · Rappaport 1971, Am. Anthropol. 73:59 · Vayda & McCay 1975,
Annu. Rev. Anthropol. 4 · Biersack 1999, Am. Anthropol. 101:5.

Social and relational complexity: Callon 1986 · Latour 1991, Nous n'avons jamais été modernes
(English 1993) · Latour 2004, Common Knowledge 10:450 · Latour, Jensen, Venturini, Grauwin &
Boullier 2012, Br. J. Sociol. 63:590 · Latour 2017, Theory Cult. Soc. 34(2–3):61 · Latour &
Lenton 2019, Crit. Inq. · Ingold 2000, The Perception of the Environment · Kohn 2013, How
Forests Think · Tsing 2012, Common Knowledge 18:505 · Tsing 2015, The Mushroom at the End of
the World · Kirksey & Helmreich 2010, Cult. Anthropol. 25:545 · de la Cadena 2010, Cult.
Anthropol. 25:334 · Haraway 2016, Staying with the Trouble · Dempster 1998, University of
Waterloo · DeLanda 1997, 2002, 2006, 2011, 2016 · Barad 2003, Signs 28:801 · Bennett 2010,
Vibrant Matter · Morin 1973, Le paradigme perdu (avant-propos) · Morin 2007, Restricted complexity,
general complexity (arXiv cs/0610049) · Cilliers 1998, Complexity and Postmodernism (full
text) · Human & Cilliers 2013, Theory Cult. Soc. 30:24 · Preiser (ed.) 2016, Critical
Complexity (introduction) · Woermann, Human & Preiser 2018, E:CO 20(2) · Juarrero 1999,
Dynamics in Action (author's summary) · Harvey & Reed 1994, J. Soc. Evol. Syst. 17:371 · Urry
2005, Theory Cult. Soc. 22(5):1 · Walby 2007, Philos. Soc. Sci. 37:449 · Byrne & Callaghan
2014, Complexity Theory and the Social Sciences · Castellani's map of the complexity sciences
· Stacey 1995, Strateg. Manag. J. 16:477 · Stacey, Griffin & Shaw 2000 · Plsek & Greenhalgh
2001, BMJ 323:625 · Glouberman & Zimmerman 2002 · Uhl-Bien, Marion & McKelvey 2007, Leadersh.
Q. 18(4) · Ramalingam, Jones, Reba & Young 2008, ODI WP 285 · Snowden 2002, J. Knowl. Manag.
6(2):100 · Kurtz & Snowden 2003, IBM Syst. J. 42(3):462 (full text) · Kurtz 2011, Whose truths
are these? · Snowden & Boone 2007, Harv. Bus. Rev. · Snowden & Rancati 2021, JRC123629 ·
cynefin.io and thecynefin.co (Anthro-complexity, Constraints, Naturalising sense-making,
Naturalising narrated 2021, the 2011 obituary of Cilliers) · Preiser, Biggs, De Vos & Folke
2018, Ecol. Soc. 23(4):46 · Cilliers et al. 2013, Ecol. Soc. 18(3):1.

Commons, development and the audit of women's contributions: Ostrom 1990, Governing the
Commons · Ostrom, Gardner & Walker 1994 · Janssen & Ostrom 2006, Ecol. Soc. 11(2):37 · Ostrom
2009, Science 325:419 · Ostrom 2009, Nobel lecture (full text) · McGinnis & Ostrom 2014, Ecol.
Soc. 19(2):30 · Anderies, Janssen & Ostrom 2004, Ecol. Soc. 9(1):18 · Thelen, Kelso & Fogel
1987, Dev. Rev. 7:39 · Thelen & Smith 1994 · Smith & Thelen 2003, Trends Cogn. Sci. 7:343 ·
Thompson 2007, Mind in Life (full text) · Varela, Thompson & Rosch 1991, The Embodied Mind
(full text) · Cartwright & Littlewood 1945, J. London Math. Soc., via Guckenheimer's
retrospective (arXiv 2506.06889) · Barabási & Albert 1999, Science 286:509 · Girvan & Newman
2002, PNAS 99:7821 · De Jaegher & Di Paolo 2007, Phenom. Cogn. Sci. 6:485 · Barrett &
Simmons 2015, Nat. Rev. Neurosci. 16:419 · Esposito 2022, Artificial Communication · Keller &
Segel 1970, J. Theor. Biol. 26:399 · Jacobs 1961, The Death and Life of Great American Cities,
ch. 22 · OpenAlex counts of journal articles and citations, 2019–2025, for the peak checks.

Start years (Cybernetics 1943, Control Theory 1868, Information Theory 1948,
Systems Thinking 1968, System Dynamics 1956, Complexity Science 1972, Network Science 1998,
Social Systems 1951, Bayesian Brain 1995, Dynamical Systems 1881,
Statistical Mechanics 1859, Artificial Life 1987, SOC 1987, Autopoiesis 1972, Game Theory
1928, EGT 1973, Resilience 1973, Neural Networks 1958) are the founding paper, book or institution
named in the corresponding Wikipedia article above; Phase Transitions 1937, Catastrophe Theory 1970
and Cellular Automata 1960 have the reasons given in their entries in section 1. CAS 1986 is SFI's first full-scale Complex Adaptive
Systems workshop (SFI at 30; Waldrop 1992). Complexity Economics 1987 is the September 1987
SFI meeting, from which Arthur, Durlauf & Lane (1997) date the programme. Agent-Based Modelling
1990 has no single founding work: the year marks the turn from precursors (Schelling 1971,
Axelrod 1984, Reynolds 1987) to the programme, whose first statement in this lineage is Holland
& Miller 1991 (AER 81:365); individual-based modelling in ecology (Huston, DeAngelis & Post
1988) runs in parallel and is not drawn. The start years of
paradigms 40–53 are the works named in their entries in sections 2–4.

Systems thinking and complex adaptive systems: Meadows 1982, Whole Earth Models
and Systems, CoEvolution Quarterly 34:98 (archive.org scan, with the editor's note on the
Budapest paper of November 1980) · Meadows 2008, Thinking in Systems (editor's and author's
notes) · Meadows 1999, Leverage Points (Sustainability Institute PDF) · Forrester 1994, Syst.
Dyn. Rev. 10:245 (D-4405-1) · System Dynamics Society memorial for Forrester (Senge) ·
Churchman & Ackoff 1950, Soc. Forces 29:32 (Crossref; OpenAlex reference list) · Ackoff &
Emery 1972, On Purposeful Systems (publisher's preview: preface, chapter 1) · van Eijnatten
1992, bibliography (TU Eindhoven), for the contents of Emery (ed.) 1969 · Holland 1962, J. ACM
9:297 (Crossref reference list) · Burks 1969, Michigan technical report 08226-11-T · Holland
1992, Adaptation in Natural and Artificial Systems, and Holland 1998, Emergence (Google Books
snippets) · Holland & Miller 1991, SFI working paper.

In the author's library (`WORK/landscape/print-check.md` records every claim looked for): Waldrop 1992, Complexity (full text) · Arthur 1994, Increasing
Returns and Path Dependence in the Economy (preface) · Tsing 2015 (notes and index) · Thompson 2007,
Mind in Life (ch. 7) · Maturana & Varela 1980, Autopoiesis and Cognition (introduction) · Bertalanffy
1968, General System Theory (introduction, publication history) · Luhmann 1984, Soziale Systeme
(Vorwort, Einleitung, ch. 1 and notes) · Luhmann 2002, Einführung in die Systemtheorie (pp. 112–113) ·
von Foerster 2003, Understanding Understanding (“Cybernetics of Cybernetics”, the reprint of 1979) · Holling 1973, Annu. Rev. Ecol. Syst. 4:1 (references) · Lovelock & Margulis 1974, Tellus
26:2 · Reed & Harvey 1992, J. Theory Soc. Behav. 22:353 · Haraway 2016, Staying with the Trouble (ch.
3 and notes) · Holland 1995, Hidden Order · Langton et al. (eds) 1992, Artificial Life II (preface) ·
Nilsson 2010, The Quest for Artificial Intelligence (§25.5) · Farmer, Shubik & Smith 2005, Physics
Today · Newell & Simon 1976, Commun. ACM 19:113 · Hoffmeyer (ed.) 2008, A Legacy for Living Systems
(references) · Barbieri 2009, A Short History of Biosemiotics · Berlekamp, Conway & Guy, Winning Ways
vol. 1 (contents of vol. 2). Crossref, for the chapters of Haken (ed.) 1982, Evolution of Order and
Chaos (doi:10.1007/978-3-642-68808-9).
