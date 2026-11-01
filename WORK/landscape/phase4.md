# Phase 4: three programmes – network psychopathology, physiological complexity, sustainability transitions

**Done (2026-10-21) and merged; the river has been re-solved since.** Wolfgang's decision of 2026-10-21: add the
network approach to psychopathology, dynamical disease and physiological complexity, and sustainability
transitions as programmes (`candidates.md`, entries 9, 14 and 15), every influence into and out of each
documented at a source, its year the earliest documented transmission, its strength judged as the existing
ones were. Ids: 70, 71, 72. The river's re-solve (`pnpm river-solve`, a fresh band order) followed
separately; the log below, “Tests”, records the build's state before it.

## Running log

- Baseline: OpenAlex ledger at line 17 770 of `WORK/importance/biblio/cache/ledger.jsonl` (keyed credits used
  in this round are counted from there).
- Influences sourced (Crossref and OpenAlex reference lists by free lookups; open full texts through Europe
  PMC, publisher and repository pages; Borsboom 2017 and Geels 2020 in the author's library). Helpers in
  `WORK/landscape/phase4/` (`cr.py`, `oa.py`, `epmc.py`, `page.py`, `wiki.py`; downloaded texts in
  `phase4/texts/`, kept out of commits). Planned (ids 231–244):
  - into 70: Network Science (Cramer et al. 2010; Borsboom et al. 2011 small world), Resilience Thinking
    (van de Leemput et al. 2014), Statistical Mechanics (van Borkulo et al. 2014, Ising), Catastrophe Theory
    (Cramer et al. 2016, cusp).
  - into 71: Chaos Theory and Dynamical Systems (Mackey & Glass 1977), Statistical Mechanics (Peng et al.
    1993; Goldberger et al. 2002), Network Science (Bashan et al. 2012), Resilience Thinking (Scheffer, van
    den Berg & Ferrari 2013; Olde Rikkert et al. 2016 with Glass).
  - into 72: Actor-Network Theory (Geels 2002; Geels 2020 §2.1), Complex Adaptive Systems (van der Brugge &
    van Raak 2007 on TM's roots; Rotmans & Loorbach 2009), Resilience Thinking (van der Brugge & van Raak
    2007; Kemp, Loorbach & Rotmans 2007), Agent-Based Modelling (Bergman et al. 2008).
  - out of 72: → Planetary Boundaries & Tipping Points (Tàbara et al. 2018 with DRIFT's Frantzeskaki and
    Hölscher; Lenton et al. 2022).
  - Left out: DSA → 70 (Borsboom 2008 cites Smith & Thelen once; the mutualism model's dynamics come from
    ecology and van Geert, outside the target); 71 → Resilience Thinking (Scheffer et al. 2009 cite seizure
    prediction; RT has seven sources); Information Theory → 71 (approximate entropy rests on
    Kolmogorov–Sinai entropy of dynamical systems, not on Shannon); Systems Thinking and Complexity Science
    → 72 (single citations in Loorbach 2010 and Rotmans & Loorbach 2009, context unread).
- Queries (`WORK/importance/biblio/queries.json`) and precision, judged in three eras: 70 v1 0.00* / 0.00* /
  0.83 (5 and 4 judged before 2000, all before the start), 5 948 matched works; 71 v2 0.20* / 1.00 / 0.92,
  8 079 (v1 0.06 / 0.75 / 0.73: stemming made “dynamical disease” match “dynamic disease” in its everyday
  sense, and “physiological complexity” is generic); 72 v3 –* / 0.88 / 0.85, 6 106 (v1 0.00 / 0.19 / 0.38,
  v2 – / 0.63 / 0.57: “sustainability transition” stems to “sustainable transition” in any sense, and
  transition management and the multi-level perspective are common phrases elsewhere; v3 gates them to the
  field's frameworks). Matches before the start: 36, 7 and 41 works.
- Canons (`canon_research/group-6.json`, every work from a history or review of the field: Fried et al. 2017,
  Borsboom 2017, Robinaugh et al. 2020; Goldberger et al. 2002, Ivanov 2021, Wikipedia's articles on the
  Mackey–Glass equations, Leon Glass, approximate and sample entropy; Köhler et al. 2019, the network's agenda):
  12, 14 and 12 works, all resolved; one override (Bélair et al. 1995, whose best title match was Mackey &
  Milton 1987); `canon.py` now honours an explicit empty alias list (no override had one before, so no other
  canon moved). Recall raised by a second round of queries: 70 v2 0.83, 71 v4 0.50, 72 v4 0.75 (from 0.50,
  0.29, 0.58). Final queries 70 v2 (precision 0.00* / 0.00* / 0.83, 6 278 works), 71 v4 (0.25* / 0.95 / 0.92,
  8 813), 72 v4 (–* / 0.71 / 0.76, 6 387); 72's v4 adds the functions of innovation systems at 0.09 of precision
  for two canon works.
- Top decile (`top/judgements/70.v2`, `71.v4`, `72.v4`; 71's 2000–11 and 2012–24 and 72's 2012–24 enlarged to 50,
  `top_enlarge.py --ids`, which now takes the programmes to enlarge so that Ecological Economics' two qualifying v2
  eras stay as they are): core shares 2000–11 / 2012–24 of 0.56 / 0.88 (70), 0.54 / 0.38 (71), 0.75 / 0.68 (72);
  71 1980–99 0.71. Rule for 71: tests of the programme's claim that disease and ageing change physiological
  dynamics and complexity are core; the same measures used for another field's question (diagnostic features,
  interfaces, endocrinology, training) are application. Early tails judged (`early/judgements/`), every match before
  each start judged into `exclusions/70–72.txt` (53, 12, 47 works; 0, 1, 10 precursors: Mandelbrot & Van Ness 1968
  for 71; Schot 1994, Schot & Rip 1997, Kemp, Schot & Hoogma 1998, the EV niche studies, Kemp, Truffer & Harms
  2000, Jönsson 2000, Hebinck 2001 for 72), with the records citing the canon before its earliest work (12, 3, 0)
  out of C. Case tags: 6, 1 and 52 (`case/tags_70–72.txt`). No existing programme's record changed (compared with
  the last commit by `phase4/compare_head.py`).
- Books (`ngram.json`, the 12 new phrases fetched alone, every earlier series kept): “physiological complexity”
  (a floor of about 1e-09 from the 1920s) gave way to “multiscale entropy”, and “transition management” (2.2e-08
  in the 1980s, organisational and project management) to “socio-technical regime”. Field mixes (`fields.json`),
  drift series (`drift.json`) and institutions (`../institutions/part-5.json`: STRN 2009, *EIST* 2011, PhysioNet
  2000, *Frontiers in Network Physiology* 2021; none for 70) added; `composite.py`, `review.py` and
  `inst_resolve.py` read part 5. `canon_refs.py --fetch` filled reference lists the cache lacked, among them some of
  66–68's canon works: their compiled ancestor bookkeeping changed, the drawn ancestors of every existing programme
  did not. Overlaps with the neighbours' queries (`probes/p4-overlap.json`, `scripts/overlap_pairs_p4.py`): the
  largest is Dynamical Disease with Chaos Theory, 685 works, 7.8 % of the smaller (heart-rate chaos and fractal
  work), above phase 3's largest (6.4 %); the rest 2.2 % (70 with Network Science) or less.
- **Composite** (`composite.py`, pinned scales, never `--pin`), inputs as above: no existing programme's dates
  moved (in `index.json` only every programme's `I_share`, `G_share` and 17 uptake ranks changed; `importance.json`
  is unchanged for them). **The live ratio s_Gt/s_Gc over the 50 programmes is 69.6, 10.3 % below the pinned 77.6**,
  past the 10 % tripwire: `composite.py` warns and `tests/composite-scale.test.ts` fails. Wolfgang re-pinned on
  the 50 the same day, with the abstract drift corrected by each programme's own coverage
  (`WORK/importance/drift/own-coverage.md`); the readings that follow are those before it, and
  `docs/data-review.md`, section 1, gives the current ones. Readings: 70 I max 1.00 (rank 31 of 50), emergence 2008 (range 2008–2012), G at 70 %
  2016–2024 (ranges 2013–2019, 2022–2024), ongoing (1.0); 71 I max 0.83 (rank 34), emergence 1977 (1977–1982),
  peak 1992–2005 (1990–1995, 2002–2008), ongoing (0.82); 72 I max 0.88 (rank 33), emergence 2002 (2002–2005), peak
  2008–2015 (2005–2010, 2013–2018), ongoing (1.0). Record set to these (peaks as measured; `ends.py` and `dates.py`
  pass); significance 7.0 each, the value the record gives ranks 31, 33 and 34. All three pass the significance
  bar (uptake maximum above Complexity Sociology's 0.076). `pnpm river-index` written.
- **Strengths** (`WORK/importance/strength/judgements/part-7.json`, `.md`; reach measured by `scripts/full.py --run
  phase4`, 451 keyed credits; background unchanged): seven changed from the proposed values (232 7 → 4, 234 5 → 4,
  238 6 → 4, 239 5 → 4, 241 6 → 5, 242 5 → 4, 244 5 → 4); three blends fall under the map's floor (234, 239, 243)
  and are kept at 4 as documented applications, flagged as candidates to leave off the map; 244's reverse is 1.3
  points above its forward measure, its direction kept for the documented act.
- **Placement** (`phase4/families_p4.py`: `categories/families.py` on this checkout, the cybernetics overlap zeroed,
  as phase 3 did): Dynamical Disease & Physiological Complexity in Dynamics & Self-Organisation (0.81 of its
  evidence; strength 0.79); Sustainability Transitions in **Ecology & Earth Systems** (0.52; Complex Systems 0.29,
  Symbiosis & Relational Ontologies 0.18), not the provisional Social & Organisational Complexity, where it has no
  tie; the Network Approach to Psychopathology in **Complex Systems** (0.46; Ecology & Earth Systems 0.32, Dynamics &
  Self-Organisation 0.22, Mind & Cognition 0), not the provisional Mind & Cognition. The categories' evidence
  modularity is 0.4440 (strength alone 0.4102); 70's placement is a knife edge (Ecology & Earth Systems 0.4438), and
  its topical home, Mind & Cognition, scores 0.4402: a call for Wolfgang, as Cultural Evolution's was. (The
  strength figure here is `families.py`'s curve-free influence graph; the record's measure, every type binding and
  strengths summed over a pair, is 0.375, 0.378 without 70–72; the evidence graph 0.444, 0.443 without.)
- **Records**: `docs/data-review.md` (counts, the category table and family paragraphs, the placement of the three,
  the phase-4 paragraph, section 1's table and the pin over the 50, section 4's entries, section 5's rows 231–244
  with their strength lines and the influences left out, section 6's works, people and ideas, section 7's sources);
  CLAUDE.md, README.md, `operationalisation.md`, the biblio and composite READMEs, the method page (21 of the 50;
  883 works, 608 false matches, 249 precursors; 34 of the 50, `phase4/method_figures.py`) and
  `WORK/small-multiples/precursors.md`. Left as they are until the re-solve, since they describe the pinned river:
  CLAUDE.md's “41 of 47 show at 1280 × 800” and its pinned-order paragraph (47 programmes), `WORK/river/README.md`'s
  “The 47 programmes” and the element count in `tests/river/svg.test.ts`'s comment. `TODO.md`
  untouched, as briefed.
- **Tests** (`pnpm test`: 12 failing of 242, in 10 files; `pnpm check` clean). Every failure but one is the river's
  pin, stale until `pnpm river-solve`: `tests/river/pinned.test.ts` (5: covers the dataset, orders every programme
  once, the digest, the start-year and changed-data messages), `solve-order.test.ts` (3: the braid's start reads
  the pinned order, which lacks 70–72), `solve-plan.test.ts` (2), `cache.test.ts` (1), and `bands`, `layering`,
  `render`, `svg` and `works` (at import: “influence 231 has no pinned strand; run pnpm river-solve”). The other is
  `tests/composite-scale.test.ts`, the live s_Gt/s_Gc 10.3 % below the pin, which a re-pin or a decision to widen
  the tripwire settles (Wolfgang's).
- **OpenAlex**: 1 488 keyed credits over 3 192 requests from ledger line 17 771 (the queries, samples, series,
  recall, canons and references, exclusions' lists, fields, drift, institutions, overlaps and the strength
  reach's 451); the API reported 8 412 remaining after the last request.
- **Open for Wolfgang**: (1) the Network Approach to Psychopathology's family, Complex Systems by 0.0002 of evidence
  modularity over Ecology & Earth Systems, and not Mind & Cognition; (2) the three influences kept at the floor of 4
  whose blends fall under it (234 Catastrophe Theory → 70, 239 Resilience Thinking → 71, 243 Agent-Based Modelling →
  72), candidates to leave off; (3) the scale pin, 10.3 % past its tripwire over the 50; (4) the re-solve, a fresh
  band order (`pnpm river-solve`, three programmes added, so the lane search runs), then the river's tests and the
  pin-dependent statements above; (5) Dynamical Disease's 7.8 % overlap with Chaos Theory (heart-rate chaos and
  fractal work), kept in both; (6) unread contexts: Systems Thinking and Complexity Science → 72 (left out), and an
  earlier, 2011 citation of catastrophe theory in the network literature, which might move 234's year.
