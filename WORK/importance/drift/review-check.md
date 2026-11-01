# Independent check of the drift review (branch `drift-review`, 2026-10-21)

**Verdict: adopt with changes.** Replacing the title-ratio factor is right: its fragility is real, and the
uncorrected index (`off`) confirms that Evolutionary Game Theory's late maximum came from the correction. The
implementation does what the report says and reproduces its index byte for byte. Two claims go further than the
evidence, though. The 0.97 correlation is two rising trends: it vanishes when detrended or differenced, so it
supports the size of the drift over fifty years but not its timing, and not its attribution to coverage. And
home-field coverage is not the programmes' own coverage after about 2010. For the four programmes measured, the
abstract coverage of their own title-matched works has been flat since 2005–2010, while their home fields' coverage
rose 30–40 %. By 2024 the proposal therefore lowers their late years by roughly 15–30 % more than their own corpora
warrant, not “a few per cent”. One listed move rests on that late fall: Free Energy Principle's peak end 2024 → 2019,
which Wolfgang rejected before. With the factor held flat after 2010 or 2015, or with the programmes' own coverage, it
keeps 2024, and Evolutionary Game Theory's peak end moves 2000 → 1991 instead. **The changes:** (1) read coverage only
to `LAST` (2024); (2) settle the factor after about 2010 before writing any record: hold it flat, or measure each
programme's own title-corpus coverage (about 10 credits a programme); (3) put Free Energy Principle's peak and
Evolutionary Game Theory's peak end to Wolfgang as decisions, not rule moves. The other moves are robust and can go
in.

Everything below was run on the branch's code and data. The scratch scripts and outputs are in `review-check/`
(`out/<variant>/index.json`; nothing under `composite/` or `variants/` was written). The OpenAlex requests cost
48 credits through `net.py`, keyed, with its cache and ledger redirected into `review-check/cache/` (not kept), so the
branch's cache is untouched; no request carried personal data. Search filters cost 10 credits a request.

## 1. The home fields' coverage is not the programmes' own coverage after about 2010 (most important)

The question is the share of a programme's relevant works that carry an abstract. Its least biased estimate is the
share among the works that match the programme's query in the title, since a title match does not depend on an
abstract. `owncov.py` fetched it for four programmes: `title.search` with `has_abstract:true`, grouped by year, over
the title counts of `drift.json`, ±2 years. The comparison is in `owncmp.py`.

| programme | own title corpus: abstract share 2005 / 2010 / 2015 / 2020 / 2024 | home fields, over their 2000–2020 mean, 2010 → 2024 | own coverage over home fields in 2024 (2000–2020 = 1) |
|---|---|---|---|
| Evolutionary Game Theory | 0.66 / 0.78 / 0.71 / 0.72 / 0.69 | 1.03 → 1.40 | 0.70 |
| Free Energy Principle & Active Inference | – / 0.68 / 0.91 / 0.79 / 0.79 | ≈1.0 → 1.36 | 0.71 |
| Network Science | 0.69 / 0.73 / 0.71 / 0.69 / 0.68 | 1.03 → 1.39 | 0.69 |
| Systems Ecology | 0.54 / 0.65 / 0.44 / 0.48 / 0.57 (noisy) | 1.03 → 1.30 | 0.84 |

The home fields' late rise does not come from fringe types of record. `artcov.py` measured journal articles alone
(`type:article`) in four home fields: 2010 → 2024 they rise 0.56 → 0.82 (field 31), 0.59 → 0.80 (28), 0.56 → 0.90
(33) and 0.59 → 0.75 (23), as much as all works do. The likelier reading is that these programmes publish in venues
whose abstracts were indexed early, while OpenAlex's recent gains are in the rest of their fields. Either way, the
proxy does not hold for them.

Early on, the gap runs the other way. Evolutionary Game Theory's own coverage, relative to 2000–2020, is 0.27–0.55
in 1980–1995 against the fields' 0.62–0.76, though on only 26–75 title matches.

Four programmes do not make 47. But they include the three programmes whose records move on late years, and none of
the four shows the fields' late rise.

**The effect on the records (`run.py` variants).** `flat2010` and `flat2015` keep the proposal's factor but hold it
at its 2010 or 2015 value from then on. `own4` uses the four programmes' own coverage, joined to the home fields'
factor before their counts suffice, with the level set as on the branch.

