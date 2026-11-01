# Computational Modelling – data review (11, 26, 27, 34)

Reviewed 2026-09-28 against `src/data/*.json` at commit 2375126. Citation counts are Crossref `is-referenced-by-count` (queried 2026-09-28) unless marked otherwise; Semantic Scholar and OpenAlex were rate-limited from this machine. New works carry `"id": "TBD"` – assign the next free id (max now 189) after merging with the other reviewers' proposals.

---

## 11 Agent-Based Modeling

### Contradictions

- **works.json #121 `note`** says Swarm was “released by SFI as software in 1996”. The working paper itself (SFI WP 96-06-042, dated 21 June 1996, p. 1 and final section) says Swarm “is currently available as a beta version”, that the “first limited beta release” was **October 1995**, and that version 1.0 is due “in the next few months”. Wikipedia’s infobox gives November 1997 for the release (not checked beyond Wikipedia). Year 1996 can stay as the date of the paper. (high)
  - old: `"Minar, Burkhart, Langton & Askenazi 1996, SFI Working Paper 96-06-042 (RePEc record); released by SFI as software in 1996"`
  - new: `"Minar, Burkhart, Langton & Askenazi, SFI Working Paper 96-06-042 (21 June 1996); first limited beta October 1995, version 1.0 in 1997 (Wikipedia, Swarm (simulation))"`
  - Source: https://sfi-edu.s3.amazonaws.com/sfi-edu/production/uploads/sfi-com/dev/uploads/filer/8a/2a/8a2ae001-9ad5-43e6-b7e3-4d951223e9e8/96-06-042.pdf
- **works.json #189 `note`**: “Center for Connected Learning, Northwestern University” is the official citation form, but in 1999 the CCL was at Tufts. It moved to Northwestern in 2000 (ccl.northwestern.edu; Wikipedia, NetLogo). The person note for Wilensky already says “Tufts then Northwestern”. Optional wording: `"Wilensky 1999, NetLogo, Center for Connected Learning and Computer-Based Modeling (then at Tufts, at Northwestern from 2000); docs.netlogo.org"`. (medium; cosmetic)
- Checked, no conflict: start 1990 against rel 7 (Holland & Miller 1991, AER 81(2):365–370), rel 62 (target start 1990), rel 67 (Palmer et al. 1994, Physica D 75(1–3):264–274, Crossref doi 10.1016/0167-2789(94)90287-9) and works 108, 112 and 115. The description’s Sugarscape 1996, Swarm 1996 (as the paper date) and NetLogo 1999 are consistent. The Schelling/Life ancestry of Sugarscape is supported by Wikipedia, Sugarscape.

### Key ideas

| concept | current link | proposal | reason |
|---|---|---|---|
| Bottom-up modeling | null | **Agent-based model#Theory** | The section covers the generative, bottom-up logic and agents situated in lattice or network neighbourhoods, which is the paradigm’s meaning. `Bottom-up` is a disambiguation page and `Bottom-up and top-down approaches` is generic, so both are traps. (high) |
| Emergent behavior | Emergence | keep | |
| Individual agents | null | **replace with “Artificial societies” → Artificial society** | “Individual agents” and “Local interactions” restate the definition already carried by the concept above. Artificial society is Epstein & Axtell’s own term (the title of work 120), and its article defines it as an agent-based computational model for social analysis. (medium) |
| Local interactions | null | **replace with “Pattern-oriented modelling” → Pattern-oriented modeling**, or trim | This is the field’s validation methodology (Grimm et al. 2005, Science 310:987, 1,768 Crossref citations). The article exists and treats it as agent-based. If Wolfgang prefers the social-science reading only, trim instead. (medium) |
| Computational experiments | Computer experiment | keep | The article is about experiments on simulations. Its second half is statistical emulation, which is acceptable. (low concern) |
| Social simulation | Social simulation | keep | |

### Works

- Keep 120 (Epstein & Axtell 1996), 121 (Swarm, with the note fix; it carries rel 54 and touches 27) and 189 (NetLogo).
- **Gap:** all three works are from 1996–99, while the peak runs from 2000, and two of the three are software. Nothing marks the move into the mainstream journals. **Add a fourth** (medium). Two candidates:

