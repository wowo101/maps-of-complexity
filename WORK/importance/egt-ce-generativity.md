# Why Cultural Evolution and Evolutionary Game Theory read as almost all core (2026-10-22)

**Finding: no contamination. Neither query catches a stray “evolution”, and the judgements hold up. The
high T/U comes from OpenAlex's top-decile flag, which is a citation percentile within the subfield of a
work's primary topic. OpenAlex files Cultural Evolution's works under *Cultural Studies*: in 2010, 88 % of
that subfield's articles were never cited, so a work cited once or twice already counts as top-decile.
Evolutionary Game Theory's works sit under *Sociology and Political Science*, where the bar is about 7–10
citations. For the evolutionary-biology and physics literatures these programmes read like, the bar is
35–40. A high judged core share (0.68–0.85) and a precision below 1 come on top.**

**Recommendation: change the pipeline, not the queries, the judgements or the home fields.** Replace
`is_in_top_10_percent` with a top-decile flag the pipeline computes against a reference class that is
comparable across programmes. Apply it to the already judged top-decile samples as a retention ratio, so
nothing is re-judged and nothing is recounted. Cost: about 400 OpenAlex credits (filter-only requests at
1 credit each), then the composite with a deliberate re-pin of `scale.json`, re-reading every
programme's dates, `pnpm river-index`, the re-solve, and choosing the core `ref` again. Choose the
reference class only after drawing both candidates, because Evolutionary Game Theory's place depends on
it (details below).

Probes: 243 keyed credits through `biblio/scripts/net.py` (ledger labels `egtce …`). The throwaway
scripts and their JSON outputs are under `/tmp/egtce/` and are not part of the record.

## 1. Where the two stand

T/U is taken per year over each programme's drawn years (start to end, or to 2024), from
`src/data/importance.json`. The drawn core share is min(1, (T/U)/0.4), averaged over those years.
There are 50 programmes in the file. Median T/U is 0.146, and the median share of a programme's
matches that OpenAlex flags top-decile is 0.243; the flag's base rate is 0.10.

- **Cultural Evolution is the outlier, and a steady one.** It has the highest median, 0.44, with p10 0.38
  and p90 0.49. Its core fills 99 % of its band, and T/U is at or above 0.4 in 86 % of its years. The next
  programme, the Network Approach to Psychopathology, reaches 0.92 and 35 %.
- **Evolutionary Game Theory is not an outlier over its whole life.** Its median is 0.23 (11th of 50),
  but T/U runs from 0.55 in 1975 down to 0.13 in 2022. It saturates the core from 1973 to 1987, and its
  band is wide, so those years show. As its applied “evolutionary game model” literature in management
  and engineering grows, T/U falls.

The full table is at the end (§7).

## 2. What T/U is made of

From `composite.py`: U = P_all · precision · drift / E, and T = P_top10 · core share · drift / E, where
E is the home fields' works per year. So

  **T/U = (P_top10 / P_all) · core share / precision**, smoothed separately over ±4 years.

**The home fields cancel.** They set the level of U and T (and the Lifecycles works scale), never the
ratio, so a small or mismatched home field cannot inflate T/U. The drift factor cancels too.

| | top-decile share of matches | core share (top-decile, judged) | precision | T/U |
|---|---|---|---|---|
| Cultural Evolution, 2000–24 | 0.41–0.60 | 0.68 / 0.72 | 0.80 | 0.36–0.49 |
| Cultural Evolution, 1980–99 | 0.40–0.56 | 0.85 (early tail 0.79) | 0.82 (early tail 0.91) | 0.41–0.52 |
| Evolutionary Game Theory, 1974–90 | 0.50–0.71 | 0.69 (early tail) / 0.54 | 0.82 (early tail) / 0.78 | 0.37–0.55 |
| Evolutionary Game Theory, 2010–24 | 0.29–0.35 | 0.46 / 0.42 | 0.92 | 0.13–0.16 |
| median programme | 0.24 | 0.22 (2000–24) | about 0.85 | 0.15 |

Cultural Evolution is about twice the median on each of the first two factors. The core share is the
judges' reading; the top-decile share is OpenAlex's.

## 3. The queries and the judgements are clean

- **Queries** (`biblio/queries.json`). Neither matches a bare “evolution” or “evolutionary”.
  - Cultural Evolution (v1) needs “cultural evolution” together with a technical term, or one of its
    own phrases (dual inheritance, gene-culture coevolution, cumulative culture, cultural group
    selection, cliodynamics).
  - Evolutionary Game Theory (v2) is “evolutionary game(s)/game theory”, ESS, and replicator dynamics,
    evolution of cooperation and hawk-dove, each gated to game vocabulary. Neither can match
    evolutionary algorithms.
