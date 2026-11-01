# Pre-deploy review of the data and what the site says about it

**Status: items 1–5, 7 and 8 are fixed; the four ends of item 6 are Wolfgang's (Fixes, at the
end).**

**Verdict: deployable after five small text fixes; nothing in the data's structure, measurement or
dates blocks it.** An independent, read-only review of `git diff main..extension` for `src/data/`,
`docs/`, `src/pages/method.astro` and `WORK/importance/` (2026-10-20), with the logs named in the brief.
Ranked within each part.

## Fix before deploy

1. **Cultural Evolution's description misdates the naming of cliodynamics** (`src/data/descriptions.json`,
   id 68: “Peter Turchin’s cliodynamics (2003, named in 2008)”). Turchin named it in 2003: *Historical
   Dynamics*, §10.4 “Toward Theoretical Cliodynamics?”, “I propose to call it cliodynamics, by analogy with
   cliometrics”; Wikipedia's article says the same. The 2008 Nature essay (“Arise
   ‘cliodynamics’”) only advertised it. Fix: “Peter Turchin’s cliodynamics (*Historical Dynamics*, 2003)
   took population dynamics …”. This is the only factual error found in the published text.
2. **Section 5 of `docs/data-review.md` does not carry phase 3's re-measured strengths.** The rows for 66,
   68, 160, 192, 193, 195, 206 and 207 still give the phase 2b or v1 figures, or “M not measured”;
   `WORK/importance/strength/judgements/part-6.json` has the current ones. Row 66 says M 5.5, N 8, blend 6.8
   (now M 6.2 on v2, N 7, blend 6.6); rows 206 and 207 say “M not measured” (now M 4.4 and 5.6, partly
   reliable); **row 195 says “reverse 6.4, 1.7 points above, under the rule”, but the reverse is now 6.9,
   2.2 points above, over the two-point rule, and the direction is kept only for the documented act**
   (part-6 flag). Strength values themselves are unchanged. Fix: copy each part-6 reasoning into its row's
   Strength sentence; say in 195 that the rule is breached and why the direction stands.
3. **Buckley 1967 (relationship 206) rests on Wikiquote, and the open points are not where the record
   says.** 206's two quotations were read only on Wikiquote (its page source confirms both, p. vii and
   p. 47, under the 1967 book); the book was not read. Neither this nor Parsons 1966 is in
   `src/data/CONTENT-DRAFT.md`, though section 5's “Open.” paragraph (line 1377) sends the reader there.
   Fix: add a CONTENT-DRAFT entry “Buckley 1967, pp. vii and 47, read only on Wikiquote; Parsons 1966,
   *Societies*, the cybernetic hierarchy (would date 206 to 1966)”.
