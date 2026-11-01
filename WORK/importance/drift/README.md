# Drift in the importance data

**Status: in force (Wolfgang, 2026-10-21; adopted with the scales re-pinned on the 50 programmes and the records
written): the abstract drift is corrected by the abstract coverage of each programme's
own title-matched works, year by year, on the matches outside titles; canon uptake is divided by mean references
per article (1990 = 1).** What the correction
moves, how robustly, the method and the evidence are in `own-coverage.md`; the review that replaced the title-ratio
correction is `review-2026-10.md`, and its independent check `review-check.md`.

The index already divides each programme's matched works by the works of its home fields per year, so the general
growth of publishing (57-fold since 1940 in OpenAlex) is taken out, and with it any "publish or perish" growth that
affects a whole field. Two measurement drifts remain:

- **Abstracts.** Queries search title and abstract, so a work with an abstract is likelier to match, and OpenAlex
  has an abstract for 29 % of works from the 1950s, 40 % of 1990, 62 % of 2020 and 71 % of 2024
  (`drift.json`, `abstract_share`). A title match needs no abstract, so only the matches outside the title gain
  from coverage (Wolfgang, 2026-10-21): `composite.py` multiplies each programme's matched works by
  `1 / (τ_p + (1 − τ_p) c_p(y) / c̄_p)`, `τ_p` its title matches over its title-and-abstract matches in 2000–2020
  (`drift.json`, read once) and `c̄_p` the 2000–2020 mean of `c_p(y)`, the share of the works its query matches in the title that carry an
  abstract (`owncoverage.json`, from `owncoverage.py`, 10 credits a programme), read to 2024 (later years take
  2024's factor) and shrunk towards the programme's level times the pooled curve of the pin's reference set with
  the weight of 50 title matches, so a thin year follows the pool. Before 1990 at most four programmes have 50
  title matches a year, so there the factor is mostly the pooled curve; from about 2000 it is the programme's own.
  Over the programmes alive, its median is 1.45 in 1960, 1.27 in 1970–1990 and 0.93 in 2020. The
  programmes' own coverage is flat after about 2010 (the pooled curve reads 0.68 in 2010 and 0.70 in 2020), while
  their home fields' rises 30–40 % (`review-check.md`), so the home fields are no measure of it. A programme
  missing from `owncoverage.json` stops the composite with a message naming `owncoverage.py`.
- **Reference lists.** Mean references per article (seeded samples of 200 a year, zeros included): 3 in 1970,
  6 in 1990, 12 in 2010, 18 in 2020. Canon uptake counts works citing the canon per million works, so it rises with
  list length alone, about threefold since 1990.

**A programme's own title-to-abstract ratio is not a measure of the drift.** It moves with naming habits (a name
that is a banner in titles in one phase and named in abstracts in another), with the programme's age and with
counting noise; a correction built on it raised Evolutionary Game Theory's 2020–24 by 1.30–1.36 and General
Systems Theory's 1955 by 7.85 (`review-2026-10.md`). `drift.json` keeps those counts (`title_vs_ta`, from
`drift.py`, 20 credits a programme): the composite reads its `references`, and `owncoverage.py` its title counts.

Books (Ngram) are a share of all words and show neither drift. The top-decile flag is relative within a year and
field, so the generative share (top-decile over all matched) is free of both; its level is not, since it counts
matched works.

## Files

- `owncoverage.py`, `owncoverage.json`: per programme and year, its title matches (from `drift.json`) and those of
  them with an abstract (510 credits on 2026-10-21 for 50 programmes and five snapshot checks; a new programme
  costs 10).
- `own-coverage.md`, `ownvariants.py` (the composite with a variant of the factor, into `ownvariants/`, of which
  only each `summary.json` is committed), `ownrules.py` and `ownrules.txt`, `ownreadings.py` and
  `ownreadings.txt`: what the factor moves and how robustly.
- `coverage.py`, `coverage.json`: each home field's works with and without an abstract per year (52 credits on
  2026-10-21 for 26 fields), the home-field proposal's input; the composite no longer reads them.
- `drift.py`, `drift.json`: OpenAlex's abstract share per year, title and title-and-abstract matches per programme
  and year, reference-list lengths.
- `curve.py`, `calendar.json`: the within-programme calendar curve, the review's check on the coverage factor.
- `review-check.md`, `review-check/`: the independent check of the home-field proposal and its scripts.
- The review's throwaway scripts: `variants.py` (the composite with another factor, into `variants/`, which is not
  committed), `compare.py`, `summary.py`, `profile.py`, `titleled.py`, `detail.py`, `agecal.py`, `slope.py`
  (`profile.py`, `titleled.py` and `detail.py` read the retired `drift_fallback`, gone from
  `scale.json` since the pin of 2026-10-21, and no longer run).
