# People Layer Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make each person a dated path through the paradigms: entry years in the data, the path and the
paradigm's arrivals and departures in the panel, moves drawn on the river, entry ticks in the Lifecycles
view, shared-people ties in the network view, and key status held to the citation rule.

**Architecture:** A Python script in `WORK/people/` derives every affiliation's entry year from the
committed pass and writes `src/data/entries.json`; the model reads it beside `people.json`. One pure
TypeScript module derives moves and ties from the entries; the panel, the river (from the field the
counter-river already fetches), the Lifecycles view and the network view each draw from it. Key status is
held by a test to the rule in `rulings.py`, as end years are held to `ends.py`.

**Tech Stack:** Astro, TypeScript, zod, d3 v7, three.js 0.186.0, vitest, Playwright (`pnpm verify`), Python 3 (stdlib only).

**Spec:** `docs/superpowers/specs/2026-11-11-people-layer-design.md` (approved by Wolfgang on 2026-12-08).

## Global Constraints

- A move never looks like an influence: no category colour, no strand-like width, no arrowhead in the strands' style. Moves and ties are drawn in the page's ink (`--fg` and its tokens in `main.css`), so the dark theme follows without code.
- Nothing at rest: moves show only for a hovered or selected person, or a selected programme with “People's moves” on; ties only with “Shared people” on.
- The gap is one constant, 3 years: a move needs the later entry 3 or more years after the earlier; less is a tie without direction.
- An entry year is never before its paradigm's start year; an affiliation with no measured year and no year in its note has no entry and takes part in no move.
- Entries in the same year are ordered by the paradigm's start year, then its id.
- The river's SVG budgets stay as they are; moves are drawn in the browser from `/timeline/field/<file>.json`, fetched once and shared with the counter-river.
- The highlight's contract holds: moves read the selection and hover from `Highlight`, write their own opacities, and take no pointer while hidden (`.is-hidden`).
- Every interaction is verified in `pnpm verify` by its DOM; `CLAUDE.md`'s verification list names each new check.
- `people.json` stays hand-written; `entries.json` is derived and never edited by hand.
- British English in prose and comments; comments state what the code does now; commits `area: imperative summary`, staged by path; no push to `main` without Wolfgang's yes.

## Review Focus

- A person whose only entries are on disciplines, or with one programme entry: selecting them on the river draws no line and throws nothing (Task 2 test `riverPath of a discipline-only person is empty`).
- A person with two programmes entered in the same year: both dots and the line between them, which carries no arrowhead and so claims no direction (Task 2 test `same-year entries order by start then id`).
- A programme in a hidden category: its moves, its far-end lighting and its ties disappear, in every view (Task 5 and Task 7 verify checks).
- Switching the river's reading or heights while moves show: they redraw on the new drawing's field (Task 5 verify check `moves follow a reading switch`).
- A selected person whose details have not arrived yet (a deep link `#q-…` to the river): moves draw when the people arrive (Task 5 verify check `a person's link draws their moves on arrival`).

---

## File structure

- Create `WORK/people/entries.py`: entry years from `people-pass.json` and the data; writes `src/data/entries.json`, `--json` prints it. `patterns.py` imports its `entries_of`.
- Create `src/data/entries.json`: `[{ "person": str, "paradigm_id": int, "year": int, "source": "measured" | "note" }]`, sorted by person (people.json order), then year, then start year, then id.
- Modify `src/lib/model.ts`: schema and loading of `entries.json`; `Affiliation.entry`; `key_note`.
- Create `src/lib/people.ts`: `GAP`, `pathOf`, `pairsOf`, `arrivalsOf`, `departuresOf`, `sharedTies`, `tieWidth` (pure).
- Modify `src/lib/view/types.ts`, `src/lib/view/data.ts`: `ViewPerson.affiliations[].entry`.
- Modify `src/lib/view/details.ts`: person panel order and years; paradigm panel “Came from” and “Went on to”.
- Create `src/lib/river/moves.ts`: the moves' geometry from a field (pure).
- Create `src/lib/view/moves.ts`: which moves a highlight shows, their drawing in the river SVG, their lit set.
- Modify `src/lib/view/river.ts`: draw moves beside the counter-river; `painted` takes the union of lit sets.
- Modify `src/lib/view/lifecycles.ts`: entry ticks.
- Create `src/lib/view/ties3d.ts`: the network's shared-people ties.
- Modify `src/lib/view/space.ts`, `src/lib/view/page.ts`, `src/pages/index.astro`, `src/lib/view/types.ts` (`DisplayState`): the two switches.
- Modify `scripts/verify-views.mjs`, `scripts/screenshot.mjs` (counts), `src/styles/view/river.css`, `src/styles/view/lifecycles.css`, `src/styles/view/space.css`.
- Tests: `tests/people/entries.test.ts`, `tests/people/moves.test.ts`, `tests/river/moves.test.ts`, `tests/key-status.test.ts`.
- Docs: `CLAUDE.md`, `src/data/method.md`, `docs/data-review.md`, `WORK/people/README.md`.

