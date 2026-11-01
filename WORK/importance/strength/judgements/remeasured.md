# Influences re-measured after the blind-spot repairs (2026-10-15)

**State: blind spots 1 to 5 of `../blind-spots.md` are repaired as Wolfgang decided, 20 influences
re-measured and rejudged by `BRIEF.md`; one strength changed: 148 General & Critical Complexity →
Cynefin, 7 → 6, which Wolfgang set back to 7 (Snowden built his first systematisation on Juarrero's
constraints framework). Applied to `src/data/relationships.json` and to its row in `docs/data-review.md`
(section 5), where the rows of 4, 42, 43, 44, 57, 127, 128, 133 and 159 were revised as well. Varela,
Maturana & Uribe 1974 is in Autopoiesis & Enactivism's canon only too, and the four influences it
touched (11, 12, 57, 128) were measured again and kept. The composite's field mixes and the peaks
are current for all 40 programmes, and General & Critical Complexity's early tail is judged on its
v3 query; the composite index and `src/data/importance.json` are rebuilt on them, and the river's
pin waits to be solved again on these inputs.** The judgements are in `part-1..3.json` (each
re-measured entry carries `remeasured`, and the four measured again `remeasured_again`, with the
values before); `remeasure_apply.py` beside this file writes them.

## What was repaired

1. **Transmitting works in the target's canon** (blind spot 1). For 4 System Dynamics → Systems
   Thinking, *The Fifth Discipline* and *Thinking in Systems*, and for 44 Phase Transitions →
   Complexity Science, Anderson's “More Is Different”, count for the source as well as the target
   (`BRIDGE` in `../scripts/full.py`). The measurement without them is kept as `unbridged` in
   `../raw/full_pairs.json`, and a bridged relationship does not set the scale's top anchor
   (`../renormalise.py`).
2. **Percolation in the Phase Transitions canon** (blind spot 2): Broadbent & Hammersley 1957,
   “Percolation processes I. Crystals and mazes”; Stauffer 1979, “Scaling theory of percolation
   clusters”; Stauffer & Aharony, *Introduction to Percolation Theory* (1985, expanded 1992); Kesten
   1982, *Percolation Theory for Mathematicians*. Each title, year and venue is checked against its
   Crossref record; the sources naming them are the Wikipedia articles on percolation theory and on
   Dietrich Stauffer, and Albert & Barabási 2002, in Network Science's canon, cite Stauffer & Aharony
   (OpenAlex reference list).
3. **Missing transmitting works** (blind spot 3): Juarrero 1999, *Dynamics in Action: Intentional
   Behavior as a Complex System* (MIT Press), in General & Critical Complexity's canon; Bateson
   1972, *Steps to an Ecology of Mind*, in Cybernetics'.
4. **One work in two canons** (blind spot 4): *Autopoiesis and Cognition* and Varela, Maturana &
   Uribe 1974, “Autopoiesis: the organization of living systems, its characterization and a model”,
   are in Autopoiesis & Enactivism's canon only (`exclude` entries in
   `../../biblio/canon_overrides.json`). The 1974 paper was moved in a second pass, after it had
   become the top work behind 12 and 128; the second-order cybernetics canon now holds six resolved
   works, *Laws of Form* its most cited.
5. **Morin's programme outside English** (blind spot 5): query v3 adds “Edgar Morin” with complexité,
   complejidad or complexidade (OpenAlex stems only English words), complexité and complejidad
   restreinte and générale, paradigme de la complexité, and French, Spanish and Portuguese gates; it
   matches 5 243 works against 4 185. A sample of 25 of the 1 078 additions held about 20 relevant
   works, nearly all Morin's complex thought applied in Brazilian and Latin American education,
   health and management. Precision of v3 per era (to 1979 / 1980–99 / 2000–26): 0.89 (9 works, all
   judged) / 0.92 / 0.92, against 0.83 / 0.96 / 0.96 for v2. The six volumes of *La Méthode* are
   resolved in OpenAlex, by hand from autocomplete candidates (titles and years from the French Wikipedia article on
   the work). The top decile was sampled and judged again for v3 (core share 2000–11 0.12 → 0.04,
   2012–24 0.08 unchanged), with four new case-study tags. Its early tail (10 works to 1986) is
   judged on v3 as well: the 1978 interview in which Morin traces his path to *La Méthode* and a
   1983 essay are core, a 1976 comment on Morin's sociology of the event is an application, and
   the other seven are modern records misdated to 1969 and 1970. Emergence stays where the canon
   puts it (1973).

