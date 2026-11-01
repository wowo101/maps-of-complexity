# Social & Relational Complexity – data review (ids 45–51)

Reviewer pass, 2026-09-28. Read-only; no repo file edited. Sources are cited inline. Citation counts are OpenAlex `cited_by_count`, looked up by DOI after a Crossref search, because the Semantic Scholar and OpenAlex search endpoints were rate-limited. They are comparable within this report, not with Google Scholar.

## Cross-cutting findings (read first)

1. **The Morin–Salk claim is wrong in two places (high).** In Morin's own preface to *Le paradigme perdu* (Seuil 1973), cybernetics came first, in Paris in 1968, through Jacques Robin's Groupe des Dix: Sauvan and Laborit showed him that cybernetics “constitue au contraire une introduction à la complexité”. The Salk stay came “un an plus tard” (1969–70). There he read Monod's manuscript of *Le Hasard et la Nécessité*, and Anthony Wilden introduced him to Bateson and general systems theory. Von Neumann's automata and von Foerster's order from noise came **after his return to France, through Henri Atlan**, followed by the *Self-Organizing Systems* volumes, which he read at McGill. The source is the Préface, in the paragraphs from “En 1968, le docteur Jacques Robin…” to “…Gottard Gunther”; I read it in the Seuil e-edition (ISBN 978-2-02-115818-2). Four places are affected: `descriptions.json` 48, `relationships.json` 127 `year_note`, the edge-127 row in `docs/data-review.md`, and `CONTENT-DRAFT.md` line 19. Wording is in section 48.
2. **Morin's death is confirmed:** 29 May 2026, aged 104 (La Presse, 30 May 2026, https://www.lapresse.ca/international/2026-05-30/1921-2026/le-sociologue-francais-edgar-morin-s-eteint-a-104-ans.php; CNRS tribute; English Wikipedia infobox). “Morin died in May 2026” stands, and data-review's “29 May 2026 (La Presse; CNRS)” is right.
3. **Work 172's spelling is right as it is:** “Sébastian Grauwin” is his own spelling on the paper (BJS 63(4), DOI 10.1111/j.1468-4446.2012.01428.x) and in PNAS 106:20622 (2009). He also publishes as “Sebastian Grauwin” (Scientometrics 2011). “Sébastien” would be wrong. Keep it.
4. **Wikipedia traps already avoided (keep null):** Mary Boone (the article is the art dealer), Patricia Shaw (a disambiguation page), Samantha Frost (redirects to an actress). One trap to avoid in future: “Complex adaptive leadership” exists, but it is Obolensky's approach, not Uhl-Bien's complexity leadership theory.
5. **English Wikipedia's Edgar Morin article is weak where our links point.** “Complex thought” is a one-line bullet list, and the Polycrisis subsection carries an `{{AI-generated}}` tag (October 2025). The links still resolve, but they will read as thin.

---

## 45 Actor-Network Theory

