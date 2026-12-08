# People across paradigms – design

Status: drafted on 2026-11-11 from the citation pass in `WORK/people/` (its README holds the method and
the figures), Wolfgang's choices of the same day, and the builder check that followed; the choices
marked “my call” are Claude's. Approved by Wolfgang on 2026-12-08; built except key status, which waits for the rulings in `WORK/people/key-rulings.md`.

## Intent

The maps show paradigms and the documented influences between them. People appear as names in a
paradigm's panel and, in the network view, as nodes joined to their paradigms. What none of the views
shows is the path a person took: which paradigm they worked in first, where they went on to, and when.
Those paths are how ideas travel between fields as often as citations are, and the pass shows they
travel differently: people tie 208 ordered pairs of paradigms (187 pairs), 186 of them by someone who
entered one three or more years after the other; 89 of those 186 have no influence between them, and 62
of the 89 join two categories, against 40 of the 97 that follow or run against one.

The layer makes a person a dated path through the paradigms, and a paradigm the place people came from
and went on to. One mark carries it everywhere: the **move**, a person's step from one paradigm to
another, dated by the two entry years.

## Goals

- A selected person reads as a path: the paradigms they belonged to, in the order they entered them,
  each with its year, in the panel and in every view that can show time.
- A selected paradigm tells who came to it from where, and who went on from it to where.
- Pairs of paradigms tied by people can be seen at a glance in the network view, apart from the
  influences.
- Key status follows the citation data, with every exception written down.

## Non-goals

- No measurement of the 15 unmeasured disciplines' literatures; affiliations to them are dated by
  their notes.
- No new people from the pass. The 259 of 510 top-ten authors who are not in the data are a pool for
  judgement, outside this design.
- No people drawn on the river at rest, and no change to the network view's person nodes.

## Anti-goals

- A move must never look like an influence: no category colours on a move, no strand-like width, no
  arrowhead in the strands' style. A move says a person went somewhere, not that ideas flowed that way;
  24 of the carried pairs run against an influence, mostly late entries into an older field (Ostrom into
  Game Theory in 1994).
- No clutter at rest. Moves appear for a selection or a hover, or under a Show switch.
- No precision the data lack. An entry year from a note is marked as such in the data, and two entries
  less than three years apart get no direction.

## The data

**Entry years.** Each affiliation gets the year the person entered the paradigm:

- measured: the first year of the person's works in the paradigm's literature (its most-cited matched
  works and its canon, `WORK/people/people-pass.json`);
- otherwise the earliest year the affiliation's note names (all discipline affiliations, and measured
  ones where no work was found: 112 of 655);
- never before the paradigm's start year; an affiliation with neither gets none and drops out of moves.

They live in a derived file, `src/data/entries.json` (person, paradigm id, year, source `measured` or
`note`), written by a script from `WORK/people/` and held by a test to equal that derivation, as
`importance.json` is held to `pnpm river-index`. The script reads the committed pass, not the cache.
`people.json` stays hand-written.

**Moves.** Derived at build time from the entries: for each person and each pair of their paradigms,
a move from A to B when B was entered three or more years after A (the gap, one constant), and a tie
without direction when less. A person of n paradigms has n(n−1)/2 pairs; the path drawn for a person is
the chain of consecutive entries, and the moves listed for a paradigm are all its pairs. Entries in the
same year are ordered by the paradigm's start year, then its id (my call).

**Key status.** Within each measured paradigm (the 50 programmes and Operations Research, which has a
query), the key people are the affiliated people with the most citations in its literature (full credit
per work; a tie broken by the citations divided among co-authors, then by name), as many as it has now
(two to six), in that order as `rank`. A person the rule leaves out stays key only with a `key_note`
saying why: the paradigm's description names them for a specific contribution (a concept, a theory,
an application or an empirical finding; a citation alone, a critic or an organising part is none), so
they are named editorially for specific contributions relevant to the shape of the field (Wolfgang,
2026-12-08), or they are a founder or
organiser whose works predate the paradigm's words (Gell-Mann in Complexity Science, Ulam in Cellular
Automata); a person the rule ranks in but the judgement doubts gets a
`key_note` to stay out. The count holds (my call): a note keeping someone in pushes the lowest-ranked
person the rule admits out, a note keeping someone out lets the next one in, and a note-kept person takes
the rank its note gives. A test holds every key flag and rank to the rule or to its note, as
`tests/end-years.test.ts` does for end years. The other 15 disciplines keep their judged keys (82 flags),
since nothing measures them.