---

### Task 1: Entry years in the data

**Files:**
- Create: `WORK/people/entries.py`, `src/data/entries.json`, `tests/people/entries.test.ts`
- Modify: `WORK/people/patterns.py` (import `entries_of`, drop its own loop and `note_year`), `src/lib/model.ts`, `CLAUDE.md` (data files paragraph), `WORK/people/README.md`

**Interfaces:**
- Produces (Python): `entries_of(people, paradigms, passed) -> dict[str, list[dict]]`, each entry `{"paradigm_id", "year", "source"}`, ordered by year, paradigm start year, id. CLI: `python3 -I WORK/people/entries.py` writes `src/data/entries.json`; `--json` prints the same JSON to stdout and writes nothing.
- Produces (TS): `Affiliation.entry?: { year: number; source: "measured" | "note" }` on `Model.people[].affiliations[]`.

- [ ] **Step 1: Write the failing tests** in `tests/people/entries.test.ts`:
  - `entries.json equals its derivation`: `spawnSync("python3", ["-I", "WORK/people/entries.py", "--json"])` stdout parsed equals `src/data/entries.json` parsed.
  - `no entry before its paradigm's start`: every row's `year >= start_year` of its paradigm.
  - `every entry names an affiliation, once`: each `(person, paradigm_id)` exists in `people.json` and appears at most once.
  - `measured entries are the pass's first year`: for Norbert Wiener in Cybernetics (1), `source === "measured"` and `year === max(first_year, 1943)` read from `people-pass.json`.
  - `an affiliation with no year has no entry`: the count of rows equals the affiliations with a measured `first_year` (works > 0) or a year in the note (regex `\b(1[6-9]\d\d|20[0-2]\d)\b`).
  - in `tests/model.test.ts`: `buildModel` rejects an entries row naming an unknown affiliation (error text contains `entries`).
- [ ] **Step 2: Run** `pnpm vitest run tests/people/entries.test.ts` — expect FAIL (no script, no file).
- [ ] **Step 3: Implement `entries.py`** from `patterns.py`'s entry loop (same rule: measured `first_year` where `works > 0`, else the note's earliest year, clipped to the start), then make `patterns.py` import it. Rerun `patterns.py`; its printed figures must not change (186 carried pairs, 249 person-carries).
- [ ] **Step 4: Implement the model side.** Add `entries` to the dataset `loadModel` reads (`src/data/entries.json`, zod: `person` string, `paradigm_id` int, `year` int, `source` enum); attach each to its affiliation as `entry`; a row naming no affiliation fails validation listing it.
- [ ] **Step 5: Run** `pnpm test && pnpm check` — expect PASS. Prove the equality test can fail: edit one year in `entries.json`, see it fail, restore.
- [ ] **Step 6: Docs.** `CLAUDE.md` “What this is”: the data are five JSON files (add `entries.json`, derived by `WORK/people/entries.py`, held by `tests/people/entries.test.ts`; rerun after editing `people.json` or the pass). README: `entries.py` in the method list.
- [ ] **Step 7: Commit** `people: derive each affiliation's entry year into the data`.

### Task 2: Moves and ties, pure

**Files:**
- Create: `src/lib/people.ts`, `tests/people/moves.test.ts`