Option A (recommended): the most-cited methods statement, from the 2001 Sackler colloquium on agent-based modelling.
```json
{"id": "TBD", "type": "paper", "title": "Agent-based modeling: Methods and techniques for simulating human systems", "authors": ["Eric Bonabeau"], "year": 2002, "paradigm_id": 11, "touches": [], "note": "Bonabeau 2002, PNAS 99(suppl. 3):7280-7287, doi 10.1073/pnas.082080899 (Sackler Colloquium, Adaptive Agents, Intelligence, and Emergent Human Organization); 3,269 Crossref citations"}
```
Option B: the standard description protocol, used across ecology, epidemiology and social simulation.
```json
{"id": "TBD", "type": "paper", "title": "A standard protocol for describing individual-based and agent-based models", "authors": ["Volker Grimm", "Uta Berger", "Finn Bastiansen", "Sigrunn Eliassen", "Vincent Ginot", "Jarl Giske"], "year": 2006, "paradigm_id": 11, "touches": [], "note": "Grimm et al. 2006, Ecological Modelling 198(1-2):115-126, doi 10.1016/j.ecolmodel.2006.04.023 (the ODD protocol; updated 2010, 2020); 2,389 Crossref citations"}
```
Other candidates compared by Crossref citations: Ferguson et al. 2006, Nature 442:448 (1,773); Park et al. 2023 generative agents, UIST (1,810); Macal & North 2010 (1,257); Farmer & Foley 2009 (1,017); Epstein 1999, Complexity 4(5):41 (600).
- Neither option displaces an existing work. If Wolfgang wants to stay at three, drop nothing and keep this as the reserve.

### People

- **Volker Grimm is absent from people.json.** Propose a non-key affiliation to 11: `{"paradigm_id": 11, "key": false, "note": "ODD protocol (Grimm et al. 2006, Ecol. Model. 198:115); pattern-oriented modelling (Grimm et al. 2005, Science 310:987)"}`. He has no English Wikipedia article (checked), so wikipedia.json gets `null`. (medium)
- The nulls for John Miller, Nelson Minar, William Rand, Alan Kirman and Blake LeBaron are correct. None has an English article under those names: `John H. Miller` is a Marine general and `William Rand` is a disambiguation page (both are traps).
- Tayler (112) and Burkhart and Askenazi (121) are co-authors only. Leaving them out of people.json does not matter.

---

## 26 Cellular Automata

### Contradictions

- **descriptions.json 26**: “Stephen Wolfram’s 1983 classification of elementary rules” merges two things. The 1983 paper (Rev. Mod. Phys. 55:601, finished June 1982, published July 1983) is the study of the elementary rules. The four classes, for CA of every kind started from random initial conditions, were worked out while he prepared for the March 1983 Los Alamos CA conference and were published in its proceedings, Physica D 10:1–35 (January 1984). Work 85 already dates the classes to 1984. Source: Wolfram, NKS notes to p. 880 “My work on cellular automata”, https://www.wolframscience.com/nks/notes-2-3--my-work-on-cellular-automata/ ; Crossref for both papers. (medium-high)
  - old: “Stephen Wolfram’s 1983 classification of elementary rules and A New Kind of Science (2002) made it a research programme”
  - new: “Stephen Wolfram’s study of the elementary rules (1983), his four classes of behaviour (1984) and A New Kind of Science (2002) made it a research programme”
- The Game of Life sentence is covered under Draft claims below.
- Checked, no conflict: Gardner 1970 (Sci. Am. 223(4):120–123); Cook 2004 (Complex Systems 15(1):1–40, Crossref) with CA98 in 1998; Langton 1986 (Physica D 22:120–149, Crossref), matching the rel 51 year_note; Codd 1968; Zuse 1969; Packard & Wolfram 1985; Toffoli & Margolus 1987; the Hixon lecture of 20 Sept 1948.

### Key ideas