## Measured before and after

Measured is citation reach on the renormalised scale (`../renormalised.md`; the anchors did not
move: median 0.21 %, p90 2.9 %, top 39.7 %). Before the arrow is the value before the repairs,
after it the value now, the second pass on Varela, Maturana & Uribe 1974 included.

| id | influence | spots | measured | reverse | strength | decision |
|---|---|---|---|---|---|---|
| 4 | System Dynamics → Systems Thinking | 1 | 5.7 → 7.4 | 6.1 → 6.1 | 8 | kept: M reliable now and an upper bound (the two books are the target's founding works too); ½ × 8.5 + ½ × 7.4 ≈ 8 |
| 44 | Phase Transitions → Complexity Science | 1, 2 | 2.6 → 4.5 | 3.8 → 3.8 | 6 | kept: 2.0 % in 2010–24 with Anderson, 0.6 % without; founding window before 1980 empty; ¾ × 7 + ¼ × 4.5 ≈ 6.4 |
| 43 | Phase Transitions → Network Science | 2 | 2.8 → 4.3 | 4.2 → 4.2 | 6 | kept: 1.8 % of the founding window (1999–2008), M reliable; ½ × 7 + ½ × 4.3 ≈ 5.7 |
| 42 | Phase Transitions → Self-Organised Criticality | 2 | 4.9 → 6.1 | 3.9 → 3.9 | 8 | kept; the blend now gives 8 without the earlier upward departure |
| 148 | General & Critical Complexity → Cynefin | 3, 5 | 2.9 → 4.1 | 1.0 → 1.0 | **7 → 6** | Juarrero in 40 % of the citing works; partly reliable (corpus 108–320, 3 citing works); ¾ × 7 + ¼ × 4.1 ≈ 6.3, and the reason for keeping 7 (the missing work) is gone |
| 119 | Cybernetics → More-than-Human Anthropology | 3 | 1.8 → 3.5 | 2.0 → 2.0 | 5 | kept: founding window on 2 works; ¾ × 5 + ¼ × 3.5 ≈ 4.6 |
| 12 | Second-order Cybernetics → Social Systems Theory | 4 | 4.7 → 2.0 | 3.9 → 3.9 | 7 | kept: at the background's median with both Maturana and Varela works out of the source canon (22 of 7 894 works in 2010–24, none in the founding window); partly reliable (canon partly unresolved, *Laws of Form* in the target's canon, half-German target literature), ¾ × 8 + ¼ × 2.0 = 6.5, kept at 7 as every blind spot here bends it down, below 58 |
| 58 | Autopoiesis & Enactivism → Social Systems Theory | 4 | 5.0 → 5.0 | 5.4 → 5.4 | 8 | kept above the blend (6.8): narrative and measure now both put it above 12, and the half-German target literature is thinly referenced in OpenAlex |
| 127 | Cybernetics → General & Critical Complexity | 3, 5 | 3.6 → 3.6 | 1.8 → 2.0 | 7 | kept: ¾ × 8 + ¼ × 3.6 ≈ 6.9; the Morin literature cites Morin, not his sources |
| 128 | Second-order Cybernetics → General & Critical Complexity | 4, 5 | 2.9 → 1.0 | 2.5 → 3.1 | 6 | kept: the earlier reach was Maturana and Varela's (2 of 3 787 works in 2010–24 cite the canon without them); ¾ × 7 + ¼ × 1.0 = 5.5 |
| 129 | Self-Organisation Theory → General & Critical Complexity | 5 | 3.0 → 2.9 | 1.6 → 1.9 | 6 | kept |
| 131 | Complexity Science → General & Critical Complexity | 5 | 3.7 → 3.5 | 4.2 → 4.4 | 7 | kept (critique, N alone) |
| 132 | General & Critical Complexity → Complexity Sociology | 5 | 1.0 → 1.0 | 3.0 → 2.7 | 6 | kept: still no citing work in the 100-work target corpus |
| 133 | General & Critical Complexity → Resilience Thinking | 3, 5 | 2.2 → 2.3 | 1.5 → 1.6 | 4 | kept a point above the blend (3.2): inside the background the scale cannot tell 3 from 4; taking it off the map stays open |
| 143 | General & Critical Complexity → Complexity & Organisation | 3, 5 | 4.6 → 4.7 | 1.9 → 1.8 | 5 | kept |
| 11 | Cybernetics → Second-order Cybernetics | 3, 4 | 7.3 → 7.5 | 4.9 → 4.0 | 9 | kept |
| 57 | Second-order Cybernetics → Autopoiesis & Enactivism | 4 | 4.6 → 4.6 | **5.6 → 7.3** | 6 | kept, direction kept: the reverse is now 2.7 points larger (86 of 926 second-order-cybernetics works in 2010–24 cite the autopoiesis canon), but the documented act runs forward (autopoiesis formed at von Foerster's BCL); a reverse edge would close a two-cycle |
| 99 | Cybernetics → Gaia Theory | 3 | 4.1 → 4.3 | 2.0 → 2.0 | 7 | kept |
| 115 | Cybernetics → Ecological Anthropology | 3 | 1.9 → 2.3 | 1.2 → 1.2 | 6 | kept |
| 159 | Cybernetics → Systems Thinking | 3 | 4.7 → 5.0 | 4.4 → 4.4 | 6 | kept: ¾ × 7 + ¼ × 5.0 = 6.5, the record's open question on Churchman & Ackoff 1950 unresolved |

The other influences out of Cybernetics (50, 77, 88) moved by less than 0.1 on the scale. 136
(Complex Adaptive Systems → Complexity Sociology) has neither end in a repaired programme and is
unchanged (3.6). Of the background pairs, only Phase Transitions → Self-Organisation Theory moved
(2.5 → 2.6).

## The programmes' own indices

The canons and the query change the uptake and generativity of four programmes (composite
`../../composite/index.json`, `src/data/importance.json`). Second-order Cybernetics loses the two
Maturana and Varela works that carried most of its canon citations: its works citing the canon fall
from 12 288 to 2 529 (4 377 after the first pass), its uptake summed over the years by 33 % and its
generativity by 17 %; its uptake now peaks in 2005 rather than 2004 and it keeps rank 36. General &
Critical Complexity gains 25 % in matched works and 49 % in summed generativity, most of it from the
canon's own publication years (the six volumes and Juarrero), which the generative index counts; its
early tail judged on v3 moves neither index visibly. Cybernetics (C 42 656 → 51 838 citing works) and
Phase Transitions (30 614 → 44 460) rise by 4 % in summed uptake.

The nine field mixes that predated their programmes' final queries (6, 8, 12, 17, 18, 22, 24, 32,
38) are current now, from the cache: summed uptake moves by under 1 % for each (Resilience Thinking
−0.9 %, System Dynamics +0.8 %), summed generativity by under 2 % (Self-Organisation Theory +1.6 %,
Resilience Thinking −1.4 %); no peak window or rank changes, and Phase Transitions' measured end moves
from 2017 to 2018. Every other programme moves slightly because the uptake scale is shared (C's
scale 52.4 → 54.7). The river's pin was solved on the first pass's inputs and waits to be solved
again on these.

