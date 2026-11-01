# Second tier: four candidates weighed against the extended map (2026-10-20)

**Done: all four are in the data since 2026-10-20** (Wolfgang's decision; `phase3.md` holds the
significance check, the measurement and the open points; the queries, dates and influences there supersede the
drafts and proposals below, which this report keeps as the research that led to them). Four candidates from the outward screen (`candidates.md` §10–13) are weighed against the
59 entries the map holds after the extension (44 programmes, 15 disciplines). The candidates are
process philosophy, cultural evolution with cliodynamics, econophysics with sociophysics, and 4E
cognition. Sizes come from draft OpenAlex queries run through the pipeline's client
(`WORK/importance/biblio/scripts/net.py`), at 377 keyed credits. They are rough: each query has a
25-work precision glance per era, no canon and no judged top decile. Influence strengths are
proposals in the map's own terms. A link is called *verified* only where the transmitting work was
opened at a record (Crossref, OpenAlex reference list, publisher or society page); every other
link is marked *to check*.

## Ranking and recommendations

1. **Econophysics and sociophysics: split it out of Complexity Economics as a programme.**
   - It is a physicists' community with its own name, venues and canon: the name was coined at a
     Kolkata meeting in 1995, it was first printed in *Physica A* in 1996, and its founding paper is
     Mantegna & Stanley 1995.
   - Its estimated uptake rank is about 19 of 45 (interquartile range 12–28). It scores 7 of 10 on
     relevance, the current programmes' median.
   - The decisive point is a measurement fault. Complexity Economics' query contains
     “econophysics”, so 1 921 of its 3 905 matched works (49 %) are econophysics. The share has
     grown from 28 % in 2000–04 to 53 % in 2020–24. That is a larger double count than the one the
     audit fixed for Complex Adaptive Systems.
   - Splitting would show the second route by which complexity reached economics and social
     science, from statistical physics and not from Santa Fe. It would also let Complexity
     Economics measure what its canon says it is.
   - H. Eugene Stanley, its founder, is on the map in no role.
2. **4E cognition: add as a programme, named “Embodied & Extended Cognition”, and keep Autopoiesis &
   Enactivism as it is.**
   - It is about as large as econophysics: estimated rank about 19, the largest literature of the
     four, and very highly cited founding works. It also scores 7 of 10.
   - Its link to complexity is weaker. Half its literature is embodied and grounded cognition in
     psychology and education. The extended-mind strand is functionalist, and the enactive and
     dynamical strands the map already holds are the parts closest to complexity science.
   - Widening Autopoiesis & Enactivism instead would more than double that entry's literature (only
     7.6 % of its works match the 4E query). Autopoiesis would then sink under embodied psychology,
     and the entry's dates would follow a different literature.
   - The new node would carry the extended and distributed camp (Clark & Chalmers, Hutchins), which
     the map now lacks. Clark sits only on Predictive Processing.
3. **Cultural evolution with cliodynamics: add as a programme in a later batch; lower priority.**
   - Its rank would be about 33 (interquartile range 30–34), beside Predictive Processing and
     Complexity & Organisation. It scores 5 of 10, the lower quartile.
   - It is a clear programme by the map's definition: founding works of 1981 and 1985, a society
     created in 2016, a first conference in Jena in 2017, and a journal for cliodynamics since 2010.
   - It would add a route the map lacks: from population genetics and evolutionary game theory into
     culture and history, and on into niche construction in the Extended Evolutionary Synthesis.
   - Against that, it understands itself as Darwinian rather than as complexity research, and its
     early literature is hard to separate from the older anthropological “cultural evolution”.
     Cliodynamics is too small for a node of its own (about 200 journal articles since 2010).
4. **Process philosophy: add as a discipline in Relational Ontologies, provided three of its links
   check out at source.**
   - By the programme criteria it is the least relevant of the four. It is not a complexity
     programme, its literature is about 95 works a year and largely process theology, and it would
     rank about 36 if it were measured.
   - But disciplines are not measured, and Relational Ontologies is the one family with no
     discipline. Process philosophy is what its programmes' own authors name as their
     philosophical source: Deleuze on Whitehead (1988), Stengers on Whitehead (2002), Latour on
     Whitehead (2005, published 2008), Bennett on Bergson (2010).
   - It also reaches biology through the process turn of Nicholson & Dupré (2018), and Dupré is
     already on the map.
   - It is cheap and fills a gap in the story. It is weak only if one asks what complexity research
     took from it.

