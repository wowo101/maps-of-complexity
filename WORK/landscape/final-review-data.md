# Final data review of the extension branch

**Every finding is fixed in the data, the record or the method page.** An independent, read-only
review of `git diff main..extension` for the data and what the site says about it. Its verdict: the
data are sound and the narrative is woven in, not tacked on; the measurement chain reproduces exactly
(`composite.py` gives `index.json` and `report.md` byte for byte, `deriveImportance` gives
`importance.json`), and the sampled sources check out. The numbered items below are the ones the record
cites.

## Items the record cites

6. **Overlaps are shares of the smaller programme.** Phase 2b's overlaps with the neighbours' queries
   are A-AND-B counts over all years, raw and before exclusions; the yardstick on the same footing is
   CAS–Complexity & Organisation under CAS's v1, 40.9 % of Complexity & Organisation (1 704 of 4 170).
   The largest of the new is 5.6 % (Collective Behaviour–ABM); two pairs, Collective Behaviour–ABM and
   Urban–Complexity Science (4.6 %), lie above the background's 90th percentile of vocabulary overlap
   (2.7 %).

7. **Biosemiotics' place.** Its affinity inside Mind & Cognition is 0: its sources are Cybernetics and
   General Systems Theory (Cybernetics & Systems) and the EES (Living & Earth Systems), its target
   More-than-Human Anthropology (Relational Ontologies). Moving it out of Mind & Cognition raised
   modularity: to Cybernetics & Systems +0.008 typed (+0.009 on strength only), to Living & Earth Systems
   +0.0075 (+0.004), to Relational Ontologies +0.006 on strength only (0.327 to 0.332). Autopoiesis & Enactivism → Biosemiotics is not documented at the source (the “Theses
   on biosemiotics” of 2009 cite neither Maturana nor Varela among 25 references; De Jesus 2016,
   Adaptive Behavior 24:130, proposes a synthesis because the two had had little exchange). Wolfgang
   placed it in Relational Ontologies (2026-10-19), where its influences – process philosophy, semiotics
   and Umwelt – agree on relations.

9. **How the categories group the influences** (the audit's measure). With the twelve entries,
   modularity is 0.385 typed with works and 0.323 on strength only (0.419 and 0.337 on the restructured
   data without them; the current figure on strength is in the data review). Internal shares: Complex
   Systems 0.65, Mind & Cognition 0.62, Living & Earth 0.54, Cybernetics 0.52, Dynamics 0.52, Social &
   Organisational 0.39, Relational Ontologies 0.34. Moving any of these lowers modularity on both
   weightings: Urban Complexity & Scaling to Social & Organisational (−0.014 / −0.018), Collective
   Behaviour to Complex Systems (−0.012 / −0.009), Evolutionary Computation to Dynamics (−0.014), the EES
   out of Living & Earth (−0.012). Three disciplines have little or no tie inside their category:
   Population Ecology (Dynamics would gain +0.010 / +0.007; it has Resilience Thinking at home through
   204), Population Genetics (0.24 inside against 1.3 to Complex Systems) and Social Network Analysis (0
   inside; Complex Systems would gain +0.004 / +0.005). Disciplines are grouped by subject, as sources
   that feed a family, not members of it, which is the main reason modularity fell.

10. **Mixing two Ngram fetches does not bias the book indicator.** Over 1990–2022 the sums of a fresh
    fetch and the kept series agree to a median ratio of 1.000 (deciles 0.997–1.005); 1.9 % of
    phrase-years differ by more than 10 %, nearly all below 1e-8 (a few books in a sparse year). B enters
    only uptake (weight 0.15), never G.

## The end-year instability

**Mechanism.** `composite.py` builds G = smooth(0.7 · Gt/s_Gt + 0.3 · Gc/s_Gc). The scales s_Gt and s_Gc
are means of the positive values over every programme-year in 1970–2015, and every date is read relative
to the programme's own maximum (emergence at 0.1, peak at 0.7), so the shape of G, and every date read
off it, depends on one number: k = (0.3/0.7) · s_Gt/s_Gc, the weight of the canon-years term in
top-decile units. Computed afresh, s_Gt/s_Gc was 95.8 over 40 programmes, 83.5 over 39 and 77.6 over 44;
G recomputed from the stored Gt and Gc at a set's ratio reproduces that set's dates. Within ±15 % of the
ratio, ends flipped at 2–7 % and peaks jumped (Free Energy Principle & Active Inference to 2010–2017 at
+10 %, Commons & Polycentric Governance to 1991–2014 at −10 %). A second, smaller channel was the drift
fallback, a median over the programmes in `drift.json`, which moved raw P and Gt of 15 programmes by up
to 12 % in sparse early years (G by 0.4 % at most).

**Resolution.** The scales are pinned, now on the 50 programmes (`composite/scale.json`; Wolfgang,
2026-10-21), with a tripwire at 10 % (`tests/composite-scale.test.ts`); the drift fallback went with the
title-ratio correction it served, and the correction by each programme's own abstract coverage reads its
pooled curve over the pin's reference set (`WORK/importance/drift/own-coverage.md`). Ends are read from
the core top-decile rate, which no scale enters (`dating.md`). The pin makes the Gt:Gc weighting an
explicit constant of the method rather than a property of whichever programmes are on the map. It
removes only the coupling between programmes: a programme's own re-measurement (a query, a canon work)
still moves its own dates. If the set grows far from the reference, the indicators no longer average
about 1 and the uptake mix P:C:B drifts from its weights; the tripwire says when to re-pin, with the
dates re-read in one decision.
