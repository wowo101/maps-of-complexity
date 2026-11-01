# Importance of a paradigm over time: operationalisation

**Status: the method in force** (approved by Wolfgang on 2026-10-12 and amended 2026-10-12 to
2026-10-22, each amendment recorded below where it set a rule; the canon its own list, 2026-10-21; the
top-decile bar the pipeline's own, 2026-10-22; the language bar, the canon counted once, the language audit and the
end on the eras' shares, 2026-10-22, `languages/README.md`). `composite/composite.py` implements it,
`composite/README.md` describes its output and its known limitations, and `docs/data-review.md`,
section 1, records the dates it gives the dataset.

Two indices measure each of the 50 programmes year by year, 1925–2026, with 2024 the last year of
settled counts: uptake I (how much the literature takes the programme up) and generativity G (how much
new core work of note it produces). The sixteen disciplines are out of scope: they are background
fields, and their literature would dwarf every programme's.

## Indicators

| | indicator | what it measures | source | years reliable |
|---|---|---|---|---|
| **P** | publications, quality-weighted | output under the programme's name and vocabulary | OpenAlex works matching a curated query | full weight from 1985 |
| **C** | canon uptake | how much the wider literature draws on the programme's founding works, whatever words it uses | OpenAlex works citing any canonical work | full weight from 1985 |
| **B** | book discourse | presence of the programme's defining phrases in books | Google Books Ngram, English corpus | 1925–2022 |
| **E** | events | founding conferences, landmark symposia, special issues, and the founding of institutions | curated by research agents, sourced | whole span |
| **N** | institutional stock | dedicated centres, societies, journals, conference series and programmes before 1990 | curated by research agents, sourced | until 1985, phased out by 1995 |

- **P.** One curated query per programme: its name and two to five distinctive phrases from its key
  concepts, in title and abstract; generic phrases (“complex systems”, “network”) are combined with a
  second term or left out. Its counts are corrected by the precision judged on 25 matched works in
  each of three eras (to 1979, 1980–1999, 2000 on; a query below 0.7 in any era is refined), by the
  early tail's judged precision in the years its sample judged, and by the abstract-drift factor
  (`drift/`), which scales the matches outside titles by the yearly share of the programme's own title
  matches that carry an abstract. Where a language other than English holds a tenth of a programme's
  literature (its matches, its canon's citers, its judged top-decile works, or its matches with the
  language's own established terms probed; `biblio/languages.json`), those terms join the query and are
  measured as a stratum of their own, with precision and top-decile samples of their own (Wolfgang,
  2026-10-22; `languages/README.md`): German for Social Systems Theory and Second-order Cybernetics, and
  Portuguese, Spanish and French for Complex Thought.
  P = N_all + 9 · N_top10,
  where N_top10 counts the matched works whose citations reach the 90th percentile of their publication
  year and OpenAlex subfield, taken over the articles of that year and subfield that carry a reference
  list in OpenAlex (Wolfgang, 2026-10-22; `top-decile/README.md`), so quality carries about half the
  indicator; a dedicated journal's articles a year are a floor under N_all. Article-level citation
  normalised by subfield is used instead of journal prestige, which says little about a given paper and
  penalises books, proceedings and the social-science venues where several programmes live.
- **The top-decile bar.** OpenAlex's own flag (`is_in_top_10_percent`) ranks a work among all works of
  its type, year and subfield. In subfields where most items are never cited (Cultural Studies: 88 % of
  the articles of 2010) a work cited once or twice passes it. The pipeline's bar ranks it among the
  subfield's articles with a reference list instead, the literature that takes part in citation. Where a
  subfield-year has fewer than 400 such articles (before about 1990, `biblio/top_bar.json`), the bar is
  its field's (step 1), or else its bar over all articles (step 2), each times the subfield's median
  ratio to it in 1990–2005. A work in another language (where its title agrees with OpenAlex's label)
  is read against the articles with a reference list in its own language, subfield and year, or its
  language's field, or its all-language bar times the language's measured ratio to it (Wolfgang,
  2026-10-22; `languages/README.md`). Works are counted by OpenAlex's flag, and the bar is applied to the judged
  top-decile samples (`biblio/noise.json`, `biblio/early.json`) as a pass rate per era: N_top10 is the
  flagged count times the sampled share that passes. The pipeline's bar lies above OpenAlex's for
  nearly every work, so the works that pass are a subset of the flagged ones.
- **C.** Works citing any of the programme's canonical works, once per citing work and year, divided by
  the mean length of reference lists that year (1990 = 1). The canon is the measurement's own list,
  `biblio/canon_research/`, never the works the site shows: per programme the papers and books the site
  showed when its canon was first resolved, frozen in `site-works.json`, plus the works that histories
  of the field name as constitutive (`group-*.json`, each with its source), 7 to 18 works a programme,
  each resolved to an OpenAlex ID (`biblio/canon.json`). Choosing the works on the site
  (`src/data/works.json`) moves no measurement (`tests/canon.test.ts`); a work joins the canon as a
  sourced entry in a group file (`composite/README.md`, “The canon”). C is robust to vocabulary drift (a
  paper that builds on Prigogine without saying “self-organisation” still counts). No canon work carries
  more than 25 % of the programme's citations (McCulloch & Pitts held 44 % of Cybernetics' and moved its
  peak to 2022).
- **B.** Google Books Ngram frequency (English, 2022 corpus) of one to three defining phrases per
  programme, summed; it covers the decades before 1970, where OpenAlex is thin, and ends in 2022.
- **E.** Each event is a Gaussian pulse (σ = 2 years): weight 1, or 3 for an event the histories name as
  constitutive (the Macy conferences, the 1984 Santa Fe workshops). An institution's founding is a pulse
  too: 2 for an institute, society or journal, 1 for a conference series or degree programme, 3 where a
  history names the founding as constitutive (the Santa Fe Institute, the Biological Computer
  Laboratory). Every entry carries a source.
- **N.** An institution's existence measures persistence and afterlife, not importance: dedicated
  institutions outlive their programme's productive years by decades (Cybernetics, Second-order
  Cybernetics, Social Systems Theory), and several influential programmes never had one (Catastrophe
  Theory, Self-Organised Criticality). So the stock counts only where activity cannot be measured, fully
  until 1985 and phased out by 1995: an institution weighs 3 (institute), 2 (society, journal, conference series) or 1 (degree
  programme), at full weight for its first 15 years and then with a half-life of 10. An institute's
  matched works a year (`institute_activity` in `composite/index.json`) are recorded and enter no index;
  OpenAlex holds few affiliations before about 1990 (the Biological Computer Laboratory yields 9 works).
- **Author counts** are not an indicator: OpenAlex caps `groups_count` at 200.

## Uptake I

1. **Home fields.** P is divided by the works of the programme's OpenAlex fields that year, weighted by
   its field mix per era (`composite/fields.json`); C by all works that year. Without this, physics
   outweighed sociology about 900 to 1 in raw output.
2. **Common scale.** Each indicator is divided by the mean of its positive values over the
   programme-years of 1970–2015, so a typical value is 1. The means are pinned on the 50 programmes
   (`composite/scale.json`; Wolfgang, 2026-10-22, on the pipeline's top-decile bar), so the programme set moves no programme's dates
   (`composite/README.md`, L5).
3. **Reliability by period.** P and C weigh 0.3 before 1955, rising to 0.6 by 1965 and to 1 by 1985;
   B is 0 after 2022, and nothing counts from 2025.
4. **Weighted mean.** I = Σ w r x / Σ w r over P 0.35, C 0.30, B 0.15, so the index stays on one scale
   when an indicator drops out.
5. **Events and stock raise it by at most half** where measured activity exists, and create none:
   I × (1 + 0.5 (1 − e^(−e/2))), with e the scaled events plus the stock.
6. **Smoothing**: a triangular kernel over ±4 years; 2025–26 carry no value. The band around I is the
   spread of the reliable indicators, so disagreement between sources stays visible.

## Generativity G

- G = smooth(0.7 · Gt/s_Gt + 0.3 · Gc/s_Gc): Gt the programme's core top-decile works as a share of its
  home fields, Gc the canon's own publication years, each on its pinned scale.
- **Core works only.** Top-decile counts are multiplied by the share of the judged sample that is core
  and passes the pipeline's top-decile bar (`biblio/noise.json`, `t_core_bar`, four eras: to 1979,
  1980–1999, 2000–2011, 2012–2024), linear between the era midpoints (1968, 1990, 2006, 2018).
  Applications stay in uptake; off-topic counts in neither.
- **A canon work counts once** (Wolfgang, 2026-10-22): a canon record that is also one of the programme's
  flagged top-decile matches counts in the canon years only, out of Gt's count and out of the judged
  core shares (`biblio/canon_top.json`); P keeps it.
- **Case studies count at half weight** (Wolfgang, 2026-10-13): `biblio/case_tags.json` tags the
  judged case studies, and the core share is (core − case core + ½ × all case studies) / judged.
- **The early decades.** A decade's early-tail verdicts replace the era's precision and core share
  only in the years its sample judged (`window_end` in `biblio/early.json`; Wolfgang, 2026-10-18,
  `early-fix/README.md`); a decade with no judged work takes the era's shares.
- **Works excluded by id.** Every matched work dated from 1925 to the year before its programme's start
  is judged; those judged off-topic or precursor are out of the counts before the composite sees them
  (`biblio/exclusions.json`, applied in `series.py`, `early.py` and `noise.py`; the lists in
  `biblio/exclusions/`, the evidence in `WORK/small-multiples/precursors.md`). They are still in the
  precision samples (`composite/README.md`, L1).
- **Ancestors.** Canon works older than a programme's seed, and the few judged precursors it cites (at
  most four in all), are its ancestors: kept out of G and drawn as marks on a thread before its band
  (`biblio/scripts/ancestors.py`).