**Interfaces:**
- Consumes: `Affiliation.entry` (Task 1), through a minimal input type so the view can call it too.
- Produces:
  ```ts
  export const GAP = 3;
  export interface Entry { paradigmId: number; year: number; source: "measured" | "note" }
  export interface Placed { id: number; startYear: number; kind: "programme" | "discipline" }
  export interface Pair { a: number; b: number; fromYear: number; toYear: number; directed: boolean } // a entered first
  export function pathOf(entries: Entry[], paradigms: Map<number, Placed>): Entry[];          // ordered; ties by start, id
  export function pairsOf(entries: Entry[], paradigms: Map<number, Placed>): Pair[];           // all n(n−1)/2
  export function riverPath(entries: Entry[], paradigms: Map<number, Placed>): Entry[];        // pathOf, programmes only
  export interface Arrival { person: number; other: number; year: number; otherYear: number }
  export function arrivalsOf(id: number, people: { id: number; entries: Entry[] }[], paradigms: Map<number, Placed>): Arrival[];  // came from: directed pairs into id
  export function departuresOf(id: number, people: { id: number; entries: Entry[] }[], paradigms: Map<number, Placed>): Arrival[]; // went on to
  export interface Tie { a: number; b: number; people: number[]; toward: number | null } // a < b; toward set only if every person moved that way
  export function sharedTies(people: { id: number; entries: Entry[] }[], paradigms: Map<number, Placed>): Tie[];
  export function tieWidth(n: number, max: number, strength6Width: number): number;     // 1 person thin, `max` people ≈ strength6Width
  ```
- [ ] **Step 1: Write the failing tests:**
  - `a pair 3 years apart is directed, 2 is not`.
  - `same-year entries order by start then id`: two entries in 1990 on paradigms starting 1970 (id 9) and 1960 (id 30) come out 30, 9.
  - `pairsOf gives n(n−1)/2 pairs`: 4 entries → 6.
  - `riverPath skips disciplines`: entries programme 1960, discipline 1965, programme 1975 → the two programmes.
  - `riverPath of a discipline-only person is empty`.
  - `a tie points only where every person moved one way`: two people A→B and one A–B within 2 years → `toward: null`; two people A→B → `toward: B`.
  - `the data's directed pairs match the pass`: from the real model, the set of directed pairs equals `patterns.json`'s pairs with a carry (186), and their person-moves sum to 249.
  - `tieWidth`: `tieWidth(1, 6, w) < tieWidth(6, 6, w)`, `tieWidth(6, 6, w) === w`, monotone.
- [ ] **Step 2: Run** `pnpm vitest run tests/people/moves.test.ts` — expect FAIL.
- [ ] **Step 3: Implement** in `src/lib/people.ts`. `tieWidth`: a thin floor (0.25 × w) plus the rest by `sqrt((n − 1)/(max − 1))`.
- [ ] **Step 4: Run** the tests — expect PASS; `pnpm check` clean.
- [ ] **Step 5: Commit** `people: derive moves and shared-people ties`.

### Task 3: The panels

**Files:**
- Modify: `src/lib/view/types.ts` (`ViewPerson.affiliations[]` gains `entry?: { year: number; source: "measured" | "note" }`), `src/lib/view/data.ts`, `src/lib/view/details.ts`, `src/styles/view/details.css`, `scripts/verify-views.mjs`, `CLAUDE.md` (verification list)

**Interfaces:**
- Consumes: `pathOf`, `arrivalsOf`, `departuresOf` (Task 2), `Affiliation.entry` (Task 1).
- Produces: panel markup the verify checks read: person panel `ul.panel-links > li` in entry order, each with `.panel-since` text `since 1943` and, for a note-dated entry, `title="dated by its note"`; paradigm panel `h3` “Came from” and “Went on to”, each followed by `ul.panel-moves` of groups `li[data-from]` / `li[data-to]` holding person buttons with the year (`.meta`).
- [ ] **Step 1: Write the failing verify checks** in `scripts/verify-views.mjs`:
  - `a person's paradigms in entry order`: open `#network/q-norbert-wiener`; the panel's paradigm names in order equal the order of their `since` years, ascending; each `since` year equals `entries.json`.
  - `a note-dated entry says so`: a person with a discipline affiliation (pick from `entries.json` the first row with `source: "note"`) has that item's `.panel-since[title]`.
  - `a paradigm's arrivals and departures`: open the programme with the most carried pairs in and out in `patterns.json`; “Came from” groups name exactly the paradigms `patterns.json` gives as carry sources into it, each person with their arrival year; likewise “Went on to”.
  - `a person in both lists appears in both`.