- **Precision judgements** (`judgements/68.v1.txt`, `31.v2.txt`). The no-verdicts are metadata noise:
  records with no visible term, editorial boards, the older evolutionism of anthropology, a Nietzsche
  essay. None is a biology, economics or optimisation work caught by the word.
- **Top-decile judgements** (`top/judgements/`).
  - Cultural Evolution: 5 off-topic of 110.
  - Evolutionary Game Theory: 11 of 175. Its 2012–24 core is cooperation on networks, public-goods
    games and adaptive dynamics, which is clearly core.
  - Cultural Evolution's core share is defensible under the rubric (tests of the theory's claims are
    core). The only arguable calls are five language-evolution works (iterated learning, the
    evolutionary language game) and four on animal culture, all in its 2000–24 samples. Calling the
    language works application would lower 2000–11 from 0.66 to about 0.56, which is not the main
    effect.
- **Overlap** (`probes/p3-overlap.json`). The two queries share 34 works (1 % of Cultural Evolution's
  matches). Cultural Evolution shares 100 works with the Extended Evolutionary Synthesis and 114 with
  Agent-Based Modelling, so neither total is inflated by double counting.

## 4. The cause: OpenAlex's citation percentile, within a subfield

**OpenAlex's definition.** OpenAlex documents `citation_normalized_percentile` as “the same information
as fwci expressed as a percentile”, and FWCI as normalised against “works of the same type, year, and
subfield” (help.openalex.org, work object, read 2026-10-22). It is a subfield, not a field.

**Where the two programmes' works are filed.** The top-decile samples carry each work's subfield:

- Cultural Evolution: 80 of 110 works are in *Cultural Studies*, almost all under the topic “Language
  and cultural evolution”.
- Evolutionary Game Theory: 113 of 175 are in *Sociology and Political Science*, under the topic
  “Evolutionary Game Theory and Cooperation”. This holds even for its biology papers of the 1970s
  (18 of 25).

**How lenient those subfields are.** Articles of 2010, by subfield (OpenAlex `group_by`, 1 credit
each). The bar is the citations of the 90th percentile.

| subfield | articles | ever cited | with a reference list | bar, all articles | bar, articles with references |
|---|---|---|---|---|---|
| Cultural Studies | 44 318 | 12 % | 8 % | about 1 | 24 |
| Literature and Literary Theory | 103 349 | 13 % | 10 % | about 1.5 | 15 |
| History and Philosophy of Science | 25 730 | 23 % | 17 % | about 3 | 28 |
| Sociology and Political Science | 204 846 | 26 % | 18 % | about 7–10 | 82 |
| Ecology, Evolution, Behavior and Systematics | 24 977 | 61 % | 50 % | about 37 | 71 |
| Statistical and Nonlinear Physics | 11 920 | 60 % | 59 % | about 39 | 72 |
| Cognitive Neuroscience | 37 150 | 56 % | 46 % | about 67 | 148 |

In Cultural Studies, OpenAlex flags 16.6 % of the 2010 articles as top 10 %, though only 11.8 % have
been cited at all. In such a subfield the flag effectively means “cited at least once”.

**The matched works themselves.** Each programme's matches for one year were fetched with citations and
subfields:

- Cultural Evolution, 2016: 181 matches, 110 of them in Cultural Studies, where 57 % are flagged
  top-decile at a median of 4 citations. 34 of its 88 top-decile works have fewer than 10 citations.
- Evolutionary Game Theory, 2010: 44 % of the works filed in Sociology and Political Science are
  flagged, against 8–23 % in its other subfields.
- For comparison, Predictive Processing's top-decile works of 2016 have a p10 of 39 citations, and the
  Network Approach to Psychopathology's have none below 22.

**Across all 50 programmes.** The five whose top-decile works sit in the most lenient subfields (median
bar below 3.5, apart from Second-order Cybernetics) are 5 of the 7 highest top-decile shares: Cultural
Evolution 0.47, the Extended Evolutionary Synthesis 0.44, More-than-Human Anthropology 0.40,
Biosemiotics 0.39 and Assemblage Theory 0.34. Over all 50 the rank correlation is weak (−0.15), because
query specificity and the core share vary more. Second-order Cybernetics and Complex Thought, both in
lenient subfields, have low shares.

