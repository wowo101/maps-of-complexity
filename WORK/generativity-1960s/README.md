# The 1960s generativity trough: mostly real in what is measured, partly an artefact of how it is read

**Status: research note, 2026-11-02; nothing in `src/` or the data is changed.** The pale 1960s in the river is a
real feature of the measurement and robust to every pipeline setting tested: no correction (abstract drift,
per-million normalisation, the top-decile bar) produces it, and none removes it. It is a trough *within* the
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
thin data, the seed rule, the programme/discipline split and the shade's normalisation.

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
  0.262 (42) and works on measured subfield bars at 0.500 (18), a gap absent in 1967–75 (0.477 and 0.456). Step 1
  may still read the late-1950s and early-1960s bars high after the lean correction; it would lower the to1979
  era's level by a few per cent, uniformly.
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
  tenth that would call for its own terms. The Soviet cybernetics movement grew through exactly the trough years
  (section 4), so a 1960s Russian share could be far higher than the all-years share; OpenAlex's coverage of it
  is not measured here (open question 1).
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
  1968.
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

1. **Mark thin years in the shade** (render only). Where a programme's core top-decile works fall below the thin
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
4. **Audit the five programmes' canons for 1958–65** (re-measurement, only where a history names a work). The
   measured trough does not hinge on one work (one more each lifts 0.243 to 0.300), but the canon's 1958–65 gap
   (six own-year works, P ≤ 1 × 10⁻⁶ against either flank) is what drives it. Candidates to look for in the
   histories, not judged here: General Systems Theory's mathematical systems theory of the 1960s, Luhmann's
   organisational sociology of the mid-1960s for Social Systems Theory, management cybernetics for Cybernetics. Cost:
   the canon procedure of `../importance/composite/README.md` (“The canon”), then the composite, ends, dates,
   river-index and the re-solve.
5. **A longer canon fade** (re-pin). σ 6 years lifts the trough to 0.303 and moves every programme's dates; only
   worth it if there is an independent reason to think a canon work stays generative longer than about six years.
   Re-pin decision, every programme's dates re-read.
6. **Say where the 1960s went** (method page and panel text only). The ancestors are already drawn as marks; a
   sentence that 1960s founding work sits in disciplines and in later programmes' ancestors would let readers read
   the trough correctly. No data change.

The combination of 3, 4 and 5 leaves a trough of 0.387 (dip 0.76): no defensible pipeline change removes it.

## Open questions

1. **Soviet and other non-English 1960s literature.** Is OpenAlex's coverage of 1960s Russian cybernetics (e.g.
   *Problemy kibernetiki*, from 1958) measurable from cached data? Not from what is in `WORK/`: the language audit
   counts all years together. It needs one OpenAlex `group_by` of Cybernetics' query by language and year (a few
   credits); not run, as the brief asked.
2. **A systems-literature citation deficit.** Are the systems programmes' 1960s works cited mainly from books and
   unindexed literature, so that within-year percentiles understate them against their subfields? Would need the
   citing works' types for a sample of 1960s matches (OpenAlex; not run).
3. **Should disciplines' generativity be measured?** Operations Research's canon holds 12 works of 1949–65; the
   1950s–60s generative work of the dataset's disciplines (Information Theory, Operations Research, Control Theory,
   Game Theory, Dynamical Systems, Cognitive Science) is outside every index by design.
4. **Step 1's lean in 1958–66.** The pass gap between estimated and measured bars in those years (0.262 against
   0.500) suggests the early lean correction may be too small before about 1965; a holdout of the measured
   1955–65 subfield-years would test it (cached bars only).

## Reproduce

From the repository root, each under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`:
`python3 -I WORK/generativity-1960s/characterise.py`, `decompose.py --per`, `inputs.py`, `thin.py`,
`aggregate.py` (writes `aggregate.json`), `variants.py` (writes `variants.json`), `era_split.py 1966`,
`bars.py`, `canon_density.py`, then `figures.py` and
`node WORK/generativity-1960s/shot.mjs <repo>/node_modules/@playwright/test` for the PNGs. The scripts that run the
composite (`inputs.py` and those importing it) take about 30 s each and write nothing outside this folder.