- [ ] **Step 2: Run** `pnpm build && pnpm preview --port 4322` and `pnpm verify http://localhost:4322/` — expect the new checks FAIL.
- [ ] **Step 3: Implement.** `data.ts` copies `entry`. `personDetails` orders by `pathOf` and appends `since <year>` to the link's meta (with “key figure” where key); affiliations with no entry follow at the end in people.json order. `paradigmDetails` adds the two lists after the people's `details`; groups newest arrival first, people by year then name.
- [ ] **Step 4: Run** `pnpm verify` — expect PASS; `pnpm test`, `pnpm check`.
- [ ] **Step 5: Docs.** `CLAUDE.md` verification list: “a person's paradigms in entry order with their years, a note-dated one marked, a paradigm's Came from and Went on to”.
- [ ] **Step 6: Commit** `panel: give a person's path and a paradigm's arrivals and departures`.

### Task 4: The moves' geometry on the river

**Files:**
- Create: `src/lib/river/moves.ts`, `tests/river/moves.test.ts`

**Interfaces:**
- Consumes: `RiverField`, `FieldBand` (`src/lib/river/field.ts`), `xOf` (`src/lib/river/config.ts`).
- Produces:
  ```ts
  export interface MoveDot { person: number; paradigmId: number; year: number; x: number; y: number }
  export interface MoveLine { person: number; from: MoveDot; to: MoveDot; d: string } // SVG path, a smooth S
  export function centreAt(band: FieldBand, step: number, x: number): number | null; // the centreline at x, null off the band
  export function moveDots(field: RiverField, person: number, path: { paradigmId: number; year: number }[]): MoveDot[];
  export function moveLine(from: MoveDot, to: MoveDot): MoveLine;
  ```
- [ ] **Step 1: Write the failing tests** on the real field of each of the four drawings (build them as `tests/river/field.test.ts` does):
  - `a dot lies on its band's centreline at its year`: for every person's `riverPath`, each dot's `y` is within 0.5 px of the field's centre at `x = xOf(year)` (interpolated between columns).
  - `a year before the band's drawn start takes its first column`: a dot at a programme's start year whose band begins at a thread lies at `x >= band.k0 * step`.
  - `a line starts and ends on its dots`: the path's first and last points equal the two dots.
  - `no NaN in any path`.
- [ ] **Step 2: Run** — expect FAIL.
- [ ] **Step 3: Implement.** `moveLine` is a cubic from dot to dot with both handles horizontal at a third of the run (a vertical S where the run is under 12 px: handles vertical); bending clear of the bands between is the builder's choice, a crossing allowed.
- [ ] **Step 4: Run** — expect PASS.
- [ ] **Step 5: Commit** `river: place people's moves on the field`.

### Task 5: Moves drawn and driven on the river

**Files:**
- Create: `src/lib/view/moves.ts`
- Modify: `src/lib/view/river.ts`, `src/lib/view/types.ts` (`DisplayState.peopleMoves: boolean`), `src/lib/view/page.ts` (initial `peopleMoves: false`, `wireToggle("optPeopleMoves", …)`), `src/pages/index.astro` (`switches`: `{ id: "optPeopleMoves", label: "People's moves", views: ["river"], on: false, adds: true }`), `src/lib/view/interact.ts` (a `.pmove` press selects its person, its hover reports the person), `src/styles/view/river.css`, `scripts/verify-views.mjs`, `scripts/screenshot.mjs` (print `data-moves`), `CLAUDE.md`

**Interfaces:**
- Consumes: `riverPath`, `pairsOf` (Task 2), `moveDots`, `moveLine` (Task 4), the river's `fieldOf` and `counterLit` (`river.ts`).
- Produces:
  ```ts
  export interface MoveSet { people: number[]; paths: { person: number; path: { paradigmId: number; year: number }[] }[]; farEnds: Set<number> }
  export function movesOf(h: Highlight, data: ViewData, display: Pick<DisplayState, "peopleMoves">): MoveSet | null;
  export function drawMoves(svg: SVGSVGElement, set: MoveSet | null, field: RiverField, data: ViewData): void; // group `.pmoves`, id prefix `river-moves-`
  ```
  `#river-area[data-moves]` holds the number of lines drawn; each line is `path.pmove[data-person][data-from][data-to]`, each dot `circle.pmove-dot[data-person][data-paradigm]`.
