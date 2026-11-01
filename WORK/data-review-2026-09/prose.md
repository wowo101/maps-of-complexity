# Prose review: src/data/descriptions.json

47 entries. Description length: mean 88 words, median 81, range 67–123. Entries 1–39 average 81 words; entries 40–53 (drafted later) average 104. Longest: 40 (123), 17 (116), 45 (112), 42/46/50 (109), 48 (108), 41/51 (107). Shortest: 11 (67), 9 (70), 34 (71).

## Cross-cutting patterns

1. **Meta-references “on this chart”: 3** (2, 21, 30). Remove all three: the page has two views, so “chart” is wrong in the network view, and the panel already lists each paradigm’s connections. Each is rewritten below as a plain statement of influence.
2. **Colons in summaries: 8** (2, 11, 13, 20, 30, 31, 38, 40). The summary is a single line, so a colon splits it into a label and a reveal. Rewritten as one clause.
3. **Colon reveals or announce-then-colon in descriptions: 9** (9, 12, 13, 14, 21, 39 ×2, 41, 42, 47). Colons that introduce a plain list (2, 16, 43, 46) or a definition (29) are acceptable. Only the reveals are rewritten.
4. **Semicolons: 35 of 47 descriptions** splice two sentences with a semicolon, usually “X did A; Y did B”. This is the house template and mostly harmless. Chains of two semicolons in 12, 14, 17, 30, 39 and 45 are split.
5. **Vague or ornamental closers: 11.** “the feedback loop stayed everywhere” (1), “marks its present standing” (7), “debate continues on what it explains” (12), “inherit the grid” (26), “runs on into diverse intelligence” (27), “keep the programme generative” (29), “keep it productive” (31), “keep the debate open” (40), “keep the question open” (41), “brought it into mainstream debate” (39), “on this chart it is where cybernetics … learned what a feedback loop does” (2). There is also a softer formula of ending with who “carries it on” or “keeps” it (4, 14, 45, 49, 52 and others). That formula is informative, so it stays wherever it names people.
6. **Flourishes, metaphors and personification carrying a claim: 12.** “reproduction needs no mystery, only logic” and “a pastime and … a computer” (26), “ran the connection backwards” (3), “filled out the picture” (8), “rewired it”, “from the ground up” and “closed the core” (14), “properties of populations, not particles” (21), “gave it substance” (7), “concepts … run on” (20), “details wash out” (22), “obituary for OR” (37), “Its physics runs through climate models” (42), “met cybernetics” (48).
7. **Contrastive framing: 9 instances.** Kept where it states the paradigm’s thesis against a belief the reader plausibly holds: 14 (communications, not people), 27 (Langton’s own formula), 39 (not confined to brains), 52 (summary: without a state or a market), 53 (not programmes in the brain), 17 (Brussels line more than Santa Fe), 4 (a vocabulary more than a theory – the name suggests a theory). Changed: 21 (“not particles”, epigram) and 29 (“rather than representation”, the only “rather than” in the file).
8. **Significance and self-ranking: 5.** “marks its present standing” (7), “confirm its place” (30), “in its own right” (20), “remains a living branch” (21), “credits the physics lineage” (34). Rewritten as plain statements.
9. **Summaries: 24 of 47 use the “X as Y” formula.** This is consistent and fine. Two are slogans: 11 (imperatives: “simulate…, watch the pattern emerge”) and 18 (“perceiving is predicting”). One gives the paradigm’s provenance rather than what it holds: 49. Entries 1 and 4 have small category slips (feedback called a science; “share laws as open systems”).
10. **Citation of works is inconsistent.** The dominant form is “Author’s Title (year)”. Exceptions:
    - Untitled books or papers: “Wiener’s 1948 book” (1), “Walter Buckley (1967)” (14), “Andy Clark’s 2013 target article” (18), “Parr, Pezzulo and Friston’s textbook (2022)” (12).
    - Bracketed author–year: “(Doolittle 1981, Dawkins 1982)” (41), “(Steffen et al. 2020)” and “(Barton 2023)” (42), but “(Zahler and Sussmann, 1977)” with a comma (24).
    - A journal given with no year: “(Kurtz and Snowden, IBM Systems Journal)” (51).

    Suggested rule: “Author’s Title (year)” for works named in the prose, and “(Author year)” with no comma for bare citations. Titles are unmarked plain text, because the panel renders `p.description` as text (`src/lib/view/details.ts:66`). Sentence-case titles therefore disappear into the sentence, e.g. “Life as we know it (2013) generalised it” (12) and “Animals in a bacterial world (2013)” (40). Consider a minimal italics markup in the renderer. That is outside this prose pass.
