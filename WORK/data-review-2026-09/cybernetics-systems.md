# Data review – Cybernetics & Systems (1, 2, 4, 5, 6, 13, 14, 37)

Reviewed 2026-09-28 against `src/data/*.json` at commit 2375126. Citation counts are OpenAlex
(`cited_by_count`, fetched today); Semantic Scholar and OpenAlex search were rate-limited for part
of the session, so a few works have no count. Proposed work ids are placeholders (`NEW-…`) because
other category reviews will allocate ids too.

Overall: the dates, people notes and relationship year_notes in this category are sound – every
bibliographic detail I checked held (list at the end). The findings are one mis-stated work note
(Bertalanffy 1945), four description sentences that are wrong or compressed past accuracy, nine
null idea links that can be filled, and missing works for five key proponents (Ashby, Kálmán,
Boulding, Sterman, Hitch/Morse).

---

## 1 Cybernetics

### Contradictions
- **descriptions.json `1.description`**: “Ashby added homeostasis and requisite variety.”
  Homeostasis is Cannon’s term (1926) (Wikipedia, Homeostasis). What Ashby added was the
  homeostat machine (1948) and ultrastability, and the law of requisite variety (1956)
  (Wikipedia, W. Ross Ashby; An Introduction to Cybernetics).
  Proposed: “Ashby added homeostasis and requisite variety;” → “Ashby built the homeostat
  (1948) and stated the law of requisite variety (1956);”. **High.**

### Key ideas
| concept | current link | proposal | reason | conf. |
|---|---|---|---|---|
| Control and communication | null | **replace** with “Black box” → `Black box` | This is Wiener’s subtitle, not a concept. The black box is Ashby’s (An Introduction to Cybernetics, ch. 6), and the article covers the cybernetic sense (Ashby’s sealed-device scenario, and Wiener raising “the problem of the black box” with Ashby in January 1951). | medium |
| Circular causality | null | `Cybernetics#Key concepts and theories`, or merge into “Feedback loops” | This is the Macy conferences’ own term (their title, from the fourth meeting on: “Circular Causal and Feedback Mechanisms…”, per Wikipedia, Macy conferences). No article of its own: “Circular cause and consequence” redirects to *Correlation does not imply causation* and “Causal loop” to *Temporal paradox* – both traps. The Cybernetics section defines feedback as “forming a circular causal relationship”. | medium |
| Purposeful behaviour | null | `Teleology#Cybernetics` | The section sets out the Rosenblueth–Wiener–Bigelow classification of purposeful and teleological behaviour. | high |
| Order from noise | null | `Self-organization in cybernetics` | The article states “von Foerster formulated the principle of ‘order from noise’ in 1960”. Note: Pask (quoted in Wikipedia, Second-order cybernetics) counts order-from-noise as a mark of the *new* cybernetics, so it could sit in 13 instead. It is dated 1960, inside 1’s peak, so it can stay here. | high (link) |
| Homeostasis | Homeostasis | optional: `Homeostat` | The Homeostasis article is physiological (Bernard, Cannon). What cybernetics contributed is the homeostat and ultrastability. Keep the link if the idea is meant as the general principle. | low |
| others (Feedback loops, Requisite variety, Management cybernetics) | – | keep | links correct | – |

### Works
- **Add a 4th: Ashby 1956** (**high**). Ashby is key proponent 2 and has no work. The book is
  the first textbook of the field and the source of requisite variety, one of the listed ideas.
  OpenAlex counts: 7,381 citations, against 1,571 for Rosenblueth, Wiener & Bigelow 1943 and
  about 1,440 for Design for a Brain (1952). The 1956 book is the stronger of Ashby’s two.
  Nothing is displaced: the other three works are the founding paper, the conference series
  and the book that named the field.
  ```json
  {"id": "NEW-CYB-1", "type": "book", "title": "An Introduction to Cybernetics", "authors": ["W. Ross Ashby"], "year": 1956, "paradigm_id": 1, "touches": [], "note": "Chapman & Hall, London 1956; first textbook of cybernetics, stating the law of requisite variety and the black box (Wikipedia, An Introduction to Cybernetics)"}
  ```
  `touches` is left empty: I found no demonstrable shaping of GST (4) by the book itself.
  Ashby’s SGSR presidency (1962–64) is a person link, not a work link.