- Density-matrix renormalisation studies stay out of Phase Transitions (a quantum many-body method; 198
  of its 5 151 works touch critical exponents, 0.17 % of the programme's matches).

G stands for a programme's progressiveness in Lakatos's sense (whether its core work still counts among
the most cited; his own test is novel prediction, which this does not measure).

## What it gives the dataset

The composite writes a discrepancy report against `paradigms.json` (`composite/report.md`) and
overwrites nothing; changes go through `docs/data-review.md` with their evidence.

- **Seed**: the record's `start_year`, the founding document or event, kept so the lineage stays
  (Cellular Automata keeps von Neumann and Ulam). The band is a thread from seed to emergence.
- **Emergence**: the first year G holds 10 % of its maximum for five years; a start more than five
  years from it is flagged.
- **Generative peak**: the years G stays at 70 % of its maximum.
- **End**: from the programme's own core top-decile rate, not from G (`composite/ends.py`; Wolfgang,
  2026-10-20), its core share the eras' judged shares that T reads (2026-10-22): the rate's best ten-year
  mean is its height, D the last year at a third of it, the status ongoing, declining or ended by the last
  five settled years, with a confidence and a range from 200 resamples (each era's share drawn from its
  Jeffreys posterior, as `dates.py`'s are), unsettled under 80 % agreement and thin under 1.05 core top-decile works a year at the
  height (Wolfgang, 2026-10-22; `composite/README.md`; the rule for the record in `docs/data-review.md`,
  section 1).
- **Significance**: the rank of I's maximum among the programmes, given the record's value for that
  rank where the two differ by 0.8 or more.
- **The river** draws a band's height from I in both readings, and G sets its shade or, with T and U,
  its core (`WORK/river/README.md`).

## Validity checks

- Query precision ≥ 0.7 per era; recall: at least 60 % of a programme's indexed canonical works are
  found by its own query.
- Agreement: Spearman correlation of P, C and B per programme, reported; significance by rank against
  the stated values.
- Known trajectories as a face test: Cybernetics peaks in the 1950s–60s, Catastrophe Theory booms around
  1975–80 and collapses, Chaos Theory surges in the late 1980s.
- Every run compares the live scale means with the pin and warns past 10 % (`tests/composite-scale.test.ts`).
- Languages: every programme's share of non-English literature, read four ways, against a threshold of a
  tenth (`biblio/scripts/languages.py`, `languages/README.md`).

## Cost

OpenAlex runs with an OpenAlex API key, if one is configured (read only by `biblio/scripts/net.py`), on one
shared daily budget of 10 000 credits; a changed query costs about 30 for `fields.py`. No request carries
personal information.