11. **Introducing people.** The implicit rule is a full name for the entry’s principal figures and surnames for supporting figures. It is broken inside single entries:
    - 20: “Smale’s horseshoe” comes before “Stephen Smale”.
    - 22: “Kadanoff” (surname) sits beside “Kenneth Wilson” (full name).
    - 29: “Hanne De Jaegher and Di Paolo”.
    - 38: “Howard Odum” and “H. T. Odum” for the same person.
    - 10: “Vespignani” is the only surname-only name among full names.

    These are fixed below.
12. **Tense** is consistent: past for the history, present for the current state. No change.
13. **Typography.** No em dashes, straight quotes or ASCII apostrophes in the file. One spelling error: “simple programmes” in the 26 summary should be “programs” (computer programs in British English). The paradigm name “Agent-Based Modeling” in `paradigms.json` uses the US spelling. That file is outside this pass.
14. **Internal inconsistencies found while pruning (not style):**
    - 16: “made quantitative in the 1990s” covers 2004 work.
    - 27: “demonstrated … open-ended novelty”, but the next sentence says Bedau’s open problems (open-endedness among them) remain open.
    - 8: “with chaos control and synchronisation” is ambiguous about whether these are among the core results.

    The rewrites resolve these without adding facts, apart from those noted below.

**Facts added in rewrites** (all well established; drop them if you prefer):
- Work titles: Wiener’s Cybernetics (1), Gleick’s Chaos (8), Buckley’s Sociology and Modern Systems Theory (14), Active Inference for the 2022 textbook (12), Ackoff’s “The Future of Operational Research Is Past” (37).
- First names: Leo Kadanoff (22), Matthew Cook (26), Ezequiel Di Paolo and Evan Thompson (29), Humberto Maturana (13).
- Expansions: ISSS (4), PPBS (37).
- Prigogine’s Nobel given as the prize in Chemistry (17).

---

## 1 Cybernetics
- Summary calls feedback and communication a “science”.
- Wiener’s book is not named, unlike the other works.
- “its second-order successor” is coy.
- The closer “the feedback loop stayed everywhere” is vague and ornamental; it is dropped.

**summary:** One science of feedback, control and communication for machines, organisms and societies.

**description:** Norbert Wiener, Arturo Rosenblueth and Julian Bigelow argued in 1943 that purposeful behaviour, in animals and anti-aircraft predictors alike, is feedback control. Wiener’s Cybernetics (1948) named the field, and the Macy conferences (1946–1953) brought McCulloch, Bateson, Shannon and von Neumann into it. Ashby added homeostasis and requisite variety, and Stafford Beer applied cybernetics to management. By the 1970s the programme had dispersed into artificial intelligence, control engineering and second-order cybernetics.

## 2 Control Theory
- Summary: colon reveal.
- “on this chart”, and the personification “learned what a feedback loop does”.
- “turned … into” reads like a flourish; “treated … as” is plainer.

**summary:** The mathematics of using feedback to hold a machine on target, and of proving that it stays stable.

**description:** Maxwell’s 1868 paper On Governors treated the steam-engine regulator as a stability problem in differential equations. Between the wars Bell Labs engineers added frequency-domain tools: Black’s negative-feedback amplifier (1927), Nyquist’s stability criterion (1932) and Bode’s plots. Kálmán’s state-space methods and filter (1960) recast the field for computers and spaceflight. Control theory is still a core engineering discipline, and cybernetics and system dynamics took their mathematics of feedback from it.

## 3 Information Theory
- “ran the connection backwards” is a metaphor.
- “underpins … supplies complexity science with” is stacked.
- Fact query, not changed: the H formula has the form of Boltzmann’s and Gibbs’s entropy. “was Boltzmann’s” compresses this.

**description:** Claude Shannon’s 1948 paper defined information as a quantity, entropy in bits, and proved that every channel has a capacity below which transmission can be made as reliable as desired. Shannon acknowledged that the entropy formula was Boltzmann’s, and Edwin Jaynes later reversed the borrowing, rebuilding statistical mechanics as inference. Kolmogorov added a complexity measure for individual objects. Coding and telecommunications rest on the discipline, and complexity science takes its measures of order, surprise and mutual information from it.

## 4 General Systems Theory
- Summary: “share laws as open systems” is garbled.
- A semicolon joins a verdict to an unrelated fact.
- “ISSS” is unexpanded.
- “carried its ideas on” is vague.

**summary:** Organisms, machines and societies as open systems governed by common laws, to be studied by one science.

**description:** Ludwig von Bertalanffy, a Vienna-trained biologist, argued from the 1930s that organisms are open systems exchanging matter and energy with their surroundings, and that the same principles – wholeness, hierarchy, equifinality – recur across disciplines. With Boulding, Rapoport and Gerard he founded the Society for General Systems Research in 1954. The programme produced a shared vocabulary more than a theory. The society renamed itself the International Society for the Systems Sciences (ISSS) in 1988, and systems thinking, systems ecology and Luhmann’s sociology took up its ideas.