### Contradictions
- `descriptions.json` 45: “Michel Callon, Bruno Latour, Madeleine Akrich and John Law built actor-network theory at the Paris École des Mines”. `data-review.md` §4 has it more precisely: built at the CSI by Callon, Akrich and Latour, *with* Law. Law was not at the École des Mines (he worked in Britain; Wikipedia, John Law (sociologist)). Proposed: “Michel Callon, Bruno Latour and Madeleine Akrich built actor-network theory at the Centre de Sociologie de l'Innovation of the Paris École des Mines in the 1980s, with John Law in Britain, …”. **Low** importance, **medium** confidence.
- Confirmed and needing no change: Latour 1991 calls the network “more supple than the notion of system” (Introduction to *We Have Never Been Modern*). Latour et al. 2012, BJS 63(4):590–615, has the verbatim line “there is more complexity in the elements than in the aggregates” and names “the one level standpoint (1-LS)” (p. 590f., author PDF https://www.bruno-latour.fr/sites/default/files/123-MONADS-BJSpdf.pdf). Latour died on 9 October 2022.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Translation | Actor–network theory#Translation | keep | central; the section covers Callon's four moments |
| Actants and non-human agency | Actor–network theory#Actor/Actant | keep | central |
| Network instead of system | null | rename “Actor-network, not system” → `Actor–network theory#Actor-Network` (medium) | the phrase paraphrases one line of Latour 1991; the section covers what “network” means in ANT |
| One-level standpoint | null | trim (medium), or keep null as the complexity hook | a hypothesis named in a single 2012 paper; the description, work 172 and edge 118 already carry it. Wolfgang's call |
| Complexities as practices | null | replace with “Ontological multiplicity (the body multiple)” → `Annemarie Mol` (medium) | the current phrase is lifted from the Law & Mol (2002) title; Mol's multiplicity is the idea, and the lead of her article states it |
| Cosmopolitics | null | link `Isabelle Stengers#Work` (medium) | that section describes cosmopolitics and Latour's uptake of it (“progressive composition of a common world”); there is no article of its own |
| Gaia 2.0 | null | trim (high) | the title of a single paper (Lenton & Latour 2018), with no Wikipedia coverage; edge 112 carries the Gaia link |
| *add* Obligatory passage point | – | `Obligatory passage point` (high) | central Callon concept (1986); the article exists and cites the scallops paper |
| *add* Black-boxing | – | `Blackboxing` (high) | central Latour concept; the article defines it in ANT's sense |
| *add (optional)* Mediators and intermediaries | – | `Actor–network theory#Intermediaries and mediators` (medium) | called “key to ANT sociology” in the section |

Proposed list of seven: Translation; Actants and non-human agency; Obligatory passage point; Black-boxing; Mediators and intermediaries; Actor-network, not system; Cosmopolitics.

### Works
- Keep 91 (Callon 1986; OA 7,501) and 97 (Science in Action 1987; OA ~10,851 on the review record).
- **Add a fourth (high): Reassembling the Social (2005)**, by far the most-cited ANT text (OA 16,114) and the endpoint of the peak (peak_end 2005). Keep 172 alongside it: it has only 384 citations, but it is the paper that ties ANT to complexity and edge 118 cites it. If the programme stays at three, swap 172 → Reassembling (medium) and let the description and edge carry 172.
```json
{"id": null, "type": "book", "title": "Reassembling the Social: An Introduction to Actor-Network-Theory", "authors": ["Bruno Latour"], "year": 2005, "paradigm_id": 45, "touches": [], "note": "Latour 2005, Oxford University Press (Clarendon Lectures in Management Studies), doi 10.1093/oso/9780199256044.001.0001; OpenAlex 16,114 citations"}
```

---

## 46 More-than-Human Anthropology

### Contradictions
- `descriptions.json` 46 says Tsing's *Mushroom* “takes its challenge from Prigogine and Stengers”. `data-review.md` §5 dropped the Self-Organisation → 46 edge because the support is “one endnote in Tsing 2015”. Both cannot stand. Either the description overstates the debt or the removal note understates it. I could not read the passage online (library item below). Until then, proposed: delete the clause (medium).
- Checked and correct: Dempster coined “sympoietic” in her 1998 University of Waterloo MES thesis (*A Self-Organizing Systems Perspective on Planning for Sustainability*), with a 2000 paper, *Sympoietic and autopoietic systems*. Earth Beings is Duke 2015. Feral Atlas is Stanford UP 2020.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Multispecies ethnography | null | `Ethnography#Multispecies ethnography` (high) | the section exists and covers it in this sense; there is no stand-alone article |
| Sympoiesis | null | `Autopoiesis#Criticism` (medium) | the only coverage of Haraway's sympoiesis (“making-with”) against autopoiesis; *Staying with the Trouble* only lists the chapter title |
| Meshwork | null | trim, or keep null (medium) | Ingold's term; `Meshwork` is a disambiguation page and Tim Ingold's article does not mention it |
| Patchiness | null | merge with Nonscalability into “Patchiness and nonscalability”, null (medium) | Tsing's pair; no Wikipedia coverage (neither the Anna Tsing nor the Mushroom article has it); two slots for one author's vocabulary is too many |
| Nonscalability | null | merged above | same |
| Semiosis beyond the human | Biosemiotics | repoint to `Eduardo Kohn#Work` (medium) | Biosemiotics is the Copenhagen–Tartu field, and the article never mentions Kohn or anthropology; Kohn's section states exactly this claim (Peirce, all life forms signify) |
| Earth-beings | null | replace with “Ontological turn” → `Ontological turn` (high); or link as is to `Political ontology` (medium) | the ontological strand is part of the node's scope (data-review §3); the article has sections on Descola, Viveiros de Castro and Latour; Political ontology names de la Cadena |
| *optional add* Plantationocene | – | `Plantationocene` | a Haraway–Tsing coinage with its own article; take it only if a slot frees up |

### Works
- Current anchors: Ingold 2000 (OA 4,646), Kohn 2013 (1,564) and Haraway 2016 (4,666); McFall-Ngai 2013 touches the node.
- **Add a fourth (high): Tsing 2015** (OA 3,254). She is key proponent rank 2 with no work, and the peak explicitly runs through Tsing 2015. If the node stays at three, swap Kohn → Tsing (medium). Kohn has the fewest citations, but he is named in edge 119's year_note, so a swap costs that link.
```json
{"id": null, "type": "book", "title": "The Mushroom at the End of the World: On the Possibility of Life in Capitalist Ruins", "authors": ["Anna Lowenhaupt Tsing"], "year": 2015, "paradigm_id": 46, "touches": [], "note": "Tsing 2015, Princeton University Press, doi 10.1515/9781400873548; nonscalability and patchiness; OpenAlex 3,254 citations"}
```
- Also considered: Kirksey & Helmreich 2010 (OA 2,245, the naming paper, already cited by edge 122). It is lower priority than Tsing.

### For the author's library
- Tsing 2015: find where Prigogine & Stengers appear (the prologue, “Arts of Noticing”, or an endnote), to settle whether “takes its challenge from” holds.

---

## 47 Assemblage Theory & New Materialism

### Contradictions
- None found. Checked: “new materialism” was coined independently by DeLanda and Braidotti in the second half of the 1990s (Wikipedia, New materialism#Origin, after Dolphijn & van der Tuin 2012). Barad's *Meeting the Universe Halfway* came out in July 2007 (Duke page), although Crossref dates the DOI 2006.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Assemblage | Assemblage (philosophy) | keep | |
| Intensive processes and virtual attractors | null | keep null (medium) | DeLanda's bridge from Deleuze to state spaces is the complexity content of the node, but no article covers it (DeLanda's article only lists the title) |
| Relations of exteriority | null | `Assemblage (philosophy)#DeLanda` (high) | the section states it in DeLanda's sense |
| Agential realism | Agential realism | keep | |
| Intra-action | Agential realism | keep | the article's lead and Summary define intra-action |
| Vibrant matter | null | `Jane Bennett (political theorist)#Philosophical work` (high) | covers vital materialism, thing-power and *Vibrant Matter* |
| Distributive agency | null | merge into “Vibrant matter and distributive agency” (medium) | Bennett's own term from the same book; no coverage |

### Works
- Current: DeLanda 1997 and 2006, and Bennett 2010 (OA 6,834).
- **Add a fourth (medium-high): Barad 2007.** She is key rank 3 with no work, the description names “agential realism (2007)”, and the book and the Signs 2003 paper (OA 7,025, doi 10.1086/345321) are among the most-cited texts in new materialism. The book counts only 3,319 in OpenAlex, but the node dates it 2007.
```json
{"id": null, "type": "book", "title": "Meeting the Universe Halfway: Quantum Physics and the Entanglement of Matter and Meaning", "authors": ["Karen Barad"], "year": 2007, "paradigm_id": 47, "touches": [], "note": "Barad 2007, Duke University Press (July 2007), doi 10.1215/9780822388128 (Crossref dates the record 2006); agential realism and intra-action, first set out in Signs 28(3):801–831, 2003"}
```
- Braidotti (key rank 2) has no work, and I do not propose one. Her standard texts (*Metamorphoses* 2002, *The Posthuman* 2013) belong more to posthumanism than to the complexity-facing strand. Consider ranking her below Barad and Bennett (a decision for Wolfgang).

---

## 48 General & Critical Complexity

### Contradictions
- **`descriptions.json` 48, first sentence (high).** Old: “Edgar Morin met cybernetics, von Neumann's automata and von Foerster's order from noise at the Salk Institute around 1970, and built from them La Méthode …”. New: “Edgar Morin came to cybernetics in Paris in 1968, to Bateson and general systems theory during a year at the Salk Institute (1969–70) and, back in France, through Henri Atlan to von Neumann's automata and von Foerster's order from noise; from them he built La Méthode (six volumes, 1977–2004) and Introduction à la pensée complexe (1990).”
- **`relationships.json` 127 `year_note` (high).** Old: “Morin 1973, Le paradigme perdu, preface: introduced at the Salk Institute to von Neumann's automata and von Foerster's order from noise; precedes the bar, target start used”. New: “Morin 1973, Le paradigme perdu, preface: cybernetics as an introduction to complexity through the Groupe des Dix (1968); von Neumann's automata and von Foerster's order from noise through Henri Atlan after the Salk year (1969–70); precedes the bar, target start used”. Change the same row in `docs/data-review.md` §5. Direction, strength and year are unaffected.
- Confirmed, no change: Morin 2005 on restricted complexity. In the arXiv text (cs/0610049; World Scientific 2007, doi 10.1142/9789812707420_0002) he names the Santa Fe Institute (1984) as the source of “restricted” complexity, which “still remains within the epistemology of classical science”. It was presented at Cerisy on 26 June 2005. Work 152 is correct: the colloquium ran 23–30 June 2005 under Le Moigne, Morin and Magali Roux, and the proceedings are Le Moigne & Morin (eds), L'Aube 2007 (cerisy-colloques.fr).

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| General versus restricted complexity | null | keep null (high) | the defining idea of the node, but English Wikipedia only lists the 2005 talk under Conferences |
| Dialogic principle | Edgar Morin#Complex thought | keep | the section is thin (see cross-cutting 5) |
| Recursive organisation | Edgar Morin#Complex thought | keep | same |
| Self-eco-organisation | Edgar Morin#Auto-eco-re-organization | keep | |
| Complexity and post-structuralism | null | replace with “Critical complexity” → `Paul Cilliers#Work` (medium) | the current phrase is the title of Woermann's 2016 book; “critical complexity” is Cilliers's own name for the programme, although the Work section is only two sentences |
| Context-sensitive and enabling constraints | null | rename “Context-sensitive constraints”, keep null (medium) | Juarrero has no English article; only a Further-reading line in Agency (philosophy) covers the term. The rename avoids duplicating 51's “Enabling and governing constraints” |
| Ethics of complexity | null | replace with “Polycrisis” → `Polycrisis` (medium), or link as is to `Paul Cilliers#Work` (low) | polycrisis (Morin & Kern, *Terre-Patrie* 1993) is Morin's most widely taken-up complexity concept and has a full article; Cilliers's Work section only mentions “ethical implications of complexity theory” |

### Works
- Keep 73, 128 and 152. Optional fourth (low-medium): Juarrero 1999, *Dynamics in Action* (MIT Press, doi 10.7551/mitpress/2528.001.0001, OA 559). She is key rank 3 with no work, and edge 148 rests on her. Not crucial.

### Draft claims
- **“Morin met cybernetics at the Salk Institute around 1970 …”: corrected.** Salk was 1969–70 (preface: “un an plus tard” after 1968; English Wikipedia: “In 1969-70, Morin spent a year at the Salk Institute”). Cybernetics came in 1968 in Paris, and the automata and order from noise through Atlan after his return. Rewrite `CONTENT-DRAFT.md` line 19 as resolved, or delete it.

---

## 49 Complexity Sociology

### Contradictions
- `descriptions.json` 49: “Reed and Harvey's … began a British complex realism”. Michael Reed and David L. Harvey appear to have been at the University of Nevada, Reno, so they were American, not British. A search summary said so, but I could not open a primary page to confirm it. What is secure: Byrne (Social Research Update 18, 1997, https://sru.soc.surrey.ac.uk/SRU18.html) and Cochran-Smith et al. (Teacher Educ. Q. 2014) cite Reed & Harvey for joining complexity to Bhaskar's critical realism. Proposed: “Reed and Harvey's The New Science and the Old (1992) and their dissipative social systems (1994) joined complexity to Bhaskar's critical realism, and David Byrne carried this complex realism into case-based social science.” Medium confidence; the affiliation check is listed below.
- Byrne & Callaghan: Crossref dates the Routledge DOI (10.4324/9780203519585) 2013. The print year 2014 is standard; no change unless Wolfgang prefers first availability.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Complexity turn | null | `Social complexity#Theoretic background` (medium) | that section describes the “complexity turn” in the social sciences, and the article's Further reading lists Urry 2005 |
| Complex realism | null | keep null (medium) | Critical realism (philosophy of the social sciences) says nothing about complexity, so linking it would give the wrong meaning |
| Case-based complexity | null | keep null (medium) | Qualitative comparative analysis is Ragin's method and does not mention Byrne; too narrow |
| Intersecting inequalities as systems | null | `Sylvia Walby#Social theory, Complexity theory` (high) | states her application of complex systems theory to intersectionality |
| Global complexity | null | `John Urry (sociologist)#Complexity theory` (medium) | a short section, but on point |
| Complexity-appropriate evaluation | null | trim (medium) | names what an institution (CECAN) does rather than an idea of the programme; the description already carries CECAN |

### Works
- Current: 109 (Reed & Harvey 1992, OA 182), 153 (Urry 2005, 607), 178 (Byrne & Callaghan 2014, 666).
- Optional fourth (medium): **Byrne 1998**, *Complexity Theory and the Social Sciences: An Introduction* (Routledge; OA 676 on the 2002 e-edition record). Byrne is key rank 1, data-review starts the peak with it, and it is the founding text of the case-based line. Alternative: Walby 2007 (Philos. Soc. Sci. 37(4):449–470, doi 10.1177/0048393107307663, OA 557), which edges 136 and 137 cite.
```json
{"id": null, "type": "book", "title": "Complexity Theory and the Social Sciences: An Introduction", "authors": ["David Byrne"], "year": 1998, "paradigm_id": 49, "touches": [], "note": "Byrne 1998, Routledge, London; e-edition doi 10.4324/9780203003916; complex realism and case-based method"}
```

### Draft claims
- **“the content of Reed and Harvey 1992 was not read”: cannot verify online** (Wiley is paywalled and gives no abstract). Two secondary sources (above) confirm the complexity plus critical-realism synthesis. The same reading also settles data-review's open question on edge 134 (whether Reed & Harvey 1992 already build on Prigogine & Stengers, which would move 134's year from 1994 to 1992).

