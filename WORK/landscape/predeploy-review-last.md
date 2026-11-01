# Pre-deploy review of `fb29308a..extension` (2026-10-21)

**Verdict: deployable after one data fix and one default to decide; the rest are doc slips and later work.**
This was an independent, read-only review of the river's rendering fixes, the network and Lifecycles
defaults, influence 214, the works trim, the canon decoupling, the start and peak rule, the two ongoing ends,
Esposito and Cultural Evolution's move.

**What was run.** `pnpm test` passed 296 of 296 in 31 files. `pnpm check` gave 0 errors and 0 warnings.
`pnpm build` passed, and `pnpm verify` passed 291 checks against `dist/`, served by `python3 -m http.server`
on port 4801 from the scratch directory. Both `dates.py` and `ends.py` exit 0, departing only where a note
says why. A scratch `paradigms.json` broke three things: CAS's peak end moved to 2010, Autopoiesis'
`peak_note` was removed, and Complexity Economics was started in 1975. `dates.py` listed all three and
exited 1, so the rule can fail. The river was screenshotted with More-than-Human Anthropology, Basal
Cognition, Complexity & Organisation and Resilience Thinking selected, in both readings and both themes. The
network default was taken in both themes, and Lifecycles at 1500, 900 and 400 px.

**What holds.**
- **Counts.** The data has 63 paradigms (47 programmes, 16 disciplines), 188 influences and the family counts
  9/10/4/14/9/8/9. These match CLAUDE.md and the data review.
- **Category bar.** It still scores the best of the 2 520 orders (25.5; neighbours 6.3/3.5/3.8/6.5/4.3/1.1),
  as the review says.
- **Notes.** The figures in the `end_note`s match `index.json`: 91 %, 2014–2019 and 0.199 for Complexity
  Economics; 68 %, 2016–2019 and 0.87 of maximum uptake in 2024 for Urban Complexity & Scaling. Of the
  sources, Poledna et al. (EER 151:104306), Ribeiro & Rybski (Phys. Rep. 1012:1–39) and the Routledge
  *Urban Scaling* (2024) are at Crossref. Esposito's books (2004, 2007, 2009/2011, 2022) and her 2026 Balzan
  Prize for “The Social Science of Digital Technology” match her Wikipedia article.
- **Method page.** Its “20 of the 47” (one canon work moves a reading by 3+ years) matches `index.json`.
- **Canon check.** `canon_check.py`'s audit hook is sound. `--control` fails as intended, the composite
  writes only through `write_text` (which the check captures), and no script under `WORK/importance` reads
  `works.json`.
- **Pin.** Influence 214 and the river's band order (`perm`) are unchanged by the re-solve.

## Fix before deploy

1. **The reading panel prints an end range for programmes that the measurement and the record keep
   ongoing.**
   - *Where:* `WORK/importance/composite/composite.py:435` keeps `end["range"]` whenever
     `end["verdict"] != "ongoing"`. An unsettled or thin programme whose redraws mostly do not end
     therefore still gets the range of the minority that do.
   - *What the reader sees:*
     - System Dynamics (ended in 20 % of redraws): “Active since 1956 … the end 2007–2021”.
     - Complexity Sociology (15 %): “the end 2008–2019”.
     - Cynefin (14 %): “the end 2014–2020”.
     - `ends.choose` keeps all three ongoing.
   - *Why it is a bug:* it contradicts the comment beside the line, `types.ts:22`, `importance.ts:11` and
     CLAUDE.md:145 (“no end range while … ongoing”).
   - *Related, by design but unexplained in the panel:* Gaia, Complexity Economics and Urban
     Complexity & Scaling are ongoing by their notes and still print an end. That is intended, but the
     panel does not say so.
   - *Fix:* emit `end` only when the rule would end an ongoing record, i.e.
     `ends.choose(end, None) is not None`. Or print “ended in N % of redraws, then X–Y”. Then run
     `composite.py` and `pnpm river-index`; the ranges are outside the pin's digest, so no re-solve. Add one
     ongoing-but-unsettled case to the verify check at `verify-views.mjs:278–294`.
