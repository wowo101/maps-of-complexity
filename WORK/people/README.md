# People across paradigms: the citation pass

**Status: the layer is built (entry years, a person's path, moves on the river, entry
ticks in the Lifecycles view, shared-people ties in the network view, the method page's text). Key flags follow the
citation rule, with a `key_note` on each of the 162 departures: `apply-rulings.py` set them from Wolfgang's rulings on the 56
open cases (`my-rulings.json`, entered on the review page, `python3 -I WORK/people/review/serve.py`) and the settled ones. The pass: two pages of each paradigm's most-cited matched works
(three for the two literatures under 600 works, all 108 of Complexity Sociology's), 1 090 anonymous credits over two days.**

## What it measures

For every person's affiliation with a measured paradigm (the 50 programmes and Operations Research,
655 of the 856 affiliations), how much of that paradigm's literature is theirs and when they entered it.
The 201 affiliations with the other 15 disciplines have no query and are not measured.

- `fetch.py` takes each paradigm's most-cited works on its final query (`../importance/biblio/queries.json`),
  200 a page, with their authors, from OpenAlex without an API key or contact details. A page is one
  search, 10 credits of the 1 000 an anonymous client gets a day; responses are cached in `cache/`
  (not committed). OpenAlex paces anonymous clients: expect a 429 or a 503 every few requests, which the
  script waits out.
- `analyse.py` adds each paradigm's canon (`../importance/biblio/canon.json`), so founding works that
  predate the query's vocabulary count, and matches each affiliated person to the authors by name:
  same surname (with its particles), and the same first initial or a shared whole given name; two
  written-out first names must agree, nicknames and short forms included (Mike/Michael, Tim/Timothy).
  It writes `people-pass.json`: per affiliation the works found, their citations in full and divided by
  the number of authors, the first year, the earliest year the affiliation's note names, the rank by
  citations among the paradigm's affiliated people and the best place among all its authors; per
  paradigm its 25 most-cited authors (affiliated or not); and a review list (a person matched to several
  OpenAlex author ids, which is mostly OpenAlex splitting one person, as with Ashby). A work more than 25
  years before the earliest year the person's notes name is a namesake's and is left out (a 1920 D. Noble).
- `entries.py` dates each person's entry into each paradigm: the first year of their works in its
  literature, or the note's earliest year where none was found or the paradigm is a discipline, and
  never before the paradigm's start. It writes `src/data/entries.json` (`--json` prints it instead);
  rerun it after editing `people.json` or the pass.
- `patterns.py` reads those entries. Two paradigms of one person are a carry, A → B, when B was entered
  three or more years after A, and a bridge when within three years. It writes `patterns.json` and
  compares the carries with the influences.
- `rulings.py` writes `key-rulings.md`: every case where the citation rule (the people-layer design,
  “Key status”) and the key flags before the rulings disagreed, 93 judged keys the rule drops and the 93 it adds in their
  place, each with its citations, works, first year, note and a suggestion, for Wolfgang to rule on. A judged
  key whom the paradigm's description names for a specific contribution (a concept, a theory, an application
  or an empirical finding) stays, named editorially for specific contributions relevant to the shape of the
  field: 66 of the 93. A mention in a citation alone, as a critic or for an organising part does not count;
  `named.json` holds the verdict on each of the 79 mentions. With the other notes 78 stay, 15 go and 19
  people come in. That rule settles 131 of the 186 cases (the keys it keeps and the additions
  they leave no place for); the file lists them apart, and Wolfgang ruled the 56 open cases (`my-rulings.json`).
- `rulings.py --json` prints each measured paradigm's key count and its affiliated people in the rule's order and
  writes nothing (`--people=file` reads another people.json); `tests/key-status.test.ts` holds the flags to it.
  `key-rulings.md` and `key-rulings.json` record the cases as ruled against the flags before the rulings were
  applied: do not rerun the plain mode, which would measure the rulings against the new flags.
- `apply-rulings.py` sets `key`, `rank` and `key_note` in `src/data/people.json` from the pass, the settled cases and
  `my-rulings.json` (idempotent; it prints the flags it changed). Rerun it after editing a ruling; it starts from the pass's flags and ranks, so a later hand edit of a measured flag in `people.json` is overwritten.
- `review/serve.py` serves `review/index.html` on 127.0.0.1:8765, the open cases from `key-rulings.json`
  (which `rulings.py` writes beside the Markdown) with the people the rulings leave key, and writes each
  ruling to `my-rulings.json` as it is entered: the case, yes or no, its outcome, whether the person ends up
  key, and a note.

## Findings

- Works were found for 543 of the 655 measured affiliations; the others are dated by their notes. The second
  pages moved no figure below by more than a few counts.
- **Key people.** The judged keys are the most-cited affiliated people in 167 of 260 cases. Citations
  miss founders whose works do not use the paradigm's later words (Gell-Mann in Complexity Science,
  Ulam in Cellular Automata, Blackett in Operations Research) and rank some organisers low (Forrester
  fifth in System Dynamics); they find people the judgement left out (Pitts in Cybernetics; Takens,
  Yorke and Ott in Chaos Theory; Carpenter in Resilience Thinking; Epskamp in the network approach to
  psychopathology). Richard A. Watson: no work on Basal Cognition's query (his papers with Levin use
  none of its terms), one on the Extended Evolutionary Synthesis's (Uller et al. 2018, 286 citations,
  12th of 15), none measurable for the discipline Evolutionary Computation.
- **Ties.** People tie 208 ordered pairs of paradigms (187 pairs); 186 of the ordered pairs carry someone
  from one to the other (249 person-carries) and 36 are bridges. 73 carried pairs run along an influence,
  24 against one, 89 have none. The carries most often shared run along influences (Resilience Thinking →
  Planetary Boundaries, six people; Cybernetics → Second-order Cybernetics, five), which supports the
  dating. 102 of the 186 carried pairs join two categories: 62 of the 89 without an influence, and 40 of
  the 97 that follow or run against one. The moves no influence records mostly join two families; those
  that run beside an influence mostly stay within one. Arrivals peak in the 1990s and 2000s.
- **Against an influence** is often a late entry into an older paradigm (Wiener into Information Theory
  in 1948, the year it began, five years after his first work in Cybernetics; Ostrom into Game Theory in 1994) or a late reception dated by a
  translation (Bogdanov), so a direction is shown only where the dates are clear, and a carry is read as
  a person moving, not as the influence's direction.
