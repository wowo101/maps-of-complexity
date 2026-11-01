# Extending the map: population ecology, evo-devo, the extended synthesis, biosemiotics

**State 2026-10-19: the four entries are in the data (phase 2a, `landscape/phase2a.md`), with eight more
from `landscape/overview.md`; their measurement is phase 2b.** The text below was written from memory
in conversation on 2026-10-15; what entered `src/data/` was checked at the source, and where it
differs (the EES's sources, biosemiotics' start), `docs/data-review.md` has the decision.

## What the map already holds

- **Population ecology**: in pieces. Robert May (Chaos Theory, Evolutionary Game Theory,
  Resilience Thinking, Complexity Economics), G. Evelyn Hutchinson (Cybernetics, Systems Ecology),
  C. S. Holling and Simon Levin (Resilience Thinking; Levin also Complex Adaptive Systems). The
  logistic map, predator–prey cycles and multiple equilibria enter only through those programmes.
- **Evo-devo and the extended synthesis**: in pieces. Scott Gilbert (Symbiogenesis & Holobiont
  Biology, eco-evo-devo), Stuart Kauffman's developmental gene networks (Complexity Science,
  Complex Adaptive Systems), Michael Levin's developmental bioelectricity (Diverse Intelligence),
  and two passing mentions of developmental systems.
- **Biosemiotics**: Howard Pattee only (General Systems Theory, Artificial Life). Kull, Hoffmeyer,
  Emmeche, Sebeok, Barbieri and Deacon are absent.

## The cut: three grains

The map separates **disciplines** (whole fields with chairs and journals, drawn as thin bars and
balloons, not measured), **research programmes** (a community with founding works, institutions
and shared questions, measured for uptake and generativity) and **concepts** (ideas a programme
carries, listed under its key concepts). The four candidates land on different grains.

1. **Population ecology – a discipline.** Like statistical mechanics: a field the complexity
   programmes drew on, not itself one of them. Its influences make a debt visible that the map
   leaves implicit: into Chaos Theory (May's logistic map, mid-1970s), Resilience Thinking (Holling
   from predator–prey dynamics and multiple stable states, early 1970s), Systems Ecology and
   Evolutionary Game Theory. Origins to check: Lotka and Volterra (1920s), Gause, Hutchinson,
   MacArthur & Wilson's island biogeography (late 1960s). Name: “Population Ecology” or, wider,
   “Theoretical Ecology”, which would also take in the community-stability work behind May's
   *Stability and Complexity in Model Ecosystems*.
2. **Evo-devo – a discipline; the Extended Evolutionary Synthesis – a programme.** Evo-devo is a
   discipline-scale field of developmental and evolutionary biology. The Extended Evolutionary
   Synthesis (EES) is the programme in the map's sense: a community with a manifesto (Pigliucci &
   Müller (eds), *Evolution: The Extended Synthesis*, around 2010), a funded research project in
   the late 2010s, and shared questions – developmental bias, plasticity, inclusive inheritance,
   niche construction – built on reciprocal causation, which is complexity thinking turned on
   evolution. Its sources on the map: Complexity Science and Complex Adaptive Systems (Kauffman's
   self-organisation in evolution), Symbiogenesis & Holobiont Biology, the Dynamic Systems Approach
   to Development and developmental systems theory, Evolutionary Game Theory; from evo-devo as a
   discipline. Waddington's epigenetic landscape is a precursor thread (an ancestor in the river),
   and it already touches Catastrophe Theory through Thom.
3. **Multi-level selection, major transitions, niche construction – concepts.** Carried by the
   EES and by Evolutionary Game Theory (the Price equation, group selection), not nodes of their
   own: none has a community and institutions apart from the programmes that use it. Niche
   construction's founding book (Odling-Smee, Laland & Feldman, early 2000s) is a work of the EES.
4. **Biosemiotics – a programme.** A society, a journal, annual gatherings since the early 2000s,
   founders (Sebeok, Hoffmeyer, Kull, Emmeche; Barbieri's code biology a split from it). It sits
   with Mind & Cognition, or between Mind & Cognition and Living & Earth Systems. Sources: Cybernetics
   (Bateson's difference that makes a difference), General Systems Theory (Pattee's semantic
   closure), Autopoiesis & Enactivism; Uexküll's *Umwelt* as a precursor. Targets: More-than-Human
   Anthropology (Kohn's *How Forests Think*, 2013, builds on Peirce and biosemiotics), probably
   Diverse Intelligence. Terrence Deacon belongs beside it as a person: *Incomplete Nature* (2011)
   works with the same constraint and thermodynamic thinking that runs through Self-Organisation
   Theory and Juarrero (General & Critical Complexity), and could be affiliated with both.

## Steps, per node

1. **Record**: `src/data/paradigms.json` (kind, category, start/peak/end by the measured rules for
   a programme), its description in `src/data/paradigms/<name>.md`, `people.json` with
   affiliations, `works.json`, `wikipedia.json` (`pnpm -s wikipedia > candidates.json` names the
   site's URL in its User-Agent: ask Wolfgang first), and every influence in `relationships.json` with its year and
   transmitting work; a row each in `docs/data-review.md`. Influences are judged by
   `WORK/importance/strength/judgements/BRIEF.md`; the six-source cap applies.
2. **Measurement (programmes only)**: a search query and canon (`WORK/importance/biblio/`), its
   precision judged in three eras, the early tail judged, the composite rebuilt
   (`WORK/importance/composite/composite.py`), `pnpm river-index`; citation reach for the new
   influences (`WORK/importance/strength/scripts/full.py`) and the renormalised strengths. About
   1 000 OpenAlex credits per programme.
3. **Layouts**: `pnpm river-solve` for the river (about five CPU-minutes). The network view lays out
   anew at build time. (The plan also extended the timeline's pinned lanes; that view and its lanes were
   retired on 2026-10-19, kept at the tag `archive/timeline`.)
4. **Checks**: `pnpm test`, `pnpm check`, `pnpm verify`, `node scripts/river-gaps.mjs`, and
   screenshots of all three views; the method page's counts follow from the data.

Two programmes and two disciplines are about half a day of agent work and some 2 000 credits,
plus Wolfgang's look at the re-pinned timeline and the re-solved river.