## 5. The same works under other reference classes

Each fetched work was re-flagged against a bar. The own-subfield column reproduces OpenAlex's flag, which
checks the method.

| matches | n | OpenAlex flag | own subfield, all articles | own subfield, articles with references | common bar: EEB's of that year |
|---|---|---|---|---|---|
| Cultural Evolution 2010 | 80 | 0.41 | 0.49 | 0.28 | 0.25 |
| Cultural Evolution 2016 | 181 | 0.49 | 0.48 | 0.21 | 0.25 |
| Evolutionary Game Theory 2010 | 524 | 0.29 | 0.27 | **0.08** | **0.17** |
| Biosemiotics 2016 | 110 | 0.42 | 0.42 | 0.16 | 0.13 |
| Collective Behaviour 2010 | 68 | 0.38 | 0.37 | 0.25 | 0.32 |
| Predictive Processing 2016 | 162 | 0.38 | 0.33 | 0.22 | 0.52 |
| Network Approach to Psychopathology 2016 | 74 | 0.50 | 0.53 | 0.32 | 0.62 |

Under either alternative, Cultural Evolution leaves its outlier position and lands with Collective
Behaviour and Predictive Processing. Even against the biology bar, a quarter of its matches clear it
(2.5 times that subfield's base rate), so part of its strength is real. Evolutionary Game Theory and
Biosemiotics fall furthest.

**Tested and rejected: normalising by the citing community.** The subfields of the works that cite each
canon (2005–20, 1 credit each) do not help, because the citers are classified like the programme. Cultural
Evolution's citers are 20 % Cultural Studies and 13 % Sociology and Political Science, which gives a
median bar of 7.4 and leaves its 2010 share at 0.47. Evolutionary Game Theory's citers are 32 % Sociology
and Political Science, leaving 0.33.

## 6. Recommended fix, and what it moves

1. **Keep** the queries, the precision and core/application verdicts, and the home fields: none of them
   causes this. (The home fields cancel in T/U.)
2. **Pipeline:** a top-decile flag of the pipeline's own, cites ≥ the bar of the work's year and subfield,
   with the bar taken over one of two reference classes:
   - **(a) articles with a reference list in OpenAlex** (the literature that takes part in citation).
     This keeps field normalisation, and it shrinks the spread of bars from about 1–67 citations to
     15–148 (2010).
   - **(b) a common bar per year.** This is simple, but it favours the citation-dense biomedical and
     psychology programmes and penalises the social-theory ones.

   I lean to (a). Draw both before choosing: Evolutionary Game Theory's 2010 share is 0.08 under (a) and
   0.17 under (b).

   Both bars sit above OpenAlex's in nearly every subfield, so the works passing the new bar are,
   practically, a subset of those already flagged. That makes the change cheap: fetch citations and
   subfield for the 3 055 judged top-decile sample works (by id, free, or about 60 credits batched), and
   take, per era:
   - T's factor as the share of the sample that is core *and* passes;
   - P's top-decile term scaled by the share that passes.

   The subfield bars cost about 4 domains × 6–7 thresholds per year sampled. Every fifth year from 1960
   comes to roughly 350 credits; earlier years can be interpolated.

   **Before trusting (a) for the early eras, check it.** Reference-list coverage before about 1990 is
   thin. Where a subfield-year has few articles with references, fall back to all articles.
3. **What it moves:**
   - **T falls for every programme**: by about 35–45 % in citation-dense subfields, 50–60 % for Cultural
     Evolution, and 60–75 % for Evolutionary Game Theory and Biosemiotics (§5). The other programmes in
     lenient subfields (the Extended Evolutionary Synthesis, More-than-Human Anthropology, Assemblage
     Theory) presumably fall alike; they are untested here.
   - **The river.** In core and halo, Cultural Evolution's core would go from full to about half its band,
     level with Collective Behaviour's. Because T/U falls everywhere, `RIVER.core.ref` (0.4) has to be
     chosen again.
   - **G.** Gt falls on the pinned `scale.json`, so the 10 % tripwire fires and a re-pin is a decision
     (`composite.py --pin`), with every programme's dates re-read through `ends.py` and `dates.py`.
     - Ends read T against its own height, so they move only where the retention differs between eras.
     - Emergence and peak can move where Gt's weight against the canon years shifts.
   - **I.** P = N_all + 9 · N_top10, so uptake falls too: about −38 % for Cultural Evolution and −32 % for
     Predictive Processing under the common bar. Band heights and the significance ranks change, and the
     indices change, so `pnpm river-index` and `pnpm river-solve` (about 5 CPU-minutes) are needed.
4. **Docs to correct with it:**
   - `WORK/importance/operationalisation.md` (P: “top decile … for their year and field”);
   - the method page (`src/pages/method.astro`, “the most cited tenth of their year and field”);
   - `biblio/README.md` (`P_top10`, “field-normalised”).

   OpenAlex normalises by type, year and subfield. Each of these should name the new flag.

## 7. T/U per programme over its drawn years

The last column is the median top-decile bar, in 2010, of the subfields of the programme's sampled
top-decile works (OpenAlex's flag counts; eras from 1980).

| rank | id | programme | years drawn | T/U median | T/U p10–p90 | drawn core share (mean) | top-decile share of matches | top-decile bar of its subfields, 2010 (citations) |
|---|---|---|---|---|---|---|---|---|
| 1 | 68 | Cultural Evolution | 1981–2024 | 0.44 | 0.38–0.49 | 0.99 | 0.47 | 0.7 |
| 2 | 70 | Network Approach to Psychopathology | 2008–2024 | 0.38 | 0.33–0.50 | 0.92 | 0.35 | 37.3 |
| 3 | 12 | Free Energy Principle & Active Inference | 2005–2024 | 0.36 | 0.26–0.44 | 0.86 | 0.28 | 66.7 |
| 4 | 62 | Biosemiotics | 1992–2024 | 0.34 | 0.27–0.44 | 0.84 | 0.39 | 1.5 |
| 5 | 18 | Predictive Processing | 1999–2024 | 0.29 | 0.21–0.39 | 0.74 | 0.26 | 66.7 |
| 6 | 32 | Resilience Thinking | 1973–2024 | 0.29 | 0.08–0.70 | 0.67 | 0.33 | 44.6 |
| 7 | 66 | Econophysics & Sociophysics | 1995–2015 | 0.28 | 0.16–0.40 | 0.69 | 0.28 | 10.0 |
| 8 | 65 | Collective Behaviour | 1995–2024 | 0.26 | 0.12–0.42 | 0.62 | 0.25 | 34.1 |
| 9 | 64 | Urban Complexity & Scaling | 1994–2024 | 0.25 | 0.14–0.44 | 0.64 | 0.26 | 14.9 |
| 10 | 72 | Sustainability Transitions | 2002–2024 | 0.24 | 0.22–0.32 | 0.63 | 0.29 | 44.6 |
| 11 | 31 | Evolutionary Game Theory | 1973–2024 | 0.23 | 0.14–0.48 | 0.66 | 0.33 | 7.4 |
| 12 | 44 | Ecological Anthropology | 1963–1985 | 0.23 | 0.19–0.38 | 0.64 | 0.31 | 6.0 |
| 13 | 39 | Basal Cognition & Diverse Intelligence | 2015–2024 | 0.23 | 0.15–0.35 | 0.60 | 0.27 | 62.1 |
| 14 | 16 | Bayesian Brain | 1995–2024 | 0.21 | 0.17–0.25 | 0.54 | 0.21 | 42.0 |
| 15 | 61 | Extended Evolutionary Synthesis | 2007–2024 | 0.21 | 0.17–0.26 | 0.52 | 0.44 | 3.0 |
| 16 | 47 | Assemblage Theory & New Materialism | 1997–2024 | 0.19 | 0.07–0.35 | 0.48 | 0.34 | 1.4 |
| 17 | 33 | Complexity Economics | 1987–2024 | 0.19 | 0.09–0.60 | 0.52 | 0.24 | 10.0 |
| 18 | 63 | Ecological Economics | 1989–2024 | 0.19 | 0.16–0.27 | 0.51 | 0.27 | 6.2 |
| 19 | 8 | Chaos Theory | 1975–2000 | 0.17 | 0.08–0.51 | 0.51 | 0.22 | 24.5 |
| 20 | 13 | Second-order Cybernetics | 1968–1985 | 0.16 | 0.00–0.89 | 0.52 | 0.21 | 3.4 |
| 21 | 52 | Commons & Polycentric Governance | 1961–2024 | 0.16 | 0.09–0.43 | 0.50 | 0.25 | 10.0 |
| 22 | 28 | Self-Organised Criticality | 1987–2005 | 0.15 | 0.08–0.39 | 0.47 | 0.20 | 36.2 |
| 23 | 53 | Dynamic Systems Approach to Development | 1987–2010 | 0.15 | 0.13–0.26 | 0.45 | 0.29 | 20.6 |
| 24 | 22 | Phase Transitions & Critical Phenomena | 1937–2000 | 0.15 | 0.07–0.27 | 0.41 | 0.18 | 38.1 |
| 25 | 38 | Systems Ecology | 1953–2020 | 0.15 | 0.00–0.22 | 0.30 | 0.21 | 49.7 |
| 26 | 71 | Dynamical Disease & Physiological Complexity | 1977–2024 | 0.14 | 0.09–0.37 | 0.48 | 0.23 | 42.7 |
| 27 | 43 | Planetary Boundaries & Tipping Points | 2000–2024 | 0.14 | 0.08–0.21 | 0.35 | 0.31 | 16.7 |
| 28 | 46 | More-than-Human Anthropology | 2000–2024 | 0.14 | 0.08–0.39 | 0.47 | 0.40 | 2.6 |
| 29 | 40 | Symbiogenesis & Holobiont Biology | 1967–2024 | 0.14 | 0.04–0.34 | 0.39 | 0.27 | 51.0 |
| 30 | 17 | Dissipative Structures & Synergetics | 1967–1995 | 0.12 | 0.07–0.47 | 0.51 | 0.19 | 26.2 |
| 31 | 27 | Artificial Life | 1987–2010 | 0.12 | 0.08–0.20 | 0.33 | 0.19 | 23.7 |
| 32 | 50 | Complexity & Organisation | 1991–2012 | 0.12 | 0.09–0.21 | 0.34 | 0.29 | 14.4 |
| 33 | 45 | Actor-Network Theory | 1986–2024 | 0.11 | 0.07–0.37 | 0.40 | 0.27 | 6.4 |
| 34 | 14 | Social Systems Theory | 1951–2020 | 0.10 | 0.05–0.17 | 0.30 | 0.15 | 7.4 |
| 35 | 10 | Network Science | 1998–2024 | 0.10 | 0.06–0.28 | 0.34 | 0.18 | 38.7 |
| 36 | 41 | Gaia Theory | 1972–2024 | 0.10 | 0.04–0.25 | 0.32 | 0.13 | 49.2 |
| 37 | 49 | Complexity Sociology | 1992–2024 | 0.09 | 0.00–0.20 | 0.25 | 0.24 | 7.4 |
| 38 | 51 | Cynefin | 1999–2024 | 0.08 | 0.02–0.21 | 0.25 | 0.20 | 7.4 |
| 39 | 67 | Embodied & Extended Cognition | 1991–2024 | 0.08 | 0.06–0.15 | 0.23 | 0.24 | 8.0 |
| 40 | 26 | Cellular Automata | 1960–2015 | 0.08 | 0.03–0.18 | 0.23 | 0.15 | 26.6 |
| 41 | 24 | Catastrophe Theory | 1970–1985 | 0.07 | 0.04–0.23 | 0.25 | 0.25 | 18.2 |
| 42 | 29 | Autopoiesis & Enactivism | 1972–2024 | 0.06 | 0.05–0.15 | 0.25 | 0.19 | 6.5 |
| 43 | 4 | General Systems Theory | 1949–1985 | 0.06 | 0.03–0.26 | 0.21 | 0.22 | 10.0 |
| 44 | 5 | Systems Thinking | 1968–2024 | 0.06 | 0.04–0.08 | 0.14 | 0.19 | 14.1 |
| 45 | 7 | Complexity Science | 1972–2024 | 0.06 | 0.03–0.10 | 0.16 | 0.20 | 16.9 |
| 46 | 1 | Cybernetics | 1943–1985 | 0.05 | 0.04–0.20 | 0.21 | 0.14 | 5.9 |
| 47 | 9 | Complex Adaptive Systems | 1986–2010 | 0.05 | 0.02–0.13 | 0.15 | 0.25 | 13.8 |
| 48 | 11 | Agent-Based Modelling | 1990–2024 | 0.05 | 0.03–0.19 | 0.21 | 0.19 | 26.3 |
| 49 | 6 | System Dynamics | 1956–2024 | 0.03 | 0.00–0.07 | 0.09 | 0.19 | 16.7 |
| 50 | 48 | Complex Thought & Critical Complexity | 1977–2011 | 0.01 | 0.00–0.03 | 0.03 | 0.06 | 4.0 |

median top-decile share 0.243 median T/U 0.146
