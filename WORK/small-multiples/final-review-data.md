# Final review: data, measurement and what the site says about them

**Every finding is fixed or recorded; the open limitations are L1, L4, L6 and L7 in
`WORK/importance/composite/README.md`, “Known limitations”.** Scope: the data, the method page, the
importance pipeline and `precursors.md` as the Lifecycles branch left them, with no network request.

## What holds

- **Reproducible from the cache.** A copy of `WORK/importance/` and `src/data/` rerun through
  `exclusions.py`, `series.py`, `early.py`, `noise.py`, `case_tags.py --apply` and `composite.py` with
  `urllib` blocked gives `exclusions.json`, `early.json`, `noise.json`, `case_tags.json`, `report.md` and
  `index.json` byte-identical (and `series.json` too, apart from its `assembled` stamp), with zero
  requests.
- **The counts add up.** Every programme's pre-start raw `P_all` equals the works it excluded plus the
  works it kept, but for Autopoiesis & Enactivism's three unjudged works of 1970 (U at 2.2 % of its
  maximum, one of them top-decile; negligible). No exclusion falls on or after a programme's start, and
  none before 1925.
- **`src/data/importance.json`** is exactly `deriveImportance(index.json)` (`tests/river/importance.test.ts`).
- **The sampled verdicts are defensible.** Programmes 11, 45, 18, 16, 9 and 39 were read in full and every
  off-topic verdict with a substantive reason scanned: the off-topic verdicts are mostly wrong records
  carrying modern abstracts or keywords, misdated records, or another sense of the phrase; the precursor
  verdicts follow the stated rule.
- **The method page's figures are derived and tested** against `index.json`, `series.json`, `early.json`,
  `exclusions.json` and the list files (`tests/method.test.ts`): the early tail's coverage (the programmes
  whose first ten years were counted from an earlier start are named), the counts of judged pre-start
  matches, the canon years' share of G, and the small programmes' matched works.
- **Generativity is defined by core work among the most cited and by when its key works appeared**: the
  canon years weigh heavily not only for small programmes but for large ones whose most cited works are
  mostly applications (Agent-Based Modelling 0.56 from canon years at G's maximum, System Dynamics 0.81,
  Actor-Network Theory 0.94).
- **A single verdict in a decade judged in full sets the core share to 0 or 1**; consider requiring three
  verdicts in every mode.