2. **The new Lifecycles default (one column per category) runs off the screen on narrow viewports.**
   - *What happens:* seven columns at the 120 px minimum scroll sideways with no visible cue. At 400 px a
     reader sees two and a half families, at 900 px six and a half. The old wrapped default fitted any
     width.
   - *Coverage:* `pnpm verify` checks this default only at desktop width.
   - *Fix (Wolfgang's call):* below `NARROW`, or wherever the columns would overflow, default to “lines”, as
     the river opens differently on a 600 px screen. Add a verify check at 400 px.

## Fix before deploy: docs (cheap)

3. **The handover note (not kept) still gives Complex Systems (13) and Symbiosis & Relational Ontologies (10).**
   Cultural Evolution's move makes them 14 and 9.
4. **The comment at `tests/river/svg.test.ts:11` says “with 44 bands”.** It should say 47. Measured now: shade
   is 92.3 KiB gzipped with 6 363 elements, halo 86.6 KiB with 5 429.

## Later

5. **Work labels on a selected band cover the band's own name.** This predates the diff: neither `works.ts`
   nor the label code changed. Cases:
   - Basal Cognition: “Kriegman et al. 2020” over “Basal Cognition & Diverse Intelligence”, and the “F” of
     “Friston et al. 2015” under its neighbour's mark.
   - Complexity & Organisation: “Stacey et al. 2000” over its name.
   - Resilience Thinking, halo reading: “Stockholm Resilience Centre” over “Planetary Boundaries”.
   - More-than-Human Anthropology: “Kohn 2013” cut to “Kohn 201” by Tsing's mark.

   CLAUDE.md says the marks are clear of every label, and they are; the labels shown on selection are not.
   *Fix:* place selection labels against the band labels and the other marks, or drop a label that collides.
6. **Measured ranges are padded past what was measured.**
   - `TOL` (`dates.py:110`) widens each range by two years either side. An emergence range therefore begins
     two years before the start it is clamped to (Cybernetics prints “emergence 1941–1945” for a 1943 start).
   - Peak ranges run past the last settled year, 2024, to 2025–2026 (Evolutionary Game Theory “1984–2026”,
     Free Energy Principle & Active Inference, Basal Cognition, Planetary Boundaries).
   - *Fix:* clamp the printed ranges to [start, `LAST`]; the rule can keep its tolerance.
7. **The network's default framing includes the hidden layers.**
   - The camera's fit (`space.ts:95–113`) includes the people and disciplines, which are now off at first, so
     the 47 programmes fill about two thirds of the area.
   - `scripts/screenshot.mjs:61` counts `.p3d-label` elements, hidden ones included, so it prints “63
     paradigms” for the 47 drawn. That defeats CLAUDE.md's “compare the counts with the dataset”.
   - *Fix:* count only the visible labels. Fitting to the visible nodes is a design choice, since a stable
     frame across toggles has value too.
8. **Small text slips.**
   - `details.ts:35` reads “…, the peak's first year A and its last B, the end C.”, which lacks an “and”
     before the end.
   - `docs/data-review.md:338–341` gives the moved peaks as “old → new”. That is history the conventions
     drop: give the current value with its range.
   - `docs/data-review.md:511–512` repeats (after l. 509) “Complexity Sociology (49) defines itself against Luhmann”, already
     said two sentences earlier.
   - Process Philosophy's description has “Nicholson and Dupré's” without their first names; the rest of
     the description gives them.
9. **`choose_start` (`dates.py:116`) only ever moves a start later.** Since emergence is clamped at the start,
   a start set later than its literature's rise cannot be caught. The method page states this rule one-sidedly
   too, so it is consistent, but the limit is worth a sentence in the docstring.

## Fixes (2026-10-21)

All nine items are dealt with on this branch. `pnpm test` passes 298 of 298, `pnpm check` gives 0 errors,
and `pnpm verify` passes 294 checks against `dist/` served by `python3 -m http.server`. The build accepts
the river's pin unchanged: the ranges lie outside its digest, so there is no re-solve.

1. **End ranges.** `composite.py` emits an end range only where `ends.choose(end, end_year)` ends the
   record. System Dynamics, Complexity Sociology and Cynefin now print “and ongoing”. Complex Thought,
   ended in 2010 on a thin measurement, keeps its range, which `choose(end, None)` would have dropped. Gaia,
   Complexity Economics and Urban Complexity & Scaling still print theirs, by their `end_note`s. The ranges
   now read `end_year`. `tests/end-years.test.ts` requires a printed end range exactly where the rule
   chooses an end, and a new verify check opens the three panels. Both fail on the old data and build.
2. **Lifecycles on narrow screens.** With nothing stored, a screen of 600 px or less (`NARROW`, now in
   `view/display.ts` and shared with the river) opens in “Lines”; a stored fit still wins. The 400 px
   verify check fails on the old build: it scrolled 568 px sideways.
3–4. **Doc counts.** The handover note gives 14 and 9. `tests/river/svg.test.ts` gives 47 bands, 91 KB
   and 6 363 elements.
5. **Selection labels** are a `TODO.md` entry, with the four cases.
6. **Padded ranges.** The rules need the padding (`choose_start` and `choose_peak` read the widened
   ranges), so only the printed `lifecycle.ranges` are clipped to [start, 2024]. Free Energy Principle's
   and Basal Cognition's recorded peak end of 2026 now lies past its printed range, 2015–2024 and
   2022–2024. A test requires every printed range to lie within [start, last].
7. **Network framing.** The camera frames the programmes, plus the disciplines and the people while they
   are shown. It is centred on their extent across the view. A Show change refits the frame and moves the
   camera unless the reader has moved it, and Fit returns to the frame. The view sets
   `data-paradigms-shown`, which the screenshot script prints (47 by default, 63 with both layers). A
   verify check on the labels' spread fails on the old build: they filled 0.60 of the area, against 0.82
   now.
8. **Wording.** The ranges line has its “and”, the peak table gives the current peaks, the repeated
   sentence is merged, and the description names Daniel Nicholson and John Dupré.
9. **`dates.py`'s docstring** says a start can only move later.