- Optional, low: Beer (key 5) has no work either. Project Cybersyn (1971–73, an event) or
  Brain of the Firm (1972; OpenAlex about 1,500) would be the candidate. That would make five
  works, above the cap of four, so it is a trade against Ashby.

### Relationships
- Rel 77, “Friston 2010 cites Ashby 1947”: **confirmed**. Crossref’s reference list for
  doi:10.1038/nrn2787 includes Ashby 1947, J. Gen. Psychol. 37:125–128.

---

## 2 Control Theory

### Key ideas
| concept | current link | proposal | reason | conf. |
|---|---|---|---|---|
| Stability criteria | null | `Stability criterion` | A control-theory list article: Nyquist, Routh–Hurwitz, circle criterion, Lyapunov stability. “Stability criteria” already redirects to it. | high |

### Works
- **Add Kálmán 1960 as a 3rd work** (**high**). Kálmán is key 5 and named in the description.
  OpenAlex: 31,819 citations, against 979 for Nyquist 1932 and 373 for Maxwell 1868. It is the
  paper that recast the field in state space. The discipline design allows 2–4 works, so
  nothing is displaced.
  ```json
  {"id": "NEW-CYB-2", "type": "paper", "title": "A New Approach to Linear Filtering and Prediction Problems", "authors": ["Rudolf Kálmán"], "year": 1960, "paradigm_id": 2, "touches": [], "note": "J. Basic Eng. 82(1):35–45, 1960 (doi:10.1115/1.3662552); the Kalman filter, recursive state estimation in state-space form"}
  ```
- Optional, low: Bode 1945 (OpenAlex 3,114) outranks Nyquist 1932 on citations. I would keep
  Nyquist: the description and cybernetics’ lineage lean on the stability criterion.

### People
- Hector Sussmann: `wikipedia.json` null is **correct** – no English article under any spelling
  I tried (Hector Sussmann, Héctor Sussmann, Héctor J. Sussmann).
- Werbos note: the pages are **493–525**, not 493-526 (a Springer chapter’s reference to White & Sofge (eds) 1992, found by search; not seen in the book).
  **Medium.**
- Andronov 1944 seminar: **confirmed** (IAT weekly seminar from 1944; Automation and Remote
  Control article “The Role of A. A. Andronov in the Development of Russian Control
  Engineering”, via search summary; the Wikipedia article gives no year).

---

## 4 General Systems Theory

### Contradictions
- **works.json id 15, `note`**: “Blätter für deutsche Philosophie 18(3/4), 1945 …” presents the
  paper as published. The Bertalanffy Center’s complete bibliography (bcsss.org, pdf32) lists
  it as “Blätter für deutsche Philosophie, 18, 3/4 (**unpublished**)”, and its first printing as
  Biologia Generalis 19:114–129 (1949). Whether the whole issue failed to appear or only the
  paper was withdrawn I could not verify online (see the library list).
  Proposed note: “Written for Blätter für deutsche Philosophie 18(3/4), 1945, but unpublished
  there (BCSSS bibliography); first printed in Biologia Generalis 19:114–129 (1949); first
  programmatic statement of GST”. **High.**
  Knock-on, a decision: the start year 1945 rests on a text nobody could read until 1949. That
  is defensible as the date of composition. Bertalanffy 1950 (“An outline of general system
  theory”, Br. J. Philos. Sci. 1(2):134–165, OpenAlex 1,847) is the first full statement in
  print in English.
- **descriptions.json `4.description`**: “With Boulding, Rapoport and Gerard he founded the
  Society for General Systems Research in 1954.” The society was conceived in 1954 as the
  Society for the Advancement of General Systems Theory and began as the SGSR in 1955/56
  (Wikipedia, ISSS). Work 25’s note already says this correctly.
  Proposed: “… he founded in 1954 the society that became the Society for General Systems
  Research.” **Medium** (a compression rather than an error).

### Key ideas
| concept | current link | proposal | reason | conf. |
|---|---|---|---|---|
| Isomorphism | null | `International Society for the Systems Sciences#History` | The SGSR’s first stated aim was “to investigate the isomorphy of concepts, laws, and models in various fields”. The mathematical *Isomorphism* article is a trap, and there is no article on Bertalanffy’s sense. | medium |
| System hierarchy | null | `Systems theory#Properties of general systems` | That section covers the hierarchy of systems, holons and hierarchy theory. The *Hierarchy theory* article is ecology-only (riverscape, macroecology). | medium |
| others | – | keep | Open system (systems theory), Holism, Emergence, Equifinality and Organicism are correct | – |

