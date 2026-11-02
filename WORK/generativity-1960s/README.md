# The 1960s generativity trough: mostly real in what is measured, partly an artefact of how it is read

**Status: research note, 2026-11-02, with follow-ups (section 6); nothing in `src/` or the data is changed.
Wolfgang declined the canon additions (6.2) and the thin-data marking (5.1) on 2026-11-02; both stand here as
proposals not taken.** The pale 1960s in the river is a real feature of the measurement and robust to every
pipeline setting tested: no correction (abstract drift, per-million normalisation, the top-decile bar and its early
lean) produces it, and none removes it. The six 1958–65 works the histories read here name and the canon lacks
would lift the trough from 0.243 to 0.285–0.297 and move no rule year. OpenAlex holds Russian-language work at about
a tenth of its share in the abstracting services of the day, evenly across 1958–75, so the gap lowers the level,
not the decade's shape; the Soviet cybernetics boom shows in Cybernetics' matches only as 1–6 Russian works a year
(6.4), and even Cybernetics at its peak throughout 1960–65 would lift the trough by 0.06 at most. It is a trough
*within* the
programmes founded before 1955, between their founding works (1948–57) and a second wave (1966–75), and it is
in generativity alone: their uptake rises steadily through the decade. Three things make it look starker than
the decade was, and those are artefacts of the reading rather than of the data:

1. **G in the 1960s is mostly the canon's own years.** Seven of the nine programmes active in 1958–65 have
   fewer than 0.3 core top-decile works a year, under the end rule's own thin floor (1.05); their G there is
   the canon kernel alone (canon part 0.70–1.00 of G for five of them).
2. **The canon's 1960s works are mostly filed elsewhere.** Of 21 canon works dated 1958–65, six count in a
   programme's G; ten are ancestors of programmes that start later (Simon 1962, Lorenz 1963, Erdős and Rényi
   1960, Holland 1962, Price 1965 …) and five are in Operations Research's canon, a discipline the river does
   not measure.
3. **The shade is each programme's generativity over its own peak, raised to the power 1.5.** Every programme
   active in the 1960s peaks before (its founding pulse) or after (the 1970s); none at 60 % of its peak in
   1958–65 says that, not that the decade was barren.

Verdict: **mixed** – a real between-waves trough in the programmes drawn, made to read as a decade-wide lack by
thin data, the seed rule, the programme/discipline split and the shade's normalisation. The follow-ups leave it
standing.

## 1. The dip

Source: `src/data/importance.json` (`genRel`, `G`, `I`), `src/data/paradigms.json`; `characterise.py`,
`decompose.py`. “Active” is start ≤ year ≤ end, the record's years.

| year | programmes active | mean genRel | of which the top-decile part | of which the canon part | mean I over own max |
|---|---|---|---|---|---|
| 1955 | 5 | 0.476 | 0.146 | 0.330 | 0.273 |
| 1961 | 8 | 0.227 | 0.078 | 0.149 | 0.223 |
| 1964 | 9 | 0.248 | 0.120 | 0.127 | 0.272 |
| 1970 | 14 | 0.507 | 0.184 | 0.323 | 0.399 |

![Mean genRel of the active programmes, as measured and from each part alone](genrel.png)

**Within programmes, not composition.** The five programmes active in 1955 (Phase Transitions, Cybernetics,
General Systems Theory, Social Systems Theory, Systems Ecology) fall from a mean genRel of 0.476 (1955) to 0.249
(1963) and rise to 0.596 (1970). The newcomers of 1956–63 (System Dynamics, Cellular Automata, Commons, Ecological
Anthropology) start low, as every newcomer does, and add only 0.03–0.07 to the dip in 1960–62. The same cohort's
uptake over its own maximum rises without a break: 0.27 (1955), 0.35 (1961), 0.44 (1964), 0.69 (1970). Only Social
Systems Theory's uptake dips too (0.73 in 1956 to 0.53 in 1962).

Per programme (G over its own maximum; peak year of G):