- What shows (spec, “River”): a hovered or selected person: their `riverPath`, dots and consecutive lines; a selected programme with `peopleMoves` on: every directed pair into and out of it whose far end is a shown programme, as two-dot lines; nothing at rest; disciplines never.
- [ ] **Step 1: Write the failing verify checks:**
  - `no moves at rest or for a hovered band`: `data-moves="0"` on a bare URL and while a band is hovered.
  - `a selected person's path`: `#q-norbert-wiener` opens the river with one dot per programme entry in `entries.json` and `dots − 1` lines; each dot's `cy` within 1 px of the band's centre at its year (read through the SVG's `.pbar` path is too indirect; compare with the field JSON fetched in the test).
  - `a hovered dot previews the person`: hover a `.pmove-dot`; the tooltip names the person and both years; their other dots carry `is-hot`; a press selects the person (hash `q-…`).
  - `a programme's moves under the switch`: select `#p1`; `data-moves="0"`; turn on People's moves; the count equals the directed pairs into and out of 1 with a programme at the far end; every far-end band's `--o` is 1; Show's count does not include the switch (`adds`).
  - `the union with the counter-river`: with Discipline influences on too, every band either lights stays at 1.
  - `a hidden category drops its moves`.
  - `moves follow a reading switch`: switch to core and halo; `data-moves` unchanged and dots on the new field.
  - `a person's link draws their moves on arrival`: load `#q-norbert-wiener` with `details.json` delayed 1 s; lines appear after it arrives.
  - `moves take no pointer when hidden`; `the dark theme's ink`: a line's computed stroke equals `--fg-2` in both themes.
- [ ] **Step 2: Run** `pnpm verify` against a fresh preview — expect the new checks FAIL.
- [ ] **Step 3: Implement.** In `river.ts`, an `updateMoves()` beside `updateCounter()`, called wherever that is, sharing `fieldOf`; `painted` lights `farEnds ∪ counterLit` at 1 and the rest at 0.1 when a programme's moves show (a person's path keeps the person highlight as it is). `.pmoves` sits after the counter's group and before the lifted strands and labels. Lines in ink, 1.25 px, `stroke-linecap: round`; dots r 2.5 px filled `--bg`, stroked in ink.
- [ ] **Step 4: Run** `pnpm verify`, `pnpm test`, `pnpm check`; screenshot `#q-norbert-wiener` and `#p1` with the switch, both themes, and look at them.
- [ ] **Step 5: Docs.** `CLAUDE.md`: a paragraph after the counter-river's on the moves (what shows, where drawn, the switch, `data-moves`) and the verify list's new checks; the Show switch list.
- [ ] **Step 6: Commit** `river: draw people's moves for a person and, under a switch, a programme`.

### Task 6: Entry ticks in the Lifecycles view

**Files:**
- Modify: `src/lib/view/lifecycles.ts`, `src/styles/view/lifecycles.css`, `scripts/verify-views.mjs`, `CLAUDE.md`