## 5 Systems Thinking
- A long sentence is spliced with a semicolon.
- “reframed” is jargon.
- The closer “The field is alive in” is idiomatic filler.

**description:** C. West Churchman’s The Systems Approach (1968) took the systems idea out of operations research and into questions of purpose and values. Peter Checkland’s soft systems methodology (1981) and Russell Ackoff’s work on messes treated problems as negotiated between stakeholders. Peter Senge’s The Fifth Discipline (1990) turned Forrester’s feedback diagrams into a management bestseller, and Donella Meadows’s leverage points made them a tool for intervention. The field continues in critical systems thinking and in sustainability practice.

## 6 System Dynamics
- Closer: “runs on in” is a metaphor.

**description:** Jay Forrester, a servomechanism engineer at MIT, applied feedback-loop simulation to a General Electric supply chain in 1956 and called the result industrial dynamics. Urban Dynamics (1969) and World Dynamics (1971) scaled the method to cities and the planet. The Limits to Growth (1972), led by Donella Meadows with Dennis Meadows, Jørgen Randers and William Behrens, made the World3 model a public argument. Sterman’s Business Dynamics (2000) is the standard text. Climate simulators such as En-ROADS use the method today.

## 7 Complexity Science
- “to study such levels” is imprecise.
- “gave it substance” is vague.
- The closer “marks its present standing” inflates significance.

**description:** Warren Weaver named organised complexity in 1948, and Jane Jacobs applied the idea to cities in 1961. Philip Anderson’s More Is Different (1972) argued that each level of organisation has its own laws. In 1984 George Cowan, Murray Gell-Mann and Anderson set up the Santa Fe Institute to study such systems across physics, biology and economics. Its early work drew on Stuart Kauffman’s NK landscapes and autocatalytic sets, the edge-of-chaos idea taken from chaos theory and artificial life, and Bak’s self-organised criticality. The 2021 physics Nobel, given for work on complex physical systems with half of it to Giorgio Parisi, recognised the field.

## 8 Chaos Theory
- “filled out the picture” is vague.
- “made it public” names no book.
- “The core results were in by 1990, with chaos control and synchronisation” is ambiguous.
- “folded into” is a metaphor.

**description:** Edward Lorenz’s 1963 weather model showed that three simple equations can produce trajectories that never repeat and that diverge from any nearby start. Ruelle and Takens’s strange attractors (1971), Robert May’s review of the logistic map (1976), Feigenbaum’s universal period-doubling constant (1978) and Mandelbrot’s fractals extended the theory, and Gleick’s Chaos (1987) brought it to a general readership. The core results were in by 1990, the last of them chaos control and synchronisation, and the field then merged into nonlinear dynamics and complexity science.

## 9 Complex Adaptive Systems
- “gave the emerging field its central object:” is a colon reveal.
- “generalised the frame” is jargon.
- “underpins” is followed by a semicolon closer.

**description:** John Holland brought genetic algorithms and classifier systems to the Santa Fe Institute’s 1986 workshop and described the field’s central object as agents with internal models that aggregate into hierarchies, use tags to interact, and evolve together. Gell-Mann’s schemata, Simon Levin’s work on ecosystems and, later, Miller and Page’s Complex Adaptive Systems (2007) generalised the idea. Agent-based modelling and resilience thinking draw on it. Little new theory has appeared since Holland’s Signals and Boundaries (2012).

## 11 Agent-Based Modeling
- Summary is a slogan (colon plus imperatives).

**summary:** Explaining social patterns by simulating the individuals and local rules that generate them.

## 12 Active Inference
- “minimise one quantity: a free-energy bound” is announce-then-colon.
- Semicolon chain.
- The textbook is not named.
- “are its present form” is vague.
- The closer “debate continues on what it explains” is vague.

**description:** Karl Friston proposed in 2005 that perception and learning both minimise a free-energy bound on the surprise of sensory input, a quantity borrowed from the variational methods of Hinton and Dayan. In 2006, with Kilner and Harrison, he added action and named the idea the free-energy principle. Life as we know it (2013) extended it to any system with a Markov blanket, from cells to brains, and expected free energy added planning and curiosity. Parr, Pezzulo and Friston’s Active Inference (2022) and the papers on Bayesian mechanics set out its current form. What it explains is still disputed.

## 13 Second-order Cybernetics
- Summary: colon reveal.
- “turned cybernetics on itself:” is a colon reveal.
- Maturana is the only surname-only principal.

**summary:** Cybernetics of observing systems, which counts the observer as part of the system being described.