### For the author's library
- Reed & Harvey 1992, J. Theory Soc. Behav. 22(4):353–380 (doi 10.1111/j.1468-5914.1992.tb00224.x). Check the first-page affiliations (Nevada?) and the reference list (Prigogine & Stengers 1984; Nicolis & Prigogine 1989; Bhaskar).

---

## 50 Complexity & Organisation

### Contradictions
- None found. Checked: Edgeware (Zimmerman, Lindberg & Plsek, VHA 1998). Glouberman & Zimmerman 2002 is Discussion Paper 8 of the Commission on the Future of Health Care in Canada (Gov. of Canada cat. CP32-79/8-2002E, reprinted in *The Romanow Papers* vol. 2, UTP 2004, pp. 21–53). Plsek & Greenhalgh 2001 is BMJ 323(7313):625–628. Uhl-Bien, Marion & McKelvey 2007 is Leadersh. Q. 18(4):298–318. Stacey 1995 is SMJ 16(6):477–495.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Organisations as complex adaptive systems | Complexity theory and organizations | keep | |
| Complex responsive processes of relating | Ralph D. Stacey#Work | keep | the section describes it in full |
| Simple, complicated and complex problems | null | keep null (high) | no article; linking Cynefin framework would conflate it with Snowden's domains, which it predates by five years |
| Health care as a complex adaptive system | null | merge into the first: “Organisations and health care as complex adaptive systems” (medium) | the only Wikipedia coverage is one sentence in Health system |
| Complexity leadership theory | null | keep null (high) | central (OA 2,312) but has no article; “Complex adaptive leadership” is a different, Obolensky-based approach (trap) |
| Container–difference–exchange | null | trim (medium); or link `Glenda Eoyang#Eoyang CDE Model` and add Eoyang as a non-key person | Eoyang's model is peripheral to the programme as the data draws it, and she is not among its people. Her article is an orphan tagged “BLP sources” |
| Stacey matrix | Ralph D. Stacey#Stacey Matrix | keep | the anchor resolves (an `{{anchor}}` template, not a heading). The article notes that Stacey later rejected the diagram; worth knowing, not a reason to drop it |