**Interfaces:**
- Consumes: `Highlight.selected` / `hoveredPerson`, `ViewPerson.affiliations[].entry`.
- Produces: in each of the person's panels, `line.lc-entry[data-year]` on the baseline at the entry's x, in ink.
- [ ] **Step 1: Write the failing verify checks:** `#lifecycles/q-norbert-wiener` draws one `.lc-entry` in each of his programmes' panels at the year `entries.json` gives (x within 1 px of the panel's scale); none at rest; none after clearing; the tick survives a resize and a scale switch.
- [ ] **Step 2: Run** — expect FAIL.
- [ ] **Step 3: Implement** inside `drawPlot`, from the highlight's person (selected, else hovered); redraw the person's panels when it changes.
- [ ] **Step 4: Run** `pnpm verify`; screenshot `#lifecycles/q-norbert-wiener`, both themes.
- [ ] **Step 5: Docs** in `CLAUDE.md`'s Lifecycles verification list. **Commit** `lifecycles: tick a person's entry in each of their panels`.

### Task 7: Shared-people ties in the network view

**Files:**
- Create: `src/lib/view/ties3d.ts`
- Modify: `src/lib/view/space.ts`, `src/lib/view/types.ts` (`DisplayState.sharedPeople: boolean`), `src/lib/view/page.ts`, `src/pages/index.astro` (`{ id: "optSharedPeople", label: "Shared people", views: ["network"], on: false }`), `src/styles/view/space.css`, `scripts/verify-views.mjs`, `CLAUDE.md`

**Interfaces:**
- Consumes: `sharedTies`, `tieWidth` (Task 2), the layout's positions and cores (`space.ts`), the theme's ink as a number (`setTheme`).
- Produces: `drawTies(scene, ties, positions, ink): TieMeshes` with `update(display, highlight)` and `pick(raycaster): Tie | null`; `#space[data-ties-shown]`, the number of ties drawn.
- [ ] **Step 1: Write the failing verify checks:** off at first (`data-ties-shown="0"`); on: the count equals `sharedTies` over shown paradigms (disciplines off: pairs between programmes only; disciplines on: all); a hidden category drops its ties; a pointer sweep finds a tie whose tooltip lists exactly its people; the frame does not refit for this switch; the ink follows the theme (the median pixel along a tie in each theme).
- [ ] **Step 2: Run** — expect FAIL.
- [ ] **Step 3: Implement.** Each tie a row of short cylinders (dashes 8 units, gaps 6) from core to core in ink, radius `tieWidth(n, max, edgeWidth(6)) / 2`; a cone at the later end only where `toward` is set, smaller than and shaped unlike the influences' tapered tips; ties write depth and are picked after nodes. Hover lists the people in the network's tooltip; a press does nothing.
- [ ] **Step 4: Run** `pnpm verify`; screenshot `#network` with the switch on and off, both themes.
- [ ] **Step 5: Docs** in `CLAUDE.md` (network paragraph, switch list, verify list). **Commit** `network: draw shared-people ties under a switch`.

### Task 8: Key status held to the rule (waits for Wolfgang's rulings)

Start only when `WORK/people/key-rulings.md` carries Wolfgang's rulings.

**Files:**
- Modify: `src/lib/model.ts` (`key_note: z.string().min(1).optional()` on an affiliation), `src/data/people.json`, `WORK/people/rulings.py` (`--json`), `docs/data-review.md`, every doc naming a key person (grep the changed names in `src/data/method.md`, `CLAUDE.md`, `docs/`, `WORK/`)
- Create: `tests/key-status.test.ts`

**Interfaces:**
- Produces: `python3 -I WORK/people/rulings.py --json` prints `{ "paradigms": { "<id>": { "order": [person, …] } } }`, every affiliated person by citations (ties by divided citations, then name), and writes nothing.
- [ ] **Step 1: Write the failing tests:**
  - `every key person of a measured paradigm is in the rule's top k or carries a key_note` (k = the paradigm's number of key people).
  - `every person in the rule's top k is key or carries a key_note`.
  - `no key_note where the flag follows the rule`.
  - `ranks run 1…k`: the people key before in their old order, then those made key in the rule's order.
  - `the unmeasured disciplines keep their judged keys` (82 flags) and carry no `key_note`.
  - Prove the first can fail: flip one key flag in a scratch copy (as `end-years.test.ts` does with `--paradigms=`), so `rulings.py --json` takes `--people=<file>`.
- [ ] **Step 2: Run** — expect FAIL on today's flags.
- [ ] **Step 3: Apply the rulings** to `people.json`: flags, ranks and `key_note`s (“Named editorially for specific contributions relevant to the shape of the field.”, the founding reasons, and for a person the count keeps out, the names who kept the place).
- [ ] **Step 4: Run** `pnpm test`, `pnpm check`; grep each changed name in the docs and fix what names them as key.
- [ ] **Step 5: Docs.** `docs/data-review.md`: the rule and its notes; `CLAUDE.md`: the rule beside the end-year rule in Gotchas.
- [ ] **Step 6: Commit** `people: hold key status to citations, with every exception noted`.

### Task 9: The method page and the record

**Files:**
- Modify: `src/data/method.md` (what the maps show: a person's path, moves, ties; the measurement: entry years and key status), `WORK/people/README.md` (status: built), the design's status line, `node scripts/method-shots.mjs` if a shot shows the river with a selection

- [ ] **Step 1:** Write the method text in the page's register; run `pnpm test` (the method's figures are held by `tests/method.test.ts`; add `{people_moves}` and `{people_ties}` to `methodValues` if the text gives the counts).
- [ ] **Step 2:** Build, preview, look at `/method/`.
- [ ] **Step 3: Commit** `method: describe the people layer`.