The rule and today's flags disagree in 93 of 260 cases (93 judged keys out, 93 people in). The
descriptions name 66 of the 93 for a contribution, and with the other notes 78 stay; 15 judged keys go
and 19 people come in (four of them for people the notes keep out). Each disagreement needs a ruling (change the flag, or keep it with a note): `WORK/people/key-rulings.md` lists
each case with its citations, the reason a note would give and a suggestion, and Wolfgang accepts or
overturns each (Wolfgang, 2026-11-11). The flags change in one commit that also updates every doc naming a
key person. The entries and the views do not wait for the rulings (my call).

## The views

**Person panel.** The person's paradigms in order of entry, each with its year (“since 1943”), a
note-dated year marked as such in its tooltip. The existing notes stay.

**Paradigm panel.** Under People, two lists after the key and other people: “Came from”, the people
who entered this paradigm three or more years after another, grouped by that other paradigm (newest
group first is the builder's call), each with the year they arrived; and “Went on to”, the same the
other way. A person in both lists appears in both. Names are the existing person buttons.

**River.** The move is drawn as a thin line in the page's ink, from a ring on band A at the person's
entry year to a ring on band B at their entry year there, both rings on the band's centreline (the
halo's core), the line curving between them. It is drawn in the browser from the drawing's field
(`/timeline/field/<file>.json`, which the counter-river already fetches), under the labels and over the
bands, like the counter-river's wedges. It shows:

- for a hovered or selected person, their path: every entry on a programme as a small ring and every
  consecutive pair of those as a line, an entry on a discipline between them skipped (my call);
- for a selected programme, while the river-only Show switch “People’s moves” is on (off at first),
  every move into and out of it, each line's far end on the other programme's band. The programmes at
  the far ends are lit at full opacity, as the counter-river lights the programmes it feeds, and the rest
  keep the selection's fading; with Discipline influences on as well, the lit set is the union of both
  (my call);
- never at rest. Moves to and from disciplines have no band to land on and are left to the panel.

A hovered line or ring shows the person and the two years in the works' tooltip and highlights the
person's other marks; a press selects the person.

**Lifecycles.** For a hovered or selected person, a short tick at their entry year in each of their
panels, in ink, on the baseline.

**Network.** A Show switch “Shared people” (network only, off at first) draws one tie per pair of
paradigms that share people, an undated affiliation included: a dashed line in ink, its width by the
number of people on a curve of its own (one person thin, the most shared pair, six, at about the width of
a strength-6 influence), an arrowhead toward the later paradigm only where every person on the pair has
both entries dated and moved that way, a tie under three years counting against it (my call). A tie the
selection fades takes no pointer. Ties hide with a
hidden category and, between disciplines, with the disciplines switch. Hovering a tie lists its people.

## Constraints

- The river's SVG budgets stay as they are (`CLAUDE.md`, the river): moves are drawn in the browser, so
  no file grows; the field is shared with the counter-river and fetched once.
- Every interaction is verified in `pnpm verify` by its DOM, as every other layer is; a person's path,
  a programme's moves and the network ties each get their checks.
- Ink and its tokens come from the existing palette; the dark theme follows without code.
- The highlight's contract holds: moves read the selection and hover from `Highlight`, write their
  opacities themselves, and take no pointer while hidden.

## Left to the builder

The curve of a move (a smooth S from ring to ring, bending clear of the bands between is preferred, a
crossing allowed), its width and the rings' size; the tooltip's wording; the order inside the panel's
groups; the width curve of the network ties within the bounds above; the script's name.