4. **CLAUDE.md line 137 says only Gaia Theory carries an `end_note` (“Gaia Theory's alone now”)**;
   Second-order Cybernetics has one too, as the method page, the handover and the data review say. Fix:
   “(Gaia Theory's and Second-order Cybernetics')”.
5. **Stale claims in `docs/data-review.md`, each falsified by the data on the branch:**
   - l. 307–309: Cybernetics' peak “follows the measurement: 1947–1954”, and G at “0.66–0.67 in 1955–1958”.
     The index now gives 1947–1953 (1954 at 0.696 of the maximum, 1955–58 at 0.649–0.665); it moved with the
     phase 3 runs (main's index gave 1947–1954). The record's 1954 is within the five-year tolerance, so
     either set `peak_end` 1953 (Wolfgang chose “the measured window”) or say the end is one year past it on
     the knife edge the paragraph describes.
   - l. 254: Systems Thinking's 70 % window is now 1990–1996, not 1990–1995.
   - l. 547: “The seven of the extension (54–60) are Mind & Cognition's and the social families' only
     disciplines” is false under the seven families (Neural Networks & Deep Learning is a Mind & Cognition
     discipline; Process Philosophy and Systems Biology are disciplines of other families). Delete it.
   - l. 127–134: the category bar's figures are those before the second tier: the order is still the best of
     the 2 520, but it now scores 26.0, not 24.3 (Complex Systems – Dynamics 6.5, not 5.3; Ecology – Symbiosis
     1.6, not 1.1, with Population Ecology → Cultural Evolution), and the best order keeping the close colours
     apart scores 23.5, not 21.5.
   - l. 846: “beside Active Inference” is the old name (Free Energy Principle & Active Inference).
   - l. 350: “more than half for 29 of 44” is over the 44; give the 47's figure or date it.

## Later

6. **Ends the rule set that the historical record questions** (for Wolfgang, as with Second-order
   Cybernetics):
   - **Complexity Economics, 2015** (main had it ongoing; v2 gives 91 % ended). Its generative line visibly
     continues: Arthur 2021, “Foundations of complexity economics” (Nat. Rev. Phys. 3:136), the agent-based
     macro forecasting of Poledna, Miess, Hommes & Rabitsch 2023 (Eur. Econ. Rev. 151:104306) and Farmer
     2024, *Making Sense of Chaos* (Yale UP), all at Crossref. The record names only Arthur 2021. A note like
     Gaia's may be warranted.
   - **Urban Complexity & Scaling, 2021**: the rule's forced last year of the range on an unsettled verdict
     (68 %) whose height rests on 2–3 works a year; the record itself expects the next years to test it.
   - **Systems Ecology, 2020** (main 1990): the end rests on the emergy wave of 2002–11; the IBP-centred
     history ends the programme much earlier. Defensible as recorded (emergy is Odum's own), but a judgement
     worth confirming.
   - **Social Systems Theory, 2020**: the record names generative work after it (Esposito 2022).
   - **Decided (Wolfgang, 2026-10-21):** Complexity Economics and Urban Complexity & Scaling ongoing by their
     `end_note`s; Systems Ecology and Social Systems Theory end in 2020 as measured, Esposito 2022 read as the
     theory carried into the social science of algorithms (`docs/data-review.md`, section 1).
7. **History in `docs/data-review.md` beyond the essential**: “(0.360 before them)”, “(0.440 before them,
   against 0.411 for the seven they replaced)” (l. 68–69), “the record had 1994–2010 on v1” (l. 295),
   “uptake rank 32 (27 on v1), its uptake maximum 0.81 against 1.18”, “Mandelbrot's affiliation moved here”
   (l. 1121). None is evidence for a current value; drop or restate as present facts.
8. **Neighbours not yet woven in** (descriptions): Population Ecology (54) names neither Holling's
   resilience (204) nor Turchin (228); Systems Biology (57) and Basal Cognition (39) do not mention each
   other (209); General Systems Theory (4) names neither Boulding's cybernetic level (207) nor Whitehead
   (211); Evolutionary Game Theory and Agent-Based Modelling do not name cultural evolution. The second
   tier's own descriptions are in house style and at the long end (843–900 characters against a median of
   791), and their summaries for 68 (147) and 59 (148) are the longest on the map.
9. **The ongoing list in section 1** (from l. 504) gives no recent generative work for Embodied & Extended
   Cognition or Cultural Evolution; their table rows carry only the rate.
10. **Settled (Wolfgang, 2026-10-21):** the second tier shows five works per programme, inside the house's two
    to five, and the canon is its own list (`docs/data-review.md`, section 6).

## Checked and sound

- **Counts**: 63 paradigms (47 programmes, 16 disciplines), 188 influences, 7 families with the counts
  CLAUDE.md, README, the handover and the data review give; 244 works, 601 people, 823 affiliations, 409
  ideas, 378 linked; year categories 49 / 31 / 108 with the listed ids; maximum in-degree 7; three two-way
  pairs, none a critique. No stale family name or old paradigm name in `src/`, CLAUDE.md, README or the
  handover; old names remain only in dated plans and in the data review's note on
  older records.
- **Ends**: `tests/end-years.test.ts` fails when an end leaves its range (Cybernetics set to 1990 in a
  scratch copy: two failures, rule 1980) and passes on the branch. Spot-checked against `index.json`:
  Cybernetics, General Systems Theory, Complexity Economics, Econophysics & Sociophysics and Social Systems
  Theory agree with the record's D, range and verdict. No significance departs from the uptake-rank value by
  0.8 or more.
- **Measurement**: `composite.py` rerun in a scratch copy reproduces `index.json` and `report.md` byte for
  byte; `deriveImportance` reproduces `importance.json`, and a 0.01 % change in one G value breaks the
  equality. Embodied & Extended Cognition's `series.json` counts (P_all 177 / 471 / 743, P_top10 54 / 141 /
  174 in 2005 / 2010 / 2015) equal the cached OpenAlex responses. Live Gt/Gc 73.2 against the pinned 77.6
  (5.7 %). Phase 3's artefact checks hold: no second-tier year with T above 0.8 U; method-page figures (32 of
  47, an eighth for System Dynamics, the median tenth) match the data.