### Works
- All three current works are Stacey's: 106 (1991), 118 (1995, OA 1,045) and 137 (Stacey, Griffin & Shaw 2000). The health-care and leadership strands, which carry most of the node's citations, are not represented.
- **Add a fourth (high): Plsek & Greenhalgh 2001** (OA 2,625, the most-cited work of the node). It also covers the Greenhalgh key proponent (rank 4). Edges 141 and 143 name it.
```json
{"id": null, "type": "paper", "title": "The challenge of complexity in health care", "authors": ["Paul E. Plsek", "Trisha Greenhalgh"], "year": 2001, "paradigm_id": 50, "touches": [], "note": "BMJ 323(7313):625–628, 15 September 2001, doi 10.1136/bmj.323.7313.625; opens the BMJ complexity series; OpenAlex 2,625 citations"}
```
- **Swap candidate (medium): 137 → Uhl-Bien, Marion & McKelvey 2007** (OA 2,312). Stacey, Griffin & Shaw 2000 has no DOI record to count and is surely far less cited. It is, though, the Hertfordshire turn that the description and edge 142 cite, so this is Wolfgang's call.
```json
{"id": null, "type": "paper", "title": "Complexity leadership theory: shifting leadership from the industrial age to the knowledge era", "authors": ["Mary Uhl-Bien", "Russ Marion", "Bill McKelvey"], "year": 2007, "paradigm_id": 50, "touches": [], "note": "Leadersh. Q. 18(4):298–318, 2007, doi 10.1016/j.leaqua.2007.04.002; OpenAlex 2,312 citations"}
```
- Zimmerman (key rank 2) has no work. Her works carry fewer citations: Glouberman & Zimmerman scores OA 360 on the 2004 UTP reprint, and Edgeware has no DOI. Adding one of them is less justified than the two above. The ranking should be reconsidered: by citations, Greenhalgh and Uhl-Bien outrank Zimmerman.

