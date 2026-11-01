# The top-decile bar checked for the noted programmes (2026-10-22)

**Status: done (Wolfgang, 2026-10-22 and 2026-10-23).** A book chapter or conference paper takes its own type's bar
(`../biblio/scripts/top_bar.py`, `typebars`); Agent-Based Modelling's 2012–2024 sample is 100 judged works; the
composite, the dates and the records follow (below). The check asked whether the pipeline's own bar
(`../top-decile/README.md`) is right for the subfields where Agent-Based Modelling's, Complexity Sociology's and
Cynefin's late core work sits, whose ends are kept by notes. Three suspects were measured:

1. **The reference class, articles with a reference list, holds.** In the social and management subfields only
   12–31 % of OpenAlex's articles carry references (median over 173 subfields 35–39 %), and the bar's ratio to the
   all-articles bar follows that share closely (correlation −0.91 on the log ratio, 2000 and 2010). The excluded
   articles are outside the citing literature: in 100-work samples per subfield (2010 and 2020) their median
   citations are 0 and their 90th percentile 0–8, also among those of 8 pages or more with an abstract, and half or
   more in the social subfields are not in English. Taking them in would put the bar at one or two citations, the
   leniency the bar replaced.
2. **The work's type decides.** The check found every type read against the articles' bar, while book chapters
   and conference papers with references have bars 3–5 times lower in the same subfield and year. Read against its
   own type, Complexity Sociology's two late core chapters pass, Cynefin's 2024 chapter passes and
   Agent-Based Modelling's 2023 conference paper passes; its two chapters stay just under (16 citations against
   18.4, 11 against 17.7). Books go the other way: their own bars are higher than the articles' and rest on few
   books.
3. **The samples are small.** Complexity Sociology's late era is complete: OpenAlex flags 18 works in 2012–2024 and
   all are judged. Cynefin's is 25 of 54. Agent-Based Modelling's was 25 of 6 730 when the check began, its
   measured end resting on five core works, none of which reached the bar; it is 100 now (below).

## The decision and the records (Wolfgang, 2026-10-22)

- **The type bar is adopted** as run below, with the thin threshold at 100 works and the ratios computed in the
  compile (chapters 0.267, conference papers 0.262, the median over the judged typed works whose class has 400 or
  more; 733 typed works read their own class, 123 the scaled bar). A typed work read in another language takes its
  language's articles' bar times the ratio. The scaled bar misses the measured one by a median 41 % (90th
  percentile 131 %) on the classes of 400 or more, against a quantile error of 0.15–0.17 for classes of 100–399
  (`../top-decile/README.md`, “Thin”), so a class of 100 or more is read as measured.
  On 40 seeded typed classes the type bar lies 1.17–4.08 times above OpenAlex's own class for the type (all works,
  `type_subset.json`), so the works that pass stay within those OpenAlex flags and scaling the flagged counts by
  the pass share still counts them.
- **Agent-Based Modelling's late sample is 100**: the 75 added works (`abm-view.txt`, `abm-verdicts.txt`) are 5
  core, 54 application, 9 off-topic and 7 unclear (no abstract and no query term in title or keywords), three
  tagged as case studies. The era's core share is 0.12 by the judgements and 0.048 on the bar. With it
  Agent-Based Modelling reads ongoing in 91 % of resamples, its height 2009–2018 at 25 core top-decile works a
  year.
- **The tripwire holds** (largest departure P +3.9 %), so the pin stands.
- **Records**: Agent-Based Modelling, Complexity Sociology and Cynefin ongoing by the rule, their notes gone;
  System Dynamics ends in 2020, the last year of its range, which a thin verdict allows (Wolfgang: its reading of
  ongoing in 81 % rests on one half-weighted case study, a chapter of 2017); Complexity Economics ongoing by
  its `end_note` (rule 2021; Wolfgang); Second-order Cybernetics' note on its new figures (unsettled, 74 %, rule
  1999); Social Systems Theory's 2010 by the rule (ended in 87 %, its German chapters on the scaled bar). Three `end_note`s remain: Gaia Theory, Second-order Cybernetics, Complexity Economics.

## A type rule, run on a scratch copy

**The variant**: a book chapter or conference paper is read against the 90th percentile of its own type with
references, in its subfield and year; where that class has fewer than 100 works, against the articles' bar times
the type's median ratio to it (chapters 0.30, conference papers 0.27, over the classes of 400 or more). Books,
reviews and the rest keep the articles' bar: 95 % of the books' own classes have fewer than 400 books. The 811
chapters and conference papers among the judged works pass with a mean weight of 0.17 and 0.08 on the articles'
bar; 248 change weight. The composite, `ends.py` and `dates.py` were run on it in a scratch worktree, since removed.