| concept | current link | proposal | reason |
|---|---|---|---|
| Discrete dynamics | null | **replace with “Computational irreducibility” → Computational irreducibility** | “Discrete dynamics” is a property of every CA, not an idea of the programme, and no article treats it in the CA sense (`Discrete dynamical system` redirects to the generic `Dynamical system`). Computational irreducibility is Wolfram’s central claim for the programme (the article names NKS and its 1980s origin). Alternative: **Reversible cellular automaton**, which would give Toffoli (key rank 5), Margolus and the physics-as-CA line from Zuse an idea of their own. (medium) |
| Wolfram classes | Cellular automaton#Classification | keep | Section verified. It sets out classes 1–4. |
| others | – | keep | All verified as existing pages that carry the intended meaning. |

### Works

- Keep 19 (Hixon 1948, which anchors the start and touches Cybernetics), 51 (Gardner 1970) and 85 (Wolfram 1984).
- **Add as a fourth work: von Neumann’s 29-state automaton itself.** The Hixon lecture sets out the *kinematic* model. The cellular construction, the work that made the paradigm and that Burks’s introduction credits to Ulam’s suggestion, appeared only in 1966. This also gives Ulam (key rank 2, no work) his place without inventing an Ulam work. His own CA papers (Ulam 1962, Proc. Symp. Appl. Math. 14) are minor by comparison. (medium-high)
```json
{"id": "TBD", "type": "book", "title": "Theory of Self-Reproducing Automata", "authors": ["John von Neumann", "Arthur Burks"], "year": 1966, "paradigm_id": 26, "touches": [], "note": "von Neumann 1966, ed. and completed by A. W. Burks, University of Illinois Press, Urbana; the 29-state self-reproducing cellular automaton (manuscript 1952-53); Burks's introduction credits Ulam with the cellular setting"}
```
  I found no evidence of the book shaping Cybernetics (alive until 1980), so `touches` stays empty.
- Alternative fourth, if Wolfram prefers the physics line: Frisch, Hasslacher & Pomeau 1986, PRL 56:1505, doi 10.1103/physrevlett.56.1505 (2,290 Crossref citations). It is the only work behind the key idea “Lattice-gas models”.

### Draft claims

- “John Conway’s Game of Life (1970) made the idea a pastime and, once shown to be Turing-complete, a computer.” **Verdict: corrected (compression).**
  - 1970 gave only the rules (Gardner, October 1970) and Gosper’s glider gun (November 1970), which made unbounded signal streams possible.
  - Conway’s universality argument, gliders as signals with logic gates and a universal constructor, is a **sketch** in Berlekamp, Conway & Guy, *Winning Ways for your Mathematical Plays*, vol. 2, ch. 25 “What is Life?” (Academic Press, 1982).
  - Explicit constructions came later: Chapman’s universal register machine (2002) and Rendell’s Turing machine (dated 2000 in LifeWiki; the Wikipedia citation gives a 2005 page date, not checked further).
  - Sources: Wikipedia, Conway’s Game of Life (History; Computability theory), with its refs to Chapman 2002 and BCG; Wikipedia, Winning Ways (first edition 1982, two volumes).
  - Proposed wording: “John Conway’s Game of Life (1970) made the idea a pastime, and in 1982 Conway, with Berlekamp and Guy, sketched how its gliders could build a universal computer;”

### For the author's library

- Winning Ways, 1st ed., vol. 2 (1982), ch. 25. Check that the universality argument is there as a sketch and not a full proof, and check the page range (817–850 is from a secondary search hit only).
- von Neumann/Burks 1966, editor’s introduction (pp. 1–28 approx.). Confirm the Ulam attribution the people note and the proposed work note rely on.

---

## 27 Artificial Life

### Contradictions