- **The econophysics split is clean** in concepts, works and people: no econophysics concept or work on
  Complexity Economics, the minority game on 66, Farmer on both with distinct notes, Mandelbrot on Chaos
  Theory and 66.
- **Sources sampled, all confirmed**: the five Process Philosophy readings (quotations
  verbatim); Boulding 1956 (panarchy.org); Kitano 2002 citing Borisuk & Tyson and
  Chen et al.; Biswas et al. 2021 citing Kauffman 1969, Helikar 2012 and Wang 2012; Couzin et al. 2002
  citing Reynolds 1987; Noble 2021, Pattee & Kull 2009, Kümmel 1989; the econophysics naming (Wikipedia);
  Newen & Gallagher 2026 (OECS); Morin's death on 29 May 2026; Kevin Lala's article. Requests were
  anonymous; no personal information was sent.

## Fixes

1. Cultural Evolution's description: “Peter Turchin’s cliodynamics (*Historical Dynamics*, 2003)”,
   confirmed in §10.4.
2. Section 5's rows 66, 68, 160, 192, 193, 195, 206 and 207 carry part-6's re-measurement: 206 and 207
   measured (M 4.4 and 5.6, partly reliable); 195's reverse 6.9, 2.2 points above, over the two-point
   rule, the direction kept for the documented act. Where part-6 restates N (66: 7, 160: 5) it is
   used; 192, 193 and 195 keep their N with the new M.
3. `src/data/CONTENT-DRAFT.md` lists Buckley 1967 (pp. vii and 47, read only on Wikiquote; not in the
   library, which holds his 1968 chapter) and Parsons 1966 (would date 206 to 1966);
   section 5's “Open.” names Buckley.
4. CLAUDE.md names both `end_note`s.
5. Cybernetics' `peak_end` is 1953, the measured window, and Systems Thinking's 1996, by the same
   choice (its record said it peaks at the 70 % window); the record gives 1954 at 0.696 and the plateau
   at 0.65–0.82 over 1955–1974. The “only disciplines” sentence is gone; the category bar scores 26.0
   (Complex Systems – Dynamics 6.5, Ecology – Symbiosis 1.6; 23.5 with the close colours apart); Free
   Energy Principle & Active Inference by name; the canon years give more than half of G inside the
   window for 31 of 47 (median 0.69). The method page's 32 of 47 is a different measure (at G's
   maximum) and holds.
7. The history the review names is gone from `docs/data-review.md`.
8. Population Ecology, Systems Biology, General Systems Theory, Evolutionary Game Theory and Agent-Based
   Modelling name their new ties (745–1010 characters).

Open: the four ends of item 6 (Wolfgang); items 9 and 10. No start, end, influence or index changed, so
the river's pin holds.
