# Copy-editing, first pass: consistency and mannered prose

Branch `copy-first-pass`, from `round2`. Scope: every paradigm's `summary` and `description` in
`src/data/descriptions.json`, and the panel and page texts in `src/lib/view/registry.ts`,
`src/lib/view/details.ts`, `src/lib/view/words.ts` and `src/pages/index.astro`. The method page is
out of scope. Wording only: no claim, date, name, title or attribution was added, dropped or
altered, and the claims `src/data/CONTENT-DRAFT.md` lists were left as they stand.

The texts were already plain. Inflated words (pioneering, seminal, crucial, profound, rich,
vibrant, tapestry, testament), rhetorical questions and em dashes were absent, and so were straight
quotes; most of this pass is consistency, chiefly names.

Checks: `pnpm test` (309 passed, the title marks among them) and `pnpm check` (no errors) after
each step. `pnpm verify` was not run; `scripts/verify-views.mjs` was searched for every string
changed in the code, and the ones it pins were left.

## Conventions settled

- **Programme and discipline.** A programme's entry calls it “the programme” where it speaks of
  itself now (it continues, remains active, merged into another); “field” stays where a historical
  actor named or defined a field (Wiener named the field, Langton defined it) and for disciplines.
  “Programme” in another sense goes (“motor programmes” where it meant the motor-control term).
- **People.** Full name at a person's first mention in an entry, surname after. First names come
  only from the dataset (`people.json`, `works.json`), so none is supplied from memory; the name
  is written as the dataset gives it, without its middle initials, unless the person is known by
  initials (C. S. Holling, W. D. Hamilton, Howard T. Odum, W. Brian Arthur). Exceptions:
  author–year citations in parentheses (“(Doolittle 1981; Dawkins 1982)”) keep surnames; eponyms
  (Lotka–Volterra, Hopfield networks, Nash equilibrium, Helmholtz machine) are not mentions; a
  surname whose first name the dataset lacks stays as it is (listed under Doubts).
- **Dates.** Years; ranges with an en dash and both years in full (1969–1970, not 1969–70);
  decades as “the 1970s”, “the mid-1990s”.
- **Citations in prose.** “and colleagues”, never “et al.”
- **Titles.** Books and journals in `*asterisks*` (*Science*, *BMJ*), papers in curly quotes,
  original spelling and capitalisation kept (“Self-organizing systems …”).
- **Prizes.** “the 2021 Nobel Prize in Physics”, as “the 1977 Nobel Prize in Chemistry” already
  read; “economics Nobel prizes” (Game Theory) is left, since the economics prize is not a Nobel
  Prize under that name.
- **Santa Fe.** “the Santa Fe Institute” when the institute is meant; “Santa Fe” alone stays where
  it stands for its school of complexity science (Dissipative Structures, Complex Thought,
  Complexity Sociology); no “SFI”.
- **Readership.** “a general readership” (three entries had it, one “a wide readership”).
- **Summaries.** A noun phrase ending in a full stop, as 60 of the 63 were (a “how …” clause counts
  as one). The three sentences or colon lists were brought to that form.
- **Descriptions.** Founding works, development, the state now and where it fed, in that order.
  Most entries had it; two were reordered.
- **Contrasts.** A contrast stays where it states the paradigm's own claim against a named rival
  view (Process Philosophy's processes “rather than” substances, Embodied & Extended Cognition's
  “rather than computed inside the head”, Luhmann's communications “not people”, Ingold's “not a
  population of traits”); a reflexive one goes.
- **Panel text.** Ranges in the reading panel with en dashes, as its measured ranges already were;
  button and menu names in curly quotes (“Show”, “Fit”); the reading panel is “the panel”.

## Kinds of change in the descriptions

95 edits in 51 of the 63 entries; 8 300 words before, 8 430 after (+1.6 %, all of it first
names; the largest growth is Statistical Mechanics, +8 %, from six first names).

### Full names at first mention (63 edits, 42 entries)

- Control Theory: “Maxwell’s paper “On Governors” (1868)” → “James Clerk Maxwell’s “On Governors”
  (1868)”; “Black’s …, Nyquist’s … and Bode’s plots” → “Harold Black’s …, Harry Nyquist’s … and
  Hendrik Bode’s plots”.
- Cybernetics: “brought McCulloch, Bateson, Shannon and von Neumann into it” → “brought Warren
  McCulloch, Gregory Bateson, Claude Shannon and John von Neumann into it”.