- None found.
  - The description’s dates (1987 workshop; boids 1987; Tierra 1991; Sims 1994; Bedau et al. 2000) agree with the works and people. Sims is SIGGRAPH ’94 pp. 15–22, Crossref doi 10.1145/192161.192167. Bedau et al. is Artificial Life 6(4):363–376, Crossref.
  - The Dawkins note (ALife I proceedings pp. 201–220) is confirmed.
  - Ray 1991 is Artificial Life II, SFI Studies vol. X, pp. 371–408 (tomray.me/pubs; BibSonomy).
  - The ALife I sponsors (CNLS, SFI, Apple) are confirmed. The exact dates 21–25 Sept 1987 are not confirmed online; Stanford SearchWorks gives only “September, 1987”. (low)
- The rel 95 year of 2020 is after the 2010 end, which the convention allows.

### Key ideas

| concept | current link | proposal | reason |
|---|---|---|---|
| Open-ended evolution | null | **Artificial life#Philosophy** | No article of its own (checked; `Open-ended evolution` is missing). The Philosophy section has a paragraph defining open-ended evolution as “a central goal” of ALife, which is the paradigm’s sense. The trade-off is that “Life-as-it-could-be” already links to the same section; the alternative target is `Tierra (computer simulation)`, whose text treats open-ended evolution as the field’s open question. (medium) |
| Computational autopoiesis | null | **replace with “Artificial chemistry” → Artificial chemistry** | No article or section covers computational autopoiesis (the `Autopoiesis` article has no simulation passage; searched). The idea is marginal next to the Autopoiesis paradigm, and the link to Autopoiesis already runs through edge 60. Artificial chemistry (Fontana, Dittrich, Rasmussen, Varela–McMullin’s model among them) is a core ALife strand, and its article defines it in that sense. Alternative: **Protocell**, matching data-review’s “protocell programme (Rasmussen et al. 2004)” as a last core result. (medium) |
| others | – | keep | Verified. |

### Works

- Keep 92 (ALife I workshop), 93 (Reynolds 1987, 4,643 Crossref citations) and 101 (Langton 1990, 1,138 Crossref citations; carries touches 26 and 7).
- **Add Tierra as the fourth.** Ray is key rank 2 with no work. Tierra is the founding digital-evolution system that the description, the key idea “Digital evolution” and Avida (Adami 1994 onwards) build on. (high)
```json
{"id": "TBD", "type": "paper", "title": "An approach to the synthesis of life", "authors": ["Thomas Ray"], "year": 1991, "paradigm_id": 27, "touches": [], "note": "Ray 1991, in Langton, Taylor, Farmer & Rasmussen (eds), Artificial Life II, SFI Studies in the Sciences of Complexity vol. X, Addison-Wesley, pp. 371-408 (workshop Santa Fe, Feb 1990); Tierra"}
```
  This is a chapter, so there is no Crossref record. Semantic Scholar has the record (id 2e140a4435f22a04570e35b1b442a22ae90053bd), but the count was not retrieved because of rate limits.
- The reserve would be Lenski, Ofria, Pennock & Adami 2003, Nature 423:139 (482 Crossref citations), the Avida result that data-review names as a last core result. Tierra is earlier, more foundational and fills a key-proponent gap.

---

## 34 Connectionism & Deep Learning

### Contradictions

- **descriptions.json 34**: “backpropagation (Rumelhart, Hinton and Williams, 1986) made deep networks trainable”. The 1986 paper made *multilayer* (hidden-unit) networks trainable. Deep networks remained hard to train until the mid-2000s: Hinton, Osindero & Teh 2006, Neural Comput. 18:1527 (13,246 Crossref citations), then GPUs and AlexNet. People.json itself credits Werbos 1974 with the algorithm, so “made … trainable” also over-credits 1986. (medium)
  - old: “and backpropagation (Rumelhart, Hinton and Williams, 1986) made deep networks trainable.”
  - new: “and Rumelhart, Hinton and Williams (1986) made backpropagation the way to train networks with hidden layers.”