**description:** Heinz von Foerster’s Biological Computer Laboratory at Illinois (1958–1976) applied cybernetics to itself, on the grounds that a science of feedback must account for the scientist doing the observing. Margaret Mead’s 1967 call for a cybernetics of cybernetics named the approach. Gordon Pask’s conversation theory, Ernst von Glasersfeld’s radical constructivism and Humberto Maturana’s biology of cognition developed within it. After Pask’s death in 1996 and von Foerster’s in 2002 the tradition survives mainly through autopoiesis and enactivism.

## 14 Social Systems Theory
- “rewired it” is a metaphor.
- “rebuilt it from the ground up:” is a cliché plus a colon reveal.
- Semicolon chain.
- “closed the core” is unclear.
- Buckley’s work is not named.

**description:** Talcott Parsons’s The Social System (1951) made system and function the vocabulary of sociology, and Walter Buckley’s Sociology and Modern Systems Theory (1967) recast it with cybernetic feedback. Niklas Luhmann’s Soziale Systeme (1984) rebuilt the theory. In his account social systems consist of communications, not people. They reproduce themselves autopoietically and observe one another, and modern society is differentiated into function systems such as law, economy and science. Die Gesellschaft der Gesellschaft (1997) completed the core theory. His students continue the school, and Elena Esposito has applied it to financial futures and to algorithms (Artificial Communication, 2022).

## 16 Bayesian Brain
- “in the 1990s:” introduces a list that includes 2004 work.
- “Pouget and colleagues” is repeated.

**description:** Helmholtz’s idea of perception as unconscious inference was made quantitative from the 1990s on, in the Helmholtz machine (Dayan, Hinton, Neal and Zemel, 1995), in Knill and Pouget’s Bayesian brain hypothesis (2004), and in experiments by Wolpert and Körding showing that people combine sensory cues and priors close to the Bayesian optimum. Pouget and colleagues’ probabilistic population codes proposed how neurons might represent uncertainty. After their 2013 review, predictive processing and active inference absorbed the programme.

## 17 Self-Organisation Theory
- Semicolon chain.
- “the 1977 Nobel Prize followed” is vague.
- The final sentence is overloaded (“take their complexity from it more than from Santa Fe”).

**description:** Ilya Prigogine’s Brussels school showed from 1967 that systems driven far from thermodynamic equilibrium can form dissipative structures – convection cells, chemical clocks – that maintain order by exporting entropy; Prigogine received the 1977 Nobel Prize in Chemistry. Hermann Haken’s synergetics in Stuttgart derived the same patterns from order parameters and the slaving principle, and Scott Kelso applied it to coordinated movement. Prigogine and Stengers’s Order out of Chaos (1984) brought the ideas to a wide readership. Complexity science took over the formal results. Through Stengers, who turned to the philosophy of science and cosmopolitics, the Brussels line also reached the humanities, where Latour, DeLanda, Tsing and British complexity sociology draw on it more than on Santa Fe.

## 18 Predictive Processing
- Summary ends in a slogan (“perceiving is predicting”).

**summary:** The brain as a hierarchy in which each level predicts the one below and passes only prediction errors upward.

## 20 Dynamical Systems
- Summary: colon list.
- Smale is cited by surname before his full name.
- “in its own right” is filler.
- “concepts … run on” is a metaphor.

**summary:** The qualitative mathematics of change, studying attractors, stability and bifurcations in phase space.

**description:** Henri Poincaré, working on the three-body problem from 1881, replaced solving equations with studying the geometry of all their solutions in phase space, and Lyapunov defined stability in 1892. Mary Cartwright and J. E. Littlewood found chaotic solutions of a forced oscillator in 1945, a result that led through Levinson to Stephen Smale’s horseshoe. Birkhoff, Andronov and Pontryagin, then Kolmogorov, Arnold and Moser (KAM theory) and Smale’s work on structural stability built the modern subject. It is a branch of mathematics, and chaos theory, catastrophe theory and self-organisation theory take their concepts from it.

## 21 Statistical Mechanics
- Colon reveal ending in an epigram (“populations, not particles”).
- “on this chart”.
- “living branch” is a metaphor.

**description:** Maxwell’s velocity distribution (1859), Boltzmann’s entropy formula and H-theorem, and Gibbs’s ensembles (1902) explained thermodynamics as the statistics of molecules, with temperature, pressure and entropy as properties of large populations of them. Einstein’s Brownian motion (1905) and Onsager’s reciprocal relations (1931) extended it to fluctuations and to systems out of equilibrium. Information theory, phase transitions, dissipative structures and Hopfield networks all draw on it, and it is still an active branch of physics.

## 22 Phase Transitions & Critical Phenomena
- Summary: “wildly” is an intensifier, and “behave identically” overstates.
- “details wash out” is a metaphor.
- Kadanoff appears by surname next to “Kenneth Wilson”.

