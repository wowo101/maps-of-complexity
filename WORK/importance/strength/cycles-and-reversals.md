# Cycle-closing candidates and reverse-larger influences (2026-10-15)

**State: applied 2026-10-15. None of the five cycle-closing candidates is added, and every
reverse-larger influence keeps its direction. Wolfgang extended his ruling to pairs that run both
ways and chose two of the three documented reverses: 163 Autopoiesis → Second-order Cybernetics
(5, 1972) and 164 Actor-Network Theory → Gaia (4, 2018, network view only); Predictive Processing →
Bayesian Brain is not added. The data model now accepts loops and two-way pairs and refuses a
two-way pair that includes a critique.** The text below is the research as it stood before the
ruling; `cycles-and-reversals.json` carries the same cases as data. The
measured values are those before the blind-spot re-measurement, except 57's (B2);
`judgements/remeasured.md` has the current ones (for 44, 43 and 58 among the cases below).

## Decisions

**Cycle-closing candidates** (ruling of 2026-10-15: allowed as cross-pollination when strong
and/or carried by a dated work or event; critiques excluded):

| candidate | mechanism found | type | measured (target's life) | strength | recommendation |
|---|---|---|---|---|---|
| Complexity Economics → CAS | none on CAS theory; El Farol (1994) and the 1997 SFI volume cited as examples | Application at most | 5.0 (5.5) | 4 | do not add |
| Agent-Based Modelling → Complexity Science | none; method books cited | Synthesis or Application | 4.9 (4.7) | 4 | do not add; no source gives way, the cap stays |
| Commons → CAS | Levin et al. 2013, dated after CAS's end (2010) | Foundation at most | 4.6 (3.7) | 3 | do not add |
| More-than-Human Anthropology → Gaia | none; one book (*Staying with the Trouble*) cited | – | 4.7 (4.3) | 3 | do not add |
| Complexity Science → DSA | none; one book (*The Origins of Order*) cited | Application at most | 4.6 (5.1) | 4 | do not add |

In every case the reach above the background comes from one or two works cited as examples, or
from a shared institution's literature, not from an act on which the target built. The ruling
therefore changes nothing in the data for now.

**Reverse larger than forward** (29 influences): all kept in their direction; none meets the rule
(reverse 2 points larger, above 5, and the narrative agreeing). Documented reverses that could be
added beside the forward edge, only if two-way pairs are allowed:

| pair | reverse act | type | strength | confidence |
|---|---|---|---|---|
| Autopoiesis → Second-order Cybernetics (reverse of 57) | von Foerster 1972, “Notes on an Epistemology for Living Things”, citing Maturana 1970 and Maturana & Varela 1972 | Foundation | 5 | medium |
| Predictive Processing → Bayesian Brain (reverse of 25) | Lee & Mumford 2003, *JOSA A* 20(7):1434 (to be read first) | Foundation or Application | 6 | low |
| Actor-Network Theory → Gaia (reverse of 112) | Lenton & Latour 2018, “Gaia 2.0” | Foundation | 4, network view only | medium |

Not to be added: the documented reverse of 4 (Forrester 1994) is a critique; that of 106
(Folke et al. 2011, 2016) uses the boundaries as context, not foundation; the reverses of 8, 154,
136 and 7 are measured mostly after the new target's end year; 116's reverse is undrawable.

**What any addition would need.** The schema refuses cycles (`src/lib/model.ts`: “The influence
graph is a DAG: the layout orders bars by it”), and the method page states that no chain of
influences leads back to its start and no pair runs both ways (`src/pages/method.astro`). Adding
any influence under the ruling means changing the schema check, the layout's ordering and the
method page's rule together, and `docs/data-review.md`'s list of documented-but-undrawable
reverses (151's, 82's, 27's, 102's, 144's) would then be candidates too.

## A. Influences that would close a cycle

The measured values below are from `renormalised.json` (2010–24 unless a window is named) and,
for each target's own dated life, from `scripts/lifetime_reach.py` (run 2026-10-15, output in
`raw/lifetime_reach.out.jsonl`); the per-work counts are in `raw/cycle_candidates_perwork.jsonl`.
Both runs used anonymous OpenAlex requests; the shared anonymous budget was then used up for the
day, so no further OpenAlex lookups were possible and later checks used publisher pages, library
catalogues and Crossref.

### A1. Complexity Economics → Complex Adaptive Systems – not added

- **Cycle closed:** Complex Adaptive Systems → Agent-Based Modelling (7) → Complexity Economics
  (67) → Complex Adaptive Systems.
- **Mechanism.** The candidates are SFI economics programme works that the CAS literature cites:
  Arthur 1994, “Inductive Reasoning and Bounded Rationality” (the El Farol problem; *American
  Economic Review*, 1994, verified in OpenAlex), and Arthur, Durlauf & Lane
  (eds) 1997, *The Economy as an Evolving Complex System II* (proceedings of an August 1996 workshop
  of the SFI Economics Program, SFI Studies in the Sciences of Complexity 27; verified in library
  catalogues). Neither is an act on which CAS theory was built: I found no account of Holland's,
  Gell-Mann's or Levin's CAS reworking an idea taken from complexity economics. The documented
  traffic runs the other way – Holland & Miller 1991, “Artificial Adaptive Agents in Economic
  Theory” (*AER* 81:365, as the record cites it), and the artificial stock market (Palmer, Arthur, Holland, LeBaron & Tayler
  1994), both carried by 7 and 67 – and the record itself grades the direct CAS → Complexity
  Economics link weak. Whether *Hidden Order* (1995) uses Arthur's examples could not be checked.
- **Type by the tests:** not a Critique; not Evolution (CAS, 1986, is older than complexity
  economics, 1987); not Synthesis (CAS does not name complexity economics as a strand); at most
  **Application** (CAS writing takes El Farol and the stock market as worked examples, largely as
  they are).
- **Strength.** Measured 5.0 (2.8 %, 238 of 7 803 CAS works in 2010–24; 3 of 137 in the founding
  window 1986–95). Over CAS's dated life (1986–2010) 5.5 (143 of 3 520), and 5.0 without the two
  works the economics canon shares with the agent-based canon (Holland & Miller 1991 and El Farol).
  The single largest carrier is the 1997 volume (56 of the 143 citing works), then Holland &
  Miller 1991 (25) – a CAS founder's own paper, sitting in the economics canon – and El Farol (23).
  M is reliable by the brief's tests, but a quarter of it is CAS citing its own founder. Narrative
  N 4 (examples, not foundations); blend (4 + 5) / 2 ≈ **4–5**.
- **Recommendation: do not add.** It is neither of significant strength nor carried by a dated act
  of influence on the target; the reach records a shared SFI literature in which Holland's agents
  and Arthur's economics grew up together. If Wolfgang wants that two-way exchange visible, the
  better candidate is the record's CAS → Complexity Economics (Holland & Miller 1991), which closes
  no cycle – but 7 and 67 already carry it.

## B. Reverse measured larger than forward

### A2. Agent-Based Modelling → Complexity Science – not added; the six-source cap stays

- **Cycle closed:** Complexity Science → Complex Adaptive Systems (6) → Agent-Based Modelling (7)
  → Complexity Science.
- **Mechanism.** No act found in which complexity science, as the map dates it (1972–2010), built
  on agent-based modelling. The citing works point to method books used as examples: Epstein &
  Axtell 1996, *Growing Artificial Societies* (up to 40 citing works over its aliases, which
  overlap), Gilbert & Troitzsch 1999, *Simulation for the Social Scientist* (13), Axelrod 1997,
  *The Complexity of Cooperation* (up to 22), Holland & Miller 1991 (7), Schelling 1971 (6). Several
  are SFI products (Holland & Miller; Arthur's El Farol in the agent-based canon), so part of the
  reach is complexity science citing its own institution's work.
- **Type by the tests:** not Critique; not Evolution (complexity science is older); **Synthesis**
  would fit if a complexity-science survey named agent-based modelling as one of its parts, as
  the map already has artificial life (55) and SOC (56) enter it; no such naming was verified.
  Otherwise Application (the method used as it is).
- **Strength.** Measured 4.9 (2.6 %, 148 of 5 224 in 2010–24 – after complexity science's end
  year); 1 of 134 in its founding window (1972–93, before ABM existed). Over 1990–2010, from ABM's
  start to the target's end: 4.7 (64 of 2 569), 4.5 without the two works the agent-based canon
  shares with the economics canon. N 4; blend ≈ **4–5**.
- **The cap.** Complexity Science's six sources: Chaos Theory 7 (measured 5.8), Self-Organisation
  6 (5.4), Phase Transitions 6 (2.6, but its transmitting work, Anderson 1972, sits in the target's
  canon), Artificial Life 6 (6.0), SOC 6 (4.7, 54 % on *How Nature Works*), Cellular Automata 6
  (5.9). At 4–5 ABM outranks none of them; the weakest by measure, SOC → Complexity Science (56),
  is a named strand (Kauffman & Johnsen 1991; Bak at SFI). If the cap were lifted, the record's
  Information Theory → Complexity Science (the 1989 SFI workshop *Complexity, Entropy and the
  Physics of Information*; Zurek (ed.) 1990), left out by the cap, has the stronger and dated
  claim. **Nothing gives way; the cap need not be lifted for this.**
- **Recommendation: do not add.**

### A3. Commons & Polycentric Governance → Complex Adaptive Systems – not added

- **Cycle closed:** Complex Adaptive Systems → Agent-Based Modelling (7) → Commons (150) →
  Complex Adaptive Systems.
- **Mechanism.** The CAS works that draw on the commons are CAS applied to commons problems:
  Levin 1999, *Fragile Dominion: Complexity and the Commons* (Perseus, Helix Books; catalogue
  verified; whether it builds on Ostrom could not be checked), and Levin, Xepapadeas, Crépin,
  Norberg, de Zeeuw, Folke, Hughes, Arrow, Barrett, Daily, Ehrlich, Kautsky, Mäler, Polasky,
  Troell, Vincent & Walker, “Social-ecological systems as complex adaptive systems: modeling and
  policy implications”, *Environment and Development Economics* 18(2):111–132 (online 27 November
  2012; Crossref, which lists Ostrom 2002 and 2005 among its 99 references). That paper is the
  clearest act, but it is dated after CAS's end year (2010), so the schema could not draw it, and
  it belongs as much to resilience thinking, where the map already joins the two (63, 151).
- **Type by the tests:** not Critique, Evolution or Synthesis; it would be Foundation at most
  (CAS work reworking Ostrom's institutional analysis), and on Levin 1999 more plausibly the
  reverse, CAS → Commons.
- **Strength.** Measured 4.6 (2.0 %, 173 of 7 803 in 2010–24); none of 137 in CAS's founding
  window; over CAS's dated life (1986–2010) 3.7 (39 of 3 520), 3.3 without Hardin's “The Tragedy of
  the Commons”, which sits in the commons canon. Inside the background over the target's own life.
  N 3; blend ≈ **3**.
- **Recommendation: do not add.** Neither strong nor carried by an act inside the target's life.
  The candidate worth a look is the other way: CAS → Commons (Ostrom's social-ecological work
  framing SES as complex adaptive systems), which part-1 flagged and which closes no cycle; not
  researched here.

### A4. More-than-Human Anthropology → Gaia Theory – not added

- **Cycle closed:** Gaia Theory → Actor-Network Theory (112) → More-than-Human Anthropology (122) →
  Gaia Theory.
- **Mechanism.** None found. The reach is one book: of the 25 Gaia works (2000–24) that cite the
  programme's canon, Haraway 2016, *Staying with the Trouble*, accounts for most (its OpenAlex
  records are cited by 1 to 6 works each, 22 in sum, with overlap); Ingold, Tsing, Kohn, Descola, Viveiros de
  Castro and Kirksey & Helmreich have one each. The Gaia node holds a humanities half (Latour,
  *Facing Gaia*; Lenton & Latour 2018), and that half reads Haraway – but the reading runs through
  Latour, whom the map files under ANT, and *Staying with the Trouble* is itself a reception of
  Gaia and of Margulis (113). Lenton & Latour 2018, “Gaia 2.0” (*Science* 361:1066–1068), cites
  *Facing Gaia* but no Haraway among the references Crossref resolves.
- **Type by the tests:** if it existed, Foundation (Gaia theory reworking multispecies ideas); no
  act fits.
- **Strength.** Measured 4.7 (2.9 %, 24 of 840 in 2010–24; 0 of 112 in Gaia's founding window);
  from More-than-Human Anthropology's start (2000–24) 4.3 (25 of 1 217); 60 % of citing works cite
  only one work. N 3; blend ≈ **3**.
- **Recommendation: do not add.** What the reach shows is Gaia's reception in the humanities. The
  influence that may be missing is **Gaia → More-than-Human Anthropology** (Haraway's and
  Stengers's use of Gaia), which closes no cycle; part-2 flagged it, and it is not verified here.

### A5. Complexity Science → Dynamic Systems Approach to Development – not added

- **Cycle closed:** Dynamic Systems Approach → Autopoiesis & Enactivism (154) → Artificial Life
  (60) → Complexity Science (55) → Dynamic Systems Approach.
- **Mechanism.** None found. The reach is Kauffman 1993, *The Origins of Order* (its two OpenAlex
  records are cited by 11 and 16 of the 26 citing works in 1987–2010, with overlap); every other
  complexity-science canon work has at most one. Smith & Thelen 2003, “Development as a dynamic
  system” (*Trends Cogn. Sci.* 7:343–348), the programme's own summary, cites no complexity-science
  work among its 38 references (Crossref): its lineage is Kelso, Beer, van Geert, Fogel, Lewis and
  Amari's neural fields. *The Origins of Order* is cited for self-organisation, which the map
  already carries from Self-Organisation Theory (152, strength 8).
- **Type by the tests:** Application at most (Kauffman's self-organisation used as it is).
- **Strength.** Measured 4.6 (founding window 1987–97: 4 of 106, 3.8 %); over DSA's dated life
  (1987–2010) 5.1 (26 of 669). Reliable by the brief's tests, but single-work and thematically
  redundant with 152. N 3; blend ≈ **4**.
- **Recommendation: do not add.** The founding window rests on four works and one book, with no
  act of influence behind it.

The direction rule (`judgements/BRIEF.md`) reverses an influence only where the reverse is
measured at least 2 points larger, above 5, and the narrative agrees. No case meets all three.
Two facts recur below. First, the reverse is mostly measured in 2010–24, and for many pairs that
window lies after the end year the map gives the new target (Complexity Science, CAS, DSA and
Systems Thinking end in 2010, System Dynamics in 2005, Second-order Cybernetics in 1985), so it
records later citation, not an influence the map could date inside the target's life. Second, a
reverse added beside the forward influence makes the pair run both ways, which the method page
rules out (“no pair runs both ways”) as it rules out cycles; Wolfgang's ruling of 2026-10-15
names cycles, and whether it extends to two-way pairs is his call (Open, below).

### B1. 8 Complexity Science → Network Science (forward 5.3, reverse 5.7) – keep

- **Forward, documented:** Watts at SFI as a postdoc 1998–99 and *Small Worlds* (1999) in the
  Princeton Studies in Complexity; Newman at SFI until 2002 (record). Forward reach is real at
  network science's founding: 102 of 2 738 works (3.7 %) in 1998–2007.
- **Reverse:** 238 of 5 224 complexity-science works cite the network canon in 2010–24, none of
  134 in 1972–93; onset 2002. It is network science taken up inside complexity science, largely
  after complexity science's end year (2010). No dated act of the reverse was identified.
- **Recommendation: keep; do not add the reverse.** Complexity Science is also at six sources, so a
  Network Science → Complexity Science influence would need one of them to give way (A2).

### B2. 57 Second-order Cybernetics → Autopoiesis & Enactivism (forward 4.6, reverse 7.3) – keep; the reverse is documented

- **Forward, documented:** Maturana taught von Foerster's heuristics course at the BCL with him and
  Herbert Brün in 1968–69, and *Biology of Cognition* appeared as BCL Report 9.0 in 1970 (record,
  citing *Kybernetes* 40(7/8), 2011); Varela's calculus of self-reference extends Spencer-Brown.
- **Reverse, documented at the source:** von Foerster's “Notes on an Epistemology for Living
  Things” (1972; in the second-order cybernetics canon) cites Maturana's *Biology of Cognition*
  (BCL Report 9.0, 1970), his “Neurophysiology of Cognition” (1970) and Maturana & Varela,
  *Autopoiesis* (Santiago, 1972) – checked in the reference list of its reprint in *Understanding
  Understanding* (Springer 2003, doi:10.1007/0-387-21722-3_10, via Crossref). Measured, with
  *Autopoiesis and Cognition* and Varela, Maturana & Uribe 1974 in the autopoiesis canon only: 15 of
  112 second-order-cybernetics works in 1968–94 cite the autopoiesis canon (13.4 %), and 86 of 926 in
  2010–24 (after second-order cybernetics' end in 1985).
- **Reading:** the two were made together in one laboratory: Maturana's biology of cognition gave
  second-order cybernetics its observer, and the BCL gave autopoiesis its setting. The forward
  edge dates the setting (1968), the reverse the uptake of the theory (1972).
- **Recommendation: keep 57 as it is.** If two-way pairs are allowed, **Autopoiesis &
  Enactivism → Second-order Cybernetics** is the best-documented reverse in this list: 1972, von
  Foerster, “Notes on an Epistemology for Living Things”; type **Foundation** (second-order
  cybernetics builds its epistemology of the observer on Maturana's biology and reworks it);
  strength **5** (N 6 – a founding act, though second-order cybernetics has other roots in
  Spencer-Brown, Pask and Mead's 1968 “Cybernetics of cybernetics”; M partly reliable, before 1980,
  13.4 % in 1968–94; ¾·6 + ¼·7.3 ≈ 6.3, set to 5 because a pair both ways should
  not let the later reverse outweigh the forward edge, at 6). Confidence medium.

### B3. 154 Dynamic Systems Approach → Autopoiesis & Enactivism (forward 4.4, reverse 6.3) – keep

- **Forward, documented:** Thompson 2007, *Mind in Life*, builds embodied dynamicism on Thelen &
  Smith 1994, Kelso 1995 and Port & van Gelder 1995 (record).
- **Reverse:** 3 of 106 DSA works in 1987–97 cite the autopoiesis canon; 98 of 1 557 in 2010–24,
  after DSA's end year (2010). The DSA query requires one of a list of words beside “dynamic
  systems approach”, and “embodied” and “enactive” are on it (`biblio/queries.json`), so the
  2010–24 reverse partly measures enactive work matched by its own vocabulary. Smith & Thelen 2003,
  “Development as a dynamic system” (*Trends Cogn. Sci.* 7:343–348), the programme's summary,
  cites no enactivist work among its 38 references (Crossref). Whether Thelen & Smith 1994 cite
  *The Embodied Mind* could not be checked (its bibliography is pp. 343–361 of the MIT Press
  edition; OpenAlex holds no reference list).
- **Recommendation: keep; do not add the reverse** unless the 1994 bibliography shows an act. It
  would also close the two-cycle with 154.

### B4. 116 Ecological Anthropology → More-than-Human Anthropology (critique; forward 2.7, reverse 5.0) – keep

- **Forward, documented:** Ingold 1992 sets relational ecology against Rappaport's split between
  cognized and operational models (in Croll & Parkin (eds), *Bush Base: Forest Farm*); Biersack
  1999 (*Am. Anthropol.* 101:5) on the new ecologies (record).
- **Reverse:** 21 of 543 works matched by the ecological-anthropology query in 2010–24 cite the
  more-than-human canon (none in 1963–80): the old query catches today's environmental anthropology
  citing Ingold and Descola. Undrawable: the source would begin (2000) after the target ended
  (1985).
- **Recommendation: keep.** A critique, measured citation says nothing of its sign.

### B5. 112 Gaia Theory → Actor-Network Theory (forward 1.0, reverse 3.5) – keep

- **Forward, documented:** Latour's “Waiting for Gaia” lecture (French Institute, London, November
  2011), the Gifford Lectures *Facing Gaia* (2013; book 2017), and Lenton & Latour 2018 (record).
- **Reverse:** 10 of 840 Gaia works in 2010–24 cite the ANT canon (onset 2015), against 2 of 6 550
  ANT works citing Gaia's. Documented act: Lenton & Latour 2018, “Gaia 2.0”, *Science*
  361:1066–1068 (Crossref; it cites *Facing Gaia*), in which a Gaia scientist reworks Gaia with
  Latour; the map lists both Lenton and Latour among Gaia's people.
- **Reading:** the traffic is a meeting, both ways, through the same works. By measure the reverse
  is the larger, 2.5 points, but below 5, so the rule keeps the forward edge.
- **Recommendation: keep 112 at 4.** If two-way pairs are allowed, ANT → Gaia (2018, Lenton &
  Latour, “Gaia 2.0”, Foundation, strength 4) has a dated mechanism but is minor; it would belong
  in the network view only.

### B6. 136 Complex Adaptive Systems → Complexity Sociology (forward 3.6, reverse 4.1) – keep

- **Forward, documented:** Urry 2005 and Walby 2007 cite Holland and Kauffman (record).
- **Reverse:** 110 of 7 803 CAS works in 2010–24 (after CAS's end year) cite the complexity-sociology
  canon; none of 137 in 1986–95. Both values below 5; the target corpus has about 100 works.
- **Recommendation: keep; no reverse.**

### B7. 25 Bayesian Brain → Predictive Processing (forward 7.5, reverse 7.8) – keep; the reverse is documented and large

- **Forward, documented:** Rao & Ballard 1999 derive predictive coding from a hierarchical
  generative model and cite the Helmholtz machine; Clark 2013 frames predictive processing inside
  the Bayesian brain (part-2).
- **Reverse:** 180 of 1 293 Bayesian-brain works in 2010–24 cite the predictive-processing canon
  (13.9 %), none of 117 in 1995–2004 (onset 2008). Bayesian Brain runs to 2025, so the reverse
  falls inside its life. A dated act: Lee & Mumford 2003, “Hierarchical Bayesian inference in the
  visual cortex”, *J. Opt. Soc. Am. A* 20(7):1434, whose 50 references include Rao 1997 and
  Mumford 1991 and 1992 (Crossref; the paper itself not read).
- **Reading:** the two literatures interleave; neither direction is the larger by the rule.
- **Recommendation: keep 25.** If two-way pairs are allowed, **Predictive Processing → Bayesian
  Brain** is the strongest reverse by measure: 2003, Lee & Mumford (to be read at the source
  before adding), type Foundation (predictive coding reworked as the cortical implementation of
  hierarchical inference) or Application, strength **6** (N 5, M 7.8 reliable by the brief's
  tests; blend 6.4). It would give Bayesian Brain a second source beside Connectionism (93).
  Confidence low until Lee & Mumford is read.

### B8. 4 System Dynamics → Systems Thinking (forward 5.7, reverse 6.1) – keep; the documented reverse is a critique

- **Forward, documented:** *The Fifth Discipline* and *Thinking in Systems* carry system dynamics into
  systems thinking (part-1). Richmond 1993, “Systems thinking: critical thinking skills for the 1990s
  and beyond”, *System Dynamics Review* 9(2):113–133, calls system dynamics one of systems thinking's
  subsets (abstract, via Crossref) – an umbrella taking the source in, the forward direction.
- **Reverse:** 709 of 13 486 system-dynamics works in 2010–24 (after its end year, 2005), none in
  1956–79. Documented act: Forrester 1994, “System dynamics, systems thinking, and soft OR”,
  *System Dynamics Review* 10(2–3):245–256, in an issue with Ackoff's “Systems thinking and thinking
  systems” and Checkland & Haynes on soft systems methodology. Forrester's abstract says systems
  thinking and soft OR usually lack the discipline of explicit model creation and simulation, and
  should nevertheless contribute useful insights to system dynamics (paraphrased; Crossref).
- **Type of the reverse:** Critique first – system dynamics defining itself against systems
  thinking's want of models – which Wolfgang's ruling excludes from cycle-closing additions.
- **Recommendation: keep; do not add the reverse.**

### B9. 106 Resilience Thinking → Planetary Boundaries (forward 6.3, reverse 6.4) – keep

- **Forward, documented:** Rockström et al. 2009 drawn at the Stockholm Resilience Centre with
  Folke, Walker and Scheffer as co-authors (part-2).
- **Reverse:** 357 of 5 522 resilience works in 2010–24 cite the boundaries canon. Documented: Folke
  et al. 2011, “Reconnecting to the Biosphere”, *Ambio* 40(7):719, cites Rockström et al. 2009
  (Crossref), and Folke, Biggs, Norström, Reyers & Rockström 2016, “Social-ecological resilience and
  biosphere-based sustainability science”, *Ecol. Soc.* 21(3):41, uses the boundaries as context for
  a resilience lens built on general resilience, adaptability and transformability (read at the
  publisher's page), not as its foundation.
- **Recommendation: keep; do not add the reverse.** One centre's literature citing itself; the
  reverse would be a strength-5 Application at most.

### B10. The rest – keep, no reverse

| id | influence | fwd | rev | why |
|---|---|---|---|---|
| 6 | Complexity Science → CAS | 6.1 | 6.2 | equal; one institution's literatures entangled; Complexity Science at six sources |
| 7 | CAS → Agent-Based Modelling | 4.8 | 5.4 | reverse 297 of 7 803 CAS works in 2010–24, after CAS's end; 1 of 137 at its founding |
| 58 | Autopoiesis → Social Systems Theory | 5.0 | 5.4 | under the rule; *Autopoiesis and Cognition* in two canons (blind spot 4), re-measurement pending |
| 3 | General Systems Theory → Systems Thinking | 4.8 | 5.0 | reverse in 2010–24, after GST's end (1988) |
| 44 | Phase Transitions → Complexity Science | 2.6 | 3.8 | both below 5; transmitting work in the target's canon |
| 43 | Phase Transitions → Network Science | 2.8 | 4.2 | both below 5; percolation missing from the source canon |
| 56 | SOC → Complexity Science | 4.7 | 4.8 | equal; target at six sources |
| 1 | General Systems Theory → Social Systems Theory | 3.4 | 4.0 | both inside or near the background |
| 161 | Cellular Automata → CAS | 3.1 | 3.5 | both inside the background |
| 150 | Agent-Based Modelling → Commons | 3.2 | 3.8 | both inside the background |
| 65 | Catastrophe Theory → Resilience Thinking | 2.4 | 3.4 | both inside the background |
| 89 | Systems Ecology → Resilience Thinking | 3.3 | 4.3 | both below 5; reverse after Systems Ecology's end (1990) |
| 113 | Symbiogenesis → More-than-Human Anthropology | 2.1 | 3.2 | both inside the background |
| 132 | General & Critical Complexity → Complexity Sociology | 1.0 | 3.0 | 100-work target corpus |
| 85 | OR → Systems Thinking | 1.6 | 3.9 | critique |
| 86 | OR → System Dynamics | 1.1 | 2.9 | critique |
| 118 | ABM → Actor-Network Theory | 1.0 | 1.6 | critique |
| 120 | Autopoiesis → More-than-Human Anthropology | 2.7 | 3.5 | critique |
| 131 | Complexity Science → General & Critical Complexity | 3.7 | 4.2 | critique |
| 119 | Cybernetics → More-than-Human Anthropology | 1.8 | 2.0 | both inside the background; source canon lacks Bateson's *Steps* |

## Open for Wolfgang

1. Does the cycle ruling extend to pairs that run both ways (a two-cycle)? If yes, the three
   documented reverses above are ready to judge, and the record's undrawable reverses of 151, 82,
   27, 102 and 144 (`docs/data-review.md`, section 5, Not drawn) come into scope too.
2. If any influence is added under the ruling, the schema's DAG check (`src/lib/model.ts`), the
   layout's ordering and the method page's rule (`src/pages/method.astro`) change together.
3. Possibly missing influences that close no cycle, seen here but not researched: CAS → Commons
   (Ostrom's social-ecological work), Gaia → More-than-Human Anthropology (Haraway's and
   Stengers's Gaia).
4. One check would settle 154's reverse: whether Thelen & Smith 1994 (MIT Press, bibliography pp.
   343–361) cite *The Embodied Mind*.
