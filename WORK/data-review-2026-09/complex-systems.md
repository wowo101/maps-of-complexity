# Review: Complex Systems (7, 9, 10, 30, 31, 33, 52)

New work ids below are placeholders (`"id": "NEW"`); the current maximum is 189.

## 7 Complexity Science

### Contradictions

1. **Philip Anderson is named as an SFI founder, but he was not one.** – high
   - Where: `descriptions.json` 7, “in 1984 George Cowan, Murray Gell-Mann and Anderson set up the Santa Fe Institute”; `people.json` Philip Anderson / 7, note “SFI founding circle”.
   - Evidence: Wikipedia, *Santa Fe Institute*, History, lists the founders as “George Cowan, David Pines, Stirling Colgate, Murray Gell-Mann, Nick Metropolis, Herb Anderson, Peter A. Carruthers, and Richard Slansky”. The Anderson among them is **Herbert** Anderson of Los Alamos, not Philip. Philip Anderson spoke at the October 1984 founding workshops, on spin glasses, and stayed on SFI's Steering Committee until 2001 (SFI obituary: https://www.santafe.edu/news-center/news/memoriam-philip-anderson). Wolfram's account (https://writings.stephenwolfram.com/2019/06/my-part-in-an-origin-story-the-launching-of-the-santa-fe-institute/) calls Cowan the founder, has Gell-Mann as first chairman and dates the first workshop to 5–6 October 1984.
   - Fix to the people note: `"SFI founding circle"` → `"Spoke at SFI's founding workshops, October 1984 (spin glasses; Pines (ed.) 1988); SFI Steering Committee until 2001 (SFI obituary 2020)"`.
   - The description fix is under Draft claims below.
2. **Edge 17 (Self-Organisation → Complexity Science) has the wrong carrier.** – medium
   - Its year_note carries Arthur at IIASA in 1979. That is Complexity Economics' carrier, and it already serves edge 160; data-review §5 lists this as “Open”.
   - Proposed carrier inside node 7: Nicolis & Prigogine, *Die Erforschung des Komplexen* (Piper, München 1987); English edition *Exploring Complexity: An Introduction* (W. H. Freeman, 1989). Both editions are confirmed by the de.wikipedia article on Grégoire Nicolis and by Goodreads' edition list. Nicolis is already a person under 7.
   - Fix: `year 1979 → 1987`, and year_note → `"Nicolis & Prigogine 1987, Die Erforschung des Komplexen (Piper; Exploring Complexity, Freeman 1989): dissipative structures and bifurcation recast as an introduction to complexity"`.
   - Update the “Open” line in data-review §5 in the same change.
3. **“Incorporated May 1984” (work 82 note) is unverified.** – low
   - It appears only in secondary aggregators; Wikipedia gives only 1984 and the Rio Grande name. See the library list.

### Key ideas

| concept | current | proposal | reason |
|---|---|---|---|
| Complexity measures | null | `Complexity#Varied meanings` (medium) | Wikipedia's own redirects “Measures of complexity” and “Complexity measure” land in this section. It covers statistical complexity (Crutchfield) and algorithmic complexity as measures in the paradigm's sense. The alternative `Effective complexity` exists but covers only Gell-Mann & Lloyd's measure. |
| Transdisciplinary synthesis | null | Replace with **Scaling laws** → `Metabolic theory of ecology` (or `Urban scaling`), or trim (low) | This phrase names SFI's aim rather than a concept. `Transdisciplinarity` is a trap: its lead is about stakeholder co-production of knowledge. SFI's scaling programme (West, Brown & Enquist 1997; Bettencourt & West on cities) is a central post-2000 result and has articles. If Wolfgang prefers to keep the phrase, the stated reason for the null is “no article covers it in this sense”. |
| others | – | keep | Checked: Emergence, Self-organization, Edge of chaos, NK model, Autocatalytic set and Complexity#Organized complexity all exist and fit. |

### Works

- **Keep all three:** Anderson 1972 (Crossref 3,162 citations), SFI 1984, and Kauffman 1993 (Crossref 6,343).
- Gell-Mann (key rank 1) is carried by the SFI event, where he is listed as an author. His own work fits CAS better (see 9).

### Draft claims

- **“Cowan, Gell-Mann and Anderson set up SFI in 1984; Cowan is the founder proper, the other two were on the founding board.” – Corrected (high).** Cowan was the driving founder and first president. Gell-Mann was a co-founder and first chairman. Philip Anderson was neither founder nor board founder: he spoke at the founding workshops and later chaired the 1987 economics meeting with Arrow. The founder listed as “Anderson” is Herbert L. Anderson.
- Proposed wording: “… argued that each level of organisation has its own laws; in 1984 George Cowan, Murray Gell-Mann, David Pines and colleagues from Los Alamos set up the Santa Fe Institute, where Anderson spoke at the founding workshops, to study such levels across physics, biology and economics.”

### Description facts (other)

All confirmed:
- Weaver 1948.
- Jacobs 1961, ch. 22 (already in data-review sources).
- The 2021 Nobel Prize in Physics: half to Parisi, “for groundbreaking contributions to our understanding of complex physical systems”.

## 9 Complex Adaptive Systems

### Contradictions

1. **The 1986 workshop's organisers are unconfirmed, and two readings conflict.** – low, needs the library
   - Where: `relationships.json` 6 year_note (“August 1986, organised by Jack Cowan and Marc Feldman with Holland given star billing”) and work 88, whose `authors` is `["John Holland"]` and whose note already says “not checked”.
   - Online I could confirm only “1986, the Institute's first full-scale workshop on Complex Adaptive Systems” (SFI news, https://www.santafe.edu/news-center/news/sfi-celebrates-irty-years-complex-systems-thinking).
   - A secondary summary of SFI's history (SourceWatch, which blocked fetching, so only the search snippet was seen) instead describes an **August 1986** day-long meeting of SFI researchers with economists, Holland and Arrow among them, which agreed the 1987 economics workshop.
   - Waldrop 1992 must settle which meeting was in August and who organised the CAS workshop.
   - If Cowan and Feldman organised it, the event's `authors` should be `["Jack Cowan", "Marc Feldman"]`, not Holland.
2. **The description's claim that Holland brought genetic algorithms and classifier systems to the 1986 workshop cannot be verified online.**
   - What is verifiable: Holland's outline at the **1987** economics meeting (Arthur, Durlauf & Lane 1997, Introduction, n. 3: https://sites.santafe.edu/~wbarthur/Papers/ADL_Intro.pdf).
   - Keep the sentence pending the Waldrop check.

### Key ideas

| concept | current | proposal | reason |
|---|---|---|---|
| Internal models | null | `Complex adaptive system#Adaptation mechanisms` (high) | The section opens “The organisation of a complex adaptive system rely on the use of internal models, mental models or schemas”, citing Gell-Mann 1994. `Internal model` itself is a disambiguation page (trap). |
| Aggregation and tagging | null | Keep null, or replace with **Classifier systems** → `Learning classifier system` (medium) | No article covers Holland's tags or aggregation; the CAS article's Characteristics section does not list Holland's seven basics. `Learning classifier system` covers Holland's 1976 cognitive system, and the description names classifier systems. |
| Perpetual novelty | null | Trim, or keep null because no article covers it (medium) | The only hit is a quotation in `W. Brian Arthur#Complexity theory`, which is not Holland's concept. The idea is partly carried by Co-evolution. |
| others | – | keep | Adaptation, GA building-block section, Genetic algorithm and Coevolution exist. |

### Works

- **Keep** the 1986 workshop (the founding event, pending the check above), Holland 1995 and Levin 1998 (Crossref 1,257).
- **Add a 4th: Gell-Mann 1994** (medium). Gell-Mann is key rank 2 with no work. This chapter is his definition of a CAS as a schema-building system; Wikipedia's CAS article cites it, and it is what the description calls “Gell-Mann's schemata”.
- Bibliographic details are from CaltechAUTHORS (https://authors.library.caltech.edu/records/9bg5g-pw326).
- Add `touches: [50]` only if Stacey 1995 cites this chapter rather than *The Quark and the Jaguar* (edge 141 says “Gell-Mann 1994”; library check). Otherwise use `[]`.

```json
{"id": "NEW", "type": "paper", "title": "Complex Adaptive Systems", "authors": ["Murray Gell-Mann"], "year": 1994, "paradigm_id": 9, "touches": [], "note": "Gell-Mann 1994, in Cowan, Pines & Meltzer (eds), Complexity: Metaphors, Models, and Reality, SFI Studies in the Sciences of Complexity XIX, Addison-Wesley, pp. 17–45 (CaltechAUTHORS); schemata as the core of adaptation"}
```

- Alternative: *The Quark and the Jaguar* (W. H. Freeman, 1994), if a book is preferred over the technical chapter.

## 10 Network Science

### Contradictions

None found.
- Watts's SFI postdoc was 1998–99 and his Columbia postdoc 1997–98 (Watts CV, https://duncanjwatts.com/cv/), so edge 8's year 1998 stands.
- Newman & Watts 1999 (PRE 60:7332), Kleinberg 2000, Maslov & Sneppen 2002 and Albert & Barabási 2002 (RMP 74:47) are all correct.

### Key ideas

| concept | current | proposal | reason |
|---|---|---|---|
| Network topology | null | `Complex network` (high) | `Network topology` is a trap: its lead is about telecommunication and computer network layouts. `Complex network` defines networks “with non-trivial topological features”, which is the meaning intended here. Alternatively rename the concept to “Degree distribution” → `Degree distribution`. |
| Higher-order networks | null | Keep null (no article), or replace with **Multilayer networks** → `Network science#Multilayer networks`, or **Temporal networks** → `Temporal network` (medium) | No article “Higher-order network” exists. `Hypergraph` is the pure-mathematics object and does not cover the network-science programme (Battiston et al. 2020, Phys. Rep. 874:1, Crossref 1,636). The description names “higher-order and temporal networks”, so Temporal network is covered by the text. |
| others | – | keep | – |

### Works

- **Keep all three.** Crossref / OpenAlex citation counts:
  - Watts & Strogatz 1998: 34,566 / 43,703
  - Barabási & Albert 1999: 28,480 / 36,816
  - Girvan & Newman 2002: 12,385 / 15,822
- The only works with more citations are reviews: Albert & Barabási 2002 (16,300 Crossref) and Newman 2003, SIAM Rev. (14,158). Also Blondel et al. 2008, the Louvain method (21,908 OpenAlex), which is a later method paper.
- Optional 4th if dynamics on networks should appear (low): Pastor-Satorras & Vespignani 2001, PRL 86:3200–3203 (Crossref 4,891). It would give Vespignani (key rank 5) a work.

```json
{"id": "NEW", "type": "paper", "title": "Epidemic Spreading in Scale-Free Networks", "authors": ["Romualdo Pastor-Satorras", "Alessandro Vespignani"], "year": 2001, "paradigm_id": 10, "touches": [], "note": "Pastor-Satorras & Vespignani 2001, Physical Review Letters 86:3200–3203 (Crossref); no epidemic threshold on scale-free networks"}
```

## 30 Game Theory

### Key ideas

| concept | current | proposal | reason |
|---|---|---|---|
| Minimax | `Minimax` | `Minimax theorem` (low) | The concept means von Neumann's 1928 theorem. `Minimax` is mainly the decision rule. |
| Strategic interaction | `Game theory` | Replace with **Prisoner's dilemma** → `Prisoner's dilemma` (medium) | The current link points at the discipline itself. Four people under 30 (Tucker, Flood, Dresher, Rapoport) are there for the prisoner's dilemma, and edge 149 and EGT both rest on it. |
| others | – | keep | – |

### Works

- **Add a 3rd: Nash 1950** (high). Nash equilibrium is the discipline's central concept and Nash is key rank 3, but it has no work. Crossref gives 5,472 citations. A discipline gets 2 by design, so this lifts 30 to 3.

```json
{"id": "NEW", "type": "paper", "title": "Equilibrium points in n-person games", "authors": ["John Nash"], "year": 1950, "paradigm_id": 30, "touches": [], "note": "Nash 1950, PNAS 36(1):48–49 (Crossref); the non-cooperative equilibrium that Maynard Smith & Price 1973 adapt as the ESS"}
```

### Description facts

All confirmed:
- von Neumann 1928, Math. Ann. 100:295–320.
- Nash 1950.
- Harsanyi 1967–68, Management Science 14.
- The 1994 Nobel to Nash, Harsanyi and Selten.

## 31 Evolutionary Game Theory

### Contradictions

1. **The description dates Axelrod's tournaments to 1984; they ran in 1980.** – high
   - Where: `descriptions.json` 31, “Robert Axelrod's tournaments (1984) showed …”.
   - Evidence: both tournaments were reported in 1980, in Axelrod, “Effective Choice in the Prisoner's Dilemma”, J. Conflict Resolut. 24(1):3–25 (March 1980), and “More Effective Choice …”, 24(3):379–403 (September 1980) (Crossref). The book followed in 1984.
   - Fix: → “Robert Axelrod's computer tournaments (1980; The Evolution of Cooperation, 1984) showed …”.

### Key ideas

| concept | current | proposal | reason |
|---|---|---|---|
| Hawk–dove game | `Chicken (game)` | `Chicken (game)#Hawk–dove` (low) | The section exists; it sends readers straight to the biological version. |
| others | – | keep | – |

### Works

- **Add a 4th: Maynard Smith 1982** (high). The peak starts in 1982, but no work marks it, and the design asks for “the one that set the peak”. Crossref gives 4,953 citations. Maynard Smith is key rank 1.
- **Keep** Maynard Smith & Price 1973 (Crossref 5,000), Axelrod 1984 and Nowak & May 1992 (Crossref 3,725; it carries edge 62).

```json
{"id": "NEW", "type": "book", "title": "Evolution and the Theory of Games", "authors": ["John Maynard Smith"], "year": 1982, "paradigm_id": 31, "touches": [], "note": "Maynard Smith 1982, Cambridge University Press (Crossref 10.1017/CBO9780511806292); the ESS synthesis that opens the peak"}
```

- Alternative if Wolfgang prefers 3 works: swap it in for Nowak & May 1992. That would cost the only in-lifetime work for the EGT → ABM link (edge 62), so the 4th is better.
- Considered and not proposed: Taylor & Jonker 1978 (Crossref 2,718) and Nowak 2006, *Five rules*, Science 314:1560 (Crossref 4,953).

## 33 Complexity Economics

### Contradictions

None found.
- The September 1987 meeting had ten economists invited by Arrow and ten natural scientists invited by Anderson. The Economics Program was founded in 1988 as SFI's first resident programme (Arthur, Durlauf & Lane 1997, Introduction).
- Arthur's paper at the meeting was “Self-Reinforcing Mechanisms in Economics”, in Anderson, Arrow & Pines (eds) 1988, pp. 9–31 (Crossref 10.1201/9780429492846-2). This supports “presented at the … 1987 economics workshop”.
- **Brief hint resolved:** Arthur 1989 is already work 99.

### Key ideas

| concept | current | proposal | reason |
|---|---|---|---|
| Increasing returns | null | `W. Brian Arthur#Work` (medium), or merge into “Increasing returns, path dependence and lock-in” → `Path dependence#Economics` | “Increasing returns” redirects to `Diminishing returns` (trap), and `Returns to scale` is the production-function sense (trap). The Arthur section defines the positive-feedback sense. |
| others | – | keep | Non-equilibrium economics, ACE, Econophysics and El Farol Bar problem (which “Minority game” redirects to) all exist and fit. |

### Works

- **Keep** the 1987 workshop, Arthur 1989 (Crossref 4,739; OpenAlex 7,495) and Palmer et al. 1994 (Crossref 344; it carries edge 67).
- **Add a 4th (medium): Farmer & Foley 2009.** Farmer is key rank 2 with no work. The paper marks the post-2008 turn the description ends on. Crossref gives 1,017 citations.

```json
{"id": "NEW", "type": "paper", "title": "The economy needs agent-based modelling", "authors": ["J. Doyne Farmer", "Duncan Foley"], "year": 2009, "paradigm_id": 33, "touches": [11], "note": "Farmer & Foley 2009, Nature 460:685–686 (Crossref); the post-crisis call for agent-based macroeconomics"}
```

- Alternative 4th: **Arthur 1999**, which names the programme. Arthur 2013 (SFI WP, https://sites.santafe.edu/~wbarthur/Papers/Comp.Econ.SFI.pdf) says: “The term ‘complexity economics’ was first used in Arthur (1999).” Crossref gives 666 citations.

```json
{"id": "NEW", "type": "paper", "title": "Complexity and the Economy", "authors": ["W. Brian Arthur"], "year": 1999, "paradigm_id": 33, "touches": [], "note": "Arthur 1999, Science 284:107–109 (Crossref); first use of the term complexity economics (Arthur 2013, SFI WP)"}
```

- Also considered: Arthur 1994, “Inductive Reasoning and Bounded Rationality”, AER 84(2):406–411 (RePEc). This is El Farol, a key concept with no work. It is well cited, but I could not retrieve a count because both APIs rate-limited me.

### Draft claims

- **“Agent-based macroeconomics brought the programme into central-bank research after 2008” – Confirmed (high)**, with citable sources:
  - Trichet, ECB President, speech of 18 November 2010, “Reflections on the nature of monetary policy non-standard measures and finance theory”: “Agent-based modelling dispenses with the optimisation assumption and allows for more complex interactions between agents” (https://www.ecb.europa.eu/press/key/date/2010/html/sp101118.en.html).
  - Gai & Kapadia 2010, “Contagion in financial networks”, Proc. R. Soc. A 466:2401–2423, Bank of England authors.
  - Haldane & May 2011, Nature 469:351–355.
  - Baptista, Farmer, Hinterschweiger, Low, Tang & Uluc 2016, Bank of England Staff Working Paper 619, an agent-based model of the UK housing market for macroprudential policy.
- Wording can stay. Put Trichet 2010 and BoE SWP 619 in data-review as the sources.

## 52 Commons & Polycentric Governance

### Contradictions

1. **Ostrom's role at Annapolis is now confirmed; work 87's “not individually checked” note can go.** – high
   - Ostrom's bibliography at the Ostrom Workshop (https://ostromworkshop.indiana.edu/library/bibliographies/ostrom-elinor.html) lists two items:
     - Ostrom 1985, “The Rudiments of a Revised Theory of the Origins, Survival, and Performance of Institutions for Collective Action”, prepared for the Panel on Common Property Resource Management (BOSTID, NAS/NRC), Annapolis.
     - Ostrom 1986, “Issues of Definition and Theory: Some Conclusions and Hypotheses”, in the Proceedings.
   - Fix to the note: `"…; Ostrom's role as participant not individually checked"` → `"…; Ostrom wrote the panel paper The Rudiments of a Revised Theory … (1985) and Issues of Definition and Theory in the Proceedings (Ostrom Workshop bibliography)"`.
2. **Start year versus polycentricity: Wolfgang's decision.** – medium
   - The paradigm's name and a key concept rest on V. Ostrom, Tiebout & Warren 1961 (APSR 55:831). The Bloomington Workshop was founded in 1973. Both predate the 1985 start.
   - Vincent Ostrom (key rank 2) therefore can have no work. His in-lifetime books, such as *The Meaning of American Federalism* (1991), are not landmark for this map.
   - Either keep 1985 (the commons strand; V. Ostrom as a pre-bar source, as with Holland 1975) or move the start to 1961, which would make the 1961 APSR paper the founding work. That would re-lay out the timeline.

### Key ideas

| concept | current | proposal | reason |
|---|---|---|---|
| Design principles for long-enduring institutions | `Elinor Ostrom` | `Elinor Ostrom#"Design principles illustrated by long-enduring CPR (Common Pool Resource) institutions"` (medium) | The section exists and lists the principles. The whole-article link is too broad. The heading is odd and may be renamed, so check that `details.ts` `part()` encodes the quotes. |
| Self-governance and collective action | null | `Tragedy of the commons#Non-governmental solution` (medium) | This section covers Ostrom's finding that users often self-govern commons. `Self-governance` is generic, and `Collective action problem` barely mentions her. |
| Beyond panaceas | null | Merge into “Social-ecological systems framework” (medium) | The SES framework was introduced as the “diagnostic approach for going beyond panaceas” (Ostrom 2007, PNAS 104:15181, Crossref 1,848), so these are the same idea. No article exists, and `Elinor Ostrom#Research` has only one sentence on panaceas. |
| Polycentric governance | `Bloomington school#Polycentric Governance` | keep | The section fits. Do not follow its “Main article: Polycentric law”, which is a namesake (trap). |
| others | – | keep | The SES link section explicitly covers Ostrom's SES framework. |

### Works

- **Keep** Annapolis 1985, *Governing the Commons* 1990 (Crossref 18,009) and Ostrom 2009, Science (Crossref 6,562).
- **Add a 4th (medium): Ostrom 2010.** The “polycentric governance” half of the name has no work. This is the Nobel lecture, which the description and the data-review peak rationale already name. Crossref gives 2,826 citations.

```json
{"id": "NEW", "type": "paper", "title": "Beyond Markets and States: Polycentric Governance of Complex Economic Systems", "authors": ["Elinor Ostrom"], "year": 2010, "paradigm_id": 52, "touches": [], "note": "Ostrom 2010, American Economic Review 100(3):641–672 (Crossref); Nobel lecture of 8 December 2009"}
```

- Alternative: Dietz, Ostrom & Stern 2003, “The Struggle to Govern the Commons”, Science 302:1907–1912 (Crossref 2,806).

### Description facts

All confirmed:
- The *Governing the Commons* cases: fisheries, forests and irrigation, per Wikipedia *Elinor Ostrom*, Career.
- The Bloomington Workshop was founded in 1973.
- Science 325:419 appeared in 2009.
- The Nobel lecture title is correct.
- Hanna, Folke & Mäler (eds) 1996 (edge 151) does list Holling and Ostrom among its contributors.

## For the author's library

- **Waldrop 1992, *Complexity* (Simon & Schuster), chs 3–5.** The archive.org copy is lending-restricted and search-inside is blocked. Check three things:
  - Who organised the 1986 SFI Complex Adaptive Systems workshop, and in which month. Edge 6 says August, Jack Cowan and Marc Feldman.
  - Whether the August 1986 meeting was that workshop or the economists' meeting that agreed the 1987 workshop.
  - Whether Holland presented genetic algorithms and classifier systems there. This affects edge 6, work 88's `authors` and description 9.
- **Waldrop 1992, ch. 1:** Arthur's reading of Prigogine at IIASA in 1979, for edges 17 and 160 and the description's “worked out from 1979”.
- **Cowan 2010, *Manhattan Project to the Santa Fe Institute* (University of New Mexico Press):** the May 1984 incorporation as the Rio Grande Institute (work 82 note).
- **Stacey 1995, Strategic Management Journal 16:477–495, reference list:** does “Gell-Mann 1994” mean *The Quark and the Jaguar* or the SFI Studies XIX chapter? This decides `touches: [50]` on the proposed Gell-Mann work.

## Decisions for Wolfgang

1. Commons (52): keep the start at 1985, or move it to 1961 so polycentricity and Vincent Ostrom sit inside the bar.
2. The fourth works: Maynard Smith 1982 (31, recommended), Ostrom 2010 (52), Gell-Mann 1994 (9), and Farmer & Foley 2009 or Arthur 1999 (33). Also Nash 1950 as a third for Game Theory (30).
3. Complexity Science (7): replace “Transdisciplinary synthesis” with “Scaling laws”, or trim it.
4. Complex Adaptive Systems (9): trim “Perpetual novelty”, and keep “Aggregation and tagging” as a stated null or replace it with “Classifier systems”.
5. Edge 17: adopt Nicolis & Prigogine 1987 as its carrier (year 1979 → 1987).