**summary:** How matter changes state, and why very different systems behave alike near the critical point.

**description:** Ising’s 1925 model of a magnet, Landau’s theory of order parameters (1937) and Onsager’s exact solution of the two-dimensional Ising model (1944) posed the problem. Leo Kadanoff’s block spins and Kenneth Wilson’s renormalisation group (1971) solved it, showing that near a critical point microscopic details cease to matter and systems fall into universality classes with the same exponents. Parisi’s spin-glass theory (1979) extended it to disorder. Self-organised criticality, network science and complexity science take their ideas of scaling and universality from it.

## 26 Cellular Automata
- Summary misspells “programmes” for computer programs.
- Flourishes: “needs no mystery, only logic”, and the zeugma “a pastime and … a computer”.
- “inherit the grid” is a metaphor.

**summary:** Grids of cells updating by local rules, showing how simple programs produce complex behaviour.

**description:** John von Neumann, prompted by Stanislaw Ulam, designed a self-reproducing automaton on a grid in the early 1950s to show that a machine following logical rules can reproduce itself. John Conway’s Game of Life (1970) became a popular pastime and was later shown to be Turing-complete. Stephen Wolfram’s 1983 classification of elementary rules and A New Kind of Science (2002) made cellular automata a research programme, and Matthew Cook’s proof that Rule 110 is universal (presented 1998, published 2004) was its last core result. Artificial life and agent-based modelling took over its grids and local rules.

## 27 Artificial Life
- “demonstrated … open-ended novelty” contradicts the next sentence.
- “open problems remains largely open” is a word-play epigram.
- “runs on into” is a metaphor.

**description:** Christopher Langton convened the first artificial life workshop at Los Alamos in 1987 and defined the field as the study of life as it could be, not only as it is. Craig Reynolds’s boids (1987), Thomas Ray’s Tierra (1991), Karl Sims’s evolved virtual creatures (1994) and the Avida experiments explored flocking, digital evolution and open-ended novelty. Most of the open problems in Bedau’s 2000 list are still unsolved, and work on evolved bodies continues in diverse intelligence.

## 28 Self-Organised Criticality
- “overreached” is an unexplained verdict.
- “settled into” is a metaphor.

**description:** Per Bak, Chao Tang and Kurt Wiesenfeld’s 1987 sandpile model showed that a slowly driven system can arrive at criticality on its own, without an external parameter being tuned, and that power-law avalanches and 1/f noise follow. Bak and Sneppen applied it to punctuated evolution. Forest fires, earthquakes and, from Beggs and Plenz (2003), neuronal avalanches were proposed as instances. Bak’s How Nature Works (1996) claimed more than the evidence supported, and after his death in 2002 the field merged into the wider study of criticality.

## 29 Autopoiesis & Enactivism
- Summary is two clauses on a semicolon.
- “rather than representation”.
- The final sentence mixes sources and successors, and “keep the programme generative” is vague.
- “De Jaegher and Di Paolo” is inconsistent (full name beside surname).

**summary:** Living systems as networks that produce their own components, and cognition as the sense-making of such a system in its world.

**description:** Humberto Maturana and Francisco Varela defined living systems in 1972 as autopoietic: networks of processes that produce the components that produce the network, closed in organisation while coupled to their surroundings. The Embodied Mind (Varela, Thompson and Rosch, 1991) extended this into enactivism, which rejects the representational view of cognition and treats it as embodied action, drawing on phenomenology and Buddhist psychology. The programme also took up Susan Oyama’s developmental systems and Thelen and Smith’s dynamic systems. Hanne De Jaegher and Ezequiel Di Paolo’s participatory sense-making (2007) and Evan Thompson’s Mind in Life (2007) developed it, and Luhmann, artificial life and active inference borrowed from it.

## 30 Game Theory
- Summary: colon reveal.
- Semicolon chain.
- “confirm its place” is self-ranking.
- “on this chart it is the root of”.

**summary:** The mathematics of what rational players do when each one’s outcome depends on the others’ choices.

**description:** John von Neumann proved the minimax theorem for two-person zero-sum games in 1928, and with Oskar Morgenstern extended the framework to economics in Theory of Games and Economic Behavior (1944). John Nash’s equilibrium (1950) covered non-cooperative games in general. Harsanyi added incomplete information, and Schelling focal points and credible commitment. Game theorists have received economics Nobel prizes since 1994, and evolutionary game theory and operations research drew on the field.

## 31 Evolutionary Game Theory
- Summary: colon reveal.
- “made it dynamical” is circular.
- “added structure” is vague.
- The closer “keep it productive” is vague.

**summary:** Strategies treated as inherited traits, and what evolves when fitness depends on what others in the population do.

