# Data review – Mind & Cognition (12, 16, 18, 29, 39, 53)

Reviewed 2026-09-28 against the repo at commit 2375126. No repo files edited. Citation counts are
Crossref `is-referenced-by-count` (CR) or OpenAlex `cited_by_count` (OA), queried today; they
undercount against Google Scholar but are comparable within one source. New work ids below
start at 190 (current max 189) and must be renumbered against the other category reports.

Wikipedia checks: every link title and section below was verified through the MediaWiki API
(`action=query&redirects` for existence, `action=parse&prop=sections` for the section, and the
section's wikitext read for meaning).

---

## 12 Active Inference

### Contradictions
None in dates, people notes or relationships. Checked: Friston 2005 (Phil. Trans. B 360:815–836,
29 Apr 2005), Friston, Kilner & Harrison 2006 (J. Physiol. Paris 100:70–87; the abstract names
"a free energy principle" and assigns action and perception to its two routes – so the description's
"added action and named it" holds), Friston 2010 (Nat. Rev. Neurosci. 11:127–138), Friston 2013
(J. R. Soc. Interface 10:20130475; abstract: any random dynamical system with a Markov blanket, "a
simple form of autopoiesis"), and all eleven person notes (volumes and pages match Crossref).

- **Work 179 author Biswa Sengupta is not in people.json.** Not a schema error: 16 work authors
  are absent from people.json (e.g. Behrens III on work 57, Arnoff on 30). Option: add
  `{"name":"Biswa Sengupta","affiliations":[{"paradigm_id":39,"key":false,"note":"co-author of Friston, Levin, Sengupta & Pezzulo 2015, Knowing one's place (J. R. Soc. Interface 12:20141383)"}]}`
  with `"Biswa Sengupta": null` in wikipedia.json (no article). Low priority; confidence high
  that no article exists.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Markov blankets | Markov blanket | `Markov blanket#In cognitive science` (medium) | the article is the Bayesian-network notion; the section is the FEP use (cites Hipólito, Ramstead, Friston, Parr) |
| Expected free energy | null | merge with "Epistemic and pragmatic value" into one concept **"Expected free energy (epistemic and pragmatic value)"**, keep null (high) | EFE is by definition the sum of epistemic and pragmatic value, so two slots say one thing; no Wikipedia article or section covers EFE (searched "expected free energy": 0 hits; `Free energy principle` wikitext has no mention) |
| Epistemic and pragmatic value | null | merged, see above | – |
| Policy selection | null | `Free energy principle#Optimal decision (game) theory` (medium) | section states that policies (control sequences) minimising free energy lead to high-utility states – policy selection as active inference means it |
| Bayesian mechanics | null | keep null (high) | only appears as a cited title in `Free energy principle` (Ramstead et al. 2023; Sakthivadivel 2022), no prose; no article |
| Helmholtz machine | Helmholtz machine | keep | rationale in docs/data-review.md §3 holds |
| Variational free energy (ELBO), Surprise minimisation | as is | keep | verified; `Free energy principle#Free energy minimisation` exists |

If the merge frees a slot, **"Active inference" → `Free energy principle#Active inference`** is a
candidate (Wikipedia's own redirect target for "Active inference"), low priority.

### Works
Counts (CR): Friston 2010 6933; Friston 2005 4040; Friston, Kilner & Harrison 2006 1032; Friston
et al. 2017 Active inference: a process theory (Neural Comput. 29:1–49) 981; Parr, Pezzulo &
Friston 2022 634; Friston 2013 606; Friston et al. 2015 Active inference and epistemic value 595.

- Keep 150 (founding), 169 (peak), 173 (carries edge 83 and the touch to 29).
- **Add a 4th (medium-high): the 2022 textbook.** It gives Thomas Parr (key rank 2) a work, is
  named in the description as the programme's present form, and data-review §3 already cites
  it as a peak landmark. Displaces nothing.
  ```json
  {"id":190,"type":"book","title":"Active Inference: The Free Energy Principle in Mind, Brain, and Behavior","authors":["Thomas Parr","Giovanni Pezzulo","Karl Friston"],"year":2022,"paradigm_id":12,"touches":[],"note":"Parr, Pezzulo & Friston 2022, MIT Press (29 March 2022, open access, doi 10.7551/mitpress/12441.001.0001); the programme's textbook"}
  ```
  Alternative if Wolfgang prefers the decisive event over the textbook: Friston, Kilner &
  Harrison 2006 (J. Physiol. Paris 100:70–87), where the principle is named. It would sit one
  year from work 150 on the timeline.

---

## 16 Bayesian Brain

### Contradictions
- **descriptions.json 16, description, first sentence:** "made quantitative in the 1990s" is
  followed by two items from 2004. See draft claim below for the replacement sentence (high).
- **descriptions.json 16:** "experiments by Wolpert and Körding showing that people combine
  sensory cues and priors close to the Bayesian optimum". The paper is Körding & Wolpert
  (Nature 427:244–247, 2004, Körding first) and it combines a *prior* with sensory evidence of
  varied reliability. The classic cue-combination experiment is Ernst & Banks 2002 (Nature
  415:429–433, "Humans integrate visual and haptic information in a statistically optimal
  fashion", CR 3929). Fix in the replacement sentence below (high).
- People notes all verified (Friston 2012 NeuroImage 62:1230–1233; Wolpert, Ghahramani & Jordan
  1995 Science 269:1880–1882; Kersten, Mamassian & Yuille 2004 Annu. Rev. Psychol. 55:271–304;
  Ma et al. 2006 Nat. Neurosci. 9:1432–1438; Frith, Making up the Mind, BPS Book Award 2008 –
  [BPS](https://www.bps.org.uk/psychologist/making-mind)).

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Probabilistic population codes | null | `Bayesian approaches to brain function#Neural coding` (medium) | section is on how neurons could implement Bayesian computation and names Pouget, Zemel, Deneve, Latham; no article on PPCs ("probabilistic population code": 0 search hits) |
| Uncertainty representation | null | **trim**, or merge into the PPC concept (medium) | PPCs are the programme's proposal for representing uncertainty; no article for the general idea, and the same section would be the only target |
| Bayes-optimal behaviour | null | `Bayesian approaches to brain function#Psychophysics` (high) | section: perceptual and motor behaviour modelled as Bayesian, names Knill, Körding and Wolpert |
| Bayesian decision theory | Bayes estimator | keep (medium) | Wikipedia redirects "Bayesian decision theory" to Bayes estimator itself; the Psychophysics section above would also fit but is taken |
| Sensorimotor integration | Sensory-motor coupling | keep (medium) | article's Internal model / Forward model sections cite Wolpert, Ghahramani & Jordan 1995; alternative `Internal model (motor control)` |
| Perception as unconscious inference, Cue integration | as is | keep | verified |

Note: no concept links to `Bayesian approaches to brain function`, the article that "Bayesian
brain" redirects to; the two proposals above fix that.

### Works
Counts (CR): Ernst & Banks 2002 3929; Wolpert, Ghahramani & Jordan 1995 2891; Knill & Pouget 2004
2071; Körding & Wolpert 2004 1687; Ma et al. 2006 1242; Helmholtz machine 861; Pouget et al. 2013 572.

- Keep 117 (founding, sets start 1995), 148 (peak statement), 147.
- **Add a 4th (medium): Ernst & Banks 2002**, the programme's most-cited empirical paper and the
  source of its cue-integration concept. Displaces nothing; if a swap is preferred, it replaces
  147 (Körding & Wolpert 2004), which has less than half the citations.
  ```json
  {"id":191,"type":"paper","title":"Humans integrate visual and haptic information in a statistically optimal fashion","authors":["Marc O. Ernst","Martin S. Banks"],"year":2002,"paradigm_id":16,"touches":[],"note":"Ernst & Banks 2002, Nature 415:429–433 (doi 10.1038/415429a); visual–haptic cue combination matches the maximum-likelihood prediction"}
  ```
  Would need Marc O. Ernst and Martin S. Banks in people.json (non-key, 16) and wikipedia.json
  (Wikipedia titles not checked – check before adding).

### Draft claims
**"Bayesian Brain: attributing the labelled 'Bayesian brain hypothesis' to Knill and Pouget 2004"
– corrected (high).** The abstract (Trends Neurosci. 27:712–719, PubMed 15541511) names it the
**"Bayesian coding hypothesis"**: "that the brain represents sensory information
probabilistically, in the form of probability distributions". "The Bayesian brain" is their
title, not the name of the hypothesis. I found no pre-2004 title using "Bayesian brain" in Crossref,
but the fix does not depend on that. Replacement for the first two sentences of the description:

> Helmholtz’s idea of perception as unconscious inference was made quantitative from the
> mid-1990s: the Helmholtz machine (Dayan, Hinton, Neal and Zemel, 1995); experiments by Ernst
> and Banks (2002) and Körding and Wolpert (2004) showing that people weigh sensory cues, and
> priors against evidence, close to the Bayesian optimum; and Knill and Pouget’s Bayesian coding
> hypothesis (2004), that the brain represents sensory information as probability distributions.

---

## 18 Predictive Processing

### Contradictions
- **works.json 185 (Being You), `touches: [12]`** – the note says it draws *on* the FEP; touches
  lists paradigms a work *shaped* (docs/data-review.md §6). Proposed `[12]` → `[]` (medium-high).
- **works.json 175 (Clark 2013), `touches: [12]`** – same question: the note says it "discusses"
  active inference. Keep only if Wolfgang counts Clark 2013 as having shaped active inference's
  uptake; otherwise `[]` (low-medium).
- **descriptions.json 18:** "Anil Seth’s Being You (2021) extended it to selfhood and
  interoception" dates the extension nine years late: interoceptive predictive coding is Seth,
  Suzuki & Critchley 2012 (Front. Psychol. 2:395) and Seth 2013 (Trends Cogn. Sci. 17:565–573,
  CR 1503); the book popularised it. Proposed: "Anil Seth extended it to interoception and
  selfhood (2012–13), and his Being You (2021) took it to a general readership." (medium-high)
- People notes verified (Rao & Ballard 1999 Nat. Neurosci. 2:79–87; Mumford 1992 Biol. Cybern.
  66:241; Fletcher & Frith 2009; de Lange et al. 2018; Barrett & Simmons 2015; Seth et al. 2012).

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Hierarchical prediction | null | `Predictive coding#Neural theory in predictive coding` (medium) | section describes hierarchically stacked levels of prediction and error neurons |
| Prediction error minimisation | null | `Predictive coding#General framework` (high) | section defines the prediction/error comparison and updating |
| Canonical microcircuits | null | keep null, or `Predictive coding#Neural theory in predictive coding` if the hierarchy concept goes elsewhere (low) | the section covers laminar prediction/error neurons and cites Bastos et al. 2012 but never uses the term; "canonical microcircuit" finds only `Dynamic causal modeling` |
| Controlled hallucination | null | `Being You: A New Science of Consciousness#Summary` (medium) | section explains "controlled hallucination" as Seth uses it; no article on the term |
| Generative models | Generative model | keep (low concern) | the article is the ML/statistics notion; the PP sense is covered in `Predictive coding#General framework` but that section is proposed above |
| Precision weighting, Interoceptive inference | as is | keep | sections verified |

Option: merge "Hierarchical prediction" and "Prediction error minimisation" into "Hierarchical
prediction error minimisation" → `Predictive coding#General framework`, which frees
`#Neural theory…` for Canonical microcircuits.

### Works
Counts (CR): Rao & Ballard 1999 4726; Clark 2013 4317; Bastos et al. 2012 (Neuron 76:695) 2368;
Seth 2013 TiCS 1503; Hohwy 2013 1391; Clark 2016 Surfing Uncertainty 1072; Keller & Mrsic-Flogel
2018 843. Being You has no meaningful Crossref count (trade book).

- Keep 132 and 175.
- **185 Being You: Wolfgang's call (low-medium).** Academically, Seth 2013 ("Interoceptive
  inference, emotion, and the embodied self", Trends Cogn. Sci. 17:565–573) founded the
  "Interoceptive inference" concept and is one of the three papers whose citations set the peak
  end (data-review §1). Being You's role is the late-peak marker and public reach. If swapped:
  ```json
  {"id":192,"type":"paper","title":"Interoceptive inference, emotion, and the embodied self","authors":["Anil Seth"],"year":2013,"paradigm_id":18,"touches":[],"note":"Seth 2013, Trends Cogn. Sci. 17:565–573 (doi 10.1016/j.tics.2013.09.007); extends predictive processing to interoception and emotion"}
  ```
  Jakob Hohwy (key 4) also has no work; The Predictive Mind (OUP, Nov 2013) is a 4th-work
  candidate but would share 2013 with Clark and Seth. Recommendation: fix the touches; add no
  4th work.

---

## 29 Autopoiesis & Enactivism

### Contradictions
None. Verified: Varela, Maturana & Uribe 1974 (BioSystems 5:187–196); De Jaegher & Di Paolo 2007
(Phenom. Cogn. Sci. 6:485–507); Di Paolo 2005; Kirchhoff 2018; Luisi 2003; Beer 2004; O'Regan &
Noë 2001; Thompson, Mind in Life (Harvard University Press 2007, per
[NDPR](https://ndpr.nd.edu/reviews/mind-in-life-biology-phenomenology-and-the-sciences-of-mind/)).

- The description's "it drew on Susan Oyama’s developmental systems" is **confirmed**: Thompson's
  Précis of Mind in Life (Imprint Academic) says "by combining the theory of autopoiesis and
  developmental systems theory, I criticize genocentrism and adaptationism". Oyama is in no data
  file, though; option: add
  `{"name":"Susan Oyama","affiliations":[{"paradigm_id":29,"key":false,"note":"developmental systems theory (The Ontogeny of Information, 1985), combined with autopoiesis in Thompson 2007, Mind in Life"}]}`
  with `"Susan Oyama": "Susan Oyama"` (article exists). Low; the 1985 date and title are from memory, so check them first.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Structural coupling | null | `Autopoiesis#Meaning` (medium-high) | section: autopoietic systems are "structurally coupled" with their medium. Do not link bare "Structural coupling": it redirects to `Coupling (computer programming)#Structural coupling`, a namesake |
| Operational closure | null | `Autopoiesis#Meaning` (medium-high) | same section: "autonomous and operationally closed", and organisational closure. Both concepts landing on one section argues for merging them into "Operational closure and structural coupling" |
| Autopoiesis, Enaction, Embodied cognition, Neurophenomenology, Sense-making and participatory sense-making | as is | keep | verified (`Enactivism#Participatory sense-making` exists) |

### Works
Counts (OA): Embodied Mind 5978; Autopoiesis and Cognition (1980) 4731; Tree of Knowledge 3289;
Varela, Maturana & Uribe 1974 1913; De Jaegher & Di Paolo 2007 1244 (CR).

- Keep 60 (founding), 65, 104 (peak).
- **Optional 4th (low-medium): Thompson 2007, Mind in Life.** The programme is ongoing but its
  works stop at 1991. The description names Mind in Life as what keeps it generative, and it
  carries edge 154's year. De Jaegher & Di Paolo 2007 is the alternative, better cited on
  Crossref.
  ```json
  {"id":193,"type":"book","title":"Mind in Life: Biology, Phenomenology, and the Sciences of Mind","authors":["Evan Thompson"],"year":2007,"paradigm_id":29,"touches":[],"note":"Thompson 2007, Harvard University Press (Belknap); joins autopoiesis, dynamic systems and phenomenology, builds on Thelen & Smith 1994"}
  ```

---

## 39 Diverse Intelligence

### Contradictions
None in dates. Verified: Lyon 2015 (Front. Microbiol. 6:264, 14 Apr 2015); Pezzulo & Levin 2015
(Integr. Biol. 7:1487–1517); Friston, Levin, Sengupta & Pezzulo 2015 (J. R. Soc. Interface
12:20141383); Kriegman et al. 2020 (PNAS 117:1853–1859, online 13 Jan 2020); Baluška & Levin 2016
(Front. Psychol. 7:902); Fields & Levin 2022 (Entropy 24:819); Lyon, Keijzer, Arendt & Levin 2021
(Phil. Trans. B 376:20190750); Gumuskaya et al. (Adv. Sci. 11:2303575, doi 10.1002/advs.202303575).

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Bioelectric morphogenesis | Developmental bioelectricity | `Developmental bioelectricity#Pattern regulation` (medium) | the section is the programme's claim: bioelectric prepatterns instruct large-scale patterning (planarian heads, ectopic eyes) |
| Diverse intelligence | null | **trim** (medium) | repeats the paradigm name; no article (search returns only unrelated pages) |
| Basal cognition | null | keep null (high) | no article. The only hit is a passing phrase in `Michael Levin (biologist)#Career`. `Microbial intelligence` is a quorum-sensing article, not the concept. |
| Cognitive light cone | null | keep null (high) | no Wikipedia coverage (0 search hits); Levin 2019 coined it (abstract, PubMed 31920779) |
| Multi-scale competency architecture | null | keep null (high) | 0 hits; the term is from Levin 2022 (TAME abstract: "architecture of multi-scale competency") |
| Technological approach to mind everywhere | null | keep null (high) | 0 hits |
| Xenobots | Xenobot | keep | – |

Nulls survive here because Wikipedia has no coverage of Levin's vocabulary; the reason for the
nulls is that coverage gap, not any doubt about how central the ideas are.

### Works – Wolfgang's example
Counts (OA) of the candidates: Levin 2021 Cell 184:1971–1989 **525**; Kriegman et al. 2020 479;
Lyon 2015 403; Baluška & Levin 2016 397; **Levin 2019** Front. Psychol. 10:2688 **309**; Lyon et al.
2021 264; Pezzulo & Levin 2016 J. R. Soc. Interface 13:20160555 249; Friston et al. 2015 247;
**Levin 2022 TAME** Front. Syst. Neurosci. 16:768201 **198** (published Mar 2022, so about the
same citations per year as Levin 2019); Pezzulo & Levin 2015 179; Fields & Levin 2022 130.

Which does the programme treat as its own? The Cell review is Levin's most-cited paper since
2015, but its abstract is purely bioelectric (circuits, gene expression, regeneration), with no
cognition or intelligence framing, so it anchors bioelectricity rather than this node. **TAME
is the programme's charter:** its abstract introduces TAME, calls for comparing "truly diverse
intelligences", presents morphogenesis "as an example of basal cognition" and names the
"multi-scale competency" architecture. That is three of the node's key concepts and the node's
own name. Levin 2019 coined the cognitive light cone but is a narrower hypothesis about
scale-free cognition.

- **Add a 4th (high on need, medium-high on choice): Levin 2022 TAME.** Keep 179 (it carries
  edge 96 and the touch to 12), 180 (edge 97's carrier, the basal-cognition root) and 184 (peak).
  ```json
  {"id":194,"type":"paper","title":"Technological Approach to Mind Everywhere: An Experimentally-Grounded Framework for Understanding Diverse Bodies and Minds","authors":["Michael Levin"],"year":2022,"paradigm_id":39,"touches":[],"note":"Levin 2022, Front. Syst. Neurosci. 16:768201 (24 March 2022); introduces TAME, multi-scale competency and morphogenesis as basal cognition"}
  ```
  If Wolfgang prefers the earlier and more cited Levin paper, use Levin 2019 in its place:
  ```json
  {"id":194,"type":"paper","title":"The computational boundary of a “self”: developmental bioelectricity drives multicellularity and scale-free cognition","authors":["Michael Levin"],"year":2019,"paradigm_id":39,"touches":[],"note":"Levin 2019, Front. Psychol. 10:2688 (13 December 2019); proposes the cognitive light cone"}
  ```
  `touches` is empty in both: neither demonstrably reshaped Active Inference or Autopoiesis & Enactivism.
  If the cap must stay at 3, the least costly swap is TAME for 180 (Lyon 2015), since edge 97's
  year does not depend on a work. That loses the only non-Levin, basal-cognition work, which I
  would not recommend.

### Draft claims
**"Diverse Intelligence: paraphrasing bioelectric signalling as encoding the target form a body
grows towards" – confirmed in substance, one word to tighten (high).** Levin's own wording:
- Pezzulo & Levin 2015 (Integr. Biol. 7:1487, abstract): "propose that target morphology could be
  encoded within tissues as a kind of memory".
- Levin, Pietak & Bischof 2019 (Semin. Cell Dev. Biol. 87:125–144, abstract): "an endogenous,
  bioelectric pattern memory that guides regeneration, and how modulating this memory can
  permanently alter the flatworm's target morphology".
- Durant et al. 2017 (Biophys. J. 112:2231–2243, abstract): "bioelectric properties can stably
  override genome-default target morphology".

His term is "pattern memory" of a "target morphology", and it is about regeneration as much as
growth. Proposed wording: "…and bioelectric patterns in tissues store a memory of the target form
that growth and regeneration work towards." The sentence already attributes the claim with
"argue that", so it reads as the programme's position.

---

## 53 Dynamic Systems Approach to Development

### Contradictions
- **descriptions.json 53:** "treated infant stepping and reaching as patterns" – Thelen, Kelso &
  Fogel 1987 (Dev. Rev. 7:39–65) is about leg movements: "The organization of leg movements in
  infants is consistent with the dynamical approach" (abstract via
  [ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/0273229787900049)).
  Reaching came later (Thelen et al. 1993). Proposed: "stepping and reaching" → "kicking and
  stepping" (medium-high).
- **people.json, John P. Spencer, note:** "Schöner, Spencer et al. 2016, Dynamic Thinking"
  disagrees with docs/data-review.md §1 ("Dynamic Thinking (OUP 2015)"), which is the end-year
  rationale. Crossref gives 1 Nov 2015 (doi 10.1093/acprof:oso/9780199300563.001.0001);
  Wikipedia's Schöner article lists both 2015 and 2016 (copyright year). Proposed: "2016" →
  "2015" in the note (high).
- Other notes verified: Thelen et al. 2001 (Behav. Brain Sci. 24:1–34); Smith & Thelen 2003 (Trends
  Cogn. Sci. 7:343–348); van Gelder 1995 (J. Phil. 92:345–381); Beer 1995 (Artif. Intell.
  72:173–215); Lewis 2000 (Child Dev. 71:36–43); van Geert 1991 (Psychol. Rev. 98:3–53). Thelen died
  in 2004.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Development as self-organisation | null | `Dynamical systems theory#In cognitive science` (medium) | section: self-organisation in cognitive development, A-not-B, cites Smith & Thelen 2003 |
| Nested timescales | null | `Linda B. Smith#Dynamic Systems Theory` (medium) | section: development "emerges from local environmental contingencies and internal dynamics of the system nested in different time scales" |
| Multicausality | null | **trim** or fold into "Development as self-organisation" (medium) | no article or section; the idea (no single privileged cause) is the self-organisation claim restated |
| Dynamic field theory | null | `Gregor Schöner#Life and work` (high) | section describes DFT as Schöner's framework (no DFT article) |
| Agent–environment coupling | null | `Cognitive model#Behavioral dynamics` (medium) | section treats agent and environment as coupled dynamical systems; the following subsections cite Beer |
| Perseverative reaching (A-not-B), Dynamical hypothesis | as is | keep | verified |

### Works
Counts (CR): Thelen & Smith 1994 2589; Smith & Thelen 2003 701; Thelen et al. 2001 626; van Gelder
1995 505; van Gelder 1998 476; Beer 1995 469; Thelen, Kelso & Fogel 1987 288 (Mind as Motion has no
usable Crossref count).

- Keep 98 (founding), 114 (peak), 119 (Mind as Motion, cited in edge 154).
- **Add a 4th (medium): Thelen, Schöner, Scheier & Smith 2001.** It is the dynamic-field model
  of the A-not-B error that the description names and that two key concepts rest on, and it gives
  Schöner (key 4) a work.
  ```json
  {"id":195,"type":"paper","title":"The dynamics of embodiment: a field theory of infant perseverative reaching","authors":["Esther Thelen","Gregor Schöner","Christian Scheier","Linda B. Smith"],"year":2001,"paradigm_id":53,"touches":[],"note":"Thelen, Schöner, Scheier & Smith 2001, Behav. Brain Sci. 24:1–34 (doi 10.1017/S0140525X01003910); dynamic field model of the A-not-B error"}
  ```
  Christian Scheier is not in people.json (same convention as Sengupta).

---

## For the author's library
- Oyama's DST in Mind in Life: the Précis confirms it; for a page reference, Thompson 2007,
  *Mind in Life*, the chapters on development and evolution. I read the Précis only, not the book.
- Maturana at the BCL 1968–69 (edge 57 year_note): not re-checked here; von Foerster's BCL
  report list or Maturana's own account in *Constructivist Foundations* would settle it.

## Decisions for Wolfgang
1. Diverse Intelligence 4th work: TAME 2022 (recommended) or Levin 2019, and whether 39 goes to 4
   works or swaps out Lyon 2015.
2. Active Inference 4th work: the 2022 textbook (recommended) or Friston, Kilner & Harrison 2006.
3. Bayesian Brain: add Ernst & Banks 2002 as a 4th work, or swap it for Körding & Wolpert 2004.
4. Predictive Processing: keep Being You, or swap it for Seth 2013 TiCS; and whether Clark 2013
   keeps `touches: [12]`.
5. Whether to add a 4th work to Autopoiesis & Enactivism (Mind in Life) and to DSA (Thelen et
   al. 2001).
6. Concept merges: EFE + epistemic/pragmatic value (12); structural coupling + operational
   closure (29); trims of "Diverse intelligence" (39), "Uncertainty representation" (16) and
   "Multicausality" (53).
7. Whether to add Sengupta, Scheier, Ernst, Banks and Oyama to people.json as non-key.