| programme | start | 1953 | 1956 | 1959 | 1962 | 1965 | 1968 | 1971 | G peak |
|---|---|---|---|---|---|---|---|---|---|
| Phase Transitions | 1937 | 0.18 | 0.11 | 0.10 | 0.13 | 0.19 | 0.31 | 0.54 | 1980 |
| Cybernetics | 1943 | 0.73 | 0.52 | 0.48 | 0.46 | 0.49 | 0.50 | 0.53 | 1950 |
| General Systems Theory | 1949 | 0.63 | 0.44 | 0.28 | 0.13 | 0.18 | 0.43 | 0.75 | 1975 |
| Social Systems Theory | 1951 | 0.63 | 0.60 | 0.37 | 0.18 | 0.21 | 0.41 | 0.48 | 1994 |
| Systems Ecology | 1953 | 0.30 | 0.63 | 0.61 | 0.39 | 0.32 | 0.58 | 0.98 | 1972 |

Cybernetics plateaus rather than dips; General Systems Theory, Social Systems Theory and Systems Ecology show a
clear U; Phase Transitions a shallow one in 1956–61.

**The canon drives the U.** Taken alone, the canon years' part of G dips to 0.43 of its flanks (mean of 1955 and
1970); the top-decile part falls from 1948 to a minimum in 1961 and then rises steadily, a long trough rather than
a U (figure above).

## 2. What G is made of in 1958–65

`thin.py`: core top-decile works a year (flagged count with the canon's own works out, times the core share),
and the canon part's share of G, over each programme's active years in 1958–65.

| programme | core top-decile works a year | canon part of G |
|---|---|---|
| Phase Transitions | 1.93 | 0.05 |
| Cybernetics | 0.82 | 0.33 |
| General Systems Theory | 0.02 | 0.70 |
| Social Systems Theory | 0.18 | 0.37 |
| Systems Ecology | 0.00 | 0.95 |
| System Dynamics | 0.00 | 1.00 |
| Cellular Automata | 0.07 | 0.46 |
| Commons & Polycentric Governance | 0.00 | 1.00 |
| Ecological Anthropology | 0.21 | 0.71 |

Only Phase Transitions clears `ends.THIN` (1.05). Across all programmes, the flagged top-decile matches over the
whole to1979 era number 105 for General Systems Theory, 77 for Social Systems Theory, 18 for Systems Ecology and 9
for System Dynamics (`biblio/noise.json`). For most programmes, the measurement cannot resolve the 1960s from the
top-decile literature; what the shade shows there is when the histories date the canon.

## 3. The artefact hypotheses, each measured

Every counterfactual reruns `composite.py` in memory with file writes disabled (`inputs.py`, which first checks
that the in-memory index equals the committed `index.json`; `variants.py` checks that the base variant reproduces
the committed G exactly). “Dip” is the mean genRel of 1960–65 over the mean of 1955 and 1970; as measured it is
0.50.

| hypothesis | test | 1960–65 mean genRel | dip | reading |
|---|---|---|---|---|
| – | as measured | 0.243 | 0.50 | |
| abstract-drift factor (1.4–2.3 in 1950–70) | factor set to 1 | 0.241 | 0.49 | no effect |
| per-million normalisation against a fast-growing literature | home fields held at their 1975 size (counts) | 0.187 | 0.48 | no effect on the shape |
| the top-decile bar before 1990 (step 1, lean 0.917) | enters only through era-flat shares (below) | – | – | cannot shape a decade |
| one flat to1979 core share, held before 1968 | Cybernetics' sample split at 1966: 0.214 (14 works) before, 0.062 (32) after | 0.300 | 0.57 | real for Cybernetics alone |
| the canon fades too fast (σ 3 years) | σ 6 years | 0.303 | 0.63 | softens, does not remove |
| one missing canon work could carry it | one more canon work in 1962 for each of the five 1955 programmes | 0.300 | 0.61 | not fragile to a single work |
| the seed rule keeps 1960s works out | canon ancestors of the ten years before a start counted | 0.252 | 0.51 | no effect on the active set |
| all three softeners together | σ 6, Cybernetics split, one more canon work each | 0.387 | 0.76 | still a trough |

Further measurements:

- **The bar** (`bars.py`, `biblio/top_bar.json`). A work's pass weight enters T only through each era's
  `t_core_bar` and `top_pass`, which are flat before the era's midpoint (1968), so the bar sets the 1960s' level
  together with the 1970s' and cannot carve a decade out. It does lean low there: the judged works of 1958–66 pass
  at 0.333 (60 works) against 0.483 in 1950–57 and 0.465 in 1967–75; within 1958–66, works on estimated bars pass at
  0.262 (42) and works on measured subfield bars at 0.500 (18), a gap absent in 1967–75 (0.477 and 0.456). The gap
  is the works' fields, not the lean correction (section 6.1).
- **OpenAlex's own flag.** Of the programmes' matched works, 0.146 are flagged top-decile in 1958–65, against
  0.198 in 1949–57 and 0.224 in 1966–75 (`aggregate.py`). With 3–26 flagged works a year, this is the top-decile
  part's dip, in counts too small to separate from noise.
- **Reference-list coverage** (`bars.py`). Articles carrying a reference list in OpenAlex are 0.19 of all
  articles in 1960 and 0.24 in 1965, against 0.31–0.35 from 1975. The top-decile flag and the bar compare works of
  the same year and subfield, so uniform under-coverage cancels; a citation deficit specific to the systems
  literature (cited by books and the uncovered 1960s–70s literature rather than by indexed articles) would not, and
  is not measured.
- **Canon density** (`canon_density.py`). Own-year canon works per active programme-year: 0.463 in 1949–57, 0.097
  in 1958–65, 0.443 in 1966–75. Against either flank's rate, six works where 27–29 are expected (Poisson
  P ≤ 1 × 10⁻⁶). Counting ancestors and the discipline's canon, 1958–65 has 21 canon works, 2.6 a year, against 27
  (3.0 a year) in 1949–57: the decade is not empty in the canon, its works are filed elsewhere.

  ![Canon works by year, by where the measurement puts them](canon.png)