**description:** John Maynard Smith and George Price’s 1973 paper on animal conflict replaced rational players with populations of inherited strategies and defined the evolutionarily stable strategy, a Nash equilibrium that selection cannot invade. Taylor and Jonker’s replicator dynamics (1978) described how strategy frequencies change over time. Robert Axelrod’s tournaments (1984) showed how cooperation can evolve among egoists, and Nowak and May’s spatial games (1992) added spatial structure. Nowak, Sigmund and colleagues continue the work, mainly on the evolution of cooperation.

## 32 Resilience Thinking
- The first sentence carries three claims.
- “carried its thresholds to the scale of the whole Earth” is inflated.

**description:** C. S. Holling’s 1973 paper distinguished resilience, the disturbance a system can absorb without changing state, from engineering stability. He read fishery collapses and spruce budworm outbreaks as shifts between domains of attraction, which later work modelled with catastrophe theory. Gunderson and Holling’s Panarchy (2002) added the adaptive cycle and nested scales. Carl Folke and Brian Walker built the Resilience Alliance and the Stockholm Resilience Centre around social-ecological systems, and Marten Scheffer showed how regime shifts can be anticipated. The IPCC now uses its definition, and the planetary boundaries (2009) applied its idea of thresholds to the Earth as a whole.

## 33 Complexity Economics
- “lock-in ordinary” is epigrammatic.

**description:** W. Brian Arthur’s increasing-returns economics, worked out from 1979 and presented at the Santa Fe Institute’s 1987 economics workshop convened by Kenneth Arrow and Philip Anderson, argued that positive feedback makes outcomes path-dependent and lock-in common. The SFI artificial stock market (1994), Doyne Farmer’s econophysics, Alan Kirman’s heterogeneous agents and Eric Beinhocker’s synthesis (2006) followed. After the 2008 crisis, network models of financial contagion and agent-based macroeconomics brought the programme into central-bank research.

## 34 Connectionism & Deep Learning
- “turned it into the machine-learning industry” overstates.
- “credits the physics lineage” is a metaphor.

**description:** Frank Rosenblatt’s perceptron (1958) learned to classify by adjusting connections, building on the McCulloch–Pitts neuron. After a long lull John Hopfield’s 1982 network, a spin-glass model, and Hinton’s Boltzmann machines reconnected the field to statistical mechanics, and backpropagation (Rumelhart, Hinton and Williams, 1986) made deep networks trainable. AlexNet (2012) and the transformer (2017) made it the basis of the machine-learning industry. The 2024 physics Nobel to Hopfield and Hinton recognised its roots in physics.

## 37 Operations Research & Systems Analysis
- “PPBS” is unexpanded.
- “obituary for OR as a paradigm” is a metaphor, and the paper is not named.

**description:** Begun at Bawdsey in 1937 as British scientists tuned radar defence, operational research grew under Patrick Blackett into a way of studying operations quantitatively; Philip Morse led its American counterpart for the US Navy. George Dantzig’s simplex method (1947) gave it linear programming, and RAND’s systems analysis, codified by Hitch and McKean (1960), extended it to strategy and, through the Planning-Programming-Budgeting System (PPBS), to federal budgeting. Ackoff’s 1979 paper The Future of Operational Research Is Past pronounced the paradigm over and marks the point where systems thinking took over.

## 38 Systems Ecology
- Summary: colon reveal.
- One person is named two ways (“Howard Odum” and “H. T. Odum”).
- “closed the programme” is a metaphor.

**summary:** Ecosystems as energy circuits, with trophic flows measured, diagrammed and simulated for the whole system.

**description:** Eugene Odum’s Fundamentals of Ecology (1953) put energy flow at the centre of ecology, and his brother Howard T. Odum’s Silver Springs study (1957) produced the first full ecosystem energy budget. The International Biological Program (1964–1974) funded ecosystem-scale modelling, and Bernard Patten’s four-volume Systems Analysis and Simulation in Ecology (1971–1976) made simulation standard. Howard Odum’s energy systems language and emergy accounting were the programme’s last major contributions, in the 1990s. Resilience thinking took over its view of the ecosystem as a whole.

## 39 Diverse Intelligence
- Two colon reveals and a semicolon chain.
- The closer “brought it into mainstream debate” is vague.

**description:** Michael Levin’s Tufts group and the basal-cognition community argue that problem-solving is not confined to brains. In their account cells and tissues navigate anatomical and physiological spaces, and bioelectric signalling encodes the target form a body grows towards. Founding statements appeared in 2015 (Pezzulo and Levin; Pamela Lyon’s cognitive cell; Friston, Levin, Sengupta and Pezzulo), and Xenobots (2020, with Josh Bongard) supplied an engineered proof of concept. The programme is young and contested, and anthrobots (2023) and wide press coverage have made it known well beyond biology.

