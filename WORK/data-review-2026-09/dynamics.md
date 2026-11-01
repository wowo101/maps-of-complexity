# Data review – Dynamics & Self-Organisation (ids 3, 8, 17, 20, 21, 22, 24, 28)

Citation counts are OpenAlex `cited_by_count`, fetched 2026-09-28 in a single DOI-filtered request. Semantic Scholar returned HTTP 429 throughout. Books are not compared by count, because OpenAlex's book records are unreliable. Wikipedia titles and sections were checked through the MediaWiki API on the same day. New work ids start at 190 (the current maximum is 189). They are provisional, because other category reviews may claim the same numbers.

Checked and found correct, so not repeated below: every venue, volume and page in the people notes for these eight paradigms, apart from Lenz (see 22), and the year_notes of edges 29, 33, 36 and 94, which were checked against the primary text (see the sections).

---

## 3 Information Theory

### Contradictions
- **Hartley is a key proponent (rank 2), which breaks the documented rule** – `people.json`, Ralph Hartley, affiliation 3. `docs/data-review.md` §6 says: "People who worked before a paradigm began … are listed as non-key affiliations, as sources." Hartley's note calls him "a precursor" (1928, twenty years before the 1948 start), and Nyquist, the other precursor Shannon names, is already non-key. Proposal: Hartley `key: true, rank: 2` → `key: false` (drop the rank). Re-rank as Shannon 1, Weaver 2, Jaynes 3, Kolmogorov 4. For an optional fifth, promote Richard Hamming (Hamming 1950, error-correcting codes), which covers the "Coding theory" concept. **High** for the demotion; **medium** for Hamming.
- **Work 18's note says Shannon's 1948 paper was "presented at the seventh Macy conference, 1950".** It was not. What Shannon gave at the seventh conference (23–24 March 1950) was "The redundancy of English", printed in the Transactions (Pias (ed.), *Cybernetics: The Macy Conferences 1946–1953*, 2003, p. 248; ETH ToC https://toc.library.ethz.ch/objects/pdf03/z01_978-3-03734-598-6_01.pdf; dates from Wikipedia, Macy conferences). Proposed note: `"Bell Syst. Tech. J. 27:379–423, 623–656 (1948); Shannon presented 'The redundancy of English' at the seventh Macy conference, March 1950"`. Edge 33's year_note ("Shannon at the seventh Macy conference, March 1950") is correct as it stands. **Medium-high.**
- Verified with no change: edge 36's "footnote 8 citing Tolman 1938", and the description's "the entropy formula was Boltzmann's, which Shannon acknowledged". Shannon 1948 reads: "…entropy as defined in certain formulations of statistical mechanics⁸ … H is then, for example, the H in Boltzmann's famous H theorem", and footnote 8 is "R. C. Tolman, Principles of Statistical Mechanics, Oxford, Clarendon, 1938" (full text: https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf). The first paragraph also cites Nyquist and Hartley, as the Hartley note claims.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Bits | Bit | replace with **Kolmogorov complexity** → `Kolmogorov complexity` (medium) | A bit is the unit, already inside "Entropy". The description and data-review §2 both name Kolmogorov complexity as a strand of the discipline, and no idea covers it. |
| others | – | keep | All seven links resolve and carry the intended meaning. |

### Works
- Keep Shannon 1948 (82,770 citations) and Jaynes 1957 (13,119).
- Optional third work, low priority: Kolmogorov 1965, "Three approaches to the quantitative definition of information" (the 1968 English reprint in Int. J. Comput. Math. 2:157–168 has 2,059 citations). Take it only if Wolfgang wants algorithmic information on the map. The Russian original's pages (Probl. Peredachi Inf. 1(1):3–11) need a library check before any entry is written.

---

## 8 Chaos Theory

### Works
- **Add Feigenbaum 1978 as a fourth work (medium-high).** Feigenbaum is key proponent rank 2 and the description names the 1978 constant, but he has no work. Citations: Feigenbaum 1978 has 3,612, more than Ruelle–Takens 1971 (2,778) and either DOI record of Li & Yorke 1975 (1,705 / 1,602). May 1976 has 7,038 and Lorenz 1963 19,629. Feigenbaum is also the bridge to Dynamical Systems: Lanford gave a computer-assisted proof of the Feigenbaum conjectures in Bull. AMS 6:427–435 (1982), doi:10.1090/S0273-0979-1982-15008-X.
```json
{"id": 190, "type": "paper", "title": "Quantitative universality for a class of nonlinear transformations", "authors": ["Mitchell Feigenbaum"], "year": 1978, "paradigm_id": 8, "touches": [20], "note": "J. Stat. Phys. 19:25–52 (July 1978); universal period-doubling constants, found 1975 at Los Alamos; Lanford 1982 (Bull. AMS 6:427) proved the conjectures"}
```
  This displaces nothing if the paradigm goes to four works. With three kept, the weakest candidate to drop is Ruelle–Takens 1971. That one should stay, though: edge 94's year_note depends on it, and it touches Dynamical Systems.
- Alternative not proposed: Li & Yorke 1975, which named "chaos". It has fewer citations than Feigenbaum and does not cross into another paradigm.
- Verified with no change: edge 94's year_note. Ruelle & Takens' acknowledgements (p. 3 of the IHÉS scan, https://www.ihes.fr/~ruelle/PUBLICATIONS/%5B29%5D.pdf, OCR) read: "The authors take pleasure in thanking R. Thom for valuable [discussion] … inspiration for the present paper was derived from Thom's forthcoming book [12]". Edge 29 is also correct: Lorenz 1963 cites Birkhoff 1927 and Nemytskii & Stepanov 1960 (https://math.bu.edu/people/mabeck/Fall14/Lorenz63.pdf).

### Key ideas
All seven resolve with the right meaning. "Sensitive dependence" → `Butterfly effect` is acceptable, since that article opens by defining sensitive dependence; `Chaos theory#Sensitivity to initial conditions` is an equivalent option (low).

---

## 17 Self-Organisation Theory

### Works
- **Add Haken's *Synergetics* (1977) as a fourth work (high).** Haken is key rank 3, and data-review §4 builds the peak (1971–1985) partly on "Synergetics 1977" and HKB 1985. Every existing work is from the Brussels line, so the whole Stuttgart line, half the concept list (order parameters, slaving principle, non-equilibrium phase transitions), has no work.
```json
{"id": 191, "type": "book", "title": "Synergetics: An Introduction. Nonequilibrium Phase Transitions and Self-Organization in Physics, Chemistry and Biology", "authors": ["Hermann Haken"], "year": 1977, "paradigm_id": 17, "touches": [], "note": "Springer, Berlin/Heidelberg/New York 1977 (doi:10.1007/978-3-642-96363-6); order parameters and the slaving principle"}
```
  `touches` is empty: Dynamic Systems Approach (53) starts in 1987, and I found no documented effect on Phase Transitions. If Wolfgang wants to stay at three works, Haken 1977 should replace Glansdorff & Prigogine 1971 rather than Order out of Chaos. Edge 46's year_note uses Glansdorff–Prigogine, though, so the four-work option is cleaner.
- For comparison: Prigogine & Lefever 1968 (the Brusselator, J. Chem. Phys. 48:1695) has 1,414 citations against 419 for the anchoring Prigogine & Nicolis 1967. Keep 1967, because it marks the start year; this is noted only in case Wolfgang weights citations. HKB 1985 has 2,370 citations and would be the alternative Stuttgart work if a paper is preferred to a book.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Dissipative structures | Dissipative system | `Dissipative system#Dissipative structures in thermodynamics` (high) | The article's overview is general and has a control-theory section. The named section is Prigogine's meaning. |
| Non-equilibrium phase transitions | null | (a) replace with **Belousov–Zhabotinsky reaction** → `Belousov–Zhabotinsky reaction` (medium): the description's "chemical clocks", and Zhabotinsky is already a person here. Or (b) link `Synergetics (Haken)`, whose lead is about self-organisation far from equilibrium, starting from the laser (low: a second link into the article "Slaving principle" already uses). | No English article or section covers the term: the title is missing, and a search for "non-equilibrium phase transition" returns only Parrondo and the free energy principle. Option (a) breaks the Brussels/Stuttgart pairing described in data-review §4, and that text would need updating. |
| Order parameters | Phase transition#Order parameters | keep | One mapping serves both 17 and 22 (wikipedia.json maps each name once). The synergetics generalisation is reachable from "Slaving principle". |

### Description facts
All dates and names check. The one unverified claim is that Tsing (with Latour, DeLanda and British complexity sociology) takes her complexity "from it more than from Santa Fe". data-review §1 records her debt without an edge or source. See the library list.

### People
Grégoire Nicolis stays null: there is no English Wikipedia article under "Grégoire Nicolis" or "Gregoire Nicolis", and none turns up in search.

---

## 20 Dynamical Systems

### Contradictions
- **Description: "Henri Poincaré, working on the three-body problem from 1881".** The 1881 memoir (work 4) is *Mémoire sur les courbes définies par une équation différentielle*, the qualitative theory in general. The three-body work is the King Oscar II prize memoir, prize won 1889 and published in Acta Math. 13 in 1890; the people note gives that date (Wikipedia, Henri Poincaré). Proposed: "Henri Poincaré, from his 1881 memoir on curves defined by differential equations to his prize memoir on the three-body problem (1890), replaced solving equations with studying the geometry of all their solutions in phase space;". **High.**

### Works
- **Add Smale 1967 as a third work (medium-high).** It is key rank 5, cited 3,065 times, sits inside the peak (1954–1970) and demonstrably shaped two paradigms in scope. Ruelle & Takens 1971 cite it (ref. list, IHÉS scan), and edge 45 grounds Thom's structural stability in Smale (Aubin & Dahan Dalmedico 2002).
```json
{"id": 192, "type": "paper", "title": "Differentiable dynamical systems", "authors": ["Stephen Smale"], "year": 1967, "paradigm_id": 20, "touches": [8, 24], "note": "Bull. Amer. Math. Soc. 73:747–817 (1967); horseshoe, hyperbolicity and structural stability; cited by Ruelle & Takens 1971"}
```
- On the hint about Lyapunov: Lyapunov 1892 is the alternative, or a fourth work (medium-low). It would give key rank 2 a work and touch Control Theory (2, alive in 1892), which edge 35 documents via Lur'e & Postnikov 1944.
```json
{"id": 193, "type": "book", "title": "Общая задача об устойчивости движения (The General Problem of the Stability of Motion)", "authors": ["Aleksandr Lyapunov"], "year": 1892, "paradigm_id": 20, "touches": [2], "note": "Kharkov Mathematical Society, 1892 (doctoral thesis); French translation Ann. Fac. Sci. Toulouse (2) 9 (1907); English translation Int. J. Control 55(3), 1992"}
```
  My ranking: Smale first, because it links to two in-scope programmes and sits in the peak. The 1907 Toulouse page range (203–474) is from memory and is left out of the note until checked.

### Key ideas
All seven resolve. "Qualitative analysis" → `Qualitative theory of differential equations` is a stub (about 2 KB), but it is on point and names Poincaré and Lyapunov as its origin. Keep.

---

## 21 Statistical Mechanics

No contradictions found. The description, works, people notes and edges 36, 37, 41, 100 and 104 all check against their sources (edge 36 against the Shannon text above).

### Works
Keep Maxwell 1860 and Boltzmann 1872: Shannon names the H of the H-theorem, which ties the Boltzmann work to Information Theory. Optional, low priority: Gibbs 1902 (*Elementary Principles in Statistical Mechanics*) as a third work, because Gibbs is key rank 3 and "Ensembles" has no work. It touches no paradigm alive in 1902.

### Key ideas
All seven resolve with the right meaning. Keep.

---

## 22 Phase Transitions & Critical Phenomena

### Contradictions
- **Wilhelm Lenz's note gives the venue as "Z. Phys. 21:613".** The paper is in the *Physikalische Zeitschrift*: Lenz, "Beitrag zum Verständnis der magnetischen Erscheinungen in festen Körpern", Phys. Z. 21:613–615 (1920) (Univ. Rostock facsimile https://www.physik.uni-rostock.de/storages/uni-rostock/Alle_MNF/Physik/Historisches/Kalenderblaetter_Physik/KB_2013_06_Lenz/Lenz_1920.pdf; Wikipedia, Wilhelm Lenz). `people.json` Wilhelm Lenz note: `"Lenz 1920, Z. Phys. 21:613, …"` → `"Lenz 1920, Phys. Z. 21:613, …"`. If work 7's note ever cites the venue, apply the same fix there. **High.**

### Works
On the hint about Onsager 1944 and Landau 1937: current works cover the problem posed (Ising 1925), the scaling picture (Kadanoff 1966) and the extension to disorder (Parisi 1979). Neither the resolution nor the exact solution is there.

| candidate | OpenAlex citations |
|---|---|
| Onsager 1944 | 6,595 |
| Ising 1925 | 3,920 |
| Wilson 1971 I | 2,342 (II: 1,421) |
| Wilson & Fisher 1972 | 1,663 |
| Kadanoff 1966 | 1,617 |
| Parisi 1979 | 1,161 |
| Landau 1937 (ZhETF, no DOI) | not comparable |

- **Recommended fourth work: Wilson 1971 (high).** It is the result the description says "solved it", it won the 1982 Nobel Prize, and the renormalisation group is a key concept with no work behind it. It also shaped Chaos Theory: Feigenbaum was set on turbulence with renormalisation-group methods, and period-doubling universality was read as the analogue of Wilson's universality (Wolfram 2019, https://writings.stephenwolfram.com/2019/07/mitchell-feigenbaum-1944-2019-4-66920160910299067185320382/; arXiv:0710.0667).
```json
{"id": 194, "type": "paper", "title": "Renormalization Group and Critical Phenomena. I. Renormalization Group and the Kadanoff Scaling Picture", "authors": ["Kenneth Wilson"], "year": 1971, "paradigm_id": 22, "touches": [8], "note": "Phys. Rev. B 4:3174–3183 (1 Nov. 1971), with part II at 4:3184; Nobel Prize in Physics 1982"}
```
  `touches: [8]` is **medium**. The influence runs through Feigenbaum's method rather than a citation I have read; see the library list.
- **Onsager 1944** is the strongest pre-peak candidate by citations and settled that statistical mechanics can produce a sharp phase transition. If Wolfgang wants both Onsager and Wilson within four works, drop Kadanoff 1966: Wilson's part I is explicitly "the Kadanoff scaling picture". peak_start 1966 would then be carried by the Widom and Kadanoff person notes rather than a work.
```json
{"id": 195, "type": "paper", "title": "Crystal Statistics. I. A Two-Dimensional Model with an Order-Disorder Transition", "authors": ["Lars Onsager"], "year": 1944, "paradigm_id": 22, "touches": [], "note": "Phys. Rev. 65:117–149 (1 Feb. 1944); exact solution of the two-dimensional Ising model"}
```
- **Landau 1937: not recommended as a work (medium).** It cannot be ranked by citations, and its reach runs through Landau & Lifshitz's *Statistical Physics*. Landau can keep rank 1 without a work, as Onsager (21) and Arnold (24) already hold key ranks without one.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Scaling | Scale invariance | `Widom scaling` (medium) | Scale invariance is generic. Widom scaling is the scaling hypothesis of critical phenomena (Widom 1965, Kadanoff 1966), and no other paradigm uses the name "Scaling". |
| Universality | Universality (dynamical systems) | keep | Despite the title, the article opens "In statistical mechanics, universality is…". It is not a namesake trap. |
| others | – | keep | – |

A possible addition if a slot frees: **Spin glass** → `Spin glass`, which the description and Parisi 1979 are about (low).

---

## 24 Catastrophe Theory

### Draft claims
- **"Zeeman applied the cusp to … dog aggression … stock markets and prison riots": confirmed (high).** Sources:
  - Dog aggression, after Konrad Lorenz, with rage and fear as control factors, and the stock market (bull/bear) are both in Zeeman, "Catastrophe Theory", Sci. Am. 234(4):65–83 (1976) (full text https://www.imechanica.org/sites/default/files/1976%20zeeman%20catastrophe%20theory.pdf).
  - Stock exchanges have their own paper: "On the unstable behaviour of stock exchanges", J. Math. Econ. 1(1):39–49 (1974), doi:10.1016/0304-4068(74)90034-2.
  - Prison riots: Zeeman (with Hall, Harrison, Marriage & Shapland), "Prison disturbances", in *Structural Stability, the Theory of Catastrophes, and Applications in the Sciences*, Lecture Notes in Mathematics 525, Springer 1976, pp. 402–406, doi:10.1007/BFb0077858. It models the 1972 Gartree disturbances.

  The wording can stand. Remove the item from `CONTENT-DRAFT.md`, and optionally cite the three sources in data-review §1's Catastrophe entry.

### Description facts
- "proved that the ways a smoothly controlled system can jump between states fall into seven elementary catastrophes": the qualifier is missing. The classification holds for at most four control parameters. Zeeman 1976 says "For processes controlled by no more than four factors Thom has shown that there are just seven elementary catastrophes" (Encyclopedia of Mathematics, "Thom catastrophes", says the same). The rigorous stability theory underneath is Mather's (Mather 1968–70, already in the people notes). Proposed: "…proved that the ways a smoothly controlled system with up to four control factors can jump between states fall into seven elementary catastrophes, resting on John Mather's stability theory". **Medium.** The Mather clause is optional.
- "Structural Stability and Morphogenesis (1972 …)" gives the English title with the French date. The English translation (D. H. Fowler) is 1975, and work 59 uses the French title. Low: consider "Stabilité structurelle et morphogenèse (1972; English 1975)".

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Bifurcation sets | null | trim, and give the slot to **Caustics** → `Catastrophe theory#Optics` (medium-low) | No article exists ("Bifurcation set" is missing). `Bifurcation diagram` is the dynamical-systems namesake trap. The geometry is described within each elementary-catastrophe section. Caustics are the application that survived, in Arnold's and Berry's optics. |
| Discontinuous change | null | (a) replace with **Hysteresis** → `Hysteresis` (low-medium): Zeeman treats hysteresis as a diagnostic flag of the cusp (Sci. Am. 1976, "Hysteresis is recognizable in the delays…"), and the cusp section of the catastrophe article describes the hysteresis loops. Or (b) keep null, because it restates the paradigm's subject in plain words and the summary already carries it. | The Hysteresis article is general and led by magnetism. That is the same phenomenon, not a namesake, but it is broad. |
| Morphogenesis | Morphogenesis | keep (low flag) | Thom's sense is broader than the biological article, but biological form was his central case. |

### Works
Keep Thom 1972, Zeeman 1976 and Zahler & Sussmann 1977. Arnold (key rank 3) has no work. His 1972 paper is highly technical, and data-review §1 cites his 1984 monograph as the closing statement, so no change is proposed.

---

## 28 Self-Organised Criticality

### Works
- **Add Beggs & Plenz 2003 as a fourth work (medium).** It has 2,437 citations and opened the critical-brain line, which is a key concept here. data-review §1 calls it "the last new direction" and uses it to justify the 2010 end, and the description names it. It sits inside the bar (1987–2010).
```json
{"id": 196, "type": "paper", "title": "Neuronal Avalanches in Neocortical Circuits", "authors": ["John M. Beggs", "Dietmar Plenz"], "year": 2003, "paradigm_id": 28, "touches": [], "note": "J. Neurosci. 23:11167–11177 (3 Dec. 2003); power-law avalanches in cortical slice cultures, the origin of the critical brain hypothesis"}
```
  Comparison: BTW 1987 has 7,699 citations and Bak & Sneppen 1993 has 1,526. If the paradigm stays at three works, Beggs & Plenz would replace *How Nature Works* (1996). That is Wolfgang's call, since the description uses the book for the overreach point.

### People
- Key rank 5 is Henrik Jeldtoft Jensen, the author of a 1998 lecture-notes textbook. Deepak Dhar's exact solution of the abelian sandpile (PRL 64:1613, 941 citations) is the field's central theoretical result; Dhar is currently non-key and has an English Wikipedia article (`Deepak Dhar`). Proposal: Dhar key rank 5, Jensen non-key (medium-low).
- Kim Sneppen and H. J. Jensen stay null: neither has an English Wikipedia article (checked by title and search).

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Power-law avalanches | null | `Power law#Power-law probability distributions` (medium) | That is the meaning here: avalanche sizes distributed as a power law. There is no article on avalanches in the SOC sense. "Avalanche (phase transition)" and "Neuronal avalanche" are missing, and "Crackling noise" covers the tuned-criticality (Sethna) line, not SOC. |
| Criticality without tuning | null | `Self-organized criticality#Overview` (medium), or trim as a synonym of the paradigm's name | The Overview section states the no-fine-tuning result of BTW 1987. |
| Punctuated equilibrium | Punctuated equilibrium | keep (low alternative: `Bak–Sneppen model`) | SOC claimed to explain the Gould–Eldredge pattern, so the palaeontology article is the right referent. The Bak–Sneppen article would be the SOC model of it. |
| others | – | keep | – |

---

## For the author's library
1. **Tsing** (desc. 17): check whether *The Mushroom at the End of the World* (Princeton UP 2015) or her other work draws on Prigogine or Stengers; look up both in the index. If it does not, drop "Tsing" from the description's last sentence.
2. **Wilson → Chaos `touches`** (proposed work 194): check whether Feigenbaum 1978 (J. Stat. Phys. 19:25) or 1979 (J. Stat. Phys. 21:669) cites Wilson or frames the method as the renormalisation group. If neither does, set `touches: []`.
3. **Lyapunov 1892** (only if work 193 is taken): the page range of the 1907 French translation, Ann. Fac. Sci. Toulouse (2) 9.
4. **Kolmogorov 1965** (optional IT work): the pages of the original in Problemy Peredachi Informatsii 1(1).

## Decisions for Wolfgang
1. Demote Hartley to non-key in Information Theory (the rule in §6 requires it) and choose the re-ranking. Promote Hamming or not.
2. Phase Transitions: add Wilson 1971 as a fourth work, or Onsager 1944 as well in place of Kadanoff 1966.
3. How many new fourth works to accept in this category: Feigenbaum (8), Haken (17), Wilson (22), Beggs & Plenz (28). Smale (20) would be a third work for a discipline, which the design allows (2–4).
4. Self-Organisation: replace "Non-equilibrium phase transitions" with the BZ reaction, which means revising data-review §4's Brussels/Stuttgart pairing, or link it to the Synergetics article.
5. Catastrophe Theory: trim "Bifurcation sets" and "Discontinuous change", or keep one null with its stated reason.
6. SOC: swap Dhar for Jensen as key rank 5.