---

## 51 Cynefin & Anthro-complexity

### Contradictions
- None found. Checked: the 2003 domains are known, knowable, complex and chaotic (Wikipedia, Cynefin framework#History, after Kurtz & Snowden 2003). The Snowden & Boone HBR article is 2007. The field guide is Snowden & Rancati 2021, *Managing complexity (and chaos) in times of crisis*, Publications Office of the EU, JRC123629 (op.europa.eu). The anthro-complexity definition (identity, intentionality, intelligence, against agent-based computational complexity) matches cynefin.io/wiki/Anthro-complexity.

### Key ideas
| concept | current link | proposal | reason |
|---|---|---|---|
| Cynefin framework | Cynefin framework | keep | |
| Probe–sense–respond and safe-to-fail probes | Cynefin framework#Complex | keep | the section quotes Snowden & Boone's “experiments that are safe to fail” |
| Enabling and governing constraints | null | `Cynefin framework#Cynefin and theory of constraints` (medium) | the section defines Cynefin's fixed, governing and enabling constraints (the domain tables also use them) |
| Distributed ethnography (SenseMaker) | null | keep null (medium) | central to practice, but no article covers it (Dave Snowden's article does not mention SenseMaker) |
| Exaptation | Exaptation | repoint to `Exaptation#Evolution of technology` (medium) | Snowden uses the term for innovation, and that section covers that use; no other paradigm uses this key |
| Estuarine mapping | null | trim, or keep null (low-medium) | a 2022 method, the evidence that the node is ongoing rather than a defining idea; no coverage |
| Anthro-complexity | null | keep null (high) | the node's name-giving idea; no article covers it |

### Works
- Keep 144, 146 and 163. The Snowden and Kurtz citation lookups did not return before I finished, but the set is the field's standard canon and needs no change.

### Draft claims
- **“safe-to-fail probes before analysis compresses probe–sense–respond”: confirmed in substance, wording refined.** Cynefin's own wiki (cynefin.io/wiki/Safe_to_fail_probes) runs parallel safe-to-fail probes “around all coherent hypotheses”, so some sense-making precedes the probes; what comes after them is sensing the system's response. Proposed description sentence: “In the complex domain one probes first, with parallel safe-to-fail experiments, then senses and responds; …”. After that, `CONTENT-DRAFT.md` line 21 can be closed.

---

## Decisions for Wolfgang
1. Lift ANT, MTH, Assemblage/New Materialism and Complexity & Organisation to four works (Reassembling 2005, Tsing 2015, Barad 2007, Plsek & Greenhalgh 2001), or hold at three and swap (172, Kohn 2013, none, 137 → Uhl-Bien 2007)?
2. Keep “One-level standpoint” as ANT's explicit complexity hook, or trim it as a one-paper phrase?
3. More-than-Human Anthropology: settle the Tsing/Prigogine clause against the 2015 book, and with it whether “one endnote” in data-review §5 stands.
4. Rankings: Braidotti at 2 in node 47, and Zimmerman at 2 in node 50, against Barad and Bennett, and Greenhalgh and Uhl-Bien respectively.
5. Whether to take “Polycrisis” into node 48, given that the Morin article's section on it is tagged as AI-generated.
