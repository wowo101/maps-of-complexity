# Influence types – reviewer B

Output: `types-B.json` beside this file, all 119 influences, with 40 types changed. Counts below; every
change and every borderline case follows.

| type | before | after |
|---|---|---|
| Foundation | 86 | 59 |
| Synthesis | 12 | 19 |
| Application | 6 | 19 |
| Evolution | 6 | 13 |
| Critique | 9 | 9 |

Confidence: 30 high, 75 medium, 14 low.

## How the tests were applied

- **Critique**: all nine current Critique edges hold. No new ones: Ostrom's case against the
  one-shot prisoner's dilemma (149), Bak's later remarks on chaos (90) and Latour's
  non-systemic Gaia (112) each reject one use of the source, not the source itself.
- **Evolution** was applied only where the target's principal founders came from the source's
  community or institution, and carried its own line of work on inside that field or
  institution (a branch or a successor). A founder trained in the source who took its ideas
  into another field (Forrester, 34) does not count, and neither does a co-founder from the
  source joining a programme centred on someone else (Margulis 98, Kelso 152, Friston and
  Pezzulo 96, Bongard 95). Those cases are flagged below.
- **Synthesis** required the target's founding or programmatic works to name the source as
  one of several strands, or an umbrella taking in a younger programme. Every target's
  in-edges were judged together, which is why some targets gain several Synthesis edges
  (Active Inference, G&CC, More-than-Human Anthropology, Systems Thinking), and why other
  sources of the same targets stay Foundation (77, 83, 92; 128, 131; 113; 85, 3). Five
  current Synthesis edges ran from an older source into a target that does not name it
  (112, 125, 143, 144, 101), and one ran the wrong way for the umbrella clause (8); all six change.
- **Application vs Foundation**: Application where the source supplies a formalism, model,
  toolkit or concept taken as it stands and the target's novelty lies elsewhere (Lyapunov's
  method 35/46, bifurcation detection 107, Brownian-motion formalism 104, variational free
  energy 92, Swarm 54, the Xenobot pipeline 95, organisations as CAS 139–141). Foundation
  where the concept becomes the target's own theory and is reworked in it. The homeostat in
  Gaia (99) and in Rappaport's ritual theory (115) is treated the same way both times: it is
  the core of the novelty, so Foundation.

## Changed

