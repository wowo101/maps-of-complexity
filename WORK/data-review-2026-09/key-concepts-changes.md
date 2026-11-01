# Key concepts (“Ideas”) – changes, 2026-09-28

The final lists and mappings are in `key-concepts.json`; they were applied to the data, which has moved on
since (44 of the 47 paradigms' lists in `src/data/paradigms.json` still contain exactly these ideas).
There are 305 ideas across 47 paradigms (5–8 each), under 298 distinct names. 284 are linked and
21 stay null, each with its reason in `null_reasons`. Before: 331 ideas, 224 linked and 107 null.
All 270 distinct targets were fetched from the parse API on 2026-09-28. Every page exists, and
every `#Section` exists as a heading or, for `Ralph D. Stacey#Stacey Matrix`, as an `{{anchor}}`.
Seven names are shared across paradigms, each with one mapping: Feedback loops (1, 6),
Emergence (4, 7), Edge of chaos (7, 27), Autopoiesis (14, 29), Operational closure and
structural coupling (14, 29), Order parameters (17, 22) and Structural stability (20, 24). No idea
name clashes with a person’s name in `wikipedia.json`.

Links into a person’s article follow Wolfgang’s rule: only a section headed by the idea, or by
the proponent’s named theory, counts. Generic Work, Career, Life and work, Philosophical work
and Professional background sections were rejected. That rule turned seven of the reports’
proposals into nulls or trims: Arthur, Rappaport, Stengers, Kohn, Bennett, Schöner and Cilliers,
plus Stacey’s Work section for complex responsive processes. The person-article sections that
were accepted are Russell L. Ackoff#Purposeful systems, Niklas Luhmann#Systems theory, Sylvia
Walby#Social theory, Complexity theory, John Urry (sociologist)#Complexity theory, Linda B.
Smith#Dynamic Systems Theory, Elinor Ostrom#“Design principles…”, Ralph D. Stacey#Stacey
Matrix, and the Edgar Morin sections (see 48).

Unchanged: 8, 20, 21, 32, 34, 43.

## 1 Cybernetics
- Removed: Control and communication. It is Wiener’s subtitle, not a concept.
- Added: Black box → `Black box`. It is Ashby’s concept, and the article covers the cybernetic sense (Ashby, Wiener).
- Relinked: Circular causality → `Cybernetics#Key concepts and theories`, which defines feedback as “forming a circular causal relationship”. The obvious titles are traps (“Circular cause and consequence”, “Causal loop”).
- Relinked: Purposeful behaviour → `Teleology#Cybernetics`, which covers the Rosenblueth–Wiener–Bigelow classification.
- Relinked: Order from noise → `Self-organization in cybernetics`, which names von Foerster’s 1960 principle.
- Kept: Homeostasis → `Homeostasis`, whose lead notes the cybernetic use. `Homeostat` is the alternative if the idea is meant as Ashby’s device.

## 2 Control Theory
- Relinked: Stability criteria → `Stability criterion`, the control-theory list article.

## 3 Information Theory
- Removed: Bits. The unit is already inside “Entropy”.
- Added: Kolmogorov complexity → `Kolmogorov complexity`. The description names it, and no idea carried it.

## 4 General Systems Theory
- Relinked: Isomorphism → `International Society for the Systems Sciences#History`. The section quotes the SGSR’s first aim, “to investigate the isomorphy of concepts, laws, and models”. The maths article is a trap.
- Relinked: System hierarchy → `Systems theory#Properties of general systems`, which covers the hierarchy of systems and holons. Hierarchy theory is ecology-only.
- Reordered: Isomorphism moves up, as the programme’s core claim.

## 5 Systems Thinking
- Relinked: Purposeful systems → `Russell L. Ackoff#Purposeful systems`. The section is about Ackoff and Emery (1972) by name.

## 6 System Dynamics
- Renamed: Time delays → “Delays and the Forrester effect” → `Bullwhip effect`. The article says the effect first appeared in *Industrial Dynamics* (1961), “also known as the Forrester effect”, and is caused by misperceived feedback and delays. “Time delay” goes to the generic *Delay*, a trap.
- Removed: Policy design. It has no article.
- Added: Causal loop diagrams → `Causal loop diagram`, the method’s second notation beside stock and flow.

## 7 Complexity Science
- Removed: Transdisciplinary synthesis. It names SFI’s aim, not a concept, and `Transdisciplinarity` is a trap. The metabolic-scaling articles do not mention SFI, so “Scaling laws” was not substituted.
- Relinked: Complexity measures → `Complexity#Varied meanings`, the section that Wikipedia’s own redirects “Measures of complexity” and “Complexity measure” land in.
- Reordered: Organised complexity moves up to third.

## 9 Complex Adaptive Systems
- Removed: Aggregation and tagging. No article covers Holland’s tags.
- Added: Classifier systems → `Learning classifier system`. It covers Holland’s 1976 system, and the description names it.
- Removed: Perpetual novelty. It has no coverage beyond a quotation in Arthur’s article and is partly carried by Co-evolution.
- Relinked: Internal models → `Complex adaptive system#Adaptation mechanisms`. The section opens with internal models and schemas. `Internal model` is a disambiguation page.

## 10 Network Science
- Relinked: Network topology → `Complex network`, which is defined by “non-trivial topological features”. `Network topology` is the telecoms article, a trap.
- Removed: Higher-order networks. No article exists, and `Hypergraph` is pure maths.
- Added: Multilayer networks → `Multidimensional network`, the main article for `Network science#Multilayer networks`. It carries the current frontier that the description points to.

## 11 Agent-Based Modelling
- Renamed and relinked: Bottom-up modeling → “Bottom-up modelling” → `Agent-based model#Theory`, which sets out the generative, bottom-up logic. `Bottom-up` is a disambiguation page.
- Renamed: Emergent behavior → “Emergent behaviour”, keeping the link `Emergence` (the same target as “Emergence” in 4 and 7).
- Removed: Individual agents and Local interactions. They restate the definition, and neither has an article.
- Added: Artificial societies → `Artificial society`. It is Epstein and Axtell’s own term, and the article credits them.
- Added: Pattern-oriented modelling → `Pattern-oriented modeling`. It is the field’s validation method, and the article treats it as agent-based.

## 12 Active Inference
- Merged: Expected free energy and Epistemic and pragmatic value become “Expected free energy (epistemic and pragmatic value)”, left null. Expected free energy is by definition the sum of the two, and no article covers it.
- Relinked: Markov blankets → `Markov blanket#In cognitive science`. The bare article is the Bayesian-network notion.
- Relinked: Policy selection → `Free energy principle#Optimal decision (game) theory`, where policies that minimise free energy lead to high-utility states.
- Kept null: Bayesian mechanics (reason in the JSON).

## 13 Second-order Cybernetics
- Removed: Circularity. It overlaps Self-reference here and Circular causality in 1, and the *Circularity* article is geometric, a trap.
- Relinked: Observing systems → `Second-order cybernetics#Participant observers`, which is von Foerster’s observers inside the system.

## 14 Social Systems Theory
- Merged: Communication and Meaning systems become “Communication and meaning” → `Niklas Luhmann#Systems theory`. That section treats both: “the contingency of meaning … a theory of communication”.
- Merged: Structural coupling becomes “Operational closure and structural coupling” → `Autopoiesis#Meaning`, shared with 29. The section has both terms and Luhmann’s sociological use. Bare “Structural coupling” goes to *Coupling (computer programming)*, a trap.
- Reordered: Luhmann’s ideas come first, and Social systems (Parsons) goes last.

## 16 Bayesian Brain
- Removed: Uncertainty representation. It is carried by Probabilistic population codes and has no article of its own.
- Relinked: Probabilistic population codes → `Bayesian approaches to brain function#Neural coding`, which names Pouget, Zemel, Deneve and Latham.
- Relinked: Bayes-optimal behaviour → `Bayesian approaches to brain function#Psychophysics`, which names Knill, Körding and Wolpert. With this, the article that “Bayesian brain” redirects to is linked for the first time.

## 17 Self-Organisation Theory
- Relinked: Dissipative structures → `Dissipative system#Dissipative structures in thermodynamics`, the Prigogine section. The article lead is general.
- Relinked: Non-equilibrium phase transitions → `Synergetics (Haken)`. The lead is self-organisation of non-equilibrium systems from the laser, and Haken’s book is subtitled “nonequilibrium phase transitions”. This keeps the Brussels/Stuttgart pairing, so data-review §4 is untouched.

## 18 Predictive Processing
- Relinked: Prediction error minimisation → `Predictive coding#General framework`.
- Relinked: Hierarchical prediction → `Predictive coding#Neural theory in predictive coding`, which covers the hierarchically stacked levels of prediction and error neurons.
- Relinked: Controlled hallucination → `Being You: A New Science of Consciousness#Summary`. The section explains the term by name and carries no maintenance tag.
- Removed: Canonical microcircuits. It has no coverage (the only hit is a model type in Dynamic causal modeling) and is a detail of the hierarchy idea.

## 22 Phase Transitions & Critical Phenomena
- Relinked: Scaling → `Widom scaling`, the scaling hypothesis of critical phenomena. *Scale invariance* is generic.
- Added: Ising model → `Ising model`. The description opens with it, and no idea carried it.

## 24 Catastrophe Theory
- Removed: Bifurcation sets. No article exists, and *Bifurcation diagram* is the dynamical-systems namesake.
- Removed: Discontinuous change. It restates the subject, and the Hysteresis article does not mention catastrophes.
- Added: Caustics → `Catastrophe theory#Optics`. It is the application that survived (Arnold, Berry).

## 26 Cellular Automata
- Removed: Discrete dynamics. It is a property of every CA, not an idea, and it has no article in this sense.
- Added: Computational irreducibility → `Computational irreducibility`, Wolfram’s central claim. The article carries Primary sources, Original research and More citations tags. `Reversible cellular automaton` is the alternative (the Toffoli, Margolus and Zuse line).

## 27 Artificial Life
- Relinked: Open-ended evolution → `Artificial life#Philosophy`, which defines “Open-Ended Evolution (OEE)” in bold as the field’s central goal. It shares the section with Life-as-it-could-be.
- Removed: Computational autopoiesis. It has no coverage and is carried by the Autopoiesis edge.
- Added: Artificial chemistry → `Artificial chemistry`, a core ALife strand (McCaskill, Fontana).
- Reordered: Open-ended evolution moves to second.

## 28 Self-Organised Criticality
- Removed: Criticality without tuning. It restates the paradigm’s name.
- Relinked: Power-law avalanches → `Self-organized criticality#Overview`, where BTW 1987 yields power laws and 1/f noise. The proposed `Power law#Power-law probability distributions` never mentions avalanches or SOC.

## 29 Autopoiesis & Enactivism
- Merged: Structural coupling and Operational closure become “Operational closure and structural coupling” → `Autopoiesis#Meaning`, shared with 14. The section says “autonomous and operationally closed” and “structurally coupled with their medium”.

## 30 Game Theory
- Relinked: Minimax → `Minimax theorem`. The idea is von Neumann’s 1928 theorem, and *Minimax* is mainly the decision rule.
- Removed: Strategic interaction. It pointed at the discipline’s own article.
- Added: Prisoner’s dilemma → `Prisoner's dilemma`. Tucker, Flood, Dresher and Rapoport are here for it, and EGT rests on it.

## 31 Evolutionary Game Theory
- Relinked: Hawk–dove game → `Chicken (game)#Hawk–dove`, the biological version.

## 33 Complexity Economics
- Merged: Increasing returns and Path dependence and lock-in become “Increasing returns, path dependence and lock-in” → `Path dependence`. The article names increasing returns and lock-in as the drivers and cites Arthur. “Increasing returns” redirects to *Diminishing returns* (trap), and the proposed `W. Brian Arthur#Work` is a generic section.

## 37 Operations Research & Systems Analysis
- Split: Queueing and inventory models become Queueing theory → `Queueing theory` and Inventory theory → `Inventory theory`. Both articles place themselves in operations research. Inventory theory carries an Original research tag.

## 38 Systems Ecology
- Relinked: Ecological network analysis → `Ascendency`, Ulanowicz’s network index. *Ecological network* is the food-web sense, a trap.
- Removed: Cybernetic nature of ecosystems. It has no coverage, and Patten and Odum (1981) postdates the peak.
- Added: Ecosystem development → `Ecological succession#Eugene Odum`, Odum’s 1969 “Strategy of Ecosystem Development” (work 50), on which Holling builds.

## 39 Diverse Intelligence
- Removed: Diverse intelligence. It repeats the paradigm’s name and has no article.
- Merged: Multi-scale competency architecture and Technological approach to mind everywhere become “Multi-scale competency architecture (TAME)”, left null. The architecture is TAME’s core claim, and neither term has coverage.
- Relinked: Bioelectric morphogenesis → `Developmental bioelectricity#Pattern regulation`.
- Kept null: Basal cognition and Cognitive light cone. Three nulls remain because Wikipedia has no coverage of Levin’s vocabulary; no one doubts they are central.

## 40 Symbiogenesis & Holobiont Biology
- Relinked: Serial endosymbiosis → `Symbiogenesis#From endosymbionts to organelles`, the section with the serial-endosymbiosis figure.
- Removed: Endosymbiotic origin of mitochondria and plastids, merged into Serial endosymbiosis. It is the same claim.
- Removed: Multispecies individuality, merged into Holobiont. It has no article, and *Holobiont* covers it.
- Relinked: Host–microbe co-development → `Ecological evolutionary developmental biology#Symbiotic interactions`, Gilbert’s developmental symbiosis.

## 41 Gaia Theory
- Removed: Geophysiology, merged into Planetary homeostasis. “Geophysiology” redirects to *Gaia hypothesis*, the same target.
- Removed: Feedback hierarchy from organism to globe. It has no coverage.
- Added: CLAW hypothesis → `CLAW hypothesis`, the canonical biota–climate feedback, with Lovelock a co-author.
- Relinked: Atmospheric disequilibrium as a sign of life → `Biosignature#Atmospheric`.
- Relinked: Darwinized Gaia → `Gaia hypothesis#Natural selection and evolution`, which covers Doolittle 1981 and ITSNTS.
- Kept null: Autopoietic Gaia, as the ‘two Gaias’ framing.

## 42 Earth System Science
- Relinked: Earth as an integrated system → `Earth system science#Definition`, which quotes “treat the Earth as an integrated system”.
- Relinked: Biosphere (Vernadsky) → `Biosphere#Origin and use of the term`.
- Relinked: Stochastic climate models → `Climate variability and change#Internal variability`. The section describes weather as random forcing that the ocean absorbs, the Hasselmann mechanism, and cites Hasselmann. It replaces the report’s `Klaus Hasselmann#Professional background…`, a generic section.
- Relinked: Stochastic resonance in climate → `Stochastic resonance#Climatological interpretation`.
- Removed: Earth system analysis. It redirects to *Earth system science*, which Earth as an integrated system already covers.

## 44 Ecological Anthropology
- Relinked: Ecosystem approach → `Ecological anthropology#History of the domain and leading researchers`. The article *Ecosystem approach* is the CBD strategy, a trap.
- Removed: Human populations as ecological populations, merged into Ecosystem approach. The same section states it (“humans as ecological populations should be the unit of analysis”).
- Relinked: Ritual regulation → the same section, which covers Rappaport and “the role of ritual” among the Maring. The report’s `Roy Rappaport#Work` is a generic section. “Maring people” is the Indian namesake, and *Kaiko* is a disambiguation page.
- Removed: Homeostasis and negative feedback. It is generic cybernetic vocabulary, already carried by Ritual regulation and the Cybernetics edge.
- Relinked: Energy-flow analysis → `Energy flow (ecology)`. The title “Ecological energetics” redirects there.

## 45 Actor-Network Theory
- Renamed and relinked: Network instead of system → “Actor-network, not system” → `Actor–network theory#Actor-Network`.
- Removed: One-level standpoint. It is a one-paper phrase with no coverage, and the description, work 172 and edge 118 carry it. See the open questions.
- Removed: Complexities as practices. It is a Law and Mol (2002) title phrase; Mol’s multiplicity has only her person article, and *The Body Multiple* has no article.
- Removed: Cosmopolitics. There is no article (“Cosmopolitics” is missing), and the only coverage is the generic Work section of Isabelle Stengers. The description carries it.
- Removed: Gaia 2.0. It is a single paper title; edge 112 carries it.
- Added: Obligatory passage point → `Obligatory passage point` (Callon 1986).
- Added: Black-boxing → `Blackboxing` (Latour).
- Added: Mediators and intermediaries → `Actor–network theory#Intermediaries and mediators`, a section that calls them “key to ANT sociology”.

## 46 More-than-Human Anthropology
- Relinked: Multispecies ethnography → `Ethnography#Multispecies ethnography`.
- Relinked: Sympoiesis → `Autopoiesis#Criticism`, which gives Haraway’s sympoiesis, “making-with”, by name.
- Unlinked: Semiosis beyond the human, now null. `Biosemiotics` was the wrong field, and `Eduardo Kohn#Work` is generic.
- Merged: Patchiness and Nonscalability become “Patchiness and nonscalability”, left null. They are Tsing’s pair, with no coverage.
- Removed: Meshwork. `Meshwork` is a disambiguation page, and Ingold’s article does not mention it.
- Replaced: Earth-beings with Ontological turn → `Ontological turn`, the strand that de la Cadena belongs to, with sections on Descola, Viveiros de Castro and Latour.
- Added: Plantationocene → `Plantationocene`, coined in 2014 in a conversation with Tsing and Haraway.

## 47 Assemblage Theory & New Materialism
- Relinked: Relations of exteriority → `Assemblage (philosophy)#DeLanda`.
- Merged: Vibrant matter and Distributive agency become “Vibrant matter and distributive agency”, left null. The proposed `Jane Bennett (political theorist)#Philosophical work` is a generic section.
- Kept: Agential realism and Intra-action → `Agential realism`. The article’s AI-generated tag sits on its Critique section only; the lead and Summary are untagged. `Karen Barad#Agential realism` would be an equivalent target.

## 48 General & Critical Complexity
- Replaced: Complexity and post-structuralism (Woermann’s book title) with Critical complexity, left null. `Paul Cilliers#Work` is generic and does not use the term.
- Renamed: Context-sensitive and enabling constraints → “Context-sensitive constraints”, left null. This avoids duplicating 51’s constraints idea, and Juarrero has no English article.
- Replaced: Ethics of complexity with Polycrisis → `Polycrisis`. The standalone article is untagged; it is the Morin section that carries the AI-generated tag.
- Kept, with a flag: Dialogic principle and Recursive organisation → `Edgar Morin#Complex thought`, and Self-eco-organisation → `Edgar Morin#Auto-eco-re-organization`. Both sections sit under the level-2 section “Polycrisis and complex thought”, which carries `{{AI-generated|date=October 2025}}` and a More citations tag. No better target exists; Morin’s section names each principle, but only as a bullet.

## 49 Complexity Sociology
- Relinked: Complexity turn → `Social complexity#Theoretic background`, which describes the “complexity turn” in the social sciences.
- Relinked: Global complexity → `John Urry (sociologist)#Complexity theory`, a short section, headed by the idea, that names *Global Complexity* (2003).
- Relinked: Intersecting inequalities as systems → `Sylvia Walby#Social theory, Complexity theory`.
- Removed: Complexity-appropriate evaluation. It names what CECAN does, and the description carries it.
- Kept null: Complex realism and Case-based complexity.

## 50 Complexity & Organisation
- Merged: Organisations as complex adaptive systems and Health care as a complex adaptive system become “Organisations and health care as complex adaptive systems” → `Complexity theory and organizations`. Health care has one sentence in Health system and nothing more.
- Unlinked: Complex responsive processes of relating, now null. `Ralph D. Stacey#Work` is a generic section under the rule, though it discusses the idea in full. See the open questions.
- Removed: Container–difference–exchange. It is peripheral, and Eoyang is not among the paradigm’s people.
- Kept: Stacey matrix → `Ralph D. Stacey#Stacey Matrix`. The anchor is named after the idea, and the paragraph discusses it by name. The article notes that Stacey later dropped the diagram.

## 51 Cynefin & Anthro-complexity
- Relinked: Enabling and governing constraints → `Cynefin framework#Cynefin and theory of constraints`, which defines fixed, governing and enabling constraints.
- Relinked: Exaptation → `Exaptation#Evolution of technology`, the innovation sense Snowden uses. The section is one sentence long.
- Removed: Estuarine mapping. It is a 2022 method with no coverage.
- Reordered: Anthro-complexity, the name-giving idea, moves to fourth. It stays null, as does SenseMaker.

## 52 Commons & Polycentric Governance
- Relinked: Design principles for long-enduring institutions → `Elinor Ostrom#"Design principles illustrated by long-enduring CPR (Common Pool Resource) institutions"`. The id exists with its literal quotes; `wikiUrl` encodes them as %22.
- Relinked: Self-governance and collective action → `Tragedy of the commons#Non-governmental solution`, which covers Ostrom’s finding.
- Removed: Beyond panaceas, merged into the SES framework, which Ostrom (2007) introduced as the approach “for going beyond panaceas”.

## 53 Dynamic Systems Approach to Development
- Relinked: Development as self-organisation → `Dynamical systems theory#In cognitive science`, which covers A-not-B and dynamic field theory in development.
- Relinked: Nested timescales → `Linda B. Smith#Dynamic Systems Theory`, which says development emerges from dynamics “nested in different time scales”.
- Relinked: Agent–environment coupling → `Cognitive model#Behavioral dynamics`.
- Removed: Multicausality. It restates self-organisation and has no coverage.
- Kept null: Dynamic field theory. `Gregor Schöner#Life and work` is generic.

## Open questions for Wolfgang
1. Complex responsive processes (50) and Semiosis beyond the human (46). Stacey’s and Kohn’s Work sections discuss the ideas by name and at length, but the sections are generic, so the rule leaves both null. Should the rule bend here?
2. Morin (48). Three links land in a section tagged AI-generated. Keep them, as now, or null them?
3. One-level standpoint (45) was trimmed. Restore it as a stated null if ANT’s complexity hook should show in the Ideas list.
4. Dynamic field theory (53) could link to `Dynamical systems theory#In cognitive science`, which names it in passing, instead of staying null.