## 40 Symbiogenesis & Holobiont Biology
- The longest entry (123 words).
- Summary: colon reveal.
- “bore her out” is idiomatic.
- “the claim widened:” is a colon reveal.
- The coinage clause is buried mid-sentence.
- The closer “keep the debate open” is vague.

**summary:** Organisms as communities, from the cell as merged bacteria to the body as a host that develops with its microbes.

**description:** Lynn Margulis argued in 1967 that mitochondria and chloroplasts descend from free-living bacteria taken in by other cells. Russian biologists such as Mereschkowski and Kozo-Polyansky had proposed as much decades earlier, and Margulis brought their work into English. Ribosomal RNA sequencing confirmed her account from 1975, with the phylogenies of Schwartz and Dayhoff (1978) among the evidence. From 2007 the claim widened to holobionts, hosts such as corals, squid and mammals that develop with their microbes. Margulis coined the term in 1990–91, independently of Adolf Meyer-Abich’s use of it in 1943. Margaret McFall-Ngai’s Animals in a bacterial world (2013) set out the programme, and Nancy Moran and others have criticised the hologenome concept.

## 41 Gaia Theory
- “from the search for life on Mars:” is a colon reveal.
- The closer “keep the question open” is vague.
- “Daisyworld” lacks a noun.

**description:** James Lovelock came to Gaia through the search for life on Mars. With Dian Hitchcock (1967) he argued that a living planet shows itself in an atmosphere far from chemical equilibrium. He named the hypothesis in 1972 and, with Lynn Margulis, who supplied the microbial mechanisms, framed it in 1974 as homeostasis of the atmosphere by the biosphere. Lovelock read Gaia through cybernetics, Margulis increasingly through autopoiesis. Darwinian critics (Doolittle 1981, Dawkins 1982) asked how natural selection could produce regulation at the scale of a planet, and Watson and Lovelock’s Daisyworld model (1983) was the first answer. Timothy Lenton, Doolittle himself and Bruno Latour have since returned to the question.

## 42 Earth System Science
- “Its physics runs through climate models” is a metaphor.
- “recognised both with Giorgio Parisi” is a garbled Nobel clause.
- Colon before the evidence for the dispute.

**description:** NASA’s Earth System Sciences Committee under Francis Bretherton drew its diagram of the coupled Earth in 1986, and the International Geosphere-Biosphere Programme (1987–2015) built an international field around it. Its physical core is climate modelling, from Syukuro Manabe’s general circulation models to Klaus Hasselmann’s stochastic climate models, which built on Lorenz; Manabe and Hasselmann shared the 2021 physics Nobel with Giorgio Parisi. The Amsterdam Declaration of 2001 described the Earth as a single self-regulating system. Whether the field descends from Gaia is disputed. Leading Earth system scientists name Gaia as one inspiration (Steffen et al. 2020), while an archival study (Barton 2023) finds no trace of it in NASA’s committee papers.

## 43 Planetary Boundaries & Tipping Points
- Summary: “the safe space … inside those limits” is loose. Rockström’s term is “safe operating space”.

**summary:** Thresholds at which the Earth system can tip, and the safe operating space for human activity inside them.

## 44 Ecological Anthropology
- The first sentence carries two works, the Maring, Odum and the 1971 essay.
- “made human populations one ecological population” is compressed.

**description:** Clifford Geertz’s Agricultural Involution (1963) compared Indonesian farming systems as ecosystems. Roy Rappaport’s Pigs for the Ancestors (1968), drawing on Odum’s ecology, read the ritual cycle of the Maring of New Guinea as a homeostat that kept pigs, people and gardens in balance, and his 1971 essay on ritual and cybernetics made the model explicit. Andrew Vayda treated human populations as one ecological population among others. By 1975 Vayda and Bonnie McCay were criticising the approach’s assumption of equilibrium, and symbolic, historical and political ecologies replaced it in the 1980s. Tim Ingold’s relational anthropology grew partly out of that critique.

## 45 Actor-Network Theory
- Summary: “no system standing above them” is personification.
- Semicolon chain.
- The final sentence stacks three prepositional phrases before its subject.

**summary:** Society traced as networks of human and non-human actors, without an overarching system.

**description:** Michel Callon, Bruno Latour, Madeleine Akrich and John Law built actor-network theory at the Paris École des Mines in the 1980s, first to explain how scientific facts and technologies are made. Scallops, microbes and instruments count as actors alongside people, and a society is held together by networks of translation, which Latour held to be more supple than a system. In 2012 Latour and colleagues turned the approach against agent-based models, arguing that there is more complexity in the elements than in the aggregates. Latour carried it into the Anthropocene, with Isabelle Stengers’s cosmopolitics and his Gaia work with Timothy Lenton, until his death in 2022. Annemarie Mol’s studies of medicine continue it.