The relevance scores for the current programmes and the four candidates are under
[Comparison](#comparison). In short, econophysics and 4E sit at the current median, cultural
evolution at the lower quartile, and process philosophy, scored as if it were a programme, with
the bottom three.

## Method

**Queries.** Each candidate's draft query went to OpenAlex's `title_and_abstract.search` with
`group_by=publication_year` (all matches and the top decile). Three further requests followed: a
field mix for 2000–2024, two seeded samples of 25 works (recent, and the candidate's early years),
and a count of its matches that also match each of three existing programmes' final queries. The
requests are in the pipeline cache and the ledger, with labels beginning `2nd-tier`. No request
carried personal information: the client sends the key and its plain User-Agent, nothing else.

| candidate | draft query (v0) |
|---|---|
| Process philosophy | `"process philosophy" OR "process metaphysics" OR "process philosopher" OR "process philosophers" OR ("process ontology" AND (Whitehead OR Bergson OR becoming OR metaphysics OR metaphysical OR Rescher OR Seibt OR Dupré OR Nicholson)) OR (Whitehead AND (prehension OR prehensions OR concrescence OR "actual occasion" OR "actual occasions" OR "philosophy of organism" OR "Process and Reality" OR "eternal objects"))` |
| Cultural evolution | `("cultural evolution" AND (transmission OR Darwinian OR selection OR "social learning" OR cumulative OR model OR models OR modelling OR modeling OR population OR populations OR phylogenetic OR phylogenetics OR inheritance OR coevolution OR conformity OR conformist OR bias OR biases OR drift)) OR "gene-culture coevolution" OR "dual inheritance theory" OR ("cumulative culture" AND (learning OR evolution OR transmission OR innovation OR primates OR chimpanzees OR humans)) OR ("cultural transmission" AND (evolution OR evolutionary OR "social learning")) OR "cultural group selection" OR "cultural phylogenetics" OR cliodynamics OR cliodynamic OR "structural-demographic theory"` |
| Econophysics | `econophysics OR econophysical OR sociophysics OR "Sznajd model" OR "voter model" OR "kinetic exchange model" OR "kinetic exchange models" OR ("opinion dynamics" AND ("statistical physics" OR "statistical mechanics" OR Ising OR "phase transition" OR sociophysics OR "mean-field" OR "bounded confidence")) OR (("statistical physics" OR "statistical mechanics") AND (financial OR "stock market" OR "stock markets" OR "wealth distribution" OR "income distribution" OR economic OR economics OR "social dynamics" OR opinion)) OR ("random matrix theory" AND (stock OR "financial correlations" OR "cross-correlations")) OR (multifractal AND (stock OR financial OR "exchange rate"))` |
| 4E cognition | `"4E cognition" OR "4E approach" OR "4E approaches" OR "4E framework" OR "embodied cognition" OR "embedded cognition" OR "extended cognition" OR "extended mind" OR "situated cognition" OR "distributed cognition" OR "grounded cognition" OR "radical embodied cognitive science" OR "cognitive extension"` |

**Precision**, from the two 25-work samples, judged on title and field alone:

| candidate | recent (2015–24) | early |
|---|---|---|
| Process philosophy | 19 of 25 | about 0.9 (1971–2004), mostly process theology |
| Cultural evolution | 20 of 25 | 9 of 25 (1981–2004); old anthropological “cultural evolution”, law and policy |
| Econophysics | 19 of 25 | 18 of 25 (1995–2009); “median voter model” and “pivotal-voter model” in political economy |
| 4E cognition | 21 of 25 | 15 of 25 (1991–2004); “4E framework” in management, education |

A real query would tighten the voter-model, “4E” and early cultural-evolution branches.

**Placing the candidates by uptake.** The uptake index I needs a canon and books that a draft
cannot supply. Its matched-works component P can be built with the composite's own formula:

- all matches plus nine times the top decile, times precision and the drift fallback;
- divided by the works of the candidate's home fields (its field mix applied to `fields.json`);
- smoothed over ±2 years, and divided by the pinned scale.

Over the 44 current programmes, the rank of P's maximum agrees with the rank of I's maximum at
Spearman 0.87. A log–log fit (log I = 0.44 + 0.79 log P; residuals 0.68–1.31× between the
quartiles) turns a candidate's P into an estimated I and a rank among the 44. Fields with a large
canon do better on I than on P (Cybernetics has P rank 4 and I rank 2). Fields with a small or
book-bound canon do worse. The rank is an estimate with that spread, not a measurement.

**Overlap.** A candidate's query AND a programme's final query (with its extra filter) gives the
works counted by both. The cache held no such pairs, so these are fresh counts.

## 1. Process philosophy

**What it is.** The metaphysics of becoming: reality as processes and events rather than
substances. The *Stanford Encyclopedia* entry “Process Philosophy” (Johanna Seibt; first published
2012, revised 26 May 2022) traces it through Whitehead's philosophy of organism, Bergson, James,
Peirce and Dewey, Hartshorne, and Rescher's *Process Metaphysics* (SUNY Press 1996). The entry
also names a present “process turn” in biology: Nicholson & Dupré (eds), *Everything Flows: Towards
a Processual Philosophy of Biology* (Oxford 2018), and Dupré's *Processes of Life* (2012). It
relates the tradition to self-organisation, chaos and complexity, to emergence, to the dynamical
hypothesis in cognitive science, and to 4E cognition.

**Boundaries.**
- *Against Relational Ontologies.* Actor-Network Theory, Assemblage Theory & New Materialism and
  More-than-Human Anthropology are programmes in science studies, social theory and anthropology
  that draw on process philosophy. Process philosophy is their source, not one of them. Its
  questions are metaphysical and, in much of its literature, theological. The early sample is
  dominated by process theology (Hartshorne, Cobb, Griffin, *God and Time in Whitehead*).
- *Programme or discipline.* It has the marks of a programme: founding works, people, and
  institutions. *Process Studies* was founded in 1971 by Lewis Ford and John Cobb and is published
  by the Center for Process Studies in Claremont. The SEP entry also lists the German Whitehead
  Society, the International Process Network, a Louvain centre and a De Gruyter series. But it is
  not a *complexity* programme. The map settled the same case for the Modern Synthesis
  (`boundaries.md` §2): a framework that complexity programmes draw on, but that no one counts as
  complexity research, goes into the discipline layer, where it is ongoing and unmeasured. The
  fit is loose in one respect. The method page's discipline is “a whole field with its own chairs
  and journals”. Process philosophy is a school within philosophy, with one journal and few
  chairs. It would hold the discipline slot by its role, not by its size.

**Dates.** Start 1929: Whitehead, *Process and Reality* (Macmillan, New York, 1929, per the SEP
bibliography). Bergson's earlier work goes into the description as its ancestor. The peak should
be the classical period, Whitehead's metaphysical books to Hartshorne. The years of *Science and
the Modern World*, *Adventures of Ideas* and *Modes of Thought* are still to check at source.
Ongoing.

**Size.** 2 671 matched works to 2024, about 2 100 after precision, and about 95 a year in
2015–24. The field mix is Environmental Science 39 % (OpenAlex files *Process Studies* there), Arts
& Humanities 25 % and Social Sciences 14 %. If it were measured as a programme, its P would rank
36 of 44 and its estimated I about 34 (33–37). Only 88 of its works (2.6 %) also match the
relational programmes' queries: 36 match Assemblage Theory, 19 Actor-Network Theory and 33
More-than-Human Anthropology. Its literature is separate from theirs, even where their authors
cite it.

**Links** (all out-going; no current entry is its source):

| target | type, strength | year and transmitting work | status |
|---|---|---|---|
| Assemblage Theory & New Materialism (47) | Foundation 5 | 1988, Deleuze, *Le Pli: Leibniz et le baroque* (Minuit), ch. 6 “Qu'est-ce qu'un événement ?” on Whitehead's event. An early influence: Deleuze is a person on 47, and DeLanda rebuilds his philosophy. Bennett, *Vibrant Matter* (2010), works through Bergson's and Driesch's vitalism. | verified (chapter and page concordance in the Purdue Deleuze seminar transcript of 10 March 1987; the Bennett chapter from reviews only) |
| Actor-Network Theory (45) | Foundation 4 | 2005, Latour's Spinoza lectures at Amsterdam, *What Is the Style of Matters of Concern?* (Van Gorcum 2008), on Whitehead's bifurcation of nature | verified at the record's summary; ANT's 1980s core does not depend on it, hence 4 |
| Dissipative Structures & Synergetics (17) | Foundation ≤ 5 | Stengers, *Penser avec Whitehead* (Seuil 2002, 582 pp.; *Thinking with Whitehead*, Harvard 2011). Stengers is a key person on 17. | to check: whether *La Nouvelle Alliance* (1979) or *Order out of Chaos* (1984) draws on Whitehead or Bergson was not confirmed. Without that, the 2002 book is Stengers's own later turn, not 17's. |
| Extended Evolutionary Synthesis (61) or Systems Biology (57) | Foundation 4 | 2018, Nicholson & Dupré, “A Manifesto for a Processual Philosophy of Biology” (*Everything Flows*, 10.1093/oso/9780198779636.003.0001). Dupré is a person on 57 and 61. | to check: whether the EES literature cites it |
| More-than-Human Anthropology (46) | Foundation 4 | Haraway or Ingold on Whitehead | to check; 46 has six sources, so this would be its seventh, the cap |

Further leads, none confirmed here: Bertalanffy's organismic biology and Woodger's Whiteheadian
organicism as a root of General Systems Theory; Haraway's *Crystals, Fabrics, and Fields* (1976) on
organicism.

**What it would add.** Relational Ontologies is the only family with no discipline. Its three
programmes start from other complexity programmes (Dissipative Structures, Dynamical Systems,
Complexity Science) and from each other. Their own authors, however, describe their lineage as
philosophical: Whitehead, Bergson and Deleuze. The entry would show that second root. It would
give Stengers's path from Brussels thermodynamics to Whitehead and cosmopolitics a place on the
map, and it would tie the process turn in biology to the EES.

**Recommendation: add as a discipline** (Relational Ontologies, start 1929, ongoing, significance
about 6.5) once at least three of the links above check out at source. Otherwise leave it out and
carry Whitehead as a source person on 47. Trade-offs:
- It costs no measurement. It is a discipline by role rather than by the method page's wording,
  which may need a clause.
- With three or four links of strength 4–5 (a strength sum of 13–18), it would be among the
  lighter disciplines: the median discipline's sum is about 30, Population Genetics 21,
  Evolutionary Developmental Biology 8 and Social Network Analysis 6.

## 2. Cultural evolution, with cliodynamics

**What it is.** A Darwinian theory of culture. Culture is a second system of inheritance, changing
under transmission biases, selection and drift, and modelled with population-genetic and
game-theoretic tools. Its themes are gene–culture coevolution, cumulative culture, cultural group
selection, and the phylogenetics of languages and artefacts. The Cultural Evolution Society's own
history names Cavalli-Sforza & Feldman, *Cultural Transmission and Evolution: A Quantitative
Approach* (Princeton 1981; 10.1515/9780691209357), and Boyd & Richerson, *Culture and the
Evolutionary Process* (Chicago 1985) as its modern foundations. It says their models resemble
those of population geneticists while allowing for horizontal transmission. Mesoudi, Whiten &
Laland, “Towards a unified science of cultural evolution” (*BBS* 29:329–347, 2006;
10.1017/s0140525x06009083) set out the programme. Cliodynamics applies population dynamics and
historical data to the rise and fall of states:
- Turchin, *Historical Dynamics: Why States Rise and Fall* (Princeton Studies in Complexity, 2003);
- Turchin, “Arise ‘cliodynamics’”, *Nature* 454:34–35 (2008; 10.1038/454034a);
- the journal *Cliodynamics: The Journal of Quantitative History and Cultural Evolution*, with
  Crossref DOIs from 2010, about 200 in all.

**Boundaries.**
- *Extended Evolutionary Synthesis.* The EES counts cultural inheritance within “inclusive
  inheritance” and shares niche construction and people with cultural evolution (Feldman, Laland).
  But the two communities are separate. Cultural evolution has its own society, its object is
  culture rather than the organism, and only 160 works match both queries. Those are 2 % of
  cultural evolution's matches, but 12.8 % of the EES's. Each would be its own band.
- *Evolutionary Game Theory.* Cultural evolution uses its models for the evolution of cooperation
  (Boyd & Richerson 1992; Henrich & Boyd 2001). Only 85 works match both, 0.5 % of EGT's.
- *Ecological Anthropology.* The older anthropological “cultural evolution” of the
  neo-evolutionists is a namesake, not a predecessor. Only 17 works match both, but the namesake
  lowers the early precision (9 of 25).
- *Complexity Economics.* Evolutionary economics, whose root the society's history traces to
  Veblen (1898), is a different strand. No overlap was measured.

**Programme.** Yes, by the map's definition: founding works, people, and institutions of its own.
- The society's history page says research “led to the creation of the Cultural Evolution Society
  in 2016”, with its first conference in Jena in 2017. A search summary of the society's pages
  gives a 2015 founding workshop and nearly 300 researchers from 40 countries at the Jena meeting.
- `candidates.md` §11 says the society existed since a 2015 call and had more than 1 800 members
  by early 2017. That was not confirmed here and should be checked before either figure is used.
- Its most recent conference was in Rabat in 2026 (the society's home page).

**Dates** (provisional): start 1981; uptake share at 80 % of its maximum over 2006–16, still at 76 %
of the maximum in 2024; ongoing.

**Size.** 6 230 matched works to 2024, about 4 770 after precision, and about 270 a year in
2015–24. Social Sciences hold 60 % of the field mix, which makes the normaliser large. P max is
0.38 (2009), rank 32. The estimated I is about 0.73, rank 33 (30–34), beside Predictive Processing
(32) and Complexity & Organisation (33). Cliodynamics alone has 123 phrase matches
(`candidates.md`).

**Links** (proposed):

| link | type, strength | year and transmitting work | status |
|---|---|---|---|
| Population Genetics (55) → | Foundation 8 | 1981, Cavalli-Sforza & Feldman | verified (society history; Mesoudi et al. 2006 cite it beside *Principles of Population Genetics* and Haldane) |
| Evolutionary Game Theory (31) → | Application 6 | 1992, Boyd & Richerson, “Punishment allows the evolution of cooperation (or anything else) in sizable groups”, *Ethol. Sociobiol.* 13:171–195 (10.1016/0162-3095(92)90032-y) | record verified; game models in it from the title and the literature, paper not opened |
| → Extended Evolutionary Synthesis (61) | Foundation 6 | 2000, Laland, Odling-Smee & Feldman, “Niche construction, biological evolution, and cultural change”, *BBS* 23:131–146 (10.1017/s0140525x00002417); an early influence (EES 2007) | verified record |
| Population Ecology (54) → | Application 5 | 2003, Turchin, *Historical Dynamics* (population dynamics and sociopolitical instability, per Princeton's description); Turchin's *Complex Population Dynamics* (Princeton, same year) | verified records; the debt per the publisher's blurb |
| Agent-Based Modelling (11) → | Application 4 | 2000, Kohler & Gumerman (eds), *Dynamics in Human and Primate Societies* (SFI series), cited by Mesoudi et al. 2006 | single citation, hence 4 |

Strength sum about 29.

**What it would add.** The map has no programme for culture or history as evolving systems. The
entry would draw a route from the evolutionary disciplines (Population Genetics, Population
Ecology, Evolutionary Game Theory) into the social family, and on into niche construction in the
EES. Through cliodynamics it would add the only long-run historical dynamics on the map: secular
cycles, and the Seshat databank (`candidates.md`, not checked here) as data. Its weakness for this map is identity. It calls itself an
evolutionary science, and its complexity side – cliodynamics in the Princeton Studies in
Complexity, Turchin at the Complexity Science Hub Vienna (per `candidates.md`) – is its smallest part.

**Recommendation: add as a programme in a later batch**, carrying cliodynamics as a concept with
its people and works. The family to place it in can follow the audit's modularity test. Its
sources point to Living & Earth Systems, beside the EES, and its subject to the social family.
Trade-offs:
- about 1 000 credits (canon, precision in three eras, early tail);
- an early-era query problem to solve first;
- one more river band, in a dense part of the river near the EES.

## 3. Econophysics and sociophysics

**What it is.** The statistical physics of markets and of social dynamics.
- *Markets:* heavy tails and scaling (Mantegna & Stanley, “Scaling behaviour in the dynamics of an
  economic index”, *Nature* 376:46–49, 1995; 10.1038/376046a0), correlations and random-matrix
  methods, multifractal analysis of prices, and kinetic-exchange models of wealth.
- *Social dynamics:* opinion, voting and consensus models (Galam, Gefen & Shapir, “Sociophysics: a
  new approach of sociological collective behaviour. I.”, *J. Math. Sociol.* 9:1–13, 1982,
  10.1080/0022250x.1982.9989929; Castellano, Fortunato & Loreto, “Statistical physics of social
  dynamics”, *Rev. Mod. Phys.* 81:591–646, 2009, 10.1103/revmodphys.81.591, 3 504 citations in
  Crossref).
- *The name:* coined by Stanley at a 1995 meeting in Kolkata (Chakrabarti & Chakraborti 2010,
  arXiv:1010.3401, on the field's fifteenth anniversary). First printed in Stanley, Afanasyev,
  Amaral, Buldyrev and colleagues, “Anomalous fluctuations in the dynamics of complex systems: from
  DNA and physiology to econophysics”, *Physica A* 224:302–321 (1996;
  10.1016/0378-4371(95)00409-2).
- *Textbooks:* Mantegna & Stanley, *An Introduction to Econophysics* (Cambridge 1999;
  10.1017/cbo9780511755767), and Bouchaud & Potters, *Theory of Financial Risk and Derivative
  Pricing* (Cambridge 2003; 10.1017/cbo9780511753893).

**Boundaries.**
- *Complexity Economics.* Node 33 is Santa Fe's economics: Arthur's increasing returns, the
  artificial stock market, agent-based macroeconomics. Its canon of twelve works holds no
  econophysics work. But its query contains `econophysics`, and its Ngram phrases include
  “econophysics”, so its P and B half measure another community. 1 921 works match both queries,
  49 % of 33's matched works.

  | years | works matching both | 33's matched works | share |
  |---|---|---|---|
  | 1995–99 | 12 | 82 | 15 % |
  | 2000–04 | 150 | 539 | 28 % |
  | 2005–09 | 305 | 862 | 35 % |
  | 2010–14 | 433 | 926 | 47 % |
  | 2015–19 | 416 | 808 | 51 % |
  | 2020–24 | 357 | 677 | 53 % |

  The audit flagged a 41 % share for Complex Adaptive Systems and Complexity & Organisation and
  fixed it with a new query. The two communities are distinct, and they argue across the line:
  Gallegati, Keen, Lux & Ormerod, “Worrying trends in econophysics”, *Physica A* 370:1–6 (2006;
  10.1016/j.physa.2006.04.029), is economists of the agent-based school criticising the
  physicists, with Ormerod's ten-year follow-up in 2016.
- *Phase Transitions.* Econophysics takes scaling and universality from Phase Transitions and
  applies them outside physics. That is a different programme, as Collective Behaviour is. Only
  405 works match both (0.4 % of Phase Transitions' matches, 4.7 % of the candidate's), mostly
  Ising-type opinion models.
- *Network Science.* 189 works match both, mostly opinion dynamics on networks.
- *Sociophysics.* It is older (1982) than econophysics but shares its people, venue (*Physica A*)
  and methods. One programme, named for both, is the reading the 2009 review supports.

**Programme.** Yes. It has a founding paper, a named community, textbooks, the Kolkata meetings,
*Physica A* as its venue, *Quantitative Finance* (vol. 1, 2001, where Bouchaud's “Power laws in
economics and finance: some ideas from physics” appeared; 10.1088/1469-7688/1/1/307), and a
documented critique from outside. Its people:
- H. Eugene Stanley, not on the map in any role;
- Rosario Mantegna, Jean-Philippe Bouchaud, Didier Sornette and Serge Galam, also not on the map;
- J. Doyne Farmer, now a key person on 33 for “econophysics and agent-based finance”.

**Dates** (provisional): start 1995, with Galam 1982 as an ancestor. Uptake share at 80 % of its
maximum over 2001–14. Top-decile matches fell from 114 in 2014 to 39 in 2024, while all matches
kept rising, which is the shape of a programme past its generative peak. Peak about 2000–2012;
ongoing.

**Size.** 7 542 matched works to 2024, about 5 700 after precision, and about 270 a year in
2015–24. The field mix is Economics 48 % and Physics 28 %. P max is 1.07 (2006), rank 16, between
Ecological Economics and Systems Ecology. The estimated I is about 1.64, rank 19 (12–28). Its
founding works are well cited (Mantegna & Stanley 1995: 1 752 citing works in OpenAlex; the
textbook 1 166 and the 2009 review 3 504 in Crossref), so its canon would not pull its rank down.
Splitting it out would cut Complexity Economics' P by about two fifths at its peak (2005–14). Its
uptake rank, now 27, would fall some places. That was not recomputed.

**Links** (proposed):

| link | type, strength | year and transmitting work | status |
|---|---|---|---|
| Phase Transitions & Critical Phenomena (22) → | Foundation 7 | 1995–96, Mantegna & Stanley 1995; Stanley et al. 1996 carry scaling from critical phenomena (Stanley's *Introduction to Phase Transitions and Critical Phenomena*, 1971, reviewed 1972–73) into markets | verified records; Stanley et al. 1996's references (OpenAlex) are scaling and fractal physics |
| Statistical Mechanics (21) → | Foundation 6 | 1982, Galam, Gefen & Shapir (mean-field sociophysics); an early influence | verified record |
| Chaos Theory (8) → | Foundation 5 | 1995, Mantegna & Stanley cite Mandelbrot 1963 on speculative prices (Mandelbrot is a key person on 8) | verified (OpenAlex reference list) |
| Self-Organised Criticality (28) → | Foundation 4 | 1995, Mantegna & Stanley cite Bak, Tang & Wiesenfeld 1987; Bak, Paczuski & Shubik 1997, *Physica A* 246:430 | verified |
| Agent-Based Modelling (11) → | Application 5 | 1999, Lux & Marchesi, *Nature* 397:498–500 (10.1038/17290), a multi-agent market reproducing the scaling | verified record |
| Network Science (10) → | Application 5 | 2009, Castellano, Fortunato & Loreto (social dynamics on networks) | record verified; the debt to check in the review |
| → Complexity Economics (33) | Foundation 5 | stylised facts taken into agent-based finance; Farmer | to check |

Strength sum about 37.

**What it would add.** The map tells one story of complexity reaching economics: Santa Fe, 1987. Econophysics is the
other, physics-led and larger by matched works, with the documented quarrel with economists. It
gives the statistical-physics family an out-route into the social sciences, alongside Collective
Behaviour's into biology. It also brings in Stanley's Boston group, which ties it to the
physiological-complexity candidate (`candidates.md` §14). Stanley et al. 1996 runs from DNA and
physiology to markets and cites *Fractal Physiology and Chaos in Medicine*.

**Recommendation: split it out as a programme** (Dynamics & Self-Organisation by its sources, or
Complex Systems beside 33). Trade-offs:
- Complexity Economics needs a query v2 without the econophysics branch, its Ngram phrases
  revised, and P, B and the composite rerun. Its canon and recall are unaffected. Its significance
  may fall under the rank rule.
- The new programme costs about 1 000 credits and one river band.
- The query must lose the political-economy voter models.

## 4. 4E cognition

**What it is.** The label for embodied, embedded, extended and enactive cognition. Newen &
Gallagher's entry in the *Open Encyclopedia of Cognitive Science* (MIT Press, 27 August 2026)
says it “originated at academic meetings held in 2006 to 2007”, citing Menary (2010) and Rowlands
(2010). The strands:
- *Enactive:* Varela, Thompson & Rosch, *The Embodied Mind* (1991), already on Autopoiesis &
  Enactivism.
- *Situated and behaviour-based:* Brooks, “Intelligence without representation”, *Artif. Intell.*
  47:139–159 (1991; 10.1016/0004-3702(91)90053-m).
- *Distributed:* Hutchins, *Cognition in the Wild* (MIT Press 1995; 6 758 citations in Crossref).
- *Extended:* Clark, *Being There* (MIT Press; Crossref dates the record 1996), and Clark &
  Chalmers, “The extended mind”, *Analysis* 58:7–19 (1998; 10.1093/analys/58.1.7; 4 189 in
  Crossref, 5 482 in OpenAlex).
- *Embodied and grounded psychology:* Wilson, “Six views of embodied cognition” (*Psychon. Bull.
  Rev.* 9:625, 2002), and Barsalou, “Grounded cognition” (*Annu. Rev. Psychol.* 59:617, 2008;
  5 280 in Crossref).
- *The community:* Menary, “Introduction to the special issue on 4E cognition”, *Phenomenology
  and the Cognitive Sciences* 9:459–463 (2010; 10.1007/s11097-010-9187-6), and Newen, De Bruin &
  Gallagher (eds), *The Oxford Handbook of 4E Cognition* (2018; 10.1093/oxfordhb/9780198735410.001.0001).
- *The critique:* Adams & Aizawa, *The Bounds of Cognition* (Wiley; Crossref record 2010).

**Boundaries.**
- *Autopoiesis & Enactivism (29).* Enactivism is one of the four Es. The others are different
  camps. The OECS entry calls Clark's position “extended functionalism”. Grounded cognition is
  experimental psychology and keeps much of representation. Only 700 works match both queries
  (7.6 % of 29's, 4 % of 4E's).

  | strand (1985–2024) | matched works |
  |---|---|
  | embodied or grounded cognition | 6 337 |
  | distributed cognition | 2 554 |
  | extended mind or cognition | 1 995 |
  | situated or embedded cognition | 1 991 |
  | “4E cognition” as a phrase | 512 (`candidates.md`) |

  The literature is mostly embodied cognition, not the enactive strand 29 measures.
- *Cognitive Science (59).* 4E defines itself against cognitivism, the same Critique the map
  draws into 29 and 53.
- *Dynamic Systems Approach to Development (53).* Clark & Chalmers 1998 cite Thelen & Smith 1994
  and van Gelder 1995 (OpenAlex reference list). 148 works match both queries (6.9 % of 53's).
- *Predictive Processing (18) and Free Energy Principle (12).* Clark carried situatedness into
  predictive processing (“Whatever next? Predictive brains, situated agents, and the future of
  cognitive science”, *BBS* 36:181, 2013). 103 works match both queries (3.8 % of 18's).

**Programme, widened entry, or neither.** It has a community and a label (meetings 2006–07,
special issue 2010, handbook 2018, a DFG research training group “Situated Cognition” per the OECS
entry), but no society or journal of its own (the OECS entry names none). There are three options:
- *(a) A separate programme* from 1991, with 29 → it as Synthesis. The map then shows the
  extended and distributed camp, which it now lacks.
- *(b) Widen 29* to “Enactivism & 4E Cognition”. 29's measured literature would grow from 9 229
  to about 21 000 works (9 229 plus 12 822, less the 700 shared). Its dates would follow the
  embodied-cognition literature, whose share peaks over 2008–24, rather than autopoiesis from
  1972. Autopoiesis, the source of Luhmann's social systems and of Artificial Life's, would be a
  minor part of its own band. That fails the name test of `boundaries.md`, and it changes what
  29's influences mean.
- *(c) Leave it out* and add Hutchins 1995, Brooks 1991 and Clark & Chalmers 1998 as works, with
  Clark as a person on 29.

**Dates** (provisional): start 1991; uptake share at 80 % of its maximum over 2008–24, at 88 % in
2024; ongoing.

**Size.** The largest of the four: 12 822 matched works to 2024, about 10 800 after precision, and
about 660 a year in 2015–24. The field mix is Neuroscience 31 %, Psychology 18 %, Arts &
Humanities 15 % and Social Sciences 13 %. P max is 1.12 (2013), rank 16. The estimated I is about
1.70, rank 19 (12–28). Its canon is among the most cited on the map (above), so the measured rank
would more likely be better than the estimate than worse.

**Links** (proposed):

| link | type, strength | year and transmitting work | status |
|---|---|---|---|
| Autopoiesis & Enactivism (29) → | Synthesis 8 | 2010, Menary's special issue; 2018 handbook (the umbrella takes enactivism in as one part) | verified records |
| Cognitive Science (59) → | Critique 7 | 1991, Brooks, “Intelligence without representation” | verified record |
| Dynamic Systems Approach to Development (53) → | Foundation 6 | 1998, Clark & Chalmers cite Thelen & Smith 1994 and van Gelder 1995 | verified (OpenAlex references) |
| Artificial Life (27) → | Foundation 6 | 1996–97, Clark, *Being There*, ch. 1 “Autonomous Agents” on behaviour-based robots and evolved agents | chapter title verified; content to check |
| → Predictive Processing (18) | Foundation 6 | 2013, Clark, “Whatever next?” | verified record |

Strength sum about 33.

**What it would add.** The map holds the enactive and dynamical answers to cognitivism but not the
extended and distributed ones, which are the most widely taken up in the humanities, design and
education. With them it would show how the anti-cognitivist turn split: enactivists, extended
functionalists, and those who later moved to predictive processing (Clark). It is the least
complexity-identified of the three programme candidates, apart from the enactive and dynamical
strands it shares with 29 and 53.

**Recommendation: add as a separate programme**, named “Embodied & Extended Cognition” with “4E” in
the description, because the literature is mostly embodied cognition and the label 4E dates only
from 2006–07. Keep 29 centred on autopoiesis and enactivism. Option (c) is the fallback if the map
wants to stay close to complexity research proper. Trade-offs:
- about 1 000 credits and one river band in Mind & Cognition, which already holds seven programmes;
- the query needs a closer look at its applied fringe (marketing, education, interface design).

## Comparison

**Criteria (0–10)**, applied to the 44 current programmes from the repository's data and to the
candidates from the figures above:

- **Uptake (0–3)**: maximum of I, ranked among the 44. Ranks 1–11 score 3, 12–22 score 2, 23–33
  score 1 and 34–44 score 0. Candidates use the estimated rank.
- **Connectivity (0–3)**: sum of the strengths of a programme's influences, in and out. The
  quartiles over the 44 are 22.75, 31 and 45.5. Below the first quartile scores 0, up to the
  median 1, up to the third quartile 2, and above it 3. Candidates use the proposed links, which
  favours them a little, since not all of those links are verified.
- **Distinctness (0–2)**: the largest share of its matched works that another programme's query
  also matches. Under 10 % scores 2, 10–30 % scores 1, over 30 % scores 0. Measured pairs are from
  `audit.md` (Second-order Cybernetics 49.7 % in Cybernetics: 0; Free Energy Principle 14.8 % in
  Predictive Processing: 1; Complexity Economics 13.4 % in Agent-Based Modelling: 1). Unmeasured
  pairs take the background (median 1.2 %): 2. For econophysics the deciding share is the 49 % of
  Complexity Economics in its query, but that comes from 33's query containing the word. Seen
  from the candidate's side, 22 % of its matches are 33's, which scores it 1.
- **Complexity identity (0–2)**: 2 where the programme names itself in complexity terms or works
  in complexity institutions; 1 where it uses complexity concepts but belongs to another field's
  identity. Scored 1: Ecological Anthropology, Symbiogenesis & Holobiont Biology, EES,
  Biosemiotics, Actor-Network Theory, More-than-Human Anthropology, Commons & Polycentric
  Governance, Ecological Economics, Bayesian Brain, Predictive Processing, Basal Cognition, Gaia
  Theory. All others 2. This criterion is editorial.

| programme | uptake rank | strength sum | uptake | connectivity | distinct | identity | score |
|---|---|---|---|---|---|---|---|
| Cybernetics | 2 | 97 | 3 | 3 | 2 | 2 | **10** |
| Chaos Theory | 3 | 47 | 3 | 3 | 2 | 2 | **10** |
| Dissipative Structures & Synergetics | 5 | 75 | 3 | 3 | 2 | 2 | **10** |
| Agent-Based Modelling | 7 | 60 | 3 | 3 | 2 | 2 | **10** |
| Complexity Science | 10 | 81 | 3 | 3 | 2 | 2 | **10** |
| Phase Transitions & Critical Phenomena | 1 | 36 | 3 | 2 | 2 | 2 | **9** |
| Network Science | 4 | 35 | 3 | 2 | 2 | 2 | **9** |
| Cellular Automata | 8 | 34 | 3 | 2 | 2 | 2 | **9** |
| Systems Thinking | 9 | 41 | 3 | 2 | 2 | 2 | **9** |
| Artificial Life | 17 | 47 | 2 | 3 | 2 | 2 | **9** |
| Autopoiesis & Enactivism | 21 | 58 | 2 | 3 | 2 | 2 | **9** |
| General Systems Theory | 6 | 27 | 3 | 1 | 2 | 2 | **8** |
| Planetary Boundaries & Tipping Points | 13 | 33 | 2 | 2 | 2 | 2 | **8** |
| Systems Ecology | 16 | 31 | 2 | 2 | 2 | 2 | **8** |
| System Dynamics | 18 | 31 | 2 | 2 | 2 | 2 | **8** |
| Complex Adaptive Systems | 23 | 48 | 1 | 3 | 2 | 2 | **8** |
| Resilience Thinking | 24 | 52 | 1 | 3 | 2 | 2 | **8** |
| Catastrophe Theory | 11 | 18 | 3 | 0 | 2 | 2 | **7** |
| Assemblage Theory & New Materialism | 12 | 28 | 2 | 1 | 2 | 2 | **7** |
| Actor-Network Theory | 14 | 31 | 2 | 2 | 2 | 1 | **7** |
| Evolutionary Game Theory | 15 | 27 | 2 | 1 | 2 | 2 | **7** |
| *Econophysics & Sociophysics (candidate)* | *~19 (12–28)* | *~37* | *2* | *2* | *1* | *2* | ***7*** |
| *Embodied & Extended Cognition (candidate)* | *~19 (12–28)* | *~33* | *2* | *2* | *2* | *1* | ***7*** |
| Free Energy Principle & Active Inference | 30 | 51 | 1 | 3 | 1 | 2 | **7** |
| Complexity & Organisation | 33 | 38 | 1 | 2 | 2 | 2 | **7** |
| Complex Thought & Critical Complexity | 41 | 58 | 0 | 3 | 2 | 2 | **7** |
| More-than-Human Anthropology | 19 | 30 | 2 | 1 | 2 | 1 | **6** |
| Self-Organised Criticality | 22 | 20 | 2 | 0 | 2 | 2 | **6** |
| Social Systems Theory | 25 | 26 | 1 | 1 | 2 | 2 | **6** |
| Gaia Theory | 29 | 38 | 1 | 2 | 2 | 1 | **6** |
| Cynefin | 43 | 37 | 0 | 2 | 2 | 2 | **6** |
| Complexity Sociology | 44 | 33 | 0 | 2 | 2 | 2 | **6** |
| *Cultural Evolution (candidate)* | *~33 (30–34)* | *~29* | *1* | *1* | *2* | *1* | ***5*** |
| Commons & Polycentric Governance | 20 | 19 | 2 | 0 | 2 | 1 | **5** |
| Complexity Economics | 27 | 25 | 1 | 1 | 1 | 2 | **5** |
| Dynamic Systems Approach to Development | 35 | 26 | 0 | 1 | 2 | 2 | **5** |
| Urban Complexity & Scaling | 40 | 27 | 0 | 1 | 2 | 2 | **5** |
| Ecological Economics | 26 | 21 | 1 | 0 | 2 | 1 | **4** |
| Ecological Anthropology | 28 | 18 | 1 | 0 | 2 | 1 | **4** |
| Symbiogenesis & Holobiont Biology | 31 | 12 | 1 | 0 | 2 | 1 | **4** |
| Predictive Processing | 32 | 22 | 1 | 0 | 2 | 1 | **4** |
| Extended Evolutionary Synthesis | 34 | 26 | 0 | 1 | 2 | 1 | **4** |
| Collective Behaviour | 36 | 19 | 0 | 0 | 2 | 2 | **4** |
| Second-order Cybernetics | 39 | 33 | 0 | 2 | 0 | 2 | **4** |
| *Process Philosophy, if scored as a programme* | *~34 (33–37)* | *~13–18* | *0* | *0* | *2* | *1* | ***3*** |
| Bayesian Brain | 37 | 21 | 0 | 0 | 2 | 1 | **3** |
| Biosemiotics | 38 | 19 | 0 | 0 | 2 | 1 | **3** |
| Basal Cognition & Diverse Intelligence | 42 | 20 | 0 | 0 | 2 | 1 | **3** |

The current programmes' scores have a median of 7 and quartiles of 5 and 8.75. The five
programmes of the last batch score 3 to 5, so the two leading candidates would be stronger
additions by this measure than the last batch was. A new programme also starts with fewer
influences than an established one gathers, which these sums do not correct for.

**As a discipline, process philosophy** compares with the current disciplines by its out-going
links:

| discipline | influences out | strength sum |
|---|---|---|
| Dynamical Systems | 8 | 59 |
| Statistical Mechanics | 7 | 46 |
| Information Theory, Control Theory, Systems Biology, Evolutionary Computation | 3–4 (Systems Biology 1 out, 5 in) | 30–32 |
| Game Theory, Population Genetics, Population Ecology | 3–4 | 21–24 |
| Evolutionary Developmental Biology, Social Network Analysis | 1 | 6–8 |
| *Process Philosophy (proposed)* | *3–5* | *13–22* |

It would sit with the lighter disciplines, above the two with one link each.

**Ranking by relevance.** The ranking is econophysics, 4E, cultural evolution, then process
philosophy.
- Econophysics and 4E tie at 7. Econophysics goes first because it repairs a measurement fault in
  an existing band, and because it is complexity research by its own account.
- Cultural evolution scores 5.
- Process philosophy is last as a programme, though it is the cheapest addition with a clear
  gain in the story, as a discipline.

## Sources

Opened on 2026-10-20 unless marked. Crossref records give the DOI; “OpenAlex references” means the
work's reference list read through the pipeline's client.

- Seibt, J., “Process Philosophy”, *Stanford Encyclopedia of Philosophy* (first published 2012,
  substantive revision 26 May 2022), https://plato.stanford.edu/entries/process-philosophy/
  (*Process Studies*, its founders and publisher; societies; the 1929 *Process and Reality*;
  Rescher 1996; Nicholson & Dupré 2018; the links to self-organisation, the dynamical hypothesis
  and 4E).
- Rescher, *Process Metaphysics* (SUNY Press 1996), 10.1515/9781438417110. Nicholson & Dupré
  (eds), *Everything Flows* (Oxford 2018), 10.1093/oso/9780198779636.001.0001, and its manifesto
  chapter 10.1093/oso/9780198779636.003.0001.
- Stengers, *Penser avec Whitehead* (Seuil 2002, 582 pp.), per the review in *Méthodos* 6 (2006),
  10.4000/methodos.527. *Thinking with Whitehead* (Harvard 2011), per Desmet's review in *Process
  Studies* 40 (2011), 10.5840/process201140116.
- Deleuze, *Le Pli* (Minuit 1988), ch. 6, per the Purdue Deleuze seminar transcript of 10 March
  1987, https://deleuze.cla.purdue.edu/wp-content/uploads/2020/05/Leibniz-12-1987-03-10PDF.pdf,
  and the Whitehead Research Project encyclopedia entry on Deleuze (search summaries only).
- Latour, *What Is the Style of Matters of Concern?* (Van Gorcum 2008; lectures of 2005), record
  https://hal-sciencespo.archives-ouvertes.fr/hal-02057227 (abstract via search summary; the page
  refused the fetch).
- Bennett, *Vibrant Matter* (Duke 2010): the chapter on Bergson and Driesch from reviews and
  reading-group posts only.
- Cultural Evolution Society, home page and “History of cultural evolution”,
  https://culturalevolutionsociety.org/ and
  https://culturalevolutionsociety.org/about-cultural-evolution/history-of-cultural-evolution/
  (the 2015 workshop and the Jena attendance from a search summary of the society's pages).
- Cavalli-Sforza & Feldman 1981, 10.1515/9780691209357. Mesoudi, Whiten & Laland 2006,
  10.1017/s0140525x06009083 (OpenAlex references). Laland, Odling-Smee & Feldman 2000,
  10.1017/s0140525x00002417. Boyd & Richerson 1992, 10.1016/0162-3095(92)90032-y. Henrich &
  Boyd 2001, 10.1006/jtbi.2000.2202. Turchin 2003, 10.1515/9781400889310, with the series and
  description from https://press.princeton.edu/books/hardcover/9780691116693/historical-dynamics
  (search summary). Turchin, *Complex Population Dynamics*, 10.1515/9781400847280. Turchin 2008,
  10.1038/454034a. *Cliodynamics*, ISSN 2373-7530 (Crossref journal record). *Evolutionary Human
  Sciences*, 10.1017/ehs.2018.1 (its ties to the society not checked).
- Mantegna & Stanley 1995, 10.1038/376046a0 (OpenAlex references). Stanley et al. 1996,
  10.1016/0378-4371(95)00409-2 (OpenAlex references). Mantegna & Stanley 1999,
  10.1017/cbo9780511755767. Bouchaud & Potters 2003, 10.1017/cbo9780511753893. Bouchaud 2001,
  10.1088/1469-7688/1/1/307. Lux & Marchesi 1999, 10.1038/17290. Bak, Paczuski & Shubik 1997,
  10.1016/s0378-4371(97)00401-9. Galam, Gefen & Shapir 1982, 10.1080/0022250x.1982.9989929.
  Castellano, Fortunato & Loreto 2009, 10.1103/revmodphys.81.591. Gallegati, Keen, Lux & Ormerod
  2006, 10.1016/j.physa.2006.04.029. Ormerod 2016, 10.1140/epjst/e2016-60126-7. Chakrabarti &
  Chakraborti 2010, https://arxiv.org/abs/1010.3401.
- Newen & Gallagher, “4E Cognition”, *Open Encyclopedia of Cognitive Science* (MIT Press, 27
  August 2026), https://oecs.knowledgefutures.org/pub/c7fncv7f. Menary 2010,
  10.1007/s11097-010-9187-6. Newen, De Bruin & Gallagher 2018, 10.1093/oxfordhb/9780198735410.001.0001.
  Brooks 1991, 10.1016/0004-3702(91)90053-m. Hutchins 1995, 10.7551/mitpress/1881.001.0001. Clark,
  *Being There*, 10.7551/mitpress/1552.001.0001 (chapters 10.7551/mitpress/1552.003.0006 and
  .0007). Clark & Chalmers 1998, 10.1093/analys/58.1.7 (OpenAlex references). Wilson 2002,
  10.3758/bf03196322. Barsalou 2008, 10.1146/annurev.psych.59.103006.093639. Clark 2013,
  10.1017/s0140525x12000477. Adams & Aizawa, 10.1002/9781444391718.
- Repository: `src/data/*.json`, `WORK/importance/composite/index.json`, `fields.json`,
  `scale.json`, `WORK/importance/biblio/series.json`, `queries.json`, `canon.json`, and
  `WORK/landscape/audit.md`, `boundaries.md`, `candidates.md`, `overview.md`, all as of
  2026-10-20.