- **Same description**: “Hinton’s Boltzmann machines”. The learning algorithm is Ackley, Hinton & Sejnowski 1985, Cognitive Science 9:147–169 (Crossref), and Sejnowski is in people.json for exactly that. Suggest “Hinton and Sejnowski’s Boltzmann machines”. (low-medium)
- **rel 71 year_note** (“Rosenblatt 1958 cites McCulloch & Pitts 1943, Hebb and Ashby”) could not be verified online. Crossref has no reference list for doi 10.1037/h0042519, and no full text was reachable. Secondary sources confirm Hebb, Hayek, Uttley, Ashby and McCulloch–Pitts as influences, not as citations. See For the author's library.
- Checked, no conflict: Rosenblatt 1958, Psychol. Rev. 65(6):386–408 (8,789 Crossref citations); Hopfield 1982, PNAS 79(8):2554–2558 (14,917); Little 1974; Fukushima 1980; LeCun 1989; Hochreiter & Schmidhuber 1997; the Helmholtz machine (work 117) and Parisi (work 77) touching 34. The 2024 physics Nobel went to Hopfield and Hinton; nobelprize.org returned 403, so the motivation wording was not fetched, and the description does not quote it.

### Key ideas

- All eight are linked and verified. `Transformer (deep learning)` is the current article title. No change.

### Works

Two works, the 1958 perceptron and AlexNet in 2012, skip everything between the founding and the peak. That includes both the statistical-physics reconnection, which is this map’s reason for carrying the field, and the algorithm the peak runs on. **Go to four** (high):
```json
{"id": "TBD", "type": "paper", "title": "Neural networks and physical systems with emergent collective computational abilities", "authors": ["John Hopfield"], "year": 1982, "paradigm_id": 34, "touches": [22], "note": "Hopfield 1982, PNAS 79(8):2554-2558, doi 10.1073/pnas.79.8.2554; 14,917 Crossref citations; its spin-glass analogy was taken up with the replica method by Amit, Gutfreund & Sompolinsky 1985 (PRL 55:1530)"}
```
```json
{"id": "TBD", "type": "paper", "title": "Learning representations by back-propagating errors", "authors": ["David Rumelhart", "Geoffrey Hinton", "Ronald J. Williams"], "year": 1986, "paradigm_id": 34, "touches": [], "note": "Rumelhart, Hinton & Williams 1986, Nature 323(6088):533-536, doi 10.1038/323533a0; 25,413 Crossref citations"}
```
- On `touches: [22]` for Hopfield: spin glasses sit in Phase Transitions & Critical Phenomena (22), where Parisi is key and Parisi 1979 (work 77) is anchored. Amit, Gutfreund & Sompolinsky 1985 (968 Crossref citations) is the demonstrable uptake. (medium)
- **Not added:** Vaswani et al. 2017, “Attention is all you need” (NeurIPS 30:5998–6008). It is not in Crossref and its count was not retrieved. The transformer is already carried by a key idea and by the description. Swapping it for AlexNet would move the peak marker from 2012 (data-review §2 dates the peak from ILSVRC 2012) to 2017. LeCun et al. 1998, Proc. IEEE (59,991 OpenAlex citations), would give LeCun (key rank 5) a work, but it is less decisive than the two above.

### For the author's library

- Rosenblatt 1958, Psychol. Rev. 65:386–408, reference list: does it cite McCulloch & Pitts 1943, Hebb 1949 and Ashby 1952 (rel 71 year_note)?

---

## Decisions for Wolfgang

1. ABM fourth work: Bonabeau 2002 (the move into the mainstream, opening the peak) or Grimm et al. 2006 ODD (methods infrastructure, bringing in the ecology line that data-review leaves undrawn), or none.
2. CA fourth work: von Neumann/Burks 1966 (my recommendation, and it covers Ulam) or Frisch–Hasslacher–Pomeau 1986 (the lattice-gas line).
3. Connectionism at four with Hopfield 1982 and RHW 1986, leaving the transformer to the key ideas. The alternative is to swap AlexNet for Vaswani 2017.
4. CA’s “Discrete dynamics”: replace with Computational irreducibility (Wolfram’s line) or Reversible cellular automaton (the Toffoli, Margolus and Zuse line).
5. ALife’s “Computational autopoiesis”: replace with Artificial chemistry or Protocell.
6. Whether to add Volker Grimm to people.json for 11.