| id | influence | change | conf. | reason |
|---|---|---|---|---|
| 4 | System Dynamics → Systems Thinking | Foundation → Synthesis | medium | Synthesis: Jackson 2003, Systems Thinking: Creative Holism, presents systems thinking as ten named approaches including system dynamics (ch. 5); Evolution is the alternative, since Senge and Meadows came from Forrester's SD group, but systems thinking predates them and grew from Churchman and OR |
| 8 | Complexity Science → Network Science | Synthesis → Evolution | low | Evolution: SFI carried it, with Newman at SFI 1996-2002 (postdoc, then research professor) and Watts an SFI postdoc from 1998; not Synthesis, since network science does not present itself as combining complexity science with others. Low, because Watts & Strogatz (Cornell) and Barabási (Notre Dame) founded it outside SFI |
| 27 | Bayesian Brain → Active Inference | Foundation → Synthesis | medium | Synthesis: Friston 2010, A unified brain theory?, reviews named brain theories from the free-energy perspective, the Bayesian brain hypothesis among them |
| 35 | Dynamical Systems → Control Theory | Foundation → Application | medium | Application: Lur'e & Postnikov and Kalman & Bertram take Lyapunov's second method as it stands as a stability tool for control systems; control's novelty lies in the design problem |
| 37 | Statistical Mechanics → Self-Organisation Theory | Foundation → Evolution | medium | Evolution: dissipative structures grew out of Prigogine's Brussels school of non-equilibrium thermodynamics (Onsager, minimum entropy production), and synergetics out of Haken's laser theory; the same statistical physicists carried their work on under a new question |
| 42 | Phase Transitions & Critical Phenomena → Self-Organised Criticality | Foundation → Evolution | medium | Evolution: Bak, Tang and Wiesenfeld were condensed-matter physicists working on critical phenomena at Brookhaven; SOC is critical-phenomena physics carried on under the driven-system question, and merged back into the study of criticality after 2002 |
| 46 | Dynamical Systems → Self-Organisation Theory | Foundation → Application | medium | Application: Glansdorff & Prigogine take Lyapunov's method as it stands for their stability criterion, and Nicolis & Prigogine use bifurcation theory as a tool; same case as 35 |
| 51 | Cellular Automata → Artificial Life | Foundation → Evolution | medium | Evolution: Langton came to ALife through his CA work (1984 loops, 1986), in Burks's Michigan lineage that edited von Neumann's automata; the CA description says ALife took over its grids, and CA ended in 2005 |
| 54 | Artificial Life → Agent-Based Modelling | Foundation → Application | medium | Application: Swarm, a toolkit written in Langton's SFI group, and ALife's boids are used as ready-made simulation tools; ABM's novelty is social explanation |
| 57 | Second-order Cybernetics → Autopoiesis & Enactivism | Foundation → Evolution | high | Evolution: Maturana worked at von Foerster's BCL and Biology of Cognition is BCL Report 9.0; the target's own description counts his biology of cognition as developed within second-order cybernetics, whose tradition survives mainly through autopoiesis |
| 66 | Complexity Science → Complexity Economics | Application → Evolution | medium | Evolution: SFI convened the 1987 workshop and ran the economics programme Arthur directed; the same institution carried complexity science on under economic questions, as in 6 |
| 82 | Predictive Processing → Active Inference | Foundation → Synthesis | medium | Synthesis: predictive coding is one of the theories Friston 2010 unifies under the free-energy principle |
| 83 | Autopoiesis & Enactivism → Active Inference | Synthesis → Foundation | low | Foundation: Friston 2013 and Kirchhoff et al. 2018 recast autopoietic autonomy as Markov blankets, a reworking; Synthesis is the alternative through later papers (Allen & Friston 2018; Ramstead, Kirchhoff & Friston 2020), and A&E is older, so the umbrella clause does not apply |
| 89 | Systems Ecology → Resilience Thinking | Foundation → Evolution | medium | Evolution: Holling wrote in Watt (ed.) 1966, Systems Analysis in Ecology, and his UBC colleague Walters wrote the systems-ecology chapter of Odum's Fundamentals (1971); resilience came out of systems ecology (Walker & Cooper, Genealogies of resilience), and the source's description says resilience took over its view of the ecosystem |
| 91 | Information Theory → Active Inference | Foundation → Synthesis | medium | Synthesis: Friston 2010's abstract names information theory among the physical theories it reviews from the free-energy perspective |
| 92 | Connectionism & Deep Learning → Active Inference | Foundation → Application | medium | Application: the variational free-energy bound of Hinton & van Camp, Neal & Hinton and the Helmholtz machine is taken as it stands (the target's description: a quantity borrowed from them); the novelty is the claim that brains and life minimise it |
| 95 | Artificial Life → Diverse Intelligence | Foundation → Application | medium | Application: the Xenobot pipeline uses ALife's evolved-virtual-creature methods (Sims 1994; Lipson & Pollack 2000) as ready-made design tools; Bongard carries them, but DI was founded in 2015 around Levin without ALife |
| 96 | Active Inference → Diverse Intelligence | Foundation → Application | medium | Application: Friston, Levin, Sengupta & Pezzulo 2015 apply the free-energy formalism as it stands to pattern regulation; DI's novelty (bioelectric memory, basal cognition) lies elsewhere, and Friston and Pezzulo are not DI proponents, so Evolution fails |
| 101 | Autopoiesis & Enactivism → Gaia Theory | Synthesis → Foundation | low | Foundation: Margulis reworks autopoiesis into an autopoietic Gaia; the umbrella clause does not apply (A&E is not younger) and Gaia's founding works do not name autopoiesis as a strand; Synthesis only through Clarke 2020, a later reader |
| 104 | Statistical Mechanics → Earth System Science | Foundation → Application | low | Application: Hasselmann 1976 takes Einstein's Brownian-motion (Langevin) formalism as it stands for climate; Benzi et al.'s stochastic resonance is a reworking, which makes this mixed |
| 106 | Resilience Thinking → Planetary Boundaries & Tipping Points | Foundation → Synthesis | medium | Synthesis: Rockström et al. 2009 say the approach rests on three branches, of which the third is the framework of resilience; Evolution is the alternative (the Stockholm Resilience Centre made it), but the target already existed from 2000 out of IGBP |
| 107 | Dynamical Systems → Planetary Boundaries & Tipping Points | Foundation → Application | medium | Application: Held & Kleinen and Lenton's tipping elements use bifurcation theory and critical slowing down as ready-made tools; the novelty is the Earth-system thresholds |
| 112 | Gaia Theory → Actor-Network Theory | Synthesis → Foundation | medium | Foundation: Latour reworks Lovelock's Gaia into a non-holistic, non-systemic Gaia (Facing Gaia); ANT's works do not name Gaia as a strand and Gaia is older, so neither Synthesis clause applies |
| 114 | Systems Ecology → Ecological Anthropology | Foundation → Application | medium | Application: Geertz and Rappaport take the ecosystem concept and Odum's energy-flow accounting as they stand (Vayda & McCay: the systems-ecology approach in anthropology); the novelty is ritual regulation |
| 119 | Cybernetics → More-than-Human Anthropology | Foundation → Synthesis | medium | Synthesis: Ingold 2000 presents his approach as weaving Bateson's ecology of mind with Gibson's ecological psychology, developmental systems and phenomenology |
| 122 | Actor-Network Theory → More-than-Human Anthropology | Foundation → Synthesis | medium | Synthesis: Kirksey & Helmreich 2010 say multispecies ethnography emerged at the intersection of three strands, environmental studies, STS and animal studies; ANT is the STS strand it names, which leaves the match medium |
| 125 | Complexity Science → Assemblage Theory & New Materialism | Synthesis → Application | medium | Application: DeLanda takes Kauffman's autocatalytic sets and SFI's simulations (CA, artificial chemistries, multi-agent systems) as ready-made mechanisms of emergence; the novelty is assemblage ontology. Not Synthesis: the target does not name complexity science as one of several strands, and CS is older |
| 127 | Cybernetics → General & Critical Complexity | Foundation → Synthesis | high | Synthesis: Morin's pensée complexe presents itself as resting on three named theories, information theory, cybernetics and systems theory, with self-organisation added (Introduction à la pensée complexe, 1990) |
| 129 | Self-Organisation Theory → General & Critical Complexity | Foundation → Synthesis | medium | Synthesis: self-organisation (Prigogine among its named authors) is the fourth strand Morin names beside information theory, cybernetics and systems theory |
| 130 | Connectionism & Deep Learning → General & Critical Complexity | Foundation → Synthesis | low | Synthesis: Cilliers 1998 presents critical complexity as joining connectionism and post-structuralism (ch. 3, Post-structuralism, connectionism and complexity); Application is the alternative, connectionist networks being taken as the model largely unchanged |
| 134 | Self-Organisation Theory → Complexity Sociology | Foundation → Synthesis | medium | Synthesis: Reed & Harvey 1992 and Harvey & Reed 1994 explicitly join Prigogine's dissipative-structure science with Bhaskar's critical realism, the founding move of the programme |
| 139 | Chaos Theory → Complexity & Organisation | Foundation → Application | medium | Application: Stacey 1991 brings chaos concepts (bounded instability, strange attractors) largely unchanged into strategy; the novelty is managerial |
| 140 | Self-Organisation Theory → Complexity & Organisation | Foundation → Application | medium | Application: Stacey 1995 transfers dissipative structures and self-organisation into strategic change processes as they stand |
| 141 | Complex Adaptive Systems → Complexity & Organisation | Foundation → Application | medium | Application: Stacey 1995, Plsek & Greenhalgh 2001 and Uhl-Bien et al. 2007 treat organisations, health care and leadership as complex adaptive systems, taking the concept as it stands |
| 143 | General & Critical Complexity → Complexity & Organisation | Synthesis → Foundation | low | Foundation: Cilliers's critical complexity shaped C&O through Emergence (Richardson & Cilliers 2001) and Uhl-Bien et al.; C&O does not present itself as combining it, and G&CC is older, so Synthesis fails |
| 144 | Complexity & Organisation → Cynefin & Anthro-complexity | Synthesis → Foundation | low | Foundation: Snowden takes Stacey's critique of systems thinking confused with complexity into Cynefin; not a named strand, and C&O is not younger |
| 147 | Complex Adaptive Systems → Cynefin & Anthro-complexity | Foundation → Synthesis | low | Synthesis: Snowden presents his approach as drawing on anthropology, neuroscience and complex adaptive systems theory (Cognitive Edge self-description); low, as the naming is in his profile, not in Kurtz & Snowden 2003 |
| 154 | Dynamic Systems Approach to Development → Autopoiesis & Enactivism | Foundation → Synthesis | medium | Synthesis: Thompson 2007 presents the enactive approach as combining autopoiesis, phenomenology and dynamical-systems cognitive science (embodied dynamicism, built on Thelen & Smith); also the umbrella clause, as A&E took in the younger DSA after Thelen's death |
| 156 | Operations Research & Systems Analysis → Systems Ecology | Foundation → Application | medium | Application: Watt (ed.) 1966 transfers operations-research systems analysis (simulation, optimisation) into ecology as a ready-made technique; the novelty is the ecosystem model |
| 159 | Cybernetics → Systems Thinking | Foundation → Synthesis | medium | Synthesis: Flood & Jackson 1991, Total Systems Intervention, combines named methodologies (VSM, SSM, SAST, IP, CSH) into one meta-methodology; Jackson 2003 names organisational cybernetics (ch. 6) |

## Borderline

- **Evolution candidates kept as Foundation**: 29 DS → Chaos (Smale, Ruelle, Takens were
  dynamical-systems people, but Lorenz and the physicists were not), 45 DS → Catastrophe
  (Thom and Zeeman were topologists in the structural-stability circle), 34 Control → SD
  (Forrester from the Servomechanisms Laboratory), 50 Cybernetics → CA (von Neumann was a
  Macy member), 98 Symbiogenesis → Gaia (Margulis co-framed it in 1974), 152 Self-Org → DSA
  (Kelso co-wrote the founding paper, and Schöner, Haken's student, built dynamic field
  theory), 93 Connectionism → Bayesian Brain (the Helmholtz machine is the start text, but
  the community grew from psychophysics). Under a looser reading of “who carried it”, every
  one of these would be Evolution.
- **Evolution vs Synthesis**: 106 Resilience → PB (the Stockholm Resilience Centre made the
  framework, while Rockström et al. 2009 name resilience as their third branch) and 4 SD →
  Systems Thinking (Senge and Meadows came from Forrester's group, and Jackson 2003 names SD
  as a strand). Synthesis was chosen for both, because each target existed before the
  source's people arrived.
- **8 Complexity Science → Network Science**, Evolution, low: the evidence is purely
  institutional (Newman at SFI 1996–2002, Watts from 1998), and Cornell and Notre Dame were
  the other roots. If that is not enough, the fallback is Foundation, not Synthesis.
- **Weakly sourced Synthesis**: 147 CAS → Cynefin (Snowden's standing self-description
  names anthropology, neuroscience and CAS theory, but Kurtz & Snowden 2003 do not), 130
  Connectionism → G&CC (Cilliers joins connectionism to post-structuralism, and
  Application is the alternative), 133 G&CC → Resilience (Preiser et al. 2018), 122 ANT →
  MtH (Kirksey & Helmreich name STS, of which ANT is one part).
- **Synthesis alternatives kept as Foundation**: 83 A&E → Active Inference (Allen & Friston
  2018 and Ramstead et al. 2020 present active inference as enactive), 101 A&E → Gaia (only
  Clarke 2020 joins them explicitly), 128 Second-order Cybernetics → G&CC (von Foerster sits
  under Morin's self-organisation strand), 132 G&CC → Complexity Sociology (Byrne &
  Callaghan adopt Morin).
- **Mixed Application**: 104 Stat Mech → ESS. Hasselmann's model is an application;
  stochastic resonance was a reworking.

## Doc consequences if adopted

- `docs/data-review.md` §5 still defines the types in their old short form (“Synthesis
  (target integrates source)”). That line, and the type column of the table, need the
  agreed definitions.
- The ALife description (“work on evolved bodies continues in diverse intelligence”) and
  the Systems Ecology description (“Resilience thinking took over its view of the
  ecosystem”) read as successor claims. They fit 89 Evolution but sit oddly beside 95
  Application; the ALife sentence may need rewording.

## Sources checked

Rockström et al. 2009, Ecol. Soc. 14(2):32 (the three branches, and limits-to-growth as a
precursor); Friston 2010 abstract, Nat. Rev. Neurosci. 11:127; the contents of Morin's
Introduction à la pensée complexe (three theories plus self-organisation; univ-pau.fr summary,
fr.wikipedia); Kirksey & Helmreich 2010 abstract; reviews of Ingold 2000; Thompson 2007
(précis and reviews); ISSS past presidents (Checkland 1986, Ackoff 1987, Churchman 1989);
Newman's CV (SFI 1996–2002); Walker & Cooper, Genealogies of resilience, with the Holling
material; the contents of Jackson 2003; Snowden's Cognitive Edge profile.