- **The tripwire holds** (no constant departs past 10 % of the pin), so no re-pin.
- **The three noted programmes read ongoing**: Agent-Based Modelling unsettled, ongoing in 73 % of resamples;
  Complexity Sociology thin, 80 %; Cynefin thin, 83 %. Their notes would go.
- **System Dynamics reads ongoing** (thin, 81 %), its core work in the System Dynamics Conference's
  proceedings; its record of 2019 lies in its range, so the rule keeps it.
- **Complexity Economics reads ended**: unsettled, ended in 57 %, D 2019, range 2012–2021; the rule takes 2021.
- Autopoiesis & Enactivism (98 %) and Ecological Economics (85 %) become firmly ongoing; Second-order
  Cybernetics' measured end moves to 2005 (its note keeps 1985); Cellular Automata becomes unsettled (61 %),
  its record inside the range. No start or peak departs.
- T/U rises a little: its median over the programmes from 0.045 to 0.050 on this reading.

## Books, and the early years' estimated bars (2026-10-23)

Both are tested by running the whole measurement on a scratch worktree with the bars altered
(`scripts/scenario.py`), and comparing the end, start and peak each rule would set with the records. The run with
nothing altered reproduces the records (`early-scenarios.txt`, `early-1.0`).

- **Books keep the articles' bar.** A book's own class (books with references in its subfield and year) holds a
  median of 42 books, its field's 243 (`scripts/books.py`, `books.json`; 214 credits); from the field, scaled by the
  subfield's ratio, the estimate misses the measured book bar by a median 21–23 % where the latter has 100 or more.
  And the class is selected by publisher: unlike articles, books without a reference list carry a cited tail (90th
  percentile 18–135 citations in 100-book samples of four subfields, 2000 and 2010), Oxford's, Routledge's and
  Palgrave's monographs among them, while those with one are largely Springer's (`books-refs-sample.json`). Read
  against such a books' bar, the judged books' mean pass weight falls from 0.59 to 0.51 and no record moves
  (`books-scenario.txt`).
- **The early years' estimated bars move one record.** 277 judged works before 1990 read an estimated bar (155 of
  them wholly from step 1). Scaled by 0.67, 0.87, 1.15 or 1.5, the validated error band, no end and no start
  moves. General Systems Theory's peak does, at +3 %: its G has two near-equal humps (0.99 in 1951–52, its maximum
  in 1975), and the record's 1949–1955 lies in its ranges (1948–1974, 1951–1982) only while the earlier hump holds
  up. Step 1 runs low, by a median 8 % on the early check and 2 % on the holdout (`../top-decile/README.md`);
  corrected for the early check's 8 % (step-1 bars × 1.09), the peak reads 1971–1979 with ranges 1968–1974 and
  1975–1982, and the rule sets 1968–1975 (`early-scenarios.txt`, `step1-1.09`).
- **Decided (Wolfgang, 2026-10-23)**: books keep the articles' bar; step 1's lean is corrected in
  `../biblio/scripts/top_bar.py` (`EARLY_LEAN`, the early check's bias, 0.917, dividing every step-1 bar a work
  reads before 1990), and General Systems Theory's peak follows the rule to 1968–1975. On the run, Systems
  Ecology's measured decline moves from 2008 to 2010, inside its range, and no other measurement moves.

## Files

- `sample_norefs.py`, `samples/`: the reference-class samples (6 subfields × 2010, 2020 × with and without
  references, 100 each; 24 credits).
- `type_bars.py`, `type_bars.json`: each judged work's bar over its own type with references (group_by
  cited_by_count, 1 credit a page; 938 credits for the judged works that are not articles).
- `type_subset.py`, `type_subset.json`: the type bar against OpenAlex's own class for the type, 40 classes.
- `abm-view.txt`, `abm-verdicts.txt`: the 75 works added to Agent-Based Modelling's 2012–2024 sample and their
  verdicts as filled into `../biblio/top/judgements/11.v1.txt`.
- `review.md`: the independent review of the round, whose findings are applied.
- `scripts/scenario.py`, `early-scenarios.txt`, `books-scenario.txt`: the measurement rerun with altered bars.
- `scripts/books.py`, `books.json`, `books-refs-sample.json`: the books' bars and the books' reference-class sample.