## 46 More-than-Human Anthropology
- The Haraway sentence needs re-reading: an appositive plus two participial clauses.
- “takes its challenge from” is unclear.

**description:** Tim Ingold’s The Perception of the Environment (2000) joined Bateson’s ecology of mind, Gibson’s ecological psychology and Susan Oyama’s developmental systems into an anthropology of organisms in their environments. Multispecies ethnography followed with Eduardo Kohn’s How Forests Think (2013), Anna Tsing’s The Mushroom at the End of the World (2015), which takes up a challenge from Prigogine and Stengers, and Marisol de la Cadena’s Earth Beings (2015). Donna Haraway’s Staying with the Trouble (2016) set sympoiesis, making-with, against the self-making of autopoiesis and joined it to Margulis’s symbiogenesis. She took the term from Beth Dempster, who had coined it within systems theory in 1998. Tsing’s Feral Atlas (2020) maps the patchy Anthropocene.

## 47 Assemblage Theory & New Materialism
- “turned this into assemblage theory:” is a colon reveal.

**description:** Manuel DeLanda’s A Thousand Years of Nonlinear History (1997) read cities, economies and languages as dissipative structures, and Intensive Science and Virtual Philosophy (2002) rebuilt Deleuze’s philosophy on state spaces, attractors and bifurcations. A New Philosophy of Society (2006) made this into assemblage theory, in which wholes emerge from parts that remain detachable and complexity science supplies the mechanisms. Karen Barad’s agential realism (2007) and Jane Bennett’s vibrant matter (2010) widened it into the new materialisms, a name DeLanda and Rosi Braidotti coined in the late 1990s. Dave Snowden draws on DeLanda for Cynefin.

## 48 General & Critical Complexity
- “met cybernetics” is personification.
- The closer “Morin died in May 2026.” is disconnected from the rest; it is moved to the first mention.

**description:** Edgar Morin, who died in May 2026, encountered cybernetics, von Neumann’s automata and von Foerster’s order from noise at the Salk Institute around 1970, and built on them La Méthode (six volumes, 1977–2004) and Introduction à la pensée complexe (1990). In 2005 he called the Santa Fe programme restricted complexity, still inside the epistemology of classical science, and set general complexity against it. Paul Cilliers’s Complexity and Postmodernism (1998) read complex systems through connectionism and Derrida, and his Stellenbosch students, among them Rika Preiser and Minka Woermann, joined his critical complexity to Morin’s. Alicia Juarrero’s Dynamics in Action (1999) grounded intentional action in dissipative structures and context-sensitive constraints.

## 49 Complexity Sociology
- Summary states the paradigm’s provenance, not what it holds.
- “carry it on” is formulaic.

**summary:** Societies as open, dissipative systems, studied case by case more than by simulation.

**description:** Reed and Harvey’s The New Science and the Old (1992) and their dissipative social systems (1994) began a British complex realism, which David Byrne carried into case-based social science. John Urry’s Global Complexity (2003) and the complexity turn he announced in 2005 brought complexity into sociology and cultural theory, and Sylvia Walby used it to rethink how systems of inequality intersect (2007), against Luhmann’s closed systems. Byrne and Callaghan (2014) set this European line against Santa Fe’s micro-emergence by simulation. Brian Castellani’s map of the complexity sciences and the CECAN evaluation centre (from 2016) continue it.

## 51 Cynefin & Anthro-complexity
- The citation has no year inside it and sits mid-clause.
- Semicolon splice.
- “– hence anthro-complexity” is a flourish.

**description:** Dave Snowden began Cynefin at IBM in 1999, and Cynthia Kurtz co-created its 2003 form (Kurtz and Snowden, IBM Systems Journal), with the domains known, knowable, complex and chaotic. The complex domain calls for safe-to-fail probes before analysis. Its account of constraints comes from Alicia Juarrero, and its view of complexity draws on Paul Cilliers and Manuel DeLanda. Snowden set it against systems thinking, which he placed in the knowable domain, and against agent-based simulation of people, who carry identity and intent; the name anthro-complexity comes from this. The Harvard Business Review article with Mary Boone (2007) spread it, and the EU’s 2021 field guide to managing crises applied it.

---

**No change:** 10, 24, 50, 52, 53. Descriptions only need no change in 11, 18 and 43, where just the summary changes.

Minor points left as they are:
- 10: “Vespignani” is the only surname-only name among full names. Add “Alessandro” if you want full consistency.
- 24: “everything from … to” is mild hyperbole.
- 50, 52 and 53 are long but carry names, not ornament.