| record | branch (fieldcov) | flat2010 / flat2015 | own4 |
|---|---|---|---|
| Free Energy Principle peak end 2024 | → 2019 (measured 2016, range 2014–2019) | stays (2017, 2014–2026) | stays (2017, 2014–2026) |
| Evolutionary Game Theory peak end 2000 | stays (range 1984–2002) | → 1991 (range 1984–1991) | → 1991 (1984–1991) |
| Network Science peak end 2012 | → 2013 | → 2013 | → 2015 (measured 2023, 2015–2026) |
| Complex Thought end 2010 | → 2012 | → 2011 | → 2012 |
| Complexity & Organisation end 2011 | → 2012 (status ended, 0.56) | → 2012 (status declining, 0.14) | → 2012 |
| Social Systems Theory end 2020 (no move) | status ended, 0.72 | status ongoing, 0.57–0.61 | ended, 0.72 |

The `calendar` and `fieldq` variants, both of which the report counts as agreeing with the proposal, also move
Evolutionary Game Theory's peak end, to 1990 and 1991. On the branch, its record of 2000 stays only because the
sampling range's tail reaches 2000.

## 2. The evidence that “the drift is the database's”

**What was correlated.** The 0.97 compares two series in levels over 1960–2022:

- the calendar steps of `curve.py`, which fits log(TA/T) within programmes, net of a constant per programme and
  age bins, smoothed ±4 years and held at one value before 1971;
- OpenAlex's abstract share over all works, not the home fields.

`detrend.py` and `diffs.py` reran the comparison on the unsmoothed steps, over the 51 years 1972–2022 that have
their own step:

| test | r |
|---|---|
| levels (5-year and 1-year coverage) | 0.95, 0.94 |
| each series against the year itself | 0.98 (steps), 0.99 (coverage) |
| detrended, linear | −0.59 |
| detrended, quadratic | −0.28 |
| first differences | 0.02 |
| 3-year and 5-year differences | −0.02, −0.13 |
| non-overlapping 5-year differences | 0.05 |

Coverage jumps in 2002–2007 (Δlog 0.13), and the steps barely move (0.02). The steps rise most in 1987–1992 (0.16),
while coverage moves 0.07. The agreement is therefore in total size only: the regression slope of the steps on log
coverage, in levels, is 1.00, and the rise is 2.25 against 2.47. That fits a proportional correction of the right
overall size. It does not show that the drift's timing is coverage's, and other smooth common trends fit just as
well: longer abstracts, or a programme's vocabulary spreading into abstracts.

The late period gives direct evidence of such a trend. The calendar curve still rises about 20 % from 2010 to 2024,
while the four programmes' own coverage is flat. Network Science's TA/T goes 2.6 → 6.0 over 2005–2024 with its own
coverage at 0.68–0.73 throughout: that is the term moving into abstracts, which is real use.

**Within-year test.** Adding a year fixed effect to slope.py's model leaves only one source of variation: home
fields whose coverage moves differently in the same year. On that variation, the coefficient of log home-field
coverage is −0.08 (cluster-robust se 0.60) from 1960, and −0.32 (0.63) from 1975. Without year effects it is
0.81 (0.11), the report's figure. So the data support a common calendar curve, but neither home-field coverage
specifically nor coverage over any other smooth trend. Weighting by the programme's own fields is a design choice
that matches the index's denominator; it is not something the measurements require.

**Age, period and cohort.** Age equals year minus start inside a programme, so programme constants, age steps and
year steps are the age-period-cohort problem, and the linear trend is identified only through the binning. In
practice the curve is stable: the 1971 → 2024 rise is 2.16–2.32 across seven binnings (`apc.py`), and 2.21 with no
age term at all. The age effect's shape is not stable: with two-year bins it dips to 0.89, then rises to 1.1. The
report's “1.2 after 15–20 years” is one binning's reading.

## 3. Does the implementation do what the report says?

Yes, with two defects that move no record.

- **Correct.** Rerun through `run.py asis`, the branch's `composite.py` reproduces `composite/index.json` byte for
  byte. `factor.py` reimplements the factor independently, and its run (`rep`) is byte-identical as well. The
  uncovered-field stop, the removal of the fallback from the pin, and the tripwire changes are as described. The
  factor's medians and the 2020 and 2024 ranges in `drift/README.md` check out.