### Works
- **Add a 4th: Boulding 1956** (**medium-high**). Boulding is key 2 and has no work. The paper
  is his nine-level hierarchy of systems (which grounds the “System hierarchy” idea) and has
  2,259 OpenAlex citations, more than any GST paper on the chart except the 1968 book.
  Nothing is displaced.
  ```json
  {"id": "NEW-CYB-3", "type": "paper", "title": "General Systems Theory—The Skeleton of Science", "authors": ["Kenneth Boulding"], "year": 1956, "paradigm_id": 4, "touches": [], "note": "Management Science 2(3):197–208, 1956 (doi:10.1287/mnsc.2.3.197); Boulding's hierarchy of system levels, from clockworks to social systems"}
  ```
- Rel 3, year_note “Emery 1969 reprints Bertalanffy 1950”: **confirmed**. The BCSSS
  bibliography gives Science 111:23–29, reprinted in Emery (ed.), Systems Thinking, Penguin,
  pp. 70–85.

### People
- SGSR presidencies: **all confirmed** against isss.org/past-presidents – Ashby 1962–64,
  Vickers 1977, Deutsch 1983, Ackoff 1987 (and Churchman 1989).

---

## 5 Systems Thinking

### Key ideas
| concept | current link | proposal | reason | conf. |
|---|---|---|---|---|
| Purposeful systems | null | `Russell L. Ackoff#Purposeful systems` | That section treats Ackoff & Emery 1972, On Purposeful Systems | high |
| others | – | keep | all correct | – |

### Works
- Keep all three. Senge 1990 (OpenAlex about 28,000 across entries), Checkland 1981 (about
  10,500) and Churchman 1968 (the founding book; not resolvable in OpenAlex).
- **Add a 4th: Meadows 1999** (**medium**). Meadows is key 5 and has no work, and “Leverage
  points” is a listed idea.
  ```json
  {"id": "NEW-CYB-4", "type": "paper", "title": "Leverage Points: Places to Intervene in a System", "authors": ["Donella Meadows"], "year": 1999, "paradigm_id": 5, "touches": [], "note": "Sustainability Institute, Hartland VT 1999; a shorter version appeared in Whole Earth, winter 1997; the twelve leverage points"}
  ```
  Alternative for the same slot: Flood & Jackson 1991, Creative Problem Solving: Total Systems
  Intervention (Wiley; OpenAlex about 1,200). It is the text behind rel 159’s year_note and
  critical systems thinking. Ackoff (key 2) remains without a work either way: On Purposeful
  Systems 1972 (OpenAlex 547) predates the bar, and Redesigning the Future 1974 is little
  cited.

### People
- Barry Richmond, “credited with coining ‘systems thinking’ … (1987)”: the English Wikipedia
  article does not say this. The phrase also titles Emery’s 1969 Penguin reader, so the
  qualifier “in its system-dynamics sense” carries the claim. See the library list.

---

## 6 System Dynamics