- Dynamical Systems: “Birkhoff, Andronov and Pontryagin, then Kolmogorov, Arnold and Moser (KAM
  theory)” → “George Birkhoff, Aleksandr Andronov and Lev Pontryagin, then Andrey Kolmogorov,
  Vladimir Arnold and Jürgen Moser (KAM theory)”.
- Systems Ecology: “Robert Costanza, Odum’s doctoral student” → “Robert Costanza, Howard Odum’s
  doctoral student” (the entry has both brothers; Ecological Economics' “H. T. Odum” became
  “Howard T. Odum” to match).
- Complexity & Organisation: “as did Paul Plsek and Trish Greenhalgh’s BMJ series” → “as did Plsek
  and Trish Greenhalgh’s *BMJ* series”, Plsek's full name moving to his first mention earlier
  (“with Curt Lindberg and Paul Plsek”).

### Naming and terms (13 edits, 12 entries)

- Systems Thinking, Chaos Theory, Network Science, Self-Organised Criticality: “The field
  continues / remains active / merged” → “The programme …”.
- Complexity Science, Phase Transitions, Neural Networks, Earth System Science: “the 2021 physics
  Nobel” → “the 2021 Nobel Prize in Physics”.
- Commons & Polycentric Governance: “published a framework for social-ecological systems in
  Science” → “in *Science*”.
- Earth System Science: “(Steffen et al. 2020)” → “(Steffen and colleagues 2020)”.
- Cognitive Science (a discipline): “set out the programme” → “set out this view”; Complexity
  Economics: “the SFI artificial stock market” → “the institute’s artificial stock market”;
  Dynamic Systems Approach: “not as programmes unfolding in the brain” → “not as motor programmes
  unfolding in the brain”.

### Year ranges (3 edits, plus one inside a name edit)

- Predictive Processing: “(2012–13)” → “(2012–2013)”.
- Symbiogenesis: “coined in 1990–91” → “coined in 1990–1991”.
- Evolutionary Computation: “(1991–96)” → “(1991–1996)”; Complex Thought: “(1969–70)” →
  “(1969–1970)”.

### Summaries brought to a noun phrase (4 edits)

- Free Energy Principle: “Living systems persist by minimising variational free energy, …” →
  “Living systems that persist by minimising variational free energy, …”.
- Self-Organised Criticality: “Driven systems tune themselves to a critical state where
  avalanches …” → “Driven systems that tune themselves to a critical state, where avalanches …”.
- Econophysics: “The statistical physics of markets and societies: scaling in prices,
  correlations and wealth, and models of opinion and consensus.” → “… of markets and societies,
  from scaling in prices, correlations and wealth to models of opinion and consensus.”
- Network Science: “Structure of real networks …” → “The structure of real networks …”.

### Mannered prose (7 edits) and tightening (3)

- Operations Research: “Its critics came from inside: Churchman and Ackoff, …” → “Its critics came
  from inside it. C. West Churchman and Russell Ackoff, …” (colon reveal).
- Extended Evolutionary Synthesis: “set out its structure in 2015: organisms shape the selection
  that shapes them.” → “set out its structure in 2015, in which organisms shape the selection that
  shapes them.” (colon reveal before an aphorism).
- Biosemiotics: “built it on Peirce’s signs, which are relations, not things: from the code duality
  of a genome and the body that reads it to an animal in its Umwelt, life is a web of them.” →
  “built it on Peirce’s signs, which are relations, and read life as a web of them, from the code
  duality of a genome and the body that reads it to an animal in its Umwelt.” (reflexive contrast,
  colon reveal, aphoristic close).
- Cognitive Science: “Cognition became computation over representations: Jerry Fodor’s …” → “The
  field took cognition to be computation over representations. Jerry Fodor’s …”.
- Catastrophe Theory: “applied the cusp to everything from dog aggression to stock markets” →
  “applied the cusp widely, from dog aggression to stock markets”; Urban Complexity: “the two
  schools argue it out in one literature” → “debate it in one literature”; Collective Behaviour:
  “grew from the same root” → “grew out of the same work”; Assemblage Theory: “On it *A New
  Philosophy of Society* (2006) built a theory” → “*A New Philosophy of Society* (2006) built on it
  a theory” (inversion).
- Tightening: Dynamical Systems' “It is a branch of mathematics, and chaos theory … take their
  concepts from it” → “… mathematics; chaos theory …”; Population Ecology's last sentence split in
  two; Statistical Mechanics' “all draw on it” → “draw on it”.

### Order of parts (2 edits)

- Complexity Economics: the econophysics sentence (from the mid-1990s) moved before the 2008
  crisis, so the entry ends on the programme's state now.