- **Non-English work.** The language audit (`../importance/languages/README.md`) measured each school over a
  programme's whole literature, not by decade: Russian holds 1.5 % of Cybernetics' matches and stays below the
  tenth that would call for its own terms. OpenAlex holds Russian-language work at about a tenth of its share in
  the abstracting services of the day, evenly across 1958–75 (section 6.3): the gap lowers the 1960s and the
  1970s alike, though the Soviet cybernetics movement, which grew through exactly the trough years (section 4), is
  one programme's literature it hides more in the 1960s than after.
- **The shade itself** (`variants.py`; `src/lib/river/render.ts`, `satOf`). The mean shade of the active bands,
  0.15 + 0.85 · genRel^1.5, is 0.445 in 1955, 0.248 in 1962 and 0.484 in 1970; with the exponent 1 it would be
  0.555, 0.338 and 0.581. The exponent deepens the trough's look (ratio to 1970 0.51 against 0.58) without
  creating it.

## 4. Why the programmes rest between waves: what the histories say

Paraphrased from the pages read on 2026-11-02; each is a tertiary or review source and points to its own
literature.

- **Cybernetics dispersed in the United States.** Wikipedia's *Cybernetics* describes the 1960s and 1970s as a
  fragmentation in which its technical strands became fields of their own; artificial intelligence, founded at
  Dartmouth in 1956, competed with it for resources and took the lead in funding and prominence, and computer
  science emerged as a separate discipline (https://en.wikipedia.org/wiki/Cybernetics). The British Society for
  Literature and Science's notice of Ronald Kline's *The Cybernetics Moment* (2015) frames the period from the late
  1940s to the 1970s as the field's rise, fall and reinvention, the reinvention a turn to the observer and to open
  systems that resonated with the ecological counterculture of the 1970s
  (https://www.bsls.ac.uk/2017/06/ronald-r-kline-the-cybernetics-moment-or-why-we-call-our-age-the-information-age/).
  This matches the measurement: a plateau, not a peak, through the 1960s, and Second-order Cybernetics rising from
  1968. Heylighen and Joslyn's encyclopedia article, already a source of Cybernetics' canon, puts the field's
  failure to become an established discipline, shared with the systems sciences including general systems theory,
  down to “the difficulty of maintaining the coherence of a broad, interdisciplinary field in the wake of the rapid
  growth of its more specialized and application-oriented "spin-off" disciplines, such as computer science,
  artificial intelligence, neural networks, and control engineering, which tended to sap away enthusiasm, funding
  and practitioners from the more theoretical mother field” (F. Heylighen and C. Joslyn, ‘Cybernetics and
  Second-Order Cybernetics’, in R. A. Meyers (ed.), *Encyclopedia of Physical Science & Technology*, 3rd ed., 2001;
  https://pespmc1.vub.ac.be/Papers/Cybernetics-EPST.pdf, read in its extracted text). They add that the
  second-order school's leaders of the 1970s, von Foerster, Pask and Maturana, had worked on first-order
  cybernetics in the 1950s and 1960s.
- **Funding then narrowed.** The Mansfield Amendment of 1969 barred military funding of research without a direct
  relation to a military function, and that of 1973 confined ARPA's research money to projects with direct
  military application, cutting many university computing projects
  (https://en.wikipedia.org/wiki/Mansfield_Amendment). Heinz von Foerster's Biological Computer Laboratory at
  Illinois, founded in 1958 and funded mainly by Air Force and Navy grants, closed in 1974 for lack of funds once
  military funding was restricted to militarily useful results
  (https://en.wikipedia.org/wiki/Biological_Computer_Laboratory). This bears on the end of the second wave, not on
  the trough.
- **Soviet cybernetics boomed in the trough years.** 1958 was its watershed year (the Russian translation of
  Wiener's *Cybernetics*, the founding of *Problems of Cybernetics*); the Academy's Council on Cybernetics, formed
  in 1959 under Aksel Berg, grew from 170 projects and 29 institutions in 1962 to 500 projects and 150
  institutions in 1967, before the movement lost its challenge to orthodoxy by the early 1970s
  (https://en.wikipedia.org/wiki/Cybernetics_in_the_Soviet_Union, citing Gerovitch). The measurement, built on
  OpenAlex and English-language histories, sees almost none of it.
- **General systems consolidated institutionally.** The Society for General Systems Research, conceived in 1954 by
  Bertalanffy, Gerard, Boulding and Rapoport, published a yearbook each year and set up local chapters in several
  US cities in the 1960s (https://en.wikipedia.org/wiki/International_Society_for_the_Systems_Sciences): a decade of
  building rather than founding texts, which the canon (1949–56, then Bertalanffy 1968) reflects.
- **Structural functionalism declined.** Parsons' approach peaked in the 1940s and 1950s and was in rapid decline
  by the 1960s, criticised for failing to account for social change and for its weight on consensus
  (https://en.wikipedia.org/wiki/Structural_functionalism). Social Systems Theory's second rise is Luhmann's, mostly
  in German and from the 1980s.
- **Systems ecology waited for big money and computers.** The International Biological Programme (1964–74, planned
  from 1962) brought big-science methods and a marked increase in funding to ecosystem ecology
  (https://en.wikipedia.org/wiki/International_Biological_Programme); the systems-analysis and simulation volumes
  that define the field's second wave date from 1966 (Van Dyne, Ferguson) and 1971–76 (Patten)
  (https://en.wikipedia.org/wiki/Systems_ecology, bibliography). Systems Ecology's G rises from 1966 and peaks
  in 1972.
- **Critical phenomena turned in 1966–71.** Kadanoff's block-spin scaling (1966) and Wilson's renormalisation
  group for critical phenomena (1971) mark the field's take-off (https://en.wikipedia.org/wiki/Renormalization_group);
  Phase Transitions' G starts rising in the early 1960s and climbs steeply from 1968.
- **The decade's best-known complexity works were recognised later.** Lorenz's 1963 paper founded chaos theory, but
  its insights resonated widely only from the 1970s and 1980s (https://en.wikipedia.org/wiki/Edward_Norton_Lorenz).
  The dataset dates chaos theory's start to 1975, so the paper is an ancestor; so are Simon's “The Architecture of
  Complexity” (1962), Holland's adaptive systems outline (1962) and Erdős and Rényi's random graphs (1960).

Read together: the 1960s were the decade in which the first wave's programmes institutionalised, dispersed into
disciplines (AI, computer science, control, operations research and systems analysis) or moved to the Soviet
Union, while the works that seeded the second wave were written but not yet taken up as programmes. A per-programme
measure dated by the programmes' own canons and starts records that as a trough.

## 5. Proposed changes, by what they would cost

None is needed for correctness; each changes what the river says about the decade.

1. **Mark thin years in the shade** (render only; **not taken**, Wolfgang, 2026-11-02). Where a programme's core top-decile works fall below the thin
   floor (1.05 a year), draw the shade differently (a hatch, or the halo reading's neutral) and say on the method
   page that pale there means “not measurable from the literature”, not “not generative”. No re-measurement and no
   re-solve; `src/lib/river/render.ts`, the readings' size budget, `pnpm verify` and the method page's screenshots.
   It would cover most of the 1960s, and the earliest years of most programmes.
2. **Shade exponent 1 instead of 1.5** (render only; `RIVER.gamma`). Lifts the trough's mean shade from 0.248 to
   0.338 against 1970's 0.581. Cheap, but it flattens contrast everywhere, so it is a design decision, not a fix.
3. **Split the to1979 era's core share where the sample allows** (re-measurement). Cybernetics' sample supports
   it (14 judged works up to 1966, 32 after; 0.214 against 0.062); the others have 0–11 works before 1967 and would
   need new judged samples (`biblio/scripts/noise.py`, a few credits each). Cybernetics' alone lifts 1960–65 from
   0.243 to 0.300. Cost: the samples, `top_bar.py`, `composite.py`, `ends.py`, `dates.py`, `pnpm river-index`, the
   re-solve (~5 CPU-minutes), and Cybernetics' dates re-read (its G peak and plateau move).
4. **Add the canon works of 1958–65 the histories name** (re-measurement; the proposal is section 6.2; **not
   taken**, Wolfgang, 2026-11-02). Six
   works, four of them with a clear sourced role, lift the trough to 0.285–0.297 and move no rule year. Cost: the
   canon procedure of `../importance/composite/README.md` (“The canon”, `canon_top.py` 10 credits a programme), then
   the composite, ends, dates, river-index and the re-solve.
5. **A longer canon fade** (re-pin). σ 6 years lifts the trough to 0.303 and moves every programme's dates; only
   worth it if there is an independent reason to think a canon work stays generative longer than about six years.
   Re-pin decision, every programme's dates re-read.
6. **Say where the 1960s went** (method page and panel text only). The ancestors are already drawn as marks; a
   sentence that 1960s founding work sits in disciplines and in later programmes' ancestors would let readers read
   the trough correctly. No data change.

The combination of 3, 5 and one more canon work per programme leaves a trough of 0.387 (dip 0.76): no defensible
pipeline change removes it.

## 6. Follow-ups (2026-11-02)

### 6.1 The early lean correction is not too small

`lean.py`, from the cached bars alone. Step 1 (the field's bar times the subfield's ratio) is checked wherever a
subfield-year before 1990 has its own bar too, by year rather than pooled; the factor is the estimate over the
measured bar, work-weighted as `top_bar.py`'s validation weighs it (pooled it reproduces the compiled 0.917).

| year | subfield-years | works reading them | estimate / measured, work-weighted | unweighted |
|---|---|---|---|---|
| 1950 | 18 | 2 | 0.707 | 1.046 |
| 1955 | 31 | 9 | 0.966 | 1.008 |
| 1960 | 49 | 14 | 1.015 | 1.015 |
| 1965 | 69 | 35 | 0.858 | 0.995 |
| 1970 | 100 | 117 | 0.892 | 0.994 |
| 1975 | 108 | 268 | 0.918 | 1.000 |
| 1980 | 120 | 307 | 0.873 | 1.002 |
| 1985 | 131 | 266 | 0.939 | 0.996 |

- **Where it can be checked, step 1 does not lean further before 1965**: 0.97 in 1955 and 1.02 in 1960 against the
  0.917 applied, so a lean by year would raise those bars slightly, not lower them. (The check covers the thick
  subfields only, mostly physics, sociology and the life sciences by the top-decile record; the thin ones are why step 1 exists.)
- **A lean by year moves nothing.** Re-leaning every step-1 bar by its year's factor (the 4 245 judged works read
  in English on articles' bars; the rebuild reproduces every committed share when the passes are unchanged), the
  1958–66 works' mean pass stays 0.262 and 0.500, two era shares elsewhere move, and the composite, ends and dates
  rerun in memory give the same 1960–65 genRel (0.243) and no rule year changes.
- **To close the gap the 1958–66 estimated bars would need multiplying by 0.29**, a correction 3.4 times the one
  applied and far outside step 1's early error (median 13 %, 90th percentile 49 %). The gap is the works' fields:
  the 42 on estimated bars are in arts and humanities (10), business and management (8), the social sciences (5)
  and medicine (4); the 18 on measured bars in medicine, physics and engineering. Their median work has a quarter
  of its bar's citations, and 71 % fewer than half: they fail by far, whatever the lean.

### 6.2 Canon audit, 1958–65: a proposal

`canon_audit.py`. The canon's rule as written (`../importance/operationalisation.md`, C): works that histories of
the field name as constitutive, each with its source. The five programmes' canons were read against their own
sources (`../importance/biblio/canon_research/group-1.json` to `group-3.json`, mostly the Wikipedia articles on the
field and its founders) and those sources' neighbours, looking for works of 1958–65 named with a role. Quoted
phrases are from the pages as read on 2026-11-02.

| programme | work | source and what it says | fit |
|---|---|---|---|
| Phase Transitions | B. Widom, “Equation of State in the Neighborhood of the Critical Point”, *J. Chem. Phys.* 43, 3898–3905 (1965) | https://en.wikipedia.org/wiki/Benjamin_Widom lists the paper; the 1998 Boltzmann Medal citation it quotes credits Widom with “clear and general formulation of scaling hypotheses for the equation of state” | good: the scaling hypothesis between Onsager and Kadanoff 1966 |
| Social Systems Theory | T. Parsons, “On the Concept of Political Power”, *Proc. Am. Philos. Soc.* (1963) and “On the Concept of Influence”, *Public Opinion Quarterly* (1963) | https://en.wikipedia.org/wiki/Talcott_Parsons: “The two articles represented Parsons's first published attempt to work out the idea of Generalized Symbolic Media” | good: the media Luhmann's theory builds on |
| Social Systems Theory | A. L. Kroeber and T. Parsons, “The Concept of Culture and the Social System” (October 1958; the title as the source gives it) | same page: the article separated the cultural from the social system and “became highly influential” | fair |
| Cybernetics | G. Pask, *An Approach to Cybernetics* (1961) | https://en.wikipedia.org/wiki/Gordon_Pask, giving Ranulph Glanville's view that the book argued cybernetics to be “the art of creating defensible metaphors” | weak: one commentator's reading, no claim to a founding role |
| Systems Ecology | R. Margalef, “On Certain Unifying Principles in Ecology”, *American Naturalist* (1963) | https://en.wikipedia.org/wiki/Ramon_Margalef calls it “Another groundbreaking article” | weak for this programme: the source ties it to Margalef's ecology, not to systems ecology |

Found and not proposed, the source naming no role: General Systems Theory's Mesarović (ed.), *Views on General
Systems Theory* (1964) and *Foundations for a General Systems Theory* (1964), only listed on
https://en.wikipedia.org/wiki/Mihajlo_D._Mesarovic; Bertalanffy's 1959 and 1962 books, only listed on his page;
Beer's *Cybernetics and Management* (1959), only in https://en.wikipedia.org/wiki/Stafford_Beer's bibliography;
Luhmann's *Funktionen und Folgen formaler Organisation* (1964), only listed on
https://en.wikipedia.org/wiki/Niklas_Luhmann; McCulloch's *Embodiments of Mind* (1965), cited without a role in
https://en.wikipedia.org/wiki/Cybernetics. Heylighen and Joslyn's review names no work of 1958–65. *Critical
phenomena*, *Phase transition*, *Widom scaling*, *General systems theory* and *Systems theory* name none in the
text read. General Systems Theory, whose trough is the deepest, has no sourced candidate.

What adding them would do, in memory (the composite, ends and dates with `canon.json` overridden; nothing
written). Whether each is one of its programme's flagged top-decile matches is unknown without `canon_top.py`, so
two readings bound it: *canon only* (the flagged counts unchanged) and *counted once* (each also taken out of its
year's flagged count where that count allows, Pask 1961 out of Cybernetics' judged sample, where it is a passing
core work).

| reading | 1955 | 1960–65 | 1970 | dip |
|---|---|---|---|---|
| as measured | 0.476 | 0.243 | 0.507 | 0.50 |
| all six, canon only | 0.480 | 0.297 | 0.513 | 0.60 |
| all six, counted once | 0.475 | 0.285 | 0.509 | 0.58 |
| Widom 1965 alone, counted once | 0.476 | 0.243 | 0.507 | 0.50 |
| Pask 1961 alone, counted once | 0.471 | 0.243 | 0.502 | 0.50 |
| Kroeber and Parsons 1958 alone | 0.481 | 0.254 | 0.507 | 0.51 |
| Parsons 1963, either article alone, counted once | 0.476 | 0.252 | 0.509 | 0.51 |
| Margalef 1963 alone | 0.475 | 0.256 | 0.509 | 0.52 |

**No rule year moves** in either reading, for any programme: Phase Transitions, Cybernetics, Social Systems
Theory and Systems Ecology keep their starts, peaks and ends; the measured ranges shift by a year at most (Social
Systems Theory's peak range 1984–1991 / 1997–2005 to 1983–1991 / 1997–2004, Systems Ecology's peak start range from
1967 to 1966) and Cybernetics' measured decline D by one year (1978 to 1977). Widom's and Pask's works, if they are
flagged matches, only move a work from the top-decile part to the canon part. The two Parsons articles and
Kroeber–Parsons carry most of the lift. **Proposal not taken** (Wolfgang declined it on 2026-11-02; the canon is
unchanged): Widom 1965 and the two Parsons articles of 1963 (clear sourced roles); Kroeber–Parsons 1958 if “highly
influential” suffices; Pask and Margalef not, on these sources. Adding any would be a re-measurement and a re-solve.

### 6.3 OpenAlex's coverage of 1960s Russian-language literature

One anonymous request (Wolfgang's approval of 2026-11-02): no key, no `mailto`, User-Agent
`https://maps-of-complexity.pages.dev/`, sent with curl.

- URL: `https://api.openalex.org/works?filter=language:ru,publication_year:1950-1985&group_by=publication_year`
  (`openalex/url.txt`); HTTP 200 (`openalex/status.txt`); headers in `openalex/headers.txt`, the response as
  received in `openalex/response.json` (517 315 works, 36 years; cost reported $0.0001). The response's notice
  invites an agent to request a key by posting the user's email; that was not done.
- `openalex_ru.py` divides by all OpenAlex works per year (`../importance/biblio/denominator.json`, the same
  `group_by`, fetched 2026-10-12):

| years | Russian-language works | all works | share |
|---|---|---|---|
| 1950–57 | 34 641 | 2 796 400 | 1.24 % |
| 1958–65 | 85 711 | 4 186 298 | 2.05 % |
| 1966–75 | 195 014 | 9 149 843 | 2.13 % |
| 1976–85 | 201 949 | 13 328 737 | 1.52 % |

  By year the share runs from 0.7 % (1950) to 2.0 % (1958), 2.4–2.5 % (1965–66) and 2.1 % (1972), then falls to
  1.3 % by 1983.
- **The benchmark.** I. L. Kosin, “The growing importance of Russian as a language of science”, *BioScience* 22(12),
  December 1972, as reprinted at https://www.antimoon.com/forum/t15496.htm (the original not read): of the items
  *Chemical Abstracts* indexed in January 1972, close to 70 % were in English and 20 % in Russian; of the 11 666
  papers *Biological Abstracts* reviewed that month, nearly 70 % English and 18–20 % Russian.
- **Reading.** OpenAlex's Russian share around 1972 (2.1 %) is about a tenth of the abstracting services' (18–20 %):
  roughly nine in ten Russian-language papers of the period are either missing or not labelled Russian. Two things
  soften that: the denominators differ (all OpenAlex works, every type, against the journals two services chose),
  and cover-to-cover translation journals carried much Soviet physics and mathematics in English, which OpenAlex
  counts as English. **For the trough, the share is flat**: 2.05 % in 1958–65 against 2.13 % in 1966–75, so the
  under-coverage lowers both decades alike and cannot carve the 1960s out. It can still hide a programme whose
  Russian literature peaked in the trough, Soviet cybernetics above all (6.4).

### 6.4 Soviet cybernetics in Cybernetics' matches

A second anonymous request (Wolfgang's approval of 2026-11-02), sent as the first: Cybernetics' query as the
pipeline runs it (`../importance/biblio/queries.json`, version 4, as `title_and_abstract.search`) restricted to
`language:ru` and grouped by year.

- URL in `openalex/url-cybernetics-ru.txt` (the query percent-encoded); HTTP 200
  (`openalex/status-cybernetics-ru.txt`); headers and the response as received beside it
  (`openalex/headers-cybernetics-ru.txt`, `openalex/response-cybernetics-ru.json`): 536 works over 58 years, the
  first in 1958. No key was requested.
- `openalex_cyb_ru.py` sets them against all of the query's matches by year (`../importance/biblio/series.json`,
  `P_all`, every language; the remainder, nearly all English, is the other column):

| years | Russian-language matches | other matches | Russian share |
|---|---|---|---|
| 1950–57 | 0 | 183 | 0 |
| 1958–67 | 34 | 672 | 4.8 % |
| 1968–79 | 34 | 1 392 | 2.4 % |
| 1980–91 | 12 | 1 551 | 0.8 % |
| 1992–2024 | 404 | 20 326 | 1.9 % |

  By year: 2, 2, 1, 1, 5, 6, 6, 5, 1, 5 in 1958–67, against 24–108 other matches a year.
- **The boom is visible, faintly.** Russian matches begin in 1958, the movement's watershed year, and their share
  is highest in 1958–67, twice that of 1968–79: the shape of the history in section 4. But they number 1–6 a year
  while the Academy's Council counted 500 projects and 150 institutions by 1967. The query's terms are English, so
  it finds Russian works only through English titles, abstracts or keywords; the language audit's probe found 936
  further Russian works (all years) under *кибернетика* and its forms, of which about a third use the word in
  cybernetics' sense (`../importance/languages/README.md`). With the tenfold under-coverage of 6.3 on top, Soviet
  cybernetics is mostly absent from the measurement.
- **What it means for the trough: little.** Cybernetics is the programme the gap hides, and it does not dip: its
  genRel holds at 0.46–0.49 through 1960–65. Even at its own peak throughout those years, the active programmes'
  mean would rise by 0.064 (to about 0.31), since it is one of 7–9 programmes then. The boom would turn Cybernetics'
  1960s plateau into a second hump, which might move its dates; the decade's trough lies in the other
  programmes.

## Open questions

1. **A systems-literature citation deficit.** Are the systems programmes' 1960s works cited mainly from books and
   unindexed literature, so that within-year percentiles understate them against their subfields? Would need the
   citing works' types for a sample of 1960s matches (OpenAlex; not run).
2. **Should disciplines' generativity be measured?** Operations Research's canon holds 12 works of 1949–65; the
   1950s–60s generative work of the dataset's disciplines (Information Theory, Operations Research, Control Theory,
   Game Theory, Dynamical Systems, Cognitive Science) is outside every index by design.
3. **General Systems Theory's 1960s.** Its trough is the deepest (0.13 of its peak in 1962) and no source read names
   a work of 1958–65 with a role; a history of the systems movement (Hammond's *The Science of Synthesis*, 2003, not
   read) might.

## Reproduce

From the repository root, each under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`:
`python3 -I WORK/generativity-1960s/characterise.py`, `decompose.py --per`, `inputs.py`, `thin.py`,
`aggregate.py` (writes `aggregate.json`), `variants.py` (writes `variants.json`), `era_split.py 1966`,
`bars.py`, `canon_density.py`, `lean.py` (writes `lean.json`), `canon_audit.py`, `openalex_ru.py`, `openalex_cyb_ru.py`, then
`figures.py` and `node WORK/generativity-1960s/shot.mjs <repo>/node_modules/@playwright/test` for the PNGs. The
scripts that run the composite (`inputs.py` and those importing it; `inputs.run` takes file overrides, and
`shares.py` rebuilds the judged samples' shares as `top_bar.py` does) take about 30 s a run and write nothing
outside this folder.