### Contradictions
- **descriptions.json `6.description`**, first sentence: “applied feedback-loop simulation to a
  General Electric supply chain in 1956”. Forrester’s case was the three-year employment cycle
  at GE’s household-appliance plants in Kentucky. He worked it out by hand simulation of hiring,
  inventory and orders, in the mid-1950s, having joined the Sloan School in 1956 (Forrester
  1989, The Beginning of System Dynamics, MIT D-4165-1; Wikipedia, System dynamics#History).
  Proposed: “Jay Forrester, a servomechanism engineer at MIT, simulated by hand the hiring and
  inventory loops behind the employment cycles at General Electric’s Kentucky appliance plants
  in the mid-1950s and called the result industrial dynamics.” **High.**
- Same field: “The Limits to Growth (1972), led by Donella Meadows with Dennis Meadows, Jørgen
  Randers and William Behrens”. Dennis Meadows was the project’s director (Wikipedia, The
  Limits to Growth: “Dennis Meadows, the director of the MIT World3 research project”), as
  people.json already says. Donella Meadows was the first-named author.
  Proposed: “…The Limits to Growth (1972), written by Donella Meadows, Dennis Meadows, Jørgen
  Randers and William Behrens for a project Dennis Meadows directed, made …”. **High.**

### Key ideas
| concept | current link | proposal | reason | conf. |
|---|---|---|---|---|
| Time delays | null | `Bullwhip effect`, renamed “Delays and the Forrester effect”, or keep null | The article says the effect “first appeared in Jay Forrester’s Industrial Dynamics (1961) … also known as the Forrester effect”, caused by misperceived feedback and delays. “Time delay” redirects to the generic *Delay*, which is a trap. | medium-low |
| Policy design | null | **replace** with “Causal loop diagram” → `Causal loop diagram` | There is no article on Forrester’s policy design. Causal loop diagrams are the method’s second core notation beside stock and flow, and the System dynamics article has a section on them. | medium |
| others | – | keep | Stock and flow, Feedback, Computer simulation and World3 are correct | – |

### Works
- **Add Sterman 2000, or swap it for World Dynamics 1971** (**medium**). Sterman is key 4 and
  has no work. The description calls the book the standard text; OpenAlex gives 9,463
  citations (plus 1,726 for the 2002 report edition). World Dynamics (World2) and The Limits to
  Growth (World3) are one line of work a year apart, so the swap removes near-duplication. The
  cost is that the Club of Rome’s first model disappears from the map.
  ```json
  {"id": "NEW-CYB-5", "type": "book", "title": "Business Dynamics: Systems Thinking and Modeling for a Complex World", "authors": ["John Sterman"], "year": 2000, "paradigm_id": 6, "touches": [], "note": "Irwin/McGraw-Hill, Boston 2000; the standard system dynamics textbook"}
  ```
- Work 57 lists William W. Behrens III, who is not in people.json. That is harmless: he is a
  co-author, and `tests/model.test.ts` passes without him.

---

## 13 Second-order Cybernetics

### Contradictions
- **descriptions.json `13.description`**: “Margaret Mead’s 1967 call for a cybernetics of
  cybernetics gave the turn its name.” Von Foerster chose the title of Mead’s paper while she
  was unreachable in the field, “a title that perhaps emphasised his concerns more than Mead’s”
  (Wikipedia, Second-order cybernetics#Initial development). Work 48’s note already says the
  title was given by von Foerster.
  Proposed: “Margaret Mead’s 1967 keynote to the American Society for Cybernetics, published
  under von Foerster’s title ‘Cybernetics of Cybernetics’, gave the turn its name;”.
  **Medium.**
- BCL dates (low): the description and von Foerster’s person note give 1958–1976. Wikipedia’s
  BCL article says von Foerster headed it until his retirement in 1975 and that it closed in
  1974, while citing Müller & Müller (eds) 2007, *An Unfinished Revolution? … BCL 1958–1976*.
  1976 follows the standard history, so keep it. See the library list.

### Key ideas
| concept | current link | proposal | reason | conf. |
|---|---|---|---|---|
| Observing systems | null | `Second-order cybernetics#Participant observers` | The section is von Foerster’s observers-inside-the-system idea, and says the terms “observing and observers” follow his formulation | medium-high |
| Circularity | null | **trim** | This overlaps “Self-reference” here and “Circular causality” in 1. The *Circularity* article is geometric, a trap. | medium |
| others | – | keep | the Self-reference, Radical constructivism, Conversation theory, Eigenform and ethics links are correct; `Eigenform` alone would be a maths article, so the section link is right | – |

### Works
- Keep. Optional, low: von Glasersfeld (key 3) has no work. The candidate is Radical
  Constructivism: A Way of Knowing and Learning (Falmer, London 1995). Citation check was
  rate-limited.
- Work 64, `touches [14]`: the note says von Foerster’s observing systems are a source of
  Luhmann. Whether Luhmann cites *this* BCL report, rather than von Foerster’s essays, is
  unverified. See the library list.

---

## 14 Social Systems Theory

### Key ideas
| concept | current link | proposal | reason | conf. |
|---|---|---|---|---|
| Communication | null | `Niklas Luhmann#Systems theory` | The section: “Social systems are systems of communication … it becomes a theory of communication.” | medium |
| Meaning systems | null | merge into “Communication”, or the same section link | The same section treats meaning (Sinn) as the medium both social and psychic systems process. Two ideas would point at one section. | medium |
| Structural coupling | null | keep null | There is no article. “Structural coupling” redirects to *Coupling (computer programming)*, a trap. Luhmann’s and Maturana’s articles mention it only in passing. | medium |
| Social systems, Functional differentiation, Autopoiesis | – | keep | *Social system* has Parsons under “Notable theorists”. *Differentiation (sociology)* runs from Parsons to Luhmann. *Autopoiesis* is the biological article but names Luhmann’s sociological use. | – |

### People
- Dirk Baecker: note **confirmed** (Dr. rer. soc. 1986, habilitation 1993, both under Luhmann
  at Bielefeld; Zeppelin University CV). There is no English Wikipedia article, so null is
  correct.
- Rudolf Stichweh: “Luhmann’s … successor at Bielefeld” **confirmed**. He was Luhmann’s
  immediate successor in the chair, 1994–2003 (de.wikipedia, Rudolf Stichweh). No English
  article, so null is correct.
- Rank (decision): Parsons 1, Buckley 2, Luhmann 3. That is chronological, but the panel reads
  it as importance, and Luhmann is by far the central figure – the bar’s peak (1984–98) is his.
  Suggest Luhmann 1, Parsons 2, Buckley 3. **Medium.**

### Works
- Keep all three (Parsons 1951, Buckley 1967, Luhmann 1984).

---

## 37 Operations Research & Systems Analysis

### Draft claim
- “Philip Morse … leading the US Navy’s operations research group”: **confirmed, with wording
  sharpened.** Early in 1942 Morse organised the Anti-Submarine Warfare Operations Research
  Group (ASWORG, later ORG, then the Operations Evaluation Group) for the US Navy, and directed
  it 1942–46 (Wikipedia, Philip M. Morse; George E. Kimball). “Its American counterpart” is too broad: the US Army Air Forces had
  their own operations analysis sections.
  Proposed: “Philip Morse led its American counterpart for the US Navy” → “Philip Morse’s
  Anti-Submarine Warfare Operations Research Group (1942) brought it to the US Navy”.
  **High.**

### Key ideas
| concept | current link | proposal | reason | conf. |
|---|---|---|---|---|
| Queueing and inventory models | null | split into “Queueing theory” → `Queueing theory` and “Inventory theory” → `Inventory theory`, or keep only the first | Both articles exist and cover the OR sense; Morse’s Queues, Inventories and Maintenance (1958) joins them | high |
| Planning-programming-budgeting | Output budgeting | keep | “PPBS” and “Planning, programming, and budgeting system” both redirect there, and it opens with Hitch | – |
| Systems analysis | Systems analysis | keep (low) | A general article, but it quotes the RAND definition (“an explicit formal inquiry carried out to help a decision maker…”). The alternative is `Whiz Kids (Department of Defense)`, which is about the people, not the method. | low |

### Works
- **Add a 4th: Hitch & McKean 1960** (**medium-high**). The paradigm is half “Systems
  Analysis”, and no work stands for that half. The description and data-review §1 both name
  the book as RAND systems analysis codified and the basis of PPBS. Hitch is key 5. It
  displaces nothing.
  ```json
  {"id": "NEW-CYB-6", "type": "book", "title": "The Economics of Defense in the Nuclear Age", "authors": ["Charles Hitch", "Roland McKean"], "year": 1960, "paradigm_id": 37, "touches": [], "note": "Harvard University Press, Cambridge MA 1960 (RAND R-346), with contributions by Enke, Enthoven, Hoag, McGuire and Wohlstetter; codifies RAND systems analysis, the basis of PPBS (Wikipedia, Charles J. Hitch; RAND catalogue R-346)"}
  ```
- **Competing candidate: Morse & Kimball 1951** (decision). Morse is key 2, and the book is
  the first US OR textbook.
  ```json
  {"id": "NEW-CYB-7", "type": "book", "title": "Methods of Operations Research", "authors": ["Philip M. Morse", "George E. Kimball"], "year": 1951, "paradigm_id": 37, "touches": [], "note": "Technology Press of MIT & Wiley, New York 1951; first a classified Navy report on the wartime ORG's work; the first US OR textbook (Wikipedia, Philip M. Morse; George E. Kimball)"}
  ```
  Both fit only if one of Dantzig 1951, Churchman–Ackoff–Arnoff 1957 or the Bawdsey event
  goes. None of those should go: the event is the founding, Dantzig is key 3, and 1957 carries
  rel 85. So it is Hitch & McKean *or* Morse & Kimball, and I lean to Hitch & McKean for
  coverage of the name.
- Work 30 lists E. Leonard Arnoff, who is not in people.json. That is harmless for the same
  reason as Behrens.

### People
- Wohlstetter and Enthoven, “contributor to Hitch & McKean 1960”: **confirmed** (the book’s
  title page: with contributions by Enke, Enthoven, Hoag, McGuire, Wohlstetter).
- Merrill Flood: **confirmed** (second TIMS president 1955, ORSA president 1961, Kimball Medal
  1983; Wikipedia, Merrill M. Flood).
- Beer at United Steel (from 1956) and SIGMA (1961): **confirmed** (Wikipedia, Stafford Beer).
- Churchman, founding editor of Management Science 1954: **confirmed**.

---

## Checked and consistent (no action)
Rosenblueth, Wiener & Bigelow 1943; McCulloch & Pitts, Bull. Math. Biophys. 5:115; Lettvin et
al. 1959, Proc. IRE 47(11):1940–1951; Gorelik 1987, Cybernetics and Systems 18(2):157–175;
Macy dates 1946–1953 and the seventh conference, 23–24 March 1950; Hutchinson and Gerard in
the Macy participant list; Maxwell 1868, Proc. R. Soc. 16:270; Nyquist 1932, BSTJ 11:126;
Black 1934, BSTJ 13:1; Sussmann & Jurdjevic 1972, J. Differ. Equ. 12(1):95–116; Kálmán 1960,
J. Basic Eng. 82:35; Varela 1975, Int. J. Gen. Syst. 2(1):5–24; Richmond 1993, Syst. Dyn. Rev.
9(2):113–133; Flood 1956, Oper. Res. 4(1):61–75; Ackoff 1971, Manag. Sci. 17(11):661–671;
Ackoff 1979, JORS 30(2):93–104; Glanville ASC president 2009–2014; Umpleby at the BCL; ISSS
renamed 1988. The relationship years and directions in scope are all consistent with their
year_notes. Years after a source’s end (159, 137, 119) follow the §5 convention.

## For the author's library
1. **Bertalanffy, General System Theory (Braziller 1968)**, the historical introduction (ch. 1
   or 4), for his own account of the lost 1945 issue of Blätter für deutsche Philosophie. It
   settles how work 15’s note should read.
2. **Luhmann, Soziale Systeme (1984)**, bibliography: does it cite von Foerster (ed.),
   *Cybernetics of Cybernetics* (BCL 1974), or only the essays (On constructing a reality 1973;
   Observing Systems 1981)? This settles work 64’s `touches [14]`.
3. **Müller & Müller (eds), An Unfinished Revolution? … BCL 1958–1976 (2007)**, for when the
   BCL actually closed (1974, 1975 or 1976).
4. **Arnold & Wade 2015, Procedia Computer Science 44:669–678**, for whether it credits Barry
   Richmond with coining “systems thinking” in 1987 (the source I believe the note derives
   from; the page was paywalled to me).

## Decisions for Wolfgang
1. OR’s 4th work: Hitch & McKean 1960 (systems analysis) or Morse & Kimball 1951 (Morse, the
   US textbook).
2. System Dynamics: add Sterman 2000 as a 4th, or swap it for World Dynamics 1971.
3. Systems Thinking’s 4th: Meadows 1999 (leverage points) or Flood & Jackson 1991 (critical
   systems thinking).
4. GST start year: keep 1945 (the unpublished paper, dated by composition) or rest the
   founding on the 1949/1950 publications.
5. Social Systems Theory key ranks: chronological (as now) or by centrality (Luhmann 1).
6. Whether “Order from noise” belongs to Cybernetics (1960) or to Second-order Cybernetics,
   where Pask placed it.
7. Whether to rename or split the ideas proposed above for trimming or merging (Control and
   communication, Circularity, Meaning systems, Policy design, Queueing and inventory models).