- **It reads 2025 and 2026.** `YEARS` runs to 2026 and the coverage is smoothed ±2 years, so the factors of 2023 and
  2024 average in two years that are incomplete and erratic. Field 11 reads 0.87 in 2024, then 0.50 and 0.53; field
  31 reads 0.78, then 0.91 and 0.99. The 2024 factor moves by up to 9 % for physics-heavy programmes (Phase
  Transitions 0.72 against 0.78, Econophysics, Self-Organised Criticality, Network Science, Chaos) and −5 % for
  Symbiogenesis. In `cut2024` no record moves. Fix: read coverage only to `LAST`, as P and G already are.
- **Steps where the field mix changes era.** Coverage jumps where the mix changes era, at 1980 and 2000: by up to
  −17 % (Biosemiotics, 2000) and −11 % (Collective Behaviour, 1980). The ±2-year smoothing spreads the jump over
  five years, and 2000 falls inside the reference window. `expected()` steps there too. In `onemix` (the 2000–2026
  mix in every year) no record moves; Gaia's rule year, which its note overrides, goes 2015 → 2014, and Cybernetics'
  D 1986 → 1988. A low priority.
- **A minor error in the text.** `drift/README.md` gives the factor as “1.29–1.94 before 1975”. Over all years
  before 1975 in which a programme was alive, it reaches 2.14; 1.94 is the maximum from 1950 on.

## 4. Are the listed moves the rules', and which are knife edges?

All ten departures the report lists are what `dates.choose_*` and `ends.choose` give on the branch's index
(`rules.py`). Across the coverage-based variants, `cut2024`, `onemix`, the two `flat` variants and `own4`:

- **Robust:**
  - Systems Ecology's peak start 1964 → 1966, with a range of 1966–1972 in every variant.
  - Evolutionary Game Theory's peak start 1982 → 1981 (1980 in `own4`).
  - Urban Complexity & Scaling measuring as ongoing, in every variant.
- **Knife edges of one year:**
  - Catastrophe Theory's peak end 1979 → 1980: the range starts at 1980, but at 1979 in `calendar`, which leaves
    the record where it is.
  - Network Science's peak end 2012 → 2013: no move in `share`, 2015 in `own4`.
  - Complex Thought's end: 2011 or 2012.
  - Complexity & Organisation's end: 2012 or 2013, with its status flipping between ended and declining.
- **Rests on the late factor:** Free Energy Principle's peak end 2024 → 2019 (section 1).
- **Missing from the list under most alternatives:** Evolutionary Game Theory's peak end 2000 → 1990 or 1991, in
  `calendar`, `fieldq`, both `flat` variants and `own4`.

The report's statement that the calendar curve “moves the same ends but one year at the edges” is true of the ends.
For the peaks it differs as well: it leaves Catastrophe Theory alone and moves Evolutionary Game Theory's peak end.

## 5. What the report leaves for Wolfgang to decide

- **Whether to correct after about 2010 at all, and with what.** The options:
  - Hold the factor flat from about 2010. This is simple, has no per-programme noise, and the four measured
    programmes support it.
  - Measure each programme's own title-corpus coverage (about 10 credits a programme, roughly 470 for 47; cached),
    and use it where title matches are plentiful, shrinking to the home fields where they are few.
  - Adopt the branch as it stands, accepting that the late years are lowered for coverage the programmes' corpora
    did not gain.

  Free Energy Principle's peak, Evolutionary Game Theory's peak end and the late readings of the river and the
  Lifecycles view turn on this choice.
- **Free Energy Principle's peak end.** The report suggests a `peak_note` as an alternative; on this evidence,
  keeping 2024 needs no note under a flat late factor.
- **Evolutionary Game Theory's peak end, 2000 or 1991.** The record of 2000 survives on the branch only through the
  sampling range's tail.
- **The “drift” the correction removes.** The size of the common calendar rise (2.2 since 1971) matches coverage.
  Its later part (2010–2024) is not coverage for the programmes checked, and may be vocabulary entering abstracts,
  which is real uptake. The correction should not be described as removing only the database's coverage.
- **Status flips that the panel prints.** Under the variants, Social Systems Theory and Complexity & Organisation
  move between ended, declining and ongoing. No record moves, but the confidence the panel prints does
  (Complexity & Organisation 0.56 against 0.14).
- **Cybernetics' printed peak range.** It widens to 1951–1977. The record of 1947–1953 stays, but the reading panel
  will print that range.
- **Order of work.** The steps on adoption (records, `river-index`, re-solve, the texts the report lists) should wait
  until the late-factor question is settled, so that the river is solved once.
