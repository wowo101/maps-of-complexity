# Judging every influence: strength and direction (brief, 2026-10-14)

Wolfgang's aim: harmonise the literature's narratives about acts of influence with the
quantitative evidence for lasting influence. For each influence decide its strength (integer 1-10)
and direction, with reasoning and references.

## Evidence
- **Narrative**: `src/data/relationships.json` (type, strength, year, `year_note` with the
  transmitting work), `docs/data-review.md` (the sourced rationale per relationship),
  the descriptions in `src/data/paradigms/`, `src/data/works.json`, `src/data/people.json`. Where these short
  texts leave the weight unclear, do a quick background check (a history, a review article, the
  founding work's own acknowledgements or references) and cite it.
- **Measurement**: `WORK/importance/strength/renormalised.json` / `.md` – citation reach as a
  strength on 1-10, anchored on unconnected pairs (2 = their median, 5 = their 90th percentile,
  below which an edge cannot be told from no edge by citation, 10 = the largest reach measured),
  forward and reverse, with flags. Details in `results_full.json` and the strength `README.md`.
  The earlier per-card proposals (not kept) used a compressed scale; ignore their numbers.

## Strength: how much of the target depends on the source
- 9-10: a founding pillar, named by the founders and still central in the target's literature.
- 7-8: a major input, documented in founding works and plainly visible in the lasting literature.
- 5-6: a documented, real but secondary input; or a strong founding act that left little trace.
- 3-4: minor; a passing or narrow dependence. Say if it should be left off the map (the record
  keeps such links with reasons, drawn nowhere).

## Combining
Form a narrative estimate N from the acts of influence, then weigh the measured M:
- M reliable (target's founding window from 1980, adequate corpus, not a critique, the top work
  under half the citing works): about half N, half M.
- M partly reliable (a founding window before 1980, single-work dependence, a corpus under 200,
  a canon partly unresolved): about three quarters N.
- No M (influences from disciplines, which are not measured; critiques): N alone; for a critique,
  strength is how much the target defined itself against the source.
Then use judgement, and say why in a sentence when you depart from the blend.

## Direction
Reverse only where the reverse is measured clearly larger (2 points or more on the scale, and
above 5) and the narrative agrees that the influence ran the other way. Otherwise keep it, and
say so where the reverse is large. Note when a reversal or a new influence would close a cycle,
run both ways, or give a target more than seven sources (the map's rules); do not resolve those,
just flag them.

## Type
Keep the type unless it is plainly wrong by the method page's definitions (`src/pages/method.astro`,
the kinds tested in order: Critique, Evolution, Synthesis, Application, Foundation); propose a change
with a reason.

## New influences
For your targets, judge the six new influences proposed on the review page and the unconnected
pairs in `renormalised.json` measured at 4.5 or more: add one only with a documented act of
influence, with year, type, strength and the transmitting work.

## Output
`WORK/importance/strength/judgements/part-N.json`: a list, one object per influence:
`{id, source, target, type, current_strength, measured, reverse_measured, narrative, decision:
{strength, direction: "keep"|"reverse", type}, reasoning, references: [{cite, doi_or_url}],
confidence: "high"|"medium"|"low", flags: []}`, and for new influences `id: null` with `year` and
`transmitting_work`. Then `part-N.md`: a short table of the changes (strength ±2 or more,
reversals, type changes, removals, additions) with one line of reason each. British English.