## Credits

1 226 keyed OpenAlex credits (2.0 MB): 752 for the strength pairs, 70 for the query test and the
precision sample, 30 for the top-decile sample, 40 for recall, 34 for the series, the per-work
uptake and the drift check, and 300 for field mixes, 270 of which went on nine programmes whose
field mixes turned out to predate their final queries (applied in the second pass, above).

The second pass (Varela, Maturana & Uribe 1974, the field mixes and peaks, General & Critical
Complexity's early tail) used 76: 55 for the strength pairs, 10 for recall, 1 for the series and 10
for the early-tail sample; the field mixes came from the cache.

## Not settled

- **Von Foerster's own transmitting works** are thin in the second-order cybernetics canon: of his
  work it holds *Cybernetics of Cybernetics* and “Notes on an Epistemology for Living Things” (the
  Royaumont paper, resolved to a 2003 reprint with 59 citations), while *On Constructing a Reality*
  (1973), which the record names as a source of Morin's, is in no canon. 12 and 128 are judged
  mostly on the narrative for that reason.
- Ising's 1925 paper stays in the Phase Transitions canon although `works.json` now files it under
  Statistical Mechanics; re-resolving the canon would have dropped it, so the earlier candidates
  were kept.
- 133 is at 4 with a blend of 3.2; whether it stays on the map is Wolfgang's call.