- Operations Research: the critics (1957–1979) moved before the merger of the societies as
  INFORMS (1995), the state now.

## Kinds of change in the page and panel texts

Eight edits in `registry.ts` and `details.ts`, one in `index.astro`. `words.ts` needed none.

- **Year ranges in the reading panel** (`details.ts`): “Active 1948 to 1975, at its peak 1950 to
  1960.” → “Active 1948–1975, at its peak 1950–1960.”, and “A discipline, 1937–1980.”, matching
  the measured ranges printed beneath them; the relationship panel's links read the same way.
- **Button names quoted** (`registry.ts`): “Fit shows it whole” → ““Fit” shows it whole”; “Fit
  returns to the start” → ““Fit” returns to the start”, as “Show” already was.
- **One name for the panel**: the river's key, “the weaker ones are listed in the infobox” → “…
  listed in the panel”.
- **Clearer keys and intro**: the river's thread, “A thread from a work older than the programme
  which it later built on.” → “A thread from a work that predates the programme, which later built
  on it.”; the network's intro, “… and the influences between them in three dimensions, pulled
  together by those influences. Show adds the disciplines they drew on, making all 63 paradigms and
  188 influences, and the people.” → “… in three dimensions, pulled together by the influences
  between them. Under “Show”, add the disciplines they drew on, for all 63 paradigms and 188
  influences, and the people.”; the network's how-to, “This view is pointer-driven: the links …” →
  “This view needs a pointer; the links …”.
- **Masthead lede** (`index.astro`, Wolfgang's own text of 2026-10-15, so its own commit,
  `page: plainer masthead lede`, to keep or revert alone): “Maps of Complexity uses different
  lenses to look at the programmes, their content and development over time, and the
  relationships between them. This helps you see patterns – and understand the complexity of
  complexity studies a little better.” → “Maps of Complexity looks at the programmes from several
  sides: what each holds, how it developed over time and how it relates to the others. Seen
  together, these show patterns across the programmes, and something of the complexity of
  complexity studies.” The first two sentences are unchanged.

Left as they are: the river's two lens keys and the Lifecycles view's how-to and line keys, which
`scripts/verify-views.mjs` pins word for word, and “On the works scale”, the name the method page
and the records give that scale. The Lifecycles keys' “On the works scale” does not match the Show
option's label, “Works per million in its fields”; changing it means changing the pin and the
method page together.

## Doubts

Logged, not changed.

- **First names the dataset lacks**, left as surnames: Free Energy Principle (“with Kilner and
  Harrison”), Bayesian Brain (“Helmholtz’s idea”), Cellular Automata (“with Berlekamp and Guy”,
  left whole since the sentence is a CONTENT-DRAFT point), Symbiogenesis (“Khakhina’s *Concepts of
  Symbiogenesis*”), More-than-Human Anthropology (“Gibson’s ecological psychology”, “the semiotics
  of Peirce”), Biosemiotics (“Peirce’s signs”), Complex Thought (“connectionism and Derrida”),
  Complexity Sociology (“Bhaskar’s critical realism”), Population Genetics (“Mendel’s genes”),
  Collective Behaviour (“Camazine, Deneubourg and colleagues’”, a citation-like list). Adding them
  needs a source, or an entry in `people.json`.
- **Ecological Anthropology**, “Roy Rappaport’s *Pigs for the Ancestors* (1968), drawing on Odum’s
  ecology”: which Odum? Eugene's *Fundamentals of Ecology* is the likelier, but the entry does not
  say, and Systems Ecology names both brothers.
- **Autopoiesis & Enactivism**, “*The Embodied Mind* (Varela, Thompson and Rosch 1991) … Evan
  Thompson’s *Mind in Life*”: Thompson's full name comes at his second mention because the first is
  a citation; harmless, but it reads as a lapse.
- **Neural Networks & Deep Learning**, “connectionism, a programme within cognitive science”:
  accurate, but “programme” is the site's word for an entry, and connectionism has none.
- **Systems Biology**, “Much of the field is omics and parameter fitting rather than complexity
  research.”: a contrast kept because it is the claim; it is also the one judgement in the entries
  with no source named.
- **Game Theory**, “Game theorists have received economics Nobel prizes since 1994”: the prize's
  name is the Sveriges Riksbank Prize in Economic Sciences in Memory of Alfred Nobel; “economics
  Nobel prizes” is the common form and was left.
- **System Dynamics**, “made the World3 model a public argument”: a figure of speech, left because
  any plainer wording (a bestseller, a public debate) would add a claim.
