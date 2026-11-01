# Bibliometric indicators P, C, B for the 50 programmes and Operations Research (A stopped)

**Status: in force, complete except A. `queries.json` holds a final, precision-judged query for each of the 50
programmes and for Operations Research (51 in all); `series.json` holds P_all, P_top10 and C for each, yearly
1925–2026, with the final per-era precision alongside; B (Ngram), the denominator, the canon with recall, and
per-work C are done. A is stopped: OpenAlex's `meta.groups_count` is capped at 200, not a distinct-author count
(`a_check.json`).** The sections below record the rounds, newest first; the first run (2026-10-12, 40
programmes) is described from “Files” on. Credits of the first run: 4 343 for these indicators (842 anonymous in the morning, 3 501 on the API key), and 1 332 for the
institutional activity below; 5 154 of the key's 10 000 were left. Downloads: 24.9 MB.

## The type bar and Agent-Based Modelling's late sample (2026-10-22)

**Status: done; the composite reads it (`../bar-check/README.md`).** A judged book chapter or conference paper read
in English takes the 90th percentile of the works of its own type with references in its subfield and year
(`scripts/top_bar.py typebars`; under 100 works, or read in another language, the articles' bar times the type's
median ratio, 0.267 and 0.262).
Agent-Based Modelling's 2012–2024 top-decile sample is enlarged from 25 to 100 (`scripts/top_enlarge.py --era 11
2012-2024 --target 100`, seed 20261013): 5 of the 75 added works core, 54 application, 9 off-topic, 7 unclear, three
tagged case studies (`case/tags_11.txt`). Credits: about 1 200 for the check, the type bars and the sample.

## The language round (2026-10-22)

**Status: done; the composite reads it (`../languages/README.md`).**

- **The language bar**: `scripts/top_bar.py langbars` fetches the judged works' languages and the full citation
  distributions of each language-subfield and language-field class a non-English work reads; `scripts/lang_title.py`
  decides which works are read in their label's language (the title must agree); `top_bar.json` holds the `language`
  section (readings, ratios, validation, bars) and each such work's `lang` and `bar_all_languages`.
- **The canon counted once**: `scripts/canon_top.py` writes `canon_top.json` (one request a programme, 10 credits);
  `noise.py` and `early.py` flag those records `canon`, and `top_bar.py` leaves them out of the core shares.
- **The audit**: `scripts/languages.py` writes `languages.json` (matches, canon citers, judged works and probes by
  language; the probes' title readings in `../languages/probes.txt`).
- **Added terms**: `scripts/bump_query.py --add '<clause>' '<reason>' [--base N]` makes the query the base version's OR
  the clause and records `added` and `added_base`; `scripts/add_terms.py <id>` samples the clause's own works (`(added)
  NOT (base)`) for precision (25 an era, beside the base version's samples, each work with its `stratum`, each era with
  both strata's matched works) and for the top decile (at the base sample's own fraction); `precision.py` weighs the two
  strata. Social Systems Theory is on query v3 (German and autopoietic-law terms; v2 the unrefined German clause),
  Second-order Cybernetics on v3 (German terms). `scripts/overlap_added.py` writes `probes/languages-overlap.json`.
  `carry_judgements.py` carries no open (`?`) verdict.
- **Canon**: Social Systems Theory gained three works named by a history (`canon_research/group-1.json`): 640 inputs now.

## The pipeline's own top-decile bar (2026-10-22)

**Status: done; the composite reads it, and the pin is due again.** `P_top10` counts the works OpenAlex flags
`is_in_top_10_percent`, a percentile within type, year and subfield over all works, which is lenient where most
items are never cited. The pipeline's bar is the 90th percentile of citations over the year's and subfield's
articles with a reference list. Before about 1990 it comes from the field, or from all articles, scaled
(`../top-decile/README.md`). `scripts/top_bar.py` fetched the citations and subfields of the 5 082 judged
top-decile works (51 credits) and the subfields' citation distributions in 19 years (1 204 credits). It wrote
`top_bar.json` (bars, sources, ratios, validation, each work's pass weight) and added `bar_pass`, `top_pass`
and `t_core_bar` to `noise.json` and `bar_pass`, `top_pass` and `core_share_bar` to `early.json`. Run it after
`noise.py`, `early.py` and `case_tags.py`, which rewrite those files without them. `peaks.py` still weights
OpenAlex's flag; `peaks.json` is a record of 2026-10-15 that nothing downstream reads.

## Three programmes of phase 4 (2026-10-21)

**Status: done.** The Network Approach to Psychopathology (70, query v2), Dynamical Disease & Physiological
Complexity (71, v4) and Sustainability Transitions (72, v4) went through every step below: precision samples judged
in three eras for every version (the replaced versions' reasons in `queries.json`), P_all and P_top10, canons
named by histories alone (`canon_research/group-6.json`, one override) with per-work C and recall (0.83, 0.50, 0.75),
top-decile samples (three eras enlarged to 50 by `scripts/top_enlarge.py --ids`), early tails, every match before
each start judged into `exclusions/70–72.txt`, case tags, Ngram phrases fetched alone, field mixes, drift series,
institutions (`../institutions/part-5.json`) and overlaps with the neighbours' queries (`probes/p4-overlap.json`).
Log and findings: `WORK/landscape/phase4.md`.

## The second tier and Complexity Economics v2 (2026-10-20, phase 3)

**Status: done.** Econophysics & Sociophysics (66, query v3), Embodied & Extended Cognition (67, v1) and Cultural
Evolution (68, v1) went through every step below, and Complexity Economics (33) is measured on query v2, which drops
the econophysics term and the minority game and excludes every work the econophysics terms match (0 shared works,
`probes/p3-overlap.json`, written by `scripts/overlap_pairs.py` with the overlaps of each new query with its
neighbours'). Precision samples judged in three eras; P_all, P_top10 and C; canons (`canon_research/group-5.json`)
with per-work C and recall (0.62, 0.62, 0.29; Complexity Economics 0.36); top-decile samples (33's 2012–24 and 68's
2000–11 enlarged to 50); early tails; every match before each start judged into `exclusions/66–68.txt` (and the canon's
citers dated before it, the robotics citers of Brooks's preprint of 1988–90 kept); case tags; Ngram phrases (the
earlier phrases keep their series, `ngram.json`'s note); field mixes, drift series and the institutions of
`../institutions/part-4.json`. Log and findings: `WORK/landscape/phase3.md`. `scripts/top_enlarge.py` also selects
Ecological Economics' two v2 eras of 2000–24, which were not enlarged; left as they are (open in `phase3.md`).

## The five programmes of the extension (2026-10-19, phase 2b)

**Status: done.** The Extended Evolutionary Synthesis (61, query v2), Biosemiotics (62, v1), Ecological Economics
(63, v1), Urban Complexity & Scaling (64, v3) and Collective Behaviour (65, v2) went through every step above:
precision samples judged in three eras, P_all, P_top10 and C, canons (`canon_research/group-4.json`, two records
in `canon_overrides.json`) with per-work C and recall, top-decile samples (seven eras enlarged to 50), early tails,
every match before each start judged into `exclusions/61–65.txt`, case studies (`case/tags_61–64.txt`), Ngram
phrases, field mixes, drift series and the new programmes' journals, societies and events
(`../institutions/part-3.json`). 1 834 keyed credits with the query probes. Log, figures and findings:
`WORK/landscape/phase2b.md`.

## Complex Adaptive Systems v2, and Operations Research as a discipline (2026-10-19)

**Status: done.** Complex Adaptive Systems (9) is measured on query v2, which excludes every work Complexity &
Organisation's query matches and drops the learning-classifier-system branch (`queries.json`, its history gives the
reasons; `docs/data-review.md`, the restructure). Checked through the cache: v1 shared 1 704 works with C&O's query in
all years, v2 shares none; CAS matched 13 632 works before and 10 450 after. Done for v2: P_all and P_top10; the
precision samples (`judgements/9.v2.txt`: 8 verdicts carried, 49 judged; 1.0 / 0.875 / 0.76 by era, against v1's
0.833 / 1.0 / 1.0 – the new verdicts count passing mentions, front matter and series blurbs as no, as the rubric says,
where v1's had let several through); the top-decile samples (`top/judgements/9.v2.txt`: 10 carried, 65 judged; core
0.35 / 0.0 / 0.06 in 1980–99 / 2000–11 / 2012–24, the classifier-system method work that was most of v1's core gone);
the early tail (`early/judgements/9.v2.txt`: 33 carried, 23 judged); exclusions (`exclusions/9.txt` drops three v1
verdicts the query no longer matches); case tags (`case/tags_09.txt`: six tags of works v2's samples lack dropped,
five added); recall, the field mix, the drift series and the institutes' matched output. 370 keyed credits (the
ledger, 2026-10-19). Complexity & Organisation's query is unchanged, so its counts are too.

Operations Research & Systems Analysis (37) is a discipline: the composite leaves it out, but its query, samples,
judgements and exclusions stay here, and `scripts/exclusions.py` compiles its verdicts with the programmes' (it reads
every paradigm's start). The figures below for “all 40” describe the measurement before 2026-10-19.

The composite's case-study shares need `scripts/case_tags.py` after `noise.py` and `early.py`, which rewrite their
files without them; without it every programme's `t_core_case` is missing and G moves for all.

## Exclusions by work id (2026-10-17)

**Status: applied to all 40 programmes.** Matched works judged off-topic or precursor are taken out of the counts by
OpenAlex work id: `exclusions/<id>.txt` lists them (`<work id> <o|p> <reason>`, and `= <id> <title>` for the title an
ancestor is drawn with), `scripts/exclusions.py` compiles `exclusions.json` (each work's year, top-decile flag,
authors, venue and whether it cites the programme's canon, and the counts to subtract per year), `series.py`
subtracts them from `P_all`, `P_top10` and `C` and records what it took (`excluded`), `early.py` and `noise.py` keep
their verdicts flagged `excluded` and leave them out of counts and tallies, and `scripts/ancestors.py` picks the few
precursors the programme cites as its drawn ancestors (`ancestors.json`, at most four with the canon's;
`WORK/small-multiples/precursors.md`). Every listed work dated from 1925 to the year before its programme's start is judged:
439 works, 359 off-topic, 64 precursors, 16 kept as core or application (works before 1925 are outside the counts).
Phase Transitions & Critical Phenomena starts in 1937 (Wolfgang, 2026-10-18): its four matches of 1935 were listed
(`exclusions/22.list.json`, 10 credits) and judged, three off-topic and Booth & Willson's critical points of a gas
mixture a precursor (`exclusions/22.txt`); 1936 matches nothing. Landau's 1937 theory of phase transitions joined
its canon the same day (`canon_research/group-2.json`, `canon_overrides.json`: part I the primary record, part II
and the 1965 English translation its aliases; C, per-work C and recall refreshed for it, 12 credits).
Diverse Intelligence's 67 were listed and judged afresh (`exclusions/39.list.json`, 10 credits; two citing records
dated before the canon they cite are out of C, 1 credit). The other 38 files come from the early-tail verdicts
(`early/judgements/`), reviewed: the 23 precursor verdicts held, the 20 unclear ones (19 works) were decided (all off-topic: no
abstract exposed and no visible match, or another record's keywords), two core verdicts before a moved start became
precursors (Ruelle 1972 for Chaos Theory, Tapp, Steacie & Maass 1933 for Phase Transitions), and eight works the
early-tail sample lacked were listed (`exclusions/{8,16,26,29}.list.json`, 40 credits) and judged. Three works
OpenAlex counts for Autopoiesis & Enactivism in 1970 are in no list and stay counted. Programmes 1 and 52 match
nothing before their start. Evidence and effect: `WORK/small-multiples/precursors.md`.

Operations Research's early-tail window runs to 1949 (`WINDOW_END` in `scripts/early_sample.py`, Wolfgang
2026-10-18), so that the decade's shares correct every year of the 1940s (the composite applies a decade's shares
only up to `window_end`, the last year judged; later years take the era's): 46 of
the 47 works counted (one 1948 top-decile work is no longer in OpenAlex's listing), 21 core, 4 applications, 21
off-topic in `early/judgements/37.v3.txt` (10 credits). Evidence: `WORK/small-multiples/precursors.md`.

## Blind-spot repairs (2026-10-15)

**Status: done.** For the re-measurement of influence strengths (`../strength/blind-spots.md`,
`../strength/judgements/remeasured.md`), four canons and one query changed: Cybernetics gained Bateson's
*Steps to an Ecology of Mind*; Phase Transitions & Critical Phenomena gained percolation theory (Broadbent &
Hammersley 1957, Stauffer 1979, Stauffer & Aharony's *Introduction to Percolation Theory*, Kesten 1982);
Second-order Cybernetics lost *Autopoiesis and Cognition* and Varela, Maturana & Uribe 1974, both now in
Autopoiesis & Enactivism's canon only (`exclude` entries in `canon_overrides.json`, which `canon.py` honours);
General & Critical Complexity gained Juarrero 1999 and *La Méthode* volumes 2–6, with volume 1 resolved by
hand, and its query is v3, adding the French, Spanish and Portuguese reception (precision 0.89*/0.92/0.92; its
top decile sampled and judged again, and its early tail of 10 works judged on v3: 7 of the 8 before 1977
misdated modern records, the 1978 interview with Morin and a 1983 essay core). `series.json`, `c_by_work.json`,
`noise.json`, `early.json` and the recall below are current for these programmes, and `peaks.json` and the
composite's field mixes (`../composite/fields.json`) for all 40; the case-study, early-tail, noise and peak
tables in this file show the values of 2026-10-12 and 13, General & Critical Complexity's early-tail row aside. 495 keyed credits went on these files.

## Case studies at half weight (2026-10-13)

**Status: complete, offline.** 231 programme–work tags on 227 works (36 judged core, 195 application) mark
case studies in `case_tags.json`; `noise.json` carries `case_core`, `case_application` and `t_core_case` beside
`t_core` (per era, in `eras_brief`, and as `t_core_case_yearly`), and `early.json` carries `case_core`,
`case_application` and `core_share_case` per decade and per decade's `top10`. No verdict or other field changed. The composite can use `t_core_case` in
place of `t_core`, and `core_share_case` in the early window.

**Definition.** A case study studies one specific case, setting, organisation, place, community or episode
through the programme's concepts or methods, and its contribution is mainly about that case while it also shows,
tests or refines the approach in use. A work that develops the programme's theory or methods in general stays
core; one that only uses the tools for a domain question without reflecting back on the approach stays
application. `t_core_case` = (core − case_core + 0.5 × (case_core + case_application)) / (core + application +
off-topic); `core_share_case` is the same over precursor + core + application + off-topic. Tags were judged from
title and recorded reason alone (no abstracts, no network); where those could not decide, the work is untagged,
so the counts are a floor.

| id | programme | tags | core | application | in `noise.json` core/app | `t_core` to 1979 | 1980–99 | 2000–24 |
|---|---|---|---|---|---|---|---|---|
| 1 | Cybernetics | 1 | 0 | 1 | 0/1 | 0.37 | 0.19 | 0.07 → 0.08 |
| 4 | General Systems Theory | 2 | 0 | 2 | 0/2 | 0.23 | 0.25 → 0.29 | 0.10 |
| 5 | Systems Thinking | 9 | 1 | 8 | 1/8 | 0.18 | 0.36 → 0.38 | 0.10 → 0.15 |
| 6 | System Dynamics | 8 | 1 | 7 | 1/7 | 0.78 | 0.38 | 0.02 → 0.08 |
| 7 | Complexity Science | 4 | 0 | 4 | 0/4 | 0.00 | 0.35 | 0.16 → 0.20 |
| 9 | Complex Adaptive Systems | 8 | 0 | 8 | 0/6 | 0.00 | 0.36 → 0.38 | 0.11 → 0.15 |
| 10 | Network Science | 2 | 0 | 2 | 0/2 | 0.00 | 0.73 | 0.43 → 0.44 |
| 13 | Second-order Cybernetics | 2 | 0 | 2 | 0/2 | 0.75 | 0.33 | 0.52 → 0.53 |
| 14 | Social Systems Theory | 13 | 0 | 13 | 0/11 | 0.46 | 0.40 → 0.41 | 0.23 → 0.31 |
| 24 | Catastrophe Theory | 2 | 0 | 2 | 0/2 | 0.38 | 0.08 | 0.11 → 0.13 |
| 26 | Cellular Automata | 1 | 0 | 1 | 0/1 | 0.61 | 0.46 | 0.18 → 0.19 |
| 27 | Artificial Life | 2 | 1 | 1 | 1/1 | – | 0.56 | 0.44 |
| 28 | Self-Organised Criticality | 1 | 0 | 1 | 0/1 | 0.00 | 0.84 | 0.34 |
| 29 | Autopoiesis & Enactivism | 1 | 0 | 1 | 0/1 | 0.50 | 0.23 | 0.24 → 0.25 |
| 32 | Resilience Thinking | 16 | 1 | 15 | 1/15 | 0.33 | 0.40 | 0.22 → 0.31 |
| 33 | Complexity Economics | 5 | 2 | 3 | 1/3 | – | 0.92 → 0.90 | 0.66 → 0.67 |
| 37 | Operations Research & Systems Analysis | 3 | 0 | 3 | 0/3 | 0.42 | 0.49 → 0.50 | 0.14 → 0.16 |
| 38 | Systems Ecology | 4 | 1 | 3 | 1/3 | 0.68 | 0.48 | 0.17 → 0.20 |
| 41 | Gaia Theory | 1 | 0 | 1 | 0/1 | 1.00 | 0.71 | 0.36 → 0.37 |
| 43 | Planetary Boundaries & Tipping Points | 2 | 1 | 1 | 1/1 | 0.00 | – | 0.27 |
| 44 | Ecological Anthropology | 31 | 14 | 17 | 13/12 | 0.80 → 0.68 | 0.68 → 0.64 | 0.21 → 0.28 |
| 45 | Actor-Network Theory | 39 | 6 | 33 | 2/23 | 0.00 | 0.27 → 0.41 | 0.14 → 0.31 |
| 46 | More-than-Human Anthropology | 14 | 6 | 8 | 5/5 | – | 0.00 | 0.20 |
| 47 | Assemblage Theory & New Materialism | 6 | 0 | 6 | 0/5 | – | 0.00 | 0.17 → 0.23 |
| 48 | General & Critical Complexity | 6 | 0 | 6 | 0/6 | – | 0.75 | 0.09 → 0.16 |
| 49 | Complexity Sociology | 4 | 0 | 4 | 0/4 | 0.00 | 0.00 | 0.26 → 0.32 |
| 50 | Complexity & Organisation | 10 | 0 | 10 | 0/7 | 0.00 | 0.71 | 0.18 → 0.23 |
| 51 | Cynefin & Anthro-complexity | 5 | 0 | 5 | 0/5 | – | 0.00 | 0.11 → 0.17 |
| 52 | Commons & Polycentric Governance | 28 | 2 | 26 | 2/26 | 1.00 | 0.52 → 0.57 | 0.24 → 0.39 |
| 53 | Dynamic Systems Approach to Development | 1 | 0 | 1 | 0/1 | – | 0.52 | 0.21 → 0.22 |

Tags count works in `noise.json` and `early.json` together (a work in both is one tag); the core/app column is the
part inside the top-decile samples that `t_core` uses. The other ten programmes have no tags. The direction
follows the raters' habit: where the first pass filed case studies under application (ANT, Commons, Resilience,
Social Systems Theory, the organisation programmes), the share rises; where it filed case-based ethnographies
under core (Ecological Anthropology before 2000), it falls. More-than-Human Anthropology's tags inside the
samples balance exactly (five each way), so its shares do not move.

**Borderline patterns** (calls applied consistently, for Wolfgang to overrule):

- **Founding and theory-led single cases stay core.** Callon's St Brieuc scallops, Rappaport's Maring (and the
  reviews of *Pigs for the Ancestors*), the Baltic cod regime-shift model, the Alaskan directional-change
  framework and *Barriers and Bridges* are about one case or a set of cases but recorded as general statements,
  so untagged. Case-based tests of a theory are tagged (Iceland's common pastures, McCay's New Jersey fishery,
  the 1987 re-evaluation of Maring stability, Business in Action, Cowan's nuclear reactors, the Great Basin test).
- **Regional ethnographies and archaeology are cases** (Blue Miao, Saganoshima fishers, Spirit Cave, southern
  Jordan, Colorado Plateau, *Northern Plainsmen*); comparisons across two regions written toward a general model
  (Andes and Himalaya) are not.
- **Models of one place stay application unless the work presents itself as a case or reports the modelling
  process.** SD models of Beijing water, Lake Dianchi or Cape Town, emergy evaluations of a wind farm or Macao,
  ABMs of the Potomac striped bass or the Brazilian biojet chain are untagged; group model building in the
  Okanagan, the diary of an oil-market model, “a case study” of a balanced scorecard, emergy “the case of
  Dalian” or “an example using Maine” are tagged. This line is the least stable: read more generously it would
  add a few dozen tags to System Dynamics, Systems Ecology and Agent-Based Modelling.
- **Natural-science single-system studies are not case studies** (one species in an ESS test, one volcano or
  coral, one material's critical exponents); in those programmes only works about a social setting or episode
  are tagged (Bali's rice terraces under SOC, the Tehran stock exchange and the Brexit referendum in Complexity
  Economics, Ecuador's constitution under Gaia).
- **Multi-case and comparative studies count** when they stay with named cases (two coastal programmes, Dalarna
  and Maine, four outback cases); large-n surveys and experiments, framed field experiments in one community
  included, do not.
- **One work tagged under several programmes:** the Matanzas 1948 ritual paper (ANT, More-than-Human, Assemblage),
  the pre-kindergarten enterprise (Systems Thinking, System Dynamics), the NLAI appraisal (Systems Thinking, OR);
  `case_tags.json` keys them by work id with the further programmes under `other_programmes`.

**Rerun:** `python3 -I scripts/case_tags.py` builds `case_tags.json` from `case/tags_<id>.txt` (`<work id> |
<reason>` per line) and writes the fields; `--apply` reapplies an existing `case_tags.json`. Run it again after
`noise.py` or `early.py`, which rewrite both files without these fields.

## Early tail and second noise pass (2026-10-13)

**Status: complete.** Every programme's early tail – the works its query matches before the stated
`start_year` and in the first ten years – is judged precursor, core, application or off-topic (1 748 works
under the current queries; 1 780 judged in all, with 108 more verdicts for the five refined queries' new samples), and `early.json` holds the shares per decade, the top-decile
subset and the 65 precursors with their ids. Five queries changed (Chaos Theory v3, Active Inference v3,
Self-Organisation Theory v3, Phase Transitions v3, Catastrophe Theory v2), each tested first against every judged
work and the canon; recall is unchanged for all five, and `series.json`, `precision.json`, `noise.json`,
`canon.json` (recall) and `peaks.json` are current. 37 top-decile eras with 100 or more works and an interval
wider than 0.35 now hold 50 judged works; no era moved outside its old interval, but the added halves run lower
than the first halves, most of it a rater difference (below). Credits: 2 470 of the day's 10 000 (7 530 left);
downloads 13.2 MB, most of it free abstract and author lookups.

**What it changes, in one line:** the emergence of G is set by the canon's own years for most programmes, so
early-tail noise moves it only where top-decile noise sits in the 1930s–50s – Self-Organisation Theory
(1939 → 1960) and Systems Ecology (1934 → 1951) – and by a year or two for four more. The suspected cause for
Complex Adaptive Systems is wrong: its query has 15 matches before 1986 and no generic “adaptive systems”
literature; its 1962 emergence is Holland's 1962 paper in the canon.

**What the composite could do:** in each programme's early window (years up to `window_end`), replace
`t_core` by the decade's core share in `early.json` – over the judged top-decile works where three or more were
judged (`decades.<d>.top10`), otherwise over all judged works – and decide whether precursors count
(`scripts/early_preview.py` computes both; they differ for no programme's emergence). For U, multiply by
1 − `offtopic_share` per decade in the window. Outside the window nothing changes.

### Method

- **Samples** (`scripts/early_sample.py`, `early/samples/<id>.json`, keyed by query version): every matched work
  published before `start_year + 10` (Operations Research: to 1949, `WINDOW_END`); where a programme's window holds 60 or fewer, all of them; otherwise per
  calendar decade all works where the decade holds 40 or fewer, else a seeded sample of 40 (`sample`, seed
  20261012). 67 requests, the re-samples of the refined queries included; the year counts come from the cached `publication_year` group-by.
- **Verdicts** (`early/judgements/<id>.v<N>.txt`, `<decade> <index> <p|c|a|o|u> <reason>`; `scripts/early.py
  --check <id>`), all by an agent, abstracts read for every title without a query term (`scripts/early_view.py <id>
  --all-abs`) and authors fetched where a name decided. **Precursor** (only before `start_year`; the compiler
  refuses it later): develops ideas the programme later took up, before it existed as a programme. **Core**,
  **application** and **off-topic** as in the top-decile rubric below; before the seed, a work applying the
  precursor tradition's ideas (Buckley's sociological “complex adaptive system”, social network analysis before
  1998) is an application. **A misdated or wrong record is off-topic in its stated year**, even where the work
  belongs to the programme: 1898 records carrying a modern abstract count against 1898, not for the programme.
- **Compiled** (`scripts/early.py`) into `early.json`: per programme and decade the matched count, mode, the five
  tallies, `offtopic_share` = off-topic / (precursor + core + application + off-topic) with a Wilson interval for
  sampled decades, and the same tallies over the judged top-decile works (`top10`); `pre_start` and `first_ten`
  pool the decades weighted by their matched works inside each span; `precursors` lists id, year, title, reason;
  `query_changed` compares with the version at the start of this pass (`early/baseline_versions.json`).
- **Effect on emergence** (`scripts/early_preview.py`, output in `early/preview.txt`): rebuilds G as
  `composite.py` does and reports the emergence year (10 % of the maximum held five years, before the clamp to the
  seed) now, with the early-window correction (core only; core plus precursor), the canon's share of G at
  emergence, and the year the top-decile part alone would emerge.
- **Query changes** went through `scripts/drop_set.py <id> '<clause>'` (every work the change would remove, by
  decade and listed by citations, judged by an agent), `scripts/subset_check.py` (precision and top-decile samples,
  canon recall) and `scripts/early_subset.py` (early-tail works), then `bump_query.py`, new samples,
  `carry_judgements.py` and `scripts/early_carry.py` (verdicts carried by work id; 108 new verdicts, judged by an agent),
  `precision.py`, `noise.py`, `recall.py`, `series.py`, `peaks.py`.

### What the early tails are made of

Of the 464 judged works dated before their programme's seed, 361 are off-topic (78 %), 65 precursors (14 %),
the rest applications and unclear. Off-topic before the seed means, in order of weight:

- **Wrong and misdated records** (about 270 of the 642 off-topic early-tail verdicts): nineteenth- and early
  twentieth-century records carrying a modern abstract or modern keywords (most of Agent-Based Modelling's 76 off-topic
  works among its 78 before 1990; Network Science, Predictive Processing, Evolutionary Game Theory, Bayesian Brain), and modern
  papers filed under placeholder years – 1970 for Actor-Network Theory (a dozen papers), Commons (all eight works of
  1961–70), General & Critical Complexity, Planetary Boundaries; 1899 and 1800 for Operations Research. No query
  reaches them; only the per-decade share does.
- **Other senses of the name**: “artificial life” for city living, organ perfusion, life support and Leduc-era
  chemical synthesis (nearly all of Artificial Life's 29 works before 1987, Langton 1986 and three unclear records aside); “artificial society” for
  Emerson's Boston, the stage and colonial Bermuda; Bruner's enactive stage (Autopoiesis); “catastrophe theory”
  for geological catastrophism and the catastrophic origin of the solar system; Greimas's actants; “general
  theory of systems” of linear equations, electrical units and Fermi particles (General Systems Theory: all five
  pre-1949 works); “active inference” in machine learning (collective classification, network tomography,
  automata learning); “predicting process” by stemming; Luhmann namesakes.
- **Scraped cited-by lists** (“Cross Ref”) on SIAM records of the 1960s–70s, matching through later citing
  titles (Chaos Theory: 7 of its 26 early-tail matches; four for Agent-Based Modelling, two for Self-Organisation
  Theory, one each for Self-Organised Criticality and Catastrophe Theory).
- **Stemming onto engineering**: “dissipative structures” matched “energy dissipating structures” of hydraulics,
  crash structures and seal skin (Self-Organisation Theory: 5 of 17 matches of the 1960s); Orgel's “error
  catastrophe” theory of ageing matched “catastrophe theory” (6 top-decile works of 1972–81).

**Precursor-rich tails** (the precursors are listed with ids below): Phase Transitions (Kuenen and others on the
critical phenomena of gases and mixtures, 1894–1917: 13 of 19 pre-1925 works), Diverse Intelligence (bioelectric
control of morphogenesis and minimal cognition, 1968–2014: 24 of 48 pre-2015 works), Symbiogenesis
(Mereschkowski 1910, Reinheimer 1915–20, Barricelli 1963), Bayesian Brain (ideal-observer and cue-combination
psychophysics, 1990–94: 8 of 19), Complexity Science (Weaver 1962, Frank 1970), Complex Adaptive Systems
(Andrew 1980, Goldberg's classifier systems 1983–85, Steyn on Buckley 1984), Complexity Economics (Arthur 1983),
Agent-Based Modelling (two individual-based ecology papers of 1989), Actor-Network Theory (Callon 1984),
Artificial Life (Langton 1986), Social Systems Theory (Schneider 1949), Systems Thinking (Vickers 1963),
More-than-Human Anthropology (a 1999 review of Abram).

### The two cases in the brief

- **Complex Adaptive Systems (start 1986, G emergence 1962).** The query is narrow (“complex adaptive
  system(s)”, “learning classifier system”) and matches 15 works before 1986: seven off-topic (three wrong or misdated records,
  four passing mentions), four precursors, three applications of Buckley's sociological concept, one unclear. They carry no weight in G:
  at 1962 the canon supplies all of it – Holland's “Outline for a Logical Theory of Adaptive Systems” (1962) is in
  `canon.json` – and the top-decile works alone would emerge in 1993. The early tail cannot move this emergence;
  the canon entry can. The composite's current clamp already reports it as `precursor_from` 1962.
- **Cellular Automata (start 1948, G emergence 1962).** Five matches before 1958, all wrong or misdated (an 1868
  camphor record with CA keywords; Cahn 1950 on recrystallisation). The 1950s simply have no “cellular automata”
  vocabulary: the canon's earliest dated entry is 1962 and supplies half of G at emergence (Moore's “Machine models of self-reproduction”), and the
  top-decile part alone would emerge in 1964. **Not changed, for Wolfgang:** the older vocabulary (“tessellation automata/structures”,
  “self-reproducing machines/automata”, “polyautomata”, “cellular spaces” with automata terms) matches 5 works in
  the 1950s (4 top-decile), 33 in the 1960s (5), 61 in the 1970s (9), 25 in the 1980s (1) – “Self-Reproducing Machines” (1959), “Iterative circuit computers” (1960) and
  “Tessellation Automata” (1969) among them, overlap with the current query not
  subtracted. Adding it would move CA's emergence toward the late 1950s, but it would be a recall extension with
  pre-name vocabulary that no other programme's query has, so it is a method decision rather than a noise fix.

### Query changes

| id | programme | version | excluded | removed matches | judged works lost |
|---|---|---|---|---|---|
| 8 | Chaos Theory | v2 → v3 | `NOT "Cross Ref"` | 16 (SIAM scraped lists) | none relevant; to1979 precision 0.61 → 0.46 is v3's new seeded sample, note updated |
| 12 | Active Inference | v2 → v3 | collective classification, network tomography, finite state machine(s), FSM(s), state machines, anomaly detection, semantic web, OLAP | 45 (7 top-decile) | none relevant |
| 17 | Self-Organisation Theory | v2 → v3 | energy / heat dissipating structure(s) | 166, about 160 engineering | none judged relevant; about six relevant in the list (the 1985 bhopalator, dissipative self-assembly papers) |
| 22 | Phase Transitions & Critical Phenomena | v2 → v3 | k-epsilon, k-ε, κ-ε, turbulence model(s), RNG turbulence | 1 185 (209 top-decile), nearly all CFD | none judged; four relevant among the 29 without flow vocabulary |
| 24 | Catastrophe Theory | v1 → v2 | error catastrophe(s) | 50, all ageing and mutagenesis | none relevant |

**Tested and rejected:** Active Inference with “hypothesis testing” or “model inference” (drops core work on
perception as hypothesis testing); Phase Transitions with the British-spelled density-matrix renormalisation group
(would drop DMRG studies of quantum criticality – the v2 exclusion of the US spelling already does this, which is
worth a look); General Systems Theory without the bare “general theory of systems” (397 matches, mixed, including
translations of “teoría general de sistemas”); Agent-Based Modelling with “artificial society” gated to simulation
terms (drops records of *Growing Artificial Societies* without abstracts); Autopoiesis without Bruner's vocabulary
(drops enactivist education work); Artificial Life without life-support vocabulary (36 matches, about five
relevant); Diverse Intelligence without “multiple intelligences” (8 matches, not worth a version).

### Low-precision eras (one more attempt each)

The 16 eras below 0.7 with 25 or more hits were looked at once more against their negative verdicts. One changed
(Chaos Theory to1979, through v3, though its precision did not rise); for the rest no term separates the
negatives, and the notes in `queries.json` stand: Cybernetics 2000–26 (diffuse, no repeated term), Systems
Thinking 2000–26 (systems thinking as a listed competency), Operations Research 1980–99 and 2000–26 (the name in
lists, affiliations and “operational research” in the field-trial sense), Ecological Anthropology 1980–99 and
2000–26 (“ecological, anthropological” across a comma, which a phrase search cannot exclude), Complexity Sociology
2000–26, Complexity & Organisation 1980–99 (edited volumes), Systems Ecology 1980–99, Planetary Boundaries 2000–26
(0.70, framing mentions), and the pre-programme eras of Complexity Science, Agent-Based Modelling, Autopoiesis,
Evolutionary Game Theory and Symbiogenesis (wrong records with hidden abstracts).

### Enlarged top-decile samples

All 37 eras of `noise.json` with at least 100 top-decile works and a 95 % interval wider than 0.35 now hold 50
works (`scripts/top_enlarge.py`: a second seeded sample, seed 20261013, minus works already sampled, seeded
shuffle, first 25 appended; the first 25 and their verdicts are kept). Intervals narrow to 0.23–0.27. **No era's
new share lies outside its old interval** (`early/enlarged_compare.txt`), but in 34 of 37 the added half is
lower: 0.345 against 0.481 on average. A blind re-judgement of three first halves from titles
(`early/rater_check.txt`) gives 0.56, 0.48 and 0.36 against the first pass's 0.60, 0.63 and 0.57: most of the gap is
a rater difference – I put method work in one domain (SD models of software projects, OR in a given industry,
dynamic-systems studies of one developmental skill) on the application side more often than the first-pass judges
did. The enlarged shares therefore mix two readings of the core/application line; see “Undecided”.

### Per programme

Off-topic shares are over judged works without unclear; the decade list gives the share and the works judged
(sampled/matched where sampled). Emergence is G's, before the composite's clamp to the seed, now → with the
early-window correction (core only; counting precursors changes no year). “Canon share” is the canon's part of G
at the emergence year; “top-decile part” is when that part alone would emerge.

| id | programme | seed | early-tail matches | off-topic before seed | off-topic, first ten years | off-topic share per decade | precursors | query | emergence now → corrected | canon share | top-decile part now → corrected |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Cybernetics | 1943 | 108 | 1.00 | 0.23 | 1900s 1.00 (1) · 1920s 1.00 (1) · 1940s 0.23 (35) · 1950s 0.23 (40/71) | 0 | – | 1941 → 1941 | 1.0 | 1946 → 1945 |
| 4 | General Systems Theory | 1949 | 19 | 1.00 | 0.14 | 1930s 1.00 (2) · 1940s 1.00 (3) · 1950s 0.14 (14) | 0 | – | 1947 → 1947 | 0.87 | 1965 → 1948 |
| 5 | Systems Thinking | 1968 | 66 | 0.86 | 0.42 | 1910s 1.00 (1) · 1930s 1.00 (1) · 1950s 1.00 (2) · 1960s 0.33 (6) · 1970s 0.44 (40/56) | 1 | – | 1968 → 1968 | 0.96 | 1983 → 1983 |
| 6 | System Dynamics | 1956 | 3 | 1.00 | 1.00 | 1940s 1.00 (1) · 1950s 1.00 (1) · 1960s 1.00 (1) | 0 | – | 1961 → 1961 | 1.0 | 1972 → 1972 |
| 7 | Complexity Science | 1972 | 29 | 0.64 | 0.34 | 1920s 1.00 (1) · 1930s 1.00 (1) · 1940s 1.00 (1) · 1960s 0.67 (7) · 1970s 0.25 (16) · 1980s 0.67 (3) | 2 | – | 1947 → 1947 | 1.0 | 1989 → 1989 |
| 8 | Chaos Theory | 1963 | 19 | 1.00 | 0.91 | 1400s 1.00 (1) · 1870s 1.00 (2) · 1950s 1.00 (2) · 1960s 1.00 (10) · 1970s 0.75 (4) | 0 | v3 | 1975 → 1975 | 0.59 | 1977 → 1977 |
| 9 | Complex Adaptive Systems | 1986 | 152 | 0.49 | 0.21 | 1940s 1.00 (1) · 1950s 1.00 (1) · 1960s 1.00 (1) · 1970s 0.50 (5) · 1980s 0.11 (19) · 1990s 0.23 (40/124) | 4 | – | 1962 → 1962 | 1.0 | 1993 → 1993 |
| 10 | Network Science | 1998 | 2769 | 0.90 | 0.08 | 1860s 1.00 (1) · 1880s 1.00 (1) · 1900s 1.00 (1) · 1920s 1.00 (1) · 1940s 1.00 (1) · 1950s 1.00 (1) · 1960s 1.00 (1) · 1970s 1.00 (6) · 1980s 1.00 (5) · 1990s 0.37 (38) · 2000s 0.07 (40/2713) | 0 | – | 1997 → 1997 | 0.65 | 1999 → 1998 |
| 11 | Agent-Based Modelling | 1990 | 641 | 0.97 | 0.13 | 1830s 1.00 (1) · 1840s 1.00 (1) · 1850s 1.00 (1) · 1870s 1.00 (1) · 1880s 1.00 (1) · 1900s 1.00 (1) · 1910s 1.00 (1) · 1930s 1.00 (3) · 1940s 1.00 (1) · 1950s 1.00 (3) · 1960s 1.00 (9) · 1970s 1.00 (20) · 1980s 0.94 (35) · 1990s 0.13 (40/563) | 2 | – | 1990 → 1990 | 0.52 | 1993 → 1991 |
| 12 | Active Inference | 2005 | 121 | 1.00 | 0.22 | 1950s 1.00 (1) · 1980s 1.00 (1) · 1990s 1.00 (6) · 2000s 0.50 (20) · 2010s 0.20 (40/93) | 0 | v3 | 2004 → 2004 | 0.95 | 2012 → 2012 |
| 13 | Second-order Cybernetics | 1968 | 8 | 1.00 | 0.42 | 1930s 1.00 (1) · 1960s 0.50 (2) · 1970s 0.50 (4) | 0 | – | 1967 → 1967 | 0.99 | None → None |
| 14 | Social Systems Theory | 1951 | 31 | 0.83 | 0.04 | 1890s 1.00 (1) · 1930s 1.00 (2) · 1940s 0.50 (2) · 1950s 0.08 (24) · 1960s 0.00 (2) | 1 | – | 1948 → 1948 | 0.66 | 1951 → 1949 |
| 16 | Bayesian Brain | 1995 | 137 | 0.41 | 0.35 | 1930s 1.00 (1) · 1940s 1.00 (1) · 1950s 1.00 (2) · 1960s 1.00 (1) · 1970s 1.00 (1) · 1980s 0.50 (2) · 1990s 0.15 (40/43) · 2000s 0.41 (40/86) | 8 | – | 1992 → 1992 | 0.61 | 1999 → 2003 |
| 17 | Self-Organisation Theory | 1967 | 114 | 1.00 | 0.17 | 1940s 1.00 (1) · 1950s 1.00 (2) · 1960s 0.67 (12) · 1970s 0.14 (40/99) | 0 | v3 | 1939 → 1960 | 0.0 | 1939 → 1967 |
| 18 | Predictive Processing | 1999 | 96 | 1.00 | 0.39 | 1900s 1.00 (1) · 1970s 1.00 (2) · 1980s 1.00 (4) · 1990s 0.89 (20) · 2000s 0.38 (40/69) | 0 | – | 2001 → 2001 | 0.86 | 2008 → 2009 |
| 22 | Phase Transitions & Critical Phenomena | 1925 | 21 | 0.32 | 0.50 | 1830s 1.00 (1) · 1850s 1.00 (2) · 1860s 1.00 (1) · 1890s 0.33 (6) · 1900s 0.00 (3) · 1910s 0.00 (6) · 1920s 1.00 (1) · 1930s 0.00 (1) | 13 | v3 | 1936 → 1936 | 0.1 | 1937 → 1937 |
| 24 | Catastrophe Theory | 1965 | 27 | 1.00 | 0.17 | 1930s 1.00 (1) · 1940s 1.00 (3) · 1960s 1.00 (3) · 1970s 0.05 (20) | 0 | v2 | 1971 → 1970 | 0.71 | 1973 → 1972 |
| 26 | Cellular Automata | 1948 | 5 | 1.00 | 1.00 | 1860s 1.00 (1) · 1890s 1.00 (1) · 1900s 1.00 (1) · 1920s 1.00 (1) · 1950s 1.00 (1) | 0 | – | 1962 → 1962 | 0.52 | 1964 → 1964 |
| 27 | Artificial Life | 1987 | 520 | 0.96 | 0.08 | 1900s 1.00 (3) · 1910s 1.00 (2) · 1930s 1.00 (3) · 1940s 1.00 (2) · 1960s 1.00 (2) · 1970s 1.00 (8) · 1980s 0.53 (20) · 1990s 0.07 (40/480) | 1 | – | 1983 → 1983 | 0.96 | 1989 → 1989 |
| 28 | Self-Organised Criticality | 1987 | 729 | 1.00 | 0.00 | 1860s 1.00 (1) · 1880s 1.00 (1) · 1960s 1.00 (1) · 1970s 1.00 (4) · 1980s 0.08 (25) · 1990s 0.00 (40/697) | 0 | – | 1986 → 1985 | 0.55 | 1987 → 1987 |
| 29 | Autopoiesis & Enactivism | 1972 | 45 | 1.00 | 0.31 | 1940s 1.00 (1) · 1960s 1.00 (5) · 1970s 0.53 (19) · 1980s 0.29 (17) | 0 | – | 1970 → 1970 | 0.85 | 1986 → 1986 |
| 31 | Evolutionary Game Theory | 1973 | 122 | 1.00 | 0.15 | 1870s 1.00 (1) · 1900s 1.00 (1) · 1920s 1.00 (2) · 1930s 1.00 (1) · 1950s 1.00 (2) · 1970s 0.18 (40/45) · 1980s 0.12 (40/70) | 0 | – | 1972 → 1972 | 0.87 | 1976 → 1975 |
| 32 | Resilience Thinking | 1973 | 12 | 1.00 | 0.38 | 1840s 1.00 (1) · 1950s 1.00 (2) · 1960s 1.00 (3) · 1970s 0.25 (5) · 1980s 1.00 (1) | 0 | – | 1973 → 1973 | 0.98 | 2002 → 2002 |
| 33 | Complexity Economics | 1987 | 25 | 0.00 | 0.25 | 1980s 0.50 (4) · 1990s 0.19 (21) | 1 | – | 1988 → 1989 | 0.67 | 1995 → 1995 |
| 37 | Operations Research & Systems Analysis | 1937 | 22 | 1.00 | 0.50 | 1800s 1.00 (1) · 1840s 1.00 (1) · 1890s 1.00 (6) · 1900s 1.00 (1) · 1910s 1.00 (1) · 1930s 1.00 (1) · 1940s 0.50 (11) | 0 | – | 1946 → 1946 | 0.0 | 1946 → 1946 |
| 38 | Systems Ecology | 1953 | 6 | 1.00 | 0.00 | 1840s 1.00 (1) · 1930s 1.00 (2) · 1950s 0.00 (1) · 1960s 0.00 (2) | 0 | – | 1934 → 1951 | 0.0 | 1934 → 1968 |
| 39 | Diverse Intelligence | 2015 | 312 | 0.40 | 0.28 | 1960s 0.00 (1) · 1970s 0.00 (1) · 1980s 0.67 (7) · 1990s 0.50 (7) · 2000s 0.35 (21) · 2010s 0.30 (40/94) · 2020s 0.28 (40/181) | 24 | – | 2005 → 2005 | 0.98 | None → None |
| 40 | Symbiogenesis & Holobiont Biology | 1967 | 20 | 0.33 | 0.36 | 1910s 0.20 (5) · 1920s 0.50 (2) · 1930s 1.00 (1) · 1960s 0.00 (1) · 1970s 0.36 (11) | 6 | – | 1925 → 1925 | 1.0 | 1991 → 1991 |
| 41 | Gaia Theory | 1972 | 16 | 1.00 | 0.37 | 1930s 1.00 (1) · 1970s 0.17 (6) · 1980s 0.50 (7) | 0 | – | 1970 → 1970 | 0.89 | 1989 → 1989 |
| 43 | Planetary Boundaries & Tipping Points | 2000 | 58 | 1.00 | 0.07 | 1910s 1.00 (1) · 1940s 1.00 (1) · 1970s 1.00 (2) · 1980s 1.00 (3) · 1990s 1.00 (4) · 2000s 0.07 (47) | 0 | – | 2005 → 2005 | 0.91 | 2014 → 2014 |
| 44 | Ecological Anthropology | 1963 | 29 | 1.00 | 0.14 | 1960s 0.21 (19) · 1970s 0.10 (10) | 0 | – | 1954 → 1954 | 1.0 | 1970 → 1974 |
| 45 | Actor-Network Theory | 1986 | 53 | 0.95 | 0.20 | 1940s 1.00 (1) · 1960s 1.00 (1) · 1970s 1.00 (16) · 1980s 0.80 (10) · 1990s 0.04 (25) | 1 | – | 1983 → 1983 | 0.98 | 1997 → 1996 |
| 46 | More-than-Human Anthropology | 2000 | 64 | 0.81 | 0.28 | 1960s 1.00 (1) · 1970s 1.00 (1) · 1980s 1.00 (2) · 1990s 0.71 (8) · 2000s 0.28 (40/52) | 1 | – | 1994 → 1994 | 0.99 | 2015 → 2015 |
| 47 | Assemblage Theory & New Materialism | 1997 | 26 | 1.00 | 0.35 | 1970s 1.00 (2) · 1980s 1.00 (1) · 1990s 1.00 (2) · 2000s 0.35 (21) | 0 | – | 1979 → 1979 | 1.0 | 2012 → 2012 |
| 48 | General & Critical Complexity | 1977 | 10 | 0.88 | 0.00 | 1960s 1.00 (2) · 1970s 0.71 (7) · 1980s 0.00 (1) | 0 | v3 | 1973 → 1973 | 1.0 | None → None |
| 49 | Complexity Sociology | 1992 | 12 | 1.00 | 0.25 | 1970s 1.00 (2) · 1980s 1.00 (1) · 1990s 0.60 (5) · 2000s 0.00 (4) | 0 | – | 1991 → 1991 | 1.0 | None → None |
| 50 | Complexity & Organisation | 1991 | 94 | 1.00 | 0.34 | 1930s 1.00 (1) · 1940s 1.00 (1) · 1970s 1.00 (2) · 1990s 0.33 (40/60) · 2000s 0.34 (29) | 0 | – | 1990 → 1990 | 1.0 | 1998 → 1998 |
| 51 | Cynefin & Anthro-complexity | 1999 | 31 | 1.00 | 0.17 | 1970s 1.00 (1) · 1980s 1.00 (1) · 1990s 1.00 (2) · 2000s 0.17 (27) | 0 | – | 1997 → 1997 | 1.0 | None → None |
| 52 | Commons & Polycentric Governance | 1961 | 8 | – | 1.00 | 1960s 1.00 (2) · 1970s 1.00 (6) | 0 | – | 1960 → 1960 | 1.0 | 1981 → 1981 |
| 53 | Dynamic Systems Approach to Development | 1987 | 82 | 0.74 | 0.11 | 1890s 1.00 (1) · 1970s 1.00 (1) · 1980s 0.33 (12) · 1990s 0.07 (40/67) | 0 | – | 1983 → 1983 | 0.67 | 1990 → 1990 |

**Where emergence will move:** later for Self-Organisation Theory (1939 → 1960: the two top-decile records before 1960 are
off-topic, a 1942 record carrying modern plasma keywords and a 1954 radiation-ordering paper) and Systems Ecology (1934 → 1951: Worthington and Ricardo's 1936 fish survey), so
neither keeps a `precursor_from` before its seed that rests on matched works; by a year earlier for Catastrophe Theory
(1971 → 1970) and Self-Organised Criticality (1986 → 1985), where the early window's core share exceeds the
era-wide `t_core`, and a year later for Complexity Economics (1988 → 1989). Everywhere else the
emergence year is set by the canon (share of G at emergence 0.85 or more for 26 programmes) or by matched works the
correction keeps. Where the top-decile part alone moves – General Systems Theory 1965 → 1948, Bayesian Brain
1999 → 2003, Ecological Anthropology 1970 → 1974 – it is because the early window's own core share replaces an
era-wide `t_core` that was lower (General Systems Theory: both judged top-decile works of the 1950s are
Bertalanffy's) or higher (Bayesian Brain: 8 of the 13 judged top-decile works of 2000–04 are computer-vision cue
integration and other frameworks; Ecological Anthropology: 2 of 5 core in 1970–72).

### Precursors (ids for the seed dates)

- **Systems Thinking** (seed 1968): 1963 `W4239554095` Vickers's appreciative behaviour (1963), the appreciative-systems idea Checkland's soft systems later took up; matched through stray modern keywords
- **Complexity Science** (seed 1972): 1962 `W2005428437` Weaver 1962 on problems of simplicity, disorganised and organised complexity; 1970 `W2982433520` Lawrence K. Frank on organised complexities (1970)
- **Complex Adaptive Systems** (seed 1986): 1980 `W1966383018` 1980 review naming complex adaptive systems the central theme of cybernetics; 1983 `W3139802886` Goldberg's 1983 dissertation with genetic algorithms and a learning classifier system for pipeline control; 1984 `W2065776780` exposition of Buckley's open-systems theory of society as a complex adaptive system (1984), the sociological line the term came from; 1985 `W1707788465` Goldberg 1985 rule learning with genetic algorithms in a learning classifier system
- **Agent-Based Modelling** (seed 1990): 1989 `W2028866198` Rogers's reply to Lomnicki and Sedziwy (1989) in the debate on individual differences and population dynamics, the ecology of individuals that individual-based modelling took up; 1989 `W1988348070` Smith and Huston's theory of plant-community dynamics (1989), built on an individual-based forest model
- **Social Systems Theory** (seed 1951): 1949 `W2424468355` Schneider on psychiatric views of freedom and the theory of social systems (1949), in the Parsonian line before The Social System
- **Bayesian Brain** (seed 1995): 1990 `W1584471444` Bayesian models for seeing shape and depth (1990); 1991 `W2034813979` Shape-from-X; 1991 `W4255657430` Shape from X (1991, second record); 1992 `W2117863806` human detection against an ideal Bayesian observer in inhomogeneous backgrounds (1992); 1992 `W4321262844` combining multiple cues to spatial location (1992); 1993 `W2517370538` shape from texture; 1993 `W2141299556` perturbation analysis of depth from texture and motion cues (1993); 1994 `W802687524` psychophysical support for a Bayesian framework of depth-cue integration (1994)
- **Phase Transitions & Critical Phenomena** (seed 1925): 1894 `W2060272764` condensation and critical phenomena of ethane and nitrous oxide (1894); 1895 `W2314358702` condensation and critical phenomena of ethane-nitrous oxide mixtures (1895); 1896 `W2063912895` experiments on condensation and critical phenomena (1896); 1897 `W2060775915` Kuenen's experiments on condensation and critical phenomena of mixtures (1897); 1903 `W3075786744` critical phenomena of partially miscible liquids (1903); 1904 `W3162788983` admixtures and the critical phenomena of simple substances (1904); 1908 `W4253228223` T. M. L. on van der Waals's equation of state and continuity theory (1908); 1910 `W1987588079` critical phenomena of ether (1910); 1910 `W3188610281` critical phenomena of a ternary system (1910); 1910 `W1656941162` critical phenomena of dissolution of mixtures under pressure (1910); 1910 `W3012224661` critical phenomena of dissolution of mixtures (1910, second record); 1913 `W2330110966` critical phenomena in binary systems (1913); 1917 `W3046800634` critical point and critical phenomena of air (1917)
- **Artificial Life** (seed 1987): 1986 `W2001024377` Langton's studying artificial life with cellular automata (1986), the programme's immediate precursor
- **Complexity Economics** (seed 1987): 1983 `W2338267152` Arthur, competing technologies and historical small events (1983 working paper)
- **Diverse Intelligence** (seed 2015): 1968 `W2011905369` Enlow on Wolff's law and the factor of architectonic circumstance (1968); 1970 `W2022050663` regeneration and differentiation by repressor migration in bioelectric fields (1970); 1983 `W209997589` bioelectricity and cartilage (1983); 1983 `W2006769369` morphogenesis and bioelectric polarity in Acetabularia (1983); 1992 `W2331464686` bioelectric potentials in plant morphogenesis (1992); 1995 `W2025429547` representation, goals and minimal cognition in animal robotics (1995); 1996 `W771341` Acetabularia plasma membrane as an integrating function (1996), bioelectric morphogenesis; 2000 `W2475143732` philosophical perspectives on representation, goals and minimal cognition (2000); 2003 `W2019819764` making decisions does not suffice for minimal cognition (2003); 2005 `W1525870543` action-based cognition in robots without sensors (2005); 2006 `W2102283162` Levin, bioelectrical controls of morphogenesis (2006); 2006 `W2141442097` van Duijn, Keijzer and Franken, principles of minimal cognition (2006); 2006 `W3023222503` principles of minimal cognition, second record (2006); 2006 `W2010142066` Levin, of minds and embryos; 2006 `W3006185881` strategies for studying biophysical signals in patterning (2006); 2007 `W2049656714` ion flows and regeneration (2007); 2007 `W1604315786` neural uncertainty and sensorimotor robustness in evolved agents (2007); 2008 `W2070836611` Adams, ions as regulators of morphogenesis (2008); 2008 `W2076535503` tail regeneration in Xenopus with bioelectric signals (2008); 2009 `W2050308603` bioelectric field and morphogen gradient in growth control (2009); 2010 `W2099205862` instructor cells inducing melanocyte conversion through membrane potential (2010); 2011 `W2149733855` transmembrane voltage controls eye patterning in Xenopus (2011); 2012 `W2101542661` Levin, morphogenetic fields in embryogenesis, regeneration and cancer (2012); 2014 `W2950173070` bioelectric controls of stem-cell function (2014)
- **Symbiogenesis & Holobiont Biology** (seed 1967): 1910 `W3214949894` Mereschkowski, theory of two plasms as the basis of symbiogenesis (1910); 1915 `W647577038` Reinheimer, Symbiogenesis; 1915 `W2500435556` review of Reinheimer's Symbiogenesis (1915); 1916 `W2507800072` review of Reinheimer's Symbiogenesis (1916); 1920 `W2499004715` Reinheimer, Symbiosis; 1963 `W3011244588` Barricelli's numerical testing of evolution theories (1963)
- **Actor-Network Theory** (seed 1986): 1984 `W2167757977` Callon, some elements of a sociology of translation (1984/86)
- **More-than-Human Anthropology** (seed 2000): 1999 `W2161451571` review of Abram's book grounding language in a sensuous, more-than-human world (1999), the notion the programme took up

### Undecided, for Wolfgang

- **Holland 1962 in the CAS canon** is what dates CAS's emergence to 1962. It is a precursor by this pass's
  definition (before the programme existed); whether precursor canon entries should feed G at all, or only from the
  seed, decides CAS, Complexity Science (Weaver 1948, canon share 1.0 at its 1947 emergence), Symbiogenesis
  (Mereschkowski 1905 and Kozo-Polyansky 1924 in the canon, emergence 1925) and Assemblage Theory (*A Thousand
  Plateaus* 1980, emergence 1979).
- **The core/application line between raters**: the enlarged eras mix the first pass's reading and mine, mine
  stricter by about 0.13 on average. Either re-judge the 37 first halves blind under one reading (free, about 900
  works) or accept the mixed values; the shapes of the series move little, their level in the enlarged eras does.
- **Older Cellular Automata vocabulary** (above): a recall extension that would move CA's emergence earlier.
- **Precursors in G** (decided for Diverse Intelligence on 2026-10-17: its precursors are out of every count but the precision samples (`../composite/README.md`, L1) and
  drawn as ancestors where the programme cites them, section “Exclusions by work id”): under this pass's correction precursors neither add nor
  subtract from emergence anywhere; the Phase Transitions precursors are the other case where counting them as
  generative would show in the curve before the seed.
- **Phase Transitions and DMRG**: the v2 exclusion of the density-matrix renormalisation group also removes DMRG
  studies of quantum phase transitions, which this pass counts as relevant; the British spelling still matches.

### Rerun

```
python3 -I scripts/early_sample.py            # early-tail samples for the current query versions (10 credits a request)
python3 -I scripts/early_view.py 9 --all-abs  # one programme's early tail for judging; --auth adds authors
python3 -I scripts/early.py --check 9         # validate one judgement file
python3 -I scripts/early.py                   # early.json
python3 -I scripts/early_carry.py <id>        # after a bump: carry early verdicts by work id
python3 -I scripts/early_preview.py           # emergence now and with the early-window correction (writes nothing)
python3 -I scripts/drop_set.py <id> '<clause>'    # the works a refinement would remove
python3 -I scripts/early_subset.py <id> '<query>' # the judged early-tail works a candidate would drop
python3 -I scripts/top_enlarge.py             # enlarge noise eras to 50 (10 credits each); --view <id> <era> to judge
python3 -I scripts/name_check.py              # names in verdict reasons against OpenAlex author lists
```

## Noise in the top decile: core, application, off-topic (2026-10-12)

**Status: complete.** Every programme's top-decile works were sampled per era and each work judged core,
application or off-topic; `noise.json` holds the shares, the factor `t_core` per era and per year, and every
verdict with its reason; since the second pass (above) 37 eras hold 50 judged works and the table below gives
current values. Five queries were refined in this pass (System Dynamics v2, Predictive Processing v5, Phase
Transitions v2, Resilience Thinking v4, Systems Ecology v4) and `series.json` is current for all of them;
four Ngram phrases were replaced or dropped and `ngram.json` rerun. Credits: 2 430 (3 868 → 1 438 left);
downloads 11.9 MB, most of it free abstract lookups.

**What the composite should do:** multiply T by `t_core` (per era, or `t_core_yearly`) *in place of* the
era's precision, since off-topic works are already out of it; U keeps the precision (`u_ontopic`).
`series.json` stays uncorrected by these shares (it is net only of the works excluded by id, above).

### Method

- **Samples** (`scripts/top_sample.py`, `top/samples/`): works matching the current query with
  `citation_normalized_percentile.is_in_top_10_percent:true`, per era to 1979, 1980–99, 2000–11 and
  2012–24: 25 by `sample` with seed 20261012 where an era has 15 or more, all of them where it has fewer
  (consecutive small eras in one request). The brief's 2000–24 era is split in two so that a change
  within it shows; `noise.json` also gives 2000–24 combined, weighted by count (`eras_brief`). Each
  sample costs 10 credits (a search is priced at 10, not 1).
- **Verdicts** (`top/judgements/<id>.v<N>.txt`, `<era> <index> <c|a|o|u> <reason>`), by six judging
  agents with one rubric and programme notes, abstracts read through `scripts/top_view.py` for every work
  the title could not decide: **core** develops the programme's theory, methods, concepts or
  self-understanding (reviews, critiques, histories, method work included; for theories of a phenomenon,
  work that establishes or tests the programme's claims about it); **application** uses them
  substantively to answer another field's question (reviews of the programme's use in one domain
  included); **off-topic** is a false match: another sense, a passing mention, a scraped list, a wrong
  or garbled record; **u** where nothing decides (left out of the shares; 133 of 3 055). Totals: 1 141
  core, 1 180 application, 601 off-topic.
- **Rubric line worth knowing:** a framework named in one sentence is off-topic here, where the
  precision judgements counted it relevant. This, and citation-rich noise from other fields, is why the
  top decile's off-topic share often exceeds 1 − precision (`offtopic_top` beside `offtopic_full`;
  Cybernetics 2000–24 0.60 against 0.36, Self-Organisation 0.49 against 0.13).
- **Calls applied across programmes:** a review of a programme's use in one field is application; a
  critique of the programme inside a work about something else is core; edited volumes where the
  programme is one chapter are off-topic; where no abstract exists but OpenAlex keywords name the
  concept, application rather than u; the same work can be core for one programme and application or
  off-topic for another (verdicts are per programme).
- **Query changes** were tested before they were made (`scripts/subset_check.py`): the candidate and the
  current query are both run on the already judged works and the indexed canon, so a drop is measured
  against OpenAlex's own drift since sampling (2 of PP's sampled works no longer match even the current
  query). After a bump, `scripts/carry_judgements.py` carries every verdict already given to the same
  work and lists the new ones (65 precision and 39 top-decile works, judged by an agent), `scripts/fill_judgements.py`
  fills them in. Recall is unchanged for all five.

### Core share of top-decile works

`t_core` = core / (core + application + off-topic). \* = every top-decile work of the era judged (exact,
not a sample); – = no top-decile works. Range over eras with at least 15 works: to 1979 0.23–0.87
(median 0.64), 1980–99 0.08–0.92 (median 0.50), 2000–24 0.02–0.91 (median 0.22).

| id | programme | to 1979 | 1980–99 | 2000–24 | 2000–11 | 2012–24 | top-decile works judged |
|---|---|---|---|---|---|---|---|
| 1 | Cybernetics | 0.37 | 0.19 | 0.07 | 0.12 | 0.04 | 125 |
| 4 | General Systems Theory | 0.23 | 0.25 | 0.10 | 0.05 | 0.13 | 100 |
| 5 | Systems Thinking | 0.18* | 0.36 | 0.10 | 0.14 | 0.09 | 112 |
| 6 | System Dynamics | 0.78* | 0.38 | 0.02 | 0.09 | 0.00 | 109 |
| 7 | Complexity Science | 0.00* | 0.35 | 0.16 | 0.17 | 0.16 | 81 |
| 8 | Chaos Theory | 0.68 | 0.58 | 0.28 | 0.28 | 0.27 | 125 |
| 9 | Complex Adaptive Systems | 0.00* | 0.36 | 0.11 | 0.25 | 0.04 | 102 |
| 10 | Network Science | 0.00* | 0.73* | 0.43 | 0.52 | 0.40 | 114 |
| 11 | Agent-Based Modelling | 0.00* | 0.42 | 0.20 | 0.21 | 0.20 | 109 |
| 12 | Active Inference | 0.00* | – | 0.87 | 0.67 | 0.88 | 44 |
| 13 | Second-order Cybernetics | 0.75* | 0.33 | 0.52 | 0.54 | 0.50 | 129 |
| 14 | Social Systems Theory | 0.46 | 0.40 | 0.23 | 0.33 | 0.14 | 150 |
| 16 | Bayesian Brain | 0.00* | 0.71* | 0.75 | 0.64 | 0.79 | 66 |
| 17 | Self-Organisation Theory | 0.87 | 0.45 | 0.12 | 0.16 | 0.09 | 125 |
| 18 | Predictive Processing | 0.00* | 0.20* | 0.91 | 0.88 | 0.92 | 56 |
| 22 | Phase Transitions & Critical Phenomena | 0.76 | 0.28 | 0.34 | 0.42 | 0.27 | 150 |
| 24 | Catastrophe Theory | 0.38 | 0.08 | 0.11 | 0.08 | 0.13 | 125 |
| 26 | Cellular Automata | 0.61 | 0.46 | 0.18 | 0.25 | 0.12 | 125 |
| 27 | Artificial Life | – | 0.56 | 0.44 | 0.40 | 0.48 | 150 |
| 28 | Self-Organised Criticality | 0.00* | 0.84 | 0.34 | 0.35 | 0.32 | 127 |
| 29 | Autopoiesis & Enactivism | 0.50* | 0.23 | 0.24 | 0.20 | 0.25 | 103 |
| 31 | Evolutionary Game Theory | 0.71 | 0.54 | 0.43 | 0.46 | 0.42 | 175 |
| 32 | Resilience Thinking | 0.33* | 0.40* | 0.22 | 0.46 | 0.17 | 83 |
| 33 | Complexity Economics | – | 0.92 | 0.66 | 0.71 | 0.60 | 100 |
| 37 | Operations Research & Systems Analysis | 0.42 | 0.49 | 0.14 | 0.21 | 0.10 | 175 |
| 38 | Systems Ecology | 0.68 | 0.48 | 0.17 | 0.25 | 0.12 | 94 |
| 39 | Diverse Intelligence | – | 0.00* | 0.50 | 0.33* | 0.52 | 36 |
| 40 | Symbiogenesis & Holobiont Biology | 0.71* | 0.67 | 0.19 | 0.36 | 0.16 | 107 |
| 41 | Gaia Theory | 1.00* | 0.71 | 0.36 | 0.58 | 0.22 | 76 |
| 43 | Planetary Boundaries & Tipping Points | 0.00* | – | 0.27 | 0.42 | 0.27 | 77 |
| 44 | Ecological Anthropology | 0.80 | 0.68 | 0.21 | 0.32 | 0.12 | 100 |
| 45 | Actor-Network Theory | 0.00* | 0.27 | 0.14 | 0.17 | 0.12 | 77 |
| 46 | More-than-Human Anthropology | – | 0.00* | 0.20 | 0.42 | 0.19 | 53 |
| 47 | Assemblage Theory & New Materialism | – | 0.00* | 0.17 | 0.61 | 0.16 | 51 |
| 48 | General & Critical Complexity | – | 0.75* | 0.09 | 0.12 | 0.08 | 54 |
| 49 | Complexity Sociology | 0.00* | 0.00* | 0.26 | 0.31* | 0.22 | 33 |
| 50 | Complexity & Organisation | 0.00* | 0.71 | 0.18 | 0.28 | 0.12 | 93 |
| 51 | Cynefin & Anthro-complexity | – | 0.00* | 0.11 | 0.20 | 0.08 | 42 |
| 52 | Commons & Polycentric Governance | 1.00* | 0.52 | 0.24 | 0.35 | 0.21 | 126 |
| 53 | Dynamic Systems Approach to Development | – | 0.52 | 0.21 | 0.40 | 0.12 | 100 |

Read with the sample size: a share from 25 works has a 95 % interval of up to ±0.2, from 50 works up to ±0.14
(`t_core_ci95`); the 37 enlarged eras mix two raters (see the second pass above).

### What it does to the generative series

`scripts/noise_preview.py` recomputes the composite's T with `t_core` in place of precision (same unit,
±4-year smoothing) and compares the peak, the 50 % window and the 2015–24 level against the maximum:

- **The late rise disappears** for System Dynamics (peak 2024 → 1997, late level 0.86 → 0.00: none of
  21 judged 2012–24 works develops the method), Systems Thinking (2024 → 1995), Dynamic Systems Approach
  (2024 → 1997), Complex Adaptive Systems (2012 → 2007, late 0.88 → 0.15), Social Systems Theory
  (2007 → 1996), Systems Ecology (2013 → 1978), General & Critical Complexity (2009 → 1997), Complexity &
  Organisation (late 0.88 → 0.34), Cybernetics (window 1949–97 → 1949–78, late
  0.46 → 0.06) and Gaia Theory (window to 2024 → to 2009).
- **Earlier peak:** Self-Organisation Theory 1987 → 1976, Phase Transitions 1982 → 1977, Resilience
  Thinking 2016 → 2010 (late 0.96 → 0.56), Commons 2017 → 1995 (late 0.94 → 0.67).
- **Unchanged in shape** where the late work is mostly core: Network Science, Agent-Based Modelling,
  Evolutionary Game Theory, the mind-and-brain programmes (Active Inference, Bayesian Brain, Predictive
  Processing), Autopoiesis & Enactivism, Artificial Life, Planetary Boundaries, the young social-theory
  programmes (46, 47).
- Second-order Cybernetics moves later (1996 → 2008): its 2000–24 top decile is half core, its 1980–99
  only a third.

### Patterns of noise, and the query changes

- **Applications dominate the late top decile** of the method programmes: SD models of supply chains,
  water, energy and hospitals; systems thinking in health and sustainability; CAS as a lens on health
  care; emergy accounting of farms and cities; ANT in information systems and education; Morin's complex
  thought in nursing and education journals; Cynefin used to classify problems. No query separates these:
  they are uptake, and `t_core` handles them.
- **Off-topic patterns fixed by a query change** (each tested: nothing core lost, canon recall the same):
  - System Dynamics v2: bare `World3` matched "world" or "Third-world" followed by footnote 3 (Ockham,
    nuclear weapons, arbitration law; about 80 of the 198 World3 matches have no SD context), now
    `World3 AND (Meadows OR model OR "limits to growth")`; vehicle and autopilot "system dynamics models"
    excluded by subfield (Automotive 2203, Aerospace 2202).
  - Phase Transitions v2: renormalisation-group *techniques* used as solvers in quantum chemistry, Kondo
    and nuclear physics (DMRG, NRG, SRG) and the RNG k-epsilon turbulence model, 11 of 35 off-topic
    top-decile works. Functional RG is kept: it carries core work (KPZ).
  - Predictive Processing v5: Gaussian "predictive process" models of spatial statistics, stemmed to
    predictive processing (5 of 14 off-topic top-decile works).
  - Resilience Thinking v4: the climate "regime shifts" of fisheries oceanography (decadal Pacific and
    North Sea regimes) entered through `fisheries OR marine`; 21 of 32 off-topic top-decile works, 11 of
    the 14 in 1980–99. The clause now needs a resilience-theory term (one core kelp-forest work lost).
  - Systems Ecology v4: social-ecological resilience records naming systems ecology as an origin, and
    species-interaction or green-infrastructure "ecological networks" (8 of 29 off-topic top-decile
    works; one application and two relevant precision works lost).
- **Tested and rejected:** Cybernetics without the bare adjective *cybernetic* (the source of most of its
  off-topic hits, from cybernetic payment networks to vaporwave) loses 19 of 54 relevant precision works;
  Social Systems Theory without the Physics field (Luhmann the planetary scientist) loses a misfiled core
  Luhmann record; Bayesian Brain's cue-integration clause gated to perception loses a core cue-combination
  paper; Active Inference without the computing subfields loses two active-inference robotics works.
- **Small patterns, not changed** (one or two works each, recorded for a later round): `NOT "Cross Ref"`
  for Agent-Based Modelling and Cellular Automata (scraped cited-by lists); `NOT "SFI Working Papers"`
  for Complexity Science; `NOT "complexity turns out"` for Complexity Sociology; `NOT "system dynamics"`
  for the Dynamic Systems Approach; "distributed ethnography" gated to SenseMaker or Snowden for Cynefin;
  ultracold-atom cavity self-ordering for Self-Organisation; "cultural ecologies" (learning and arts) for
  Ecological Anthropology; the namesake François Cilliers for General & Critical Complexity.
- **Pre-1980 records carrying a modern abstract** appear in nearly every programme's earliest era
  (a 1942 fusulinid paper with a complexity-in-general-practice abstract; 1884 and 1972 papers with
  scale-free keywords). Where those eras are small they are judged in full, so `t_core` there is exact.

### Ngram phrases

Replaced or dropped where the replacement is clearly better (reasons in `queries.json`, `ngram_history`):
`emergy` → `emergy analysis` (Systems Ecology: OCR noise for "energy", 1e-08 a year before the term
existed, as much as "systems ecology" itself in the 1960s); `synergetics` → `slaving principle`
(Self-Organisation: Buckminster Fuller's *Synergetics*); `diverse intelligence` dropped (generic, no rise
at 2015; `basal cognition` and `xenobots` stay); `critical complexity` dropped (generic before Morin and
Cilliers; two clean phrases stay). Kept, though imperfect: `artificial life` (a floor of about 7 % of its
peak before 1987, but no clean replacement of comparable size), `cultural ecology` (the heritage sense
after 2000), `more-than-human` and `new materialism` (idiomatic floors of 2–5 %), `dynamic field theory`
(physics, about 2 % of the programme's sum), `system dynamics model` (engineering).

### Undecided, for Wolfgang

- **Case studies** are decided: they count at half weight (`t_core_case`, section “Case studies at half
  weight” above).
- **Whether U should drop one-sentence framings** too: precision counts them as uptake; this review
  counts them off-topic in the top decile. Applying the stricter line to U would need the precision
  samples re-judged (free, about 3 000 works).
- **Small samples:** done for the 37 eras with 100 or more works and an interval wider than 0.35 (second pass,
  above); System Dynamics 2012–24, 0 of 21 core (interval 0–0.16), was narrow enough already.
- **A step at each era boundary:** `t_core_yearly` is a step function; the composite's ±4-year smoothing
  blurs it, but interpolating between era centres may be preferable.

### Rerun

```
python3 -I scripts/top_sample.py            # top-decile samples for current query versions (10 credits each)
python3 -I scripts/top_view.py 6            # a programme's samples for judging; --abs <era>:<i>,<i> or --all-abs
python3 -I scripts/noise.py --check 6       # validate one judgement file
python3 -I scripts/noise.py                 # noise.json
python3 -I scripts/subset_check.py <id> '<candidate query>' [--filter ...]   # what a refinement would drop
python3 -I scripts/carry_judgements.py <id> # after bump_query, sample.py, series.py and top_sample.py
python3 -I scripts/noise_preview.py         # T before and after, against composite/index.json
```

## Institutional activity (amendment of 2026-10-12)

**Status: complete.** `institutions/resolved.json` maps the institutions agents' 187 entries to OpenAlex;
`institutions/activity.json` holds yearly counts 1925–2026 per institution and programme. Credits: 1 332
(key budget left: 5 154).

- **Resolved:** 54 of 55 journals by ISSN (one list request), with earlier titles held as separate
  OpenAlex sources added as aliases (Journal of Cybernetics, Systems Research, Operational Research
  Quarterly, Naval Research Logistics Quarterly, Conservation Ecology); 2 of 33 conference series to a
  proceedings source (ALIFE, ECAL); all 58 institutes, 15 to an OpenAlex institution (name and country
  checked on the record) and 43 to their exact name searched in raw affiliation strings
  (`raw_affiliation_strings.search`, with a place name where the name alone is generic).
- **Counts:** a source counts all its works, attributed to each programme by the institution's share
  (`all_works` keeps the raw series, `dedication` is passed through unapplied); an institute counts
  works with that affiliation that match the programme's final query, no share. Each institute also has
  `all_affiliated_works`, without the query.
- **Not resolved:** *Journal of Systems Engineering / Journal of Applied Systems Analysis* (ISSN
  0308-9541 not in OpenAlex); 31 conference series have no proceedings source in OpenAlex; 34 societies
  and 7 degree programmes skipped as briefed; programme 42, named by three institutions, is not one of
  the 40 and is left out.
- **Coverage:** `first_year` per institution; `coverage_flag` marks those founded before 1990 whose
  counts start ten or more years after founding: MIT System Dynamics Group (founded 1956, first 1972),
  System Dynamics Group Bergen (1971, 1990), Centre de Sociologie de l'Innovation (1967, 1977), *General
  Systems* yearbook (1956, 1966; 5 works in OpenAlex), *Behavioral Science* (1956, 1985; 4 works),
  Domb–Green *Phase Transitions and Critical Phenomena* (1972, 1995; 30 works) and ALIFE proceedings
  (1987, 2013). The two systems journals are effectively missing from OpenAlex. The Biological Computer
  Laboratory has 9 affiliated works in all, 1 matching Cybernetics.
- **Caveats:** affiliation phrases can catch namesakes; CECAN's acronym matches a 1987 affiliation, and
  its programme counts are 0. Several institutes produce little matched output despite large totals
  (Mental Health Research Institute 2 125 works, 0 matching General Systems Theory; RAND 21 722, 27
  matching Operations Research), which is the amendment's point: presence without programme output adds
  nothing.

## Files

| file | content |
|---|---|
| `series.json` | per programme, yearly 1925–2026 (index 0 = 1925): `P_all` (matched works), `P_top10` (of those OpenAlex flags `is_in_top_10_percent`, a citation percentile within type, year and subfield; the composite scales it by the share of the judged sample that passes the pipeline's own bar, `top_bar.json`), `C` (works citing any canon ID); `precision` per era of the final query; `A` null; counts as fetched less the works excluded by id (`excluded` per programme) |
| `queries.json` | per programme: final query, extra filter, version, status, `accepted_note` where an era stays below 0.7, Ngram phrases, every replaced version with the reason |
| `precision.json` | per query version and era: y/n/u, precision y/(y+n), each sampled work with its verdict and one-line reason; `final` = the version used |
| `samples/`, `judgements/` | the 25-work samples (seed 20261012) per version and era, and the verdict files they were compiled from |
| `canon.json` | per programme: the canon's works from `canon_research/` (the frozen site works, `source` “works.json” with the `works_id` they had there, and the works named by histories, with the fetched `source_url` and a paraphrase), each with an OpenAlex ID, confidence and edition aliases; `cites_ids` (the set C uses); `recall` (OpenAlex) and `recall_local` |
| `c_by_work.json` | C per canon work (primary ID plus aliases), yearly, with totals |
| `peaks.json` | P and C peak years and 80 % windows per programme, and C without its most-cited canon work (the table below) |
| `ngram.json` | B: each phrase's yearly share 1920–2022 and each programme's sum |
| `denominator.json` | OpenAlex works per publication year, 1920–2026 |
| `a_check.json` | the test that stopped A |
| `institutions/resolved.json`, `institutions/activity.json` | institutions mapped to OpenAlex, and their yearly activity per programme (`scripts/inst_resolve.py`, `scripts/inst_activity.py`) |
| `canon_candidates.json`, `canon_overrides.json`, `canon_research/` | candidates behind the canon, 14 hand-picked primary records and 2 exclusions, and the canon's own list: `site-works.json`, frozen, and the research agents' `group-*.json` |
| `early.json`, `early/` | early-tail verdicts per programme and decade, precursors with ids (section above); `early/samples/`, `early/judgements/`, `early/preview.txt` (emergence now and corrected), `early/enlarged_compare.txt`, `early/rater_check.txt`, `early/candidates.json` (the tested queries), `early/baseline_versions.json` |
| `exclusions.json`, `exclusions/` | matched works taken out of the counts by id, judged off-topic or precursor, with the counts subtracted per year (section “Exclusions by work id”); `exclusions/<id>.txt` the verdicts, `<id>.list.json` the listed records |
| `noise.json`, `top/` | core / application / off-topic among top-decile works per era, `t_core`, every verdict (section above), and each work's `bar_pass` with the era's `top_pass` and `t_core_bar`; `top/samples/`, `top/judgements/` |
| `top_bar.json` | the pipeline's own top-decile bar: per subfield and measured year the bar and its source, the articles and relative error behind it, the step ratios, the validation and each judged work's pass weight (`scripts/top_bar.py`, section “The pipeline's own top-decile bar”) |
| `canon_top.json` | per programme, the canon records among its flagged top-decile matches, and those that count in the canon only, by year (`scripts/canon_top.py`; section “The language round”) |
| `languages.json` | per programme, its matches, canon citers and judged top-decile works by language, the probes of the named schools, and the schools of real size (`scripts/languages.py`) |
| `case_tags.json`, `case/` | case-study tags with programme, era, verdict and reason, and `t_core_case` / `core_share_case` in `noise.json` and `early.json` (section “Case studies at half weight”); `case/tags_<id>.txt` are the source lists |
| `scripts/`, `cache/` | the pipeline, and every API response keyed by its URL without the key; `cache/ledger.jsonl` logs each request with bytes and credits |

## Rerun

From this folder, in fish or bash. Every script reads from `cache/` first and never repeats a cached
request, so a rerun costs nothing; an OpenAlex API key, if one is configured, is added to OpenAlex
requests only and never written anywhere (keep it out of the repository). A batch stops when fewer than 50 credits remain.

```
python3 -I scripts/ngram.py             # B
python3 -I scripts/denominator.py
python3 -I scripts/canon_resolve.py     # free autocomplete and work lookups, from canon_research/ only
python3 -I scripts/canon.py             # canon.json (keeps recall); --check compares instead of writing
python3 -I scripts/sample.py            # precision samples for current query versions
python3 -I scripts/judge_view.py 32     # prints a programme's samples with abstract context for judging
python3 -I scripts/precision.py
python3 -I scripts/recall.py            # final queries only; --local for the free approximation
python3 -I scripts/exclusions.py       # exclusions.json from exclusions/<id>.txt (free singletons); --list, --cites, --show to judge
python3 -I scripts/series.py C P_all P_top10
python3 -I scripts/c_by_work.py
python3 -I scripts/peaks.py
python3 -I scripts/top_bar.py works     # the judged top-decile works' citations and subfields (1 credit a hundred)
python3 -I scripts/top_bar.py bars      # the subfields' citation distributions not yet cached
python3 -I scripts/top_bar.py           # top_bar.json, then the pass weights into noise.json and early.json
```

`python3 -I WORK/importance/biblio/scripts/canon_check.py`, from the repository root (what `tests/canon.test.ts`
runs), confirms that the canon's inputs, `canon.json` and the composite read no `src/data/works.json`.

A query change goes through `scripts/bump_query.py <id> '<query>' '<reason>'`, then a new sample,
judgement file `judgements/<id>.v<N>.txt` (`<era> <index> <y|n|u> <reason>`), and `"status": "final"`.

## How it was done

- **Queries:** OpenAlex `title_and_abstract.search` with quoted phrases, AND, OR, NOT and
  parentheses. 40 drafts; 30 were refined over up to four rounds (reasons per version in
  `queries.json`).
- **Precision:** 25 works per era (to 1979, 1980–99, 2000–26) per query version, `sample` with a
  fixed seed; 88 query versions and 264 version-eras judged (the five versions of 2026-10-12 carry earlier verdicts for works sampled again). Cybernetics and Chaos Theory v1 were judged by me, the rest
  by judging agents with one shared rubric and a reason per work. y when the work engages the
  programme's concepts, methods, people or institutions in its sense, applications elsewhere
  included (catastrophe theory in rock mechanics is y); n for homonyms, affiliations, journal or
  company names, stemming or cross-sentence matches and passing mentions; u (unclear, excluded
  from the denominator) when there is nothing to judge. An era below 0.7 with at least 25 hits
  was refined; where a further change would only cut genuine hits, or the noise is in records no
  query can exclude, it was accepted with an `accepted_note`.
- **Canon:** the measurement's own list, `canon_research/` (`../composite/README.md`, “The canon”):
  640 works over the 50 programmes and Operations Research (164 papers and books the site showed when
  each canon was resolved, frozen in `site-works.json`, and 476 named by histories in `group-*.json`;
  `canon.json` keeps 638 after its exclusions), 613 resolved with free OpenAlex autocomplete and work lookups. C counts citations to the primary
  record and up to five edition aliases.
- **C** uses `cites:` with all of a programme's IDs (1 credit per programme); `c_by_work.json` repeats
  it per work (461 credits) so the composite can see which work drives C.
- **B:** Google Books Ngram, English 2022 corpus, smoothing 0, case-insensitive totals, 1920–2022,
  95 phrases in 12 requests.

## Results

### Precision and recall

Final precision per era (to1979 / 1980–99 / 2000–26; * = fewer than 25 hits, all judged), recall
of the final query against the programme's indexed canon (OpenAlex, authoritative), canon resolved.

| id | programme | final | precision | recall | canon |
|---|---|---|---|---|---|
| 1 | Cybernetics | v4 | 0.95/0.81/0.64 | 0.25 (3/12) | 12/13 |
| 4 | General Systems Theory | v1 | 0.95/0.91/0.91 | 0.67 (6/9) | 9/10 |
| 5 | Systems Thinking | v1 | 0.73/0.85/0.60 | 0.42 (5/12) | 12/13 |
| 6 | System Dynamics | v2 | 0.86/0.91/0.95 | 0.15 (2/13) | 13/13 |
| 7 | Complexity Science | v3 | 0.64/0.84/0.91 | 0.09 (1/11) | 11/12 |
| 8 | Chaos Theory | v3 | 0.46/1.00/0.87 | 0.21 (3/14) | 14/14 |
| 9 | Complex Adaptive Systems | v1 | 0.83*/1.00/1.00 | 0.46 (5/11) | 11/12 |
| 10 | Network Science | v3 | 0.18*/0.71/0.96 | 0.23 (3/13) | 13/13 |
| 11 | Agent-Based Modelling | v1 | 0.08/0.91/0.96 | 0.46 (5/11) | 11/11 |
| 12 | Active Inference | v3 | 0.00*/0.00*/0.88 | 0.69 (9/13) | 13/13 |
| 13 | Second-order Cybernetics | v3 | 0.69*/0.91/0.89 | 0.33 (2/6) | 6/8 |
| 14 | Social Systems Theory | v3 | 0.72/0.73/0.80 | 0.27 (4/15) | 15/15 |
| 16 | Bayesian Brain | v2 | 0.00*/0.79/0.75 | 0.39 (5/13) | 13/13 |
| 17 | Self-Organisation Theory | v3 | 0.96/0.88/0.88 | 0.08 (1/13) | 13/13 |
| 18 | Predictive Processing | v5 | 0.00*/0.10*/0.88 | 0.31 (4/13) | 13/13 |
| 22 | Phase Transitions & Critical Phenomena | v3 | 0.96/0.75/0.76 | 0.56 (10/18) | 18/18 |
| 24 | Catastrophe Theory | v2 | 1.00/0.91/0.95 | 0.64 (7/11) | 12/13 |
| 26 | Cellular Automata | v2 | 0.88/0.96/0.86 | 0.64 (7/11) | 11/12 |
| 27 | Artificial Life | v2 | 0.00*/0.91/0.87 | 0.42 (5/12) | 12/13 |
| 28 | Self-Organised Criticality | v1 | 0.14*/1.00/0.86 | 0.85 (11/13) | 13/13 |
| 29 | Autopoiesis & Enactivism | v3 | 0.68/0.87/0.83 | 0.77 (10/13) | 13/13 |
| 31 | Evolutionary Game Theory | v2 | 0.65/0.78/0.92 | 0.54 (7/13) | 14/14 |
| 32 | Resilience Thinking | v4 | 0.27*/0.17*/0.88 | 0.73 (8/11) | 11/11 |
| 33 | Complexity Economics | v1 | –*/0.91/0.84 | 0.46 (5/11) | 12/12 |
| 37 | Operations Research & Systems Analysis | v3 | 0.88/0.60/0.67 | 0.18 (2/11) | 11/12 |
| 38 | Systems Ecology | v4 | 0.74/0.70/0.78 | 0.33 (3/9) | 9/13 |
| 39 | Diverse Intelligence | v2 | 1.00*/0.50*/0.75 | 0.55 (6/11) | 11/12 |
| 40 | Symbiogenesis & Holobiont Biology | v1 | 0.64/0.87/0.91 | 0.46 (5/11) | 11/13 |
| 41 | Gaia Theory | v1 | 0.71*/0.76/0.83 | 0.64 (7/11) | 11/14 |
| 43 | Planetary Boundaries & Tipping Points | v4 | 0.25*/0.00*/0.70 | 0.69 (9/13) | 13/13 |
| 44 | Ecological Anthropology | v3 | 0.79/0.62/0.70 | 0.17 (2/12) | 12/13 |
| 45 | Actor-Network Theory | v2 | 0.47*/0.82/0.95 | 0.31 (4/13) | 13/13 |
| 46 | More-than-Human Anthropology | v2 | 1.00*/0.12*/0.88 | 0.17 (2/12) | 12/12 |
| 47 | Assemblage Theory & New Materialism | v2 | 1.00*/0.00*/0.96 | 0.36 (4/11) | 11/11 |
| 48 | General & Critical Complexity | v3 | 0.89*/0.92/0.92 | 0.11 (2/18) | 18/18 |
| 49 | Complexity Sociology | v3 | 0.00*/0.33*/0.64 | 0.50 (5/10) | 11/11 |
| 50 | Complexity & Organisation | v3 | 0.00*/0.65/0.88 | 0.23 (3/13) | 13/13 |
| 51 | Cynefin & Anthro-complexity | v2 | 0.00*/0.00*/0.79 | 0.38 (3/8) | 8/11 |
| 52 | Commons & Polycentric Governance | v2 | 0.91*/0.79/0.88 | 0.39 (5/13) | 13/13 |
| 53 | Dynamic Systems Approach to Development | v2 | 0.00*/0.83/0.80 | 0.39 (5/13) | 13/13 |

- **Precision:** 73 of the 89 eras with at least 25 hits reach 0.7. Lowest: Agent-Based Modelling
  to1979 0.08 (before the programme; misdated records), Operations Research 1980–99 0.60 and Systems Thinking 2000–26 0.60
  (the name in passing in a large field), Chaos Theory to1979 0.61, Ecological Anthropology
  1980–99 0.62, Symbiogenesis to1979 0.64, Cybernetics 2000–26 0.64, Complexity Sociology
  2000–26 0.64. Eras before a programme exists are noise by construction and are scaled to near
  zero by the correction.
- **Recall:** 0.08–0.85, median 0.38; 10 of 40 reach 0.6. Lowest: Self-Organisation Theory 1/13,
  Complexity Science 1/11, System Dynamics 2/13, Social Systems Theory 2/12, More-than-Human
  Anthropology 2/12, Ecological Anthropology 2/12, Operations Research 2/11, General & Critical
  Complexity 2/11. The cause is structural: founding works predate their programme's vocabulary
  (Lorenz's “Deterministic Nonperiodic Flow” never says chaos), and OpenAlex book records carry no
  abstract and no subtitle (Haken's *Synergetics: An Introduction…* is indexed as “Synergetics”).
  P measures discourse under the name, C uptake of the founding works; the 0.6 target asks P to do
  C's job, and I read low recall as a reason to weight C, not as a defect of P. Known gap: Holling
  1973 is not matched by the Resilience Thinking query.

### P and C peaks against paradigms.json

**The table and the readings below are of 2026-10-12**, against the stated dates and canons of that day;
`peaks.json` holds the peaks against the current dates and canons (refreshed 2026-10-15). Second-order
Cybernetics' C now peaks in 2009 (2000–14), with *Laws of Form* its top work at 35 %.

P = (P_all + 9 · P_top10) × era precision, C = citing works; both per million OpenAlex works of the
year, five-year triangular smoothing, peaks over 1925–2024 (P) and 1925–2023 (C). “C without top
work” sums the per-work series without the most-cited canon work (works citing two canon works
count twice). Flags: a peak more than ten years outside the stated peak window, or P in 2024 still
at 20 % or more of its maximum for a programme with an end year.

| id | programme | stated start / peak / end | P peak (80 % window) | C peak (80 % window) | C without top work | top work's share of C | P 2024 vs P max | flags |
|---|---|---|---|---|---|---|---|---|
| 1 | Cybernetics | 1943 / 1946–1960 / 1980 | 1966 (1964–1971) | 2022 (2019–2023) | 1986 (1973–1990) | 0.44 (A Logical Calculus of the Ideas Immanent) | 42% | C peak 62 y after window; P 2024 at 42% of max despite end 1980 |
| 4 | General Systems Theory | 1949 / 1954–1972 / 1988 | 1974 (1973–1975) | 2020 (2010–2023) | 2021 (2011–2023) | 0.5 (General System Theory: Foundations, Deve) | 20% | C peak 48 y after window |
| 5 | Systems Thinking | 1968 / 1981–1995 / ongoing | 2024 (2019–2024) | 2001 (1995–2012) | 1995 (1993–2007) | 0.55 (The Fifth Discipline: The Art and Practi) | 100% | P peak 29 y after window |
| 6 | System Dynamics | 1956 / 1961–1975 / ongoing | 2023 (2017–2024) | 2012 (2005–2017) | 1977 (1973–1978) | 0.4 (Business Dynamics: Systems Thinking and ) | 98% | P peak 48 y after window; C peak 37 y after window |
| 7 | Complexity Science | 1972 / 1984–2000 / ongoing | 2007 (2005–2018) | 2011 (1996–2022) | 2007 (1995–2014) | 0.24 (The Death and Life of Great American Cit) | 71% | C peak 11 y after window |
| 8 | Chaos Theory | 1963 / 1975–1990 / 2000 | 1993 (1990–1998) | 1992 (1987–1997) | 1992 (1989–1997) | 0.33 (The Fractal Geometry of Nature) | 47% | P 2024 at 47% of max despite end 2000 |
| 9 | Complex Adaptive Systems | 1986 / 1992–2005 / ongoing | 2012 (2003–2020) | 2003 (2001–2012) | 2007 (2003–2014) | 0.75 (Adaptation in Natural and Artificial Sys) | 79% |  |
| 10 | Network Science | 1998 / 2001–2012 / ongoing | 2018 (2012–2024) | 2014 (2009–2022) | 2013 (2007–2021) | 0.27 (Collective dynamics of ‘small-world’ net) | 83% |  |
| 11 | Agent-Based Modelling | 1990 / 2000–2026 / ongoing | 2015 (2010–2023) | 2012 (2004–2021) | 2012 (2003–2018) | 0.18 (Dynamic models of segregation) | 77% |  |
| 12 | Active Inference | 2005 / 2010–2026 / ongoing | 2023 (2020–2024) | 2023 (2020–2023) | 2022 (2019–2023) | 0.39 (The free-energy principle: a unified bra) | 99% |  |
| 13 | Second-order Cybernetics | 1968 / 1974–1988 / 2000 | 1996 (1995–1998) | 2007 (2000–2023) | 2011 (2006–2013) | 0.65 (Autopoiesis and Cognition: The Realizati) | 31% | C peak 19 y after window; P 2024 at 31% of max despite end 2000 |
| 14 | Social Systems Theory | 1951 / 1984–1998 / 2000 | 2008 (1999–2013) | 1978 (1969–1984) | 2001 (1998–2012) | 0.38 (The Social System) | 53% | P 2024 at 53% of max despite end 2000 |
| 16 | Bayesian Brain | 1995 / 2004–2013 / 2015 | 2019 (2016–2023) | 2020 (2017–2023) | 2020 (2016–2022) | 0.22 (The Bayesian brain: the role of uncertai) | 71% | P 2024 at 71% of max despite end 2015 |
| 17 | Self-Organisation Theory | 1967 / 1971–1985 / 2000 | 1986 (1984–1992) | 1987 (1981–1993) | 2006 (2004–2011) | 0.21 (Self-Organization in Nonequilibrium Syst) | 39% | P 2024 at 39% of max despite end 2000 |
| 18 | Predictive Processing | 1999 / 2013–2022 / ongoing | 2023 (2016–2024) | 2023 (2019–2023) | 2022 (2019–2023) | 0.22 (Whatever next? Predictive brains, situat) | 98% |  |
| 22 | Phase Transitions & Critical Phenomena | 1925 / 1966–1985 / ongoing | 1977 (1975–1987) | 1981 (1973–1988) | 1975 (1973–1982) | 0.18 (Theory of dynamic critical phenomena) | 25% |  |
| 24 | Catastrophe Theory | 1965 / 1972–1978 / 1985 | 1978 (1977–1980) | 1979 (1978–1984) | 1980 (1978–1990) | 0.27 (Structural Stability and Morphogenesis: ) | 10% |  |
| 26 | Cellular Automata | 1948 / 1970–1990 / 2005 | 1997 (1991–2012) | 1990 (1986–1998) | 1990 (1987–1997) | 0.29 (Theory of Self-Reproducing Automata) | 57% | P 2024 at 57% of max despite end 2005 |
| 27 | Artificial Life | 1987 / 1990–2000 / 2010 | 1998 (1994–2006) | 2008 (2002–2014) | 2002 (2000–2005) | 0.58 (Flocks, herds and schools: A distributed) | 27% | P 2024 at 27% of max despite end 2010 |
| 28 | Self-Organised Criticality | 1987 / 1990–2000 / 2010 | 1997 (1993–2000) | 2000 (1994–2007) | 2001 (1997–2007) | 0.38 (Self-organized criticality: An explanati) | 15% |  |
| 29 | Autopoiesis & Enactivism | 1972 / 1980–1995 / ongoing | 2022 (2015–2024) | 2020 (2007–2023) | 2020 (2008–2023) | 0.33 (The Embodied Mind: Cognitive Science and) | 93% | P peak 27 y after window; C peak 25 y after window |
| 31 | Evolutionary Game Theory | 1973 / 1982–2000 / ongoing | 2023 (2022–2024) | 2004 (1999–2014) | 2009 (2000–2016) | 0.26 (The Evolution of Cooperation) | 97% | P peak 23 y after window |
| 32 | Resilience Thinking | 1973 / 2002–2026 / ongoing | 2017 (2012–2024) | 2021 (2017–2023) | 2019 (2012–2023) | 0.32 (Resilience and stability of ecological s) | 96% |  |
| 33 | Complexity Economics | 1987 / 1994–2010 / ongoing | 2004 (2000–2008) | 2003 (2000–2012) | 2005 (2000–2013) | 0.34 (Competing Technologies, Increasing Retur) | 26% |  |
| 37 | Operations Research & Systems Analysis | 1937 / 1947–1965 / 1975 | 1958 (1957–1974) | 1973 (1966–1979) | 1973 (1969–1980) | 0.31 (Dynamic Programming) | 35% | P 2024 at 35% of max despite end 1975 |
| 38 | Systems Ecology | 1953 / 1964–1974 / 1995 | 2014 (2004–2017) | 1977 (1974–1981) | 1976 (1974–1979) | 0.43 (The strategy of ecosystem development) | 58% | P peak 40 y after window; P 2024 at 58% of max despite end 1995 |
| 39 | Diverse Intelligence | 2015 / 2020–2026 / ongoing | 2021 (2020–2024) | 2023 (2022–2023) | 2023 (2022–2023) | 0.19 (A scalable pipeline for designing reconf) | 90% |  |
| 40 | Symbiogenesis & Holobiont Biology | 1967 / 2007–2016 / ongoing | 2022 (2017–2024) | 2021 (2018–2023) | 2020 (2017–2023) | 0.22 (Animals in a bacterial world, a new impe) | 88% |  |
| 41 | Gaia Theory | 1972 / 1979–1991 / ongoing | 2005 (2002–2010) | 1993 (1990–1996) | 1992 (1989–1995) | 0.29 (Oceanic phytoplankton, atmospheric sulph) | 76% | P peak 14 y after window |
| 43 | Planetary Boundaries & Tipping Points | 2000 / 2008–2026 / ongoing | 2023 (2020–2024) | 2023 (2021–2023) | 2023 (2022–2023) | 0.25 (A safe operating space for humanity) | 91% |  |
| 44 | Ecological Anthropology | 1963 / 1968–1979 / 1985 | 1978 (1977–1979) | 1981 (1977–1985) | 1983 (1976–1986) | 0.29 (Agricultural Involution: The Processes o) | 17% |  |
| 45 | Actor-Network Theory | 1986 / 1986–2005 / ongoing | 2015 (2010–2019) | 2020 (2012–2023) | 2012 (2004–2022) | 0.29 (Reassembling the Social: An Introduction) | 67% | C peak 15 y after window |
| 46 | More-than-Human Anthropology | 2000 / 2013–2020 / ongoing | 2023 (2022–2024) | 2022 (2020–2023) | 2021 (2019–2023) | 0.32 (Staying with the Trouble: Making Kin in ) | 95% |  |
| 47 | Assemblage Theory & New Materialism | 1997 / 2006–2016 / ongoing | 2021 (2018–2023) | 2021 (2018–2023) | 2022 (2019–2023) | 0.35 (A Thousand Plateaus: Capitalism and Schi) | 77% |  |
| 48 | General & Critical Complexity | 1977 / 1990–2016 / ongoing | 2022 (2008–2024) | 2021 (2009–2022) | 2021 (2019–2022) | 0.14 (Introduction à la pensée complexe) | 90% |  |
| 49 | Complexity Sociology | 1992 / 2003–2014 / ongoing | 2006 (2003–2006) | 2020 (2017–2022) | 2019 (2016–2021) | 0.34 (Complexity Theory and the Social Science) | 66% |  |
| 50 | Complexity & Organisation | 1991 / 1995–2008 / ongoing | 2018 (2007–2023) | 2008 (2003–2014) | 2006 (2003–2013) | 0.3 (The art of continuous change: linking co) | 80% |  |
| 51 | Cynefin & Anthro-complexity | 1999 / 2007–2021 / ongoing | 2024 (2022–2024) | 2010 (2006–2021) | 2009 (2005–2012) | 0.4 (The new dynamics of strategy: sense-maki) | 100% |  |
| 52 | Commons & Polycentric Governance | 1961 / 1990–2012 / ongoing | 2018 (2011–2024) | 2020 (2012–2023) | 2020 (2012–2023) | 0.31 (The Tragedy of the Commons) | 80% |  |
| 53 | Dynamic Systems Approach to Development | 1987 / 1994–2003 / 2015 | 2023 (2009–2024) | 2002 (1997–2012) | 2009 (2001–2012) | 0.4 (A Dynamic Systems Approach to the Develo) | 93% | P peak 20 y after window; P 2024 at 93% of max despite end 2015 |

What contradicts paradigms.json, in order of weight:

- **End years.** Eleven programmes with an end year are still at 27–93 % of their P maximum in 2024:
  Dynamic Systems Approach to Development (93 %, end 2015), Bayesian Brain (71 %, 2015), Systems
  Ecology (58 %, 1995), Cellular Automata (57 %, 2005), Social Systems Theory (53 %, 2000), Chaos
  Theory (47 %, 2000), Cybernetics (42 %, 1980), Self-Organisation Theory (39 %, 2000), Operations
  Research (35 %, 1975), Second-order Cybernetics (31 %, 2000), Artificial Life (27 %, 2010). The
  names stay in use after the programme, as the dataset defines it, has dispersed; whether that
  counts as the programme continuing is a decision for the data review, not for this series.
  Catastrophe Theory (10 %), Ecological Anthropology (17 %) and Self-Organised Criticality (15 %)
  do fall away as stated.
- **Peaks decades after the stated window:** System Dynamics (P 2023 against 1961–75; but C
  without Sterman's textbook peaks 1977), Systems Ecology (P 2014 against 1964–74, driven by emergy
  accounting; C peaks 1977, inside the window), Systems Thinking (P 2024 against 1981–95; C 2001,
  1995 without *The Fifth Discipline*), Autopoiesis & Enactivism (P 2022, C 2020 against 1980–95),
  Evolutionary Game Theory (P 2023 against 1982–2000; C 2004), Dynamic Systems Approach (P 2023
  against 1994–2003; C 2002). For these, C sits near the stated window and P is pulled late by
  applied uses of the vocabulary.
- **Peaks a decade or so late:** Gaia Theory P 2005 (C 1993, two years after 1979–91),
  Second-order Cybernetics P 1996 and C 2007 (65 % of C is Maturana and Varela's *Autopoiesis and
  Cognition*), Social Systems Theory P 2008 (C 1978, from Parsons), Actor-Network Theory C 2020
  (P 2015, ten years after its 1986–2005 window), Complexity Science C 2011 and P 2007 (stated
  1984–2000).
- **Cybernetics:** P peaks 1966 (1964–71), six years after the stated window; C peaks 2022, but
  44 % of its citations go to McCulloch and Pitts 1943, now cited by machine learning; without it
  C peaks 1986.
- **Confirmed:** Catastrophe Theory (P 1978, C 1979, stated 1972–78), Chaos Theory (P 1993, C 1992,
  stated 1975–90; three years late), Self-Organised Criticality (1997/2000), Phase Transitions
  (1977/1981), Complexity Economics (2004/2003), Ecological Anthropology (1978/1981), General
  Systems Theory P 1974, and every programme stated as ongoing whose peak lies in the 2020s.

## Deviations from the method, and findings about the tools

- **A is stopped.** `group_by=authorships.author.id` reports `meta.groups_count` as the number of
  groups on the page, capped at 200: it matched the listed distinct authors where a bin had 152
  (General Systems Theory 1970–74) and returned 200 against 877 listed for 2010–14; with
  `cursor=*` it is still 200. A full count needs cursor paging at 10 credits per 200 authors, far
  beyond budget for the large programmes. A's weight goes to P, as the method foresees without A.
- **OpenAlex prices a search as 10 credits** (help.openalex.org/access/example-costs): every request
  with `title_and_abstract.search` costs 10, list or group_by; `cites:` group_bys cost 1; work
  lookups and autocomplete are free. The anonymous budget is per IP and was shared with another
  agent in the morning.
- **`sample` reports `meta.count` as the sample size**; era hit counts come from P_all.
- **OpenAlex stems unquoted words too, and phrase matching ignores stopwords and punctuation**
  (`enactive` matched “enacted”, `synergetics` “synergetic”, “complexity turn” “complexity turns
  out”, “period doubling” “period. Doubling”). Queries gate such terms with AND or exclude namesakes
  with NOT; both work inside the filter.
- **Noise no query fixes:** records whose abstracts are indexed but not exposed (Elsevier), old
  records whose “abstract” is a scraped cited-by list (excluded with `NOT "Cross Ref"` where it
  mattered), records carrying another work's abstract, and modern works with placeholder years
  (often 1970). They depress early-era precision and are handled by the correction.
- **Extra filters:** System Dynamics excludes the Energy field (power-system dynamics) and, since v2, the
  Automotive and Aerospace Engineering subfields (vehicle dynamics); the Dynamic
  Systems Approach keeps Psychology, Neuroscience, Social Sciences and Arts and Humanities. Both
  drop works without a primary topic.
- **Canon matching:** primary = DOI hit, else the most-cited candidate with title similarity ≥ 0.85
  and a shared author surname; else an exact title near the year on a record with no authors or
  names in another script (Ostrom's records list her in Cyrillic), or, for distinctive titles,
  a citation-bearing record listing a reviewer (Latour's *We Have Never Been Modern* has 9 317
  citations on a record without authors). 14 primary records set by hand. 25 unresolved, mostly pre-1930,
  non-English or grey literature (Tsien's *Engineering Cybernetics*, Bogdanov's *Tectology*,
  Mereschkowski 1905, Dantzig 1951, Snowden and Boone 2007; Morin's *La Méthode* I was resolved by hand on
  2026-10-15).
- **Canon details from memory, to check:** the research agents fetched every `source_url` but filled
  some titles, years and most DOIs from memory where the page lacked them (Lovelock and Epton 1975,
  Doolittle 1981, Dawkins 1982, Odum and Pinkerton 1955, Lenton 2019, Steffen 2018, Armstrong
  McKay 2022, Wang-Erlandsson 2022, Kohn 2007, Arthur 1999 “Complexity and the Economy”). A
  resolved record confirms the title; the claim that the work is constitutive rests on the cited
  page. Several entries for General & Critical Complexity, Complexity Sociology, Complexity &
  Organisation, Cynefin and More-than-Human Anthropology rest on pages that list a work without
  calling it a landmark.
- **C is dominated by single works in places** (`peaks.json`, `C_top_work`): Holland's *Adaptation
  in Natural and Artificial Systems* is 75 % of Complex Adaptive Systems' C, Maturana and Varela 65 %
  of Second-order Cybernetics', *The Fifth Discipline* 55 % of Systems Thinking's, Bertalanffy's
  *General System Theory* 50 %. C per million also rises with reference-list length, which has
  grown over the decades; the composite may want a citations-made denominator.
- **Denominator anomaly:** OpenAlex dates 33.0 million works to 2026, against 14.8 million for 2025
  and 11.1 million for 2024, with the year not over; peaks above stop at 2024. Treat 2025–26 per
  million values as unreliable.
- **Ngram:** some phrases carry namesakes the queries exclude (“system dynamics model” in
  engineering, “cultural ecology”); their B series is weaker. Four ambiguous phrases were replaced or
  dropped on 2026-10-12 (section above). Book discourse
  lags journals: thirteen programmes' smoothed Ngram peaks lie more than ten years after the
  stated window (largest: System Dynamics, Second-order Cybernetics, Self-Organisation Theory,
  Systems Thinking); face tests pass (Cybernetics 1966, Catastrophe Theory 1980, Chaos Theory 1997).
- Ten credits went on a test sample of a superseded Dynamic Systems draft, eight on field-name
  lookups, 130 on the A check; all are in the cache.

## Names and terms used in an unrelated sense

Cybernetics (institute, faculty and journal names; “cybernetic risk”; the metabolic “cybernetic
modelling” school; cyborg sense), Self-Organisation Theory (“synergetic” for synergistic),
Predictive Processing (“predict process” by stemming; predictive coding in codecs and cDNA), Active
Inference (thermodynamic free energy principle), Autopoiesis & Enactivism (laws “enacted”; Bruner's
enactive stage), Second-order Cybernetics (eigenforms in number theory), Network Science
(preferential attachment of cells and atoms; journal names; community detection in health
screening), Actor-Network Theory (Greimas's actants), Cellular Automata (quantum-dot cellular
automata), Artificial Life (artificial life support; boid snakes), Gaia Theory (the ESA telescope,
kept out), Planetary Boundaries (the planetary boundary layer; turbomachinery tip cascades), Phase Transitions
(DMRG, NRG and SRG as numerical solvers; the RNG turbulence model), Resilience Thinking (the climate
regime shifts of fisheries oceanography), Systems Ecology (species-interaction ecological networks),
System Dynamics (World3 as “world” plus footnote 3; vehicle system dynamics), Predictive Processing
(spatial-statistics predictive processes), Self-Organisation Theory (“energy dissipating structures” of
hydraulics and crash design, stemmed onto dissipative structures), Catastrophe Theory (Orgel's “error catastrophe”
theory of ageing; geological catastrophism), Phase Transitions (the RNG k-ε turbulence models in all spellings;
the British-spelled DMRG), Active Inference (active inference as active learning in machine learning and network
tomography), Agent-Based Modelling (“artificial society” in its literary sense), Autopoiesis & Enactivism (Bruner's
enactive mode), General Systems Theory (“general theory of systems” of equations, units and particles),
Diverse Intelligence (“based cognition” by stemming; Rosheim's Anthrobot; multiple intelligences),
Cynefin (the Welsh word; Edward Snowden), Assemblage Theory & New Materialism (Marxist and
consumerist “new materialism”; geological assemblages), General & Critical Complexity (restricted-
complexity models in control engineering; morin the flavonoid), Complexity Sociology (“complexity
turns out”), Commons (Hardin's tragedy as a metaphor), Operations Research (global-health
“operational research”), Ecological Anthropology (heritage-sense “cultural ecology”), More-than-Human
Anthropology (the idiom “more than human”), Complexity Economics (economic complexity à la Hidalgo,
a different line, not queried).
