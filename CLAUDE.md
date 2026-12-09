# CLAUDE.md

Guidance for Claude Code working in this repository.

## What this is

Maps of Complexity, interactive maps of complexity paradigms in three views. The first, the
river, draws the 50 research programmes as bands over time from measured uptake and
generativity, with the stronger influences as strands, and pointing at its year axis lights the
programmes near their peak of generativity in that year, a selected discipline enters it as a
counter-river of its influences, and a selected or hovered person's path between programmes is drawn on it (a
selected programme's people's moves under Show); the second draws the programmes and their
influences as a force-directed graph in three dimensions, with the disciplines, the people and
the ties of shared people under Show (all off at first); the third,
Lifecycles, gives each programme a panel of its uptake and generativity over time. Hovering
previews a paradigm, selecting one fades the map by influence distance and opens a reading panel
that walks the graph, where a hover previews too, over a selection as well. Tabs above the map switch between the three, and the hash carries the view
with the selection (`#p12` on the river, which a bare URL opens, `#network`, `#network/p12`,
`#lifecycles/p12`, a person as `#network/q-reka-albert`; `#river/p12` and `#timeline/p12` open
the river, `#3d` and `#graph`, the names the network view has carried, open it). A static site built with Astro, TypeScript, d3 v7 and, for
the network view, three.js loaded on demand: the map, a method page (`/method/`), the river's
four SVGs under `/timeline/`, and the data files served under `/data/`; the data are five JSON files
under `src/data/`: paradigms, relationships, people (with their affiliations to paradigms), the year each
person entered each paradigm (`entries.json`, derived by `WORK/people/entries.py` and held by
`tests/people/entries.test.ts`; rerun it after editing `people.json` or the pass) and
works (landmark papers, books and events); the prose in Markdown, each paradigm's summary and
description in `src/data/paradigms/` and each biography in `src/data/people/`, served as
`/data/descriptions.json` and inside `/data/people.json`, and the method page's text in `src/data/method.md`; plus `importance.json`, the measured
indices the river draws at build time, with the works per million of each programme's home
fields that only the Lifecycles view draws (derived from `WORK/importance/`; served whole as
`/data/importance.json`, and the four series the Lifecycles view reads as `/data/lifecycles.json`;
the network view's layout is `/data/network.json`, and the works, people and Wikipedia titles the
page fetches after its first view `/data/details.json`). The dataset holds 66 paradigms (50 programmes,
16 disciplines) and 202 influences, in seven categories, in the category bar's order (`CATEGORIES`
in `src/lib/config.ts`, by the earliest start of each family's programmes, which the Lifecycles
view's columns follow): Dynamics & Self-Organisation (10), Cybernetics & Systems (10), Ecology & Earth
Systems (9), Complex Systems (15), Symbiosis & Relational Ontologies (9), Mind & Cognition (9) and
Social & Organisational Complexity (4); `docs/data-review.md` records the members and why. Published to Cloudflare Pages at
https://maps-of-complexity.pages.dev/ on every push to `main`, once `pnpm check` and `pnpm test`
pass (`.github/workflows/deploy.yml`, with the secrets `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID`; a pull request or a fork runs the check, the tests and the build and never
deploys). The source is https://github.com/wowo101/maps-of-complexity. Readers know the first view as
the Timeline; the code, the records and these notes call it the river.

## Commands

Node is pinned by mise (`mise install` once); pnpm by the `packageManager` field.

```bash
pnpm install
pnpm dev                          # http://localhost:4321/
pnpm build && pnpm preview        # production build, served from dist/
pnpm check                        # astro check: type errors
pnpm test                         # vitest
pnpm screenshot [url] [out.png]   # Playwright capture with counts; --dark --zoom=N --scale=works --group=G --fit=F --lens=halo --heights=total|scale --width=N --height=N --latency=ms --kbps=N --moves --shared --clip=x,y,w,h; prints requests, the time to the first drawn frame, the network's people and ties, the counter-river's wedges drawn and the people's moves drawn (`--moves` turns People's moves on, `--shared` Shared people)
pnpm verify [url]                 # Playwright DOM assertions on the three views, the switch and the theme
pnpm river-index                  # src/data/importance.json from WORK/importance/composite/index.json
pnpm river-pin [--reorder] [--perm=f] [--out=f]  # the river's pin (band order, splits, scale, middle line) into src/lib/river/pinned.json, keeping the band order while the programmes are the same; ~50 s (~2.5 min with a fresh order)
pnpm river-lanes [--perm=f] [--search [--from=f] [--seeds=…] [--legacy]]  # the river's band order scored on the lane objective, and the lane search run; ~25 CPU-s an anneal
pnpm palette                      # prints the dark palette derived from the light one
node scripts/favicon.mjs          # public/apple-touch-icon.png (180 px, light) from public/favicon.svg, the river's bands fanning from a thread, whose colours follow the system scheme; rerun after editing the SVG
node scripts/method-shots.mjs [url]  # the method page's screenshot details, both themes, as WebP in public/method/ (needs Python 3 with Pillow); retake after a visible change
pnpm wikipedia                    # Wikipedia candidates for new names; queries Wikipedia, its User-Agent naming the site URL: ask first
```

## Verification

- Data, layout or rendering changes are verified with `pnpm test`, `pnpm check` and a
  screenshot you actually look at. The screenshot script follows the visible view, waits
  for the network view's first frame and the river's and the Lifecycles view's arrival, prints
  how many paradigms and connections were drawn and exits 1 on console errors or when nothing
  was drawn; compare the counts with the dataset (the Lifecycles view draws the 50 programmes).
  Screenshot every view (`#network`, `#river` and `#lifecycles` in the URL open the others;
  `--scale=works` draws the Lifecycles view in works per million, `--fit=rows` in
  one row per group, `--group=none` ungrouped, and `--width=900` narrows the
  viewport) and, for a colour change, both
  themes (`--dark` emulates a dark system scheme).
- Interaction changes are verified by driving the page in Playwright and asserting on what
  the DOM says, never by reading the code and reasoning about it. `pnpm verify` against a
  running preview covers a bare URL opening the river, `#p12` and `#timeline/p12` selecting in
  the river, the switch, the hash, selection across views, a hidden category hiding a programme
  in every view, keyboard tabs, deep links, the works, people and titles fetched after the river and taken in on arrival, a person's link waiting for them, a person's paradigms in entry order with their years, a note-dated one marked, a description's links selecting the person and paradigm they name, the category bar in one scrolling row and the map tools in two at 390 px, no panel naming the timeline, a programme's panel giving its years and no measured ranges, a pinch over the map head and the Lifecycles view cancelled and over the panel left to the browser, the Show flyout
  (opening, Escape, outside press, Tab out) and its count of the current view's switches,
  the disciplines switch (off at first, a link to a discipline turning it on) and the per-type influence switches in the network view, the network's ties of shared people (off at first and counted by Show; on, one for each pair of shown paradigms that share people, between programmes with the disciplines off and every pair with them on, a hidden category dropping its ties, a head exactly where everyone on the pair has both ends dated and moved one way, with a programme selected exactly the ties touching neither it nor two lit ends faded and none at rest, the frame not refitting, a tie found under the pointer listing exactly its people, its two paradigms and the way they moved where all moved one way while the panel previews nothing, the same tie faded by a selection taking no pointer, a press on it keeping the selection, the tooltip gone on leaving, the dashes in `--fg-2` in both themes), the counter-river (a discipline link opening the river fitted with a wedge per influence and its name and leaving Discipline influences off, a programme's wedges only with that switch on, none at rest or under a hover, a hovered wedge's tooltip and glow, a press and Enter selecting its influence, the lit bands cut out, a hidden category dropping its wedge, another reading and another theme redrawing it), people's moves on the river (none at rest or under a band's hover, the hover confirmed; the person with the most programme entries, picked at run time, drawn as a ring per entry on its band's centreline at its year within 1 px of the field and a line between consecutive rings; a programme's directed pairs only under People's moves (its label's apostrophe curly), its far ends at 1 and every other band as the selection fades it, the switch not counted by Show; with Discipline influences too, the union of both at 1 and the rest at 0.1; a hidden category dropping the moves with an end in it; a hovered line's tooltip naming the person and both years and a ring's “since”, that person's marks alone hot; a press on a ring selecting the person and a second press keeping them; every ring on top over the lifted strands (only labels and works over it); a hovered ring of a person with three or more programmes, and their name in the panel, drawing their whole path over a programme's moves and leaving restoring them; the pointer moving from a person's name straight onto an influence row previewing the influence; the key's row for a move; a move the search fades taking no pointer; the lines and rings in `--fg-2` in both themes; another reading redrawing them on its field; a person's link drawing them once the people arrive), the network view (no two labels overlapping, chunk
  load, a missing chunk reloading once and then not retried, no WebGL not retried, raycast hover found by a pointer sweep, orbit without selecting, wheel, button and
  pinch zoom, the frame holding the nodes shown and refitting with the Show switches), the works and people layers (works on and people off by default, shown and hidden by their
  switches, works falling with a hidden category, a selected person's programmes the river's
  focus, a person hovered, selected and cleared with the switch), the river
  (its tab and hash, where it opens: as wide as its area and centred vertically on a bare URL and at Fit, the whole river at its area's right edge zoomed out as far as it goes, at full size with a linked selection in
  view, at its latest years on a 400 px screen; no fetch on a link to another view, a selection
  made elsewhere in view on returning, full size scrolling both ways, Fit and zoom, ctrl+wheel, Safari's gesture events (synthetic; Playwright's WebKit is not run here) and pinch zoom, the
  page scrolling on past its edge, the year axis in the sticky head and along the area's foot, a year pointed at on either axis (its rule across the river and both axes at the pointer, exactly the programmes at 60 % or more of their own peak generativity then lit and the rest faded, also in a year that lights none, the panel listing them strongest first, leaving clearing it, a hidden category's programmes hidden and unlisted, a selection left as it was, a press or a key on the slider with a selection replacing it with the kept year (announced, the panel redrawn once), a click on the river's background letting go of a kept year, a press keeping the year until Escape, a second press leaving the rule under the pointer, the clear button naming the kept year, the head axis as a slider (its name, description, range, and value and text following the year shown), the keyboard stepping from the year shown and a keyed year kept as Tab reaches its list, no year from a touch scroll, a tap keeping a year lit from the SVG's own data, the year's label clear of the decade labels), lit strands over the bands in
  their colours at rest, a selection's strands and weak lines easing into the bands they join, a
  band and a strand pressed, a band reached by Tab, previewed on focus (fading the river by influence distance exactly as selecting it does, centred on it and drawn opaque and more saturated, none pressed; with the halo its pale halo kept around its core; its own lifted strands taking its filter, every other lit strand none), selected by Enter and cleared by Escape, a band selected by one tap and by one click (the tap where the band's
  own strands cover it once lit, and with another band selected the click too), a press in a gap within 6 px of a band selecting the nearest band and the hover there previewing it, a pass across the bands previewing none of them and the band the pointer stops on previewed once it rests, a thin strand reached and selected from 2 to 3 px beside it, a hovered strand previewed in the panel, with a band selected a hover previewed in the panel and the selection's panel given back where it was scrolled, a press before the hover rests opening the pressed band's panel at once at its top, a press farther off clearing the selection, a hover a gap gave cleared on leaving the river, a selected band cleared by a click where its strands cover it and its strand selected off its bands, the reading switch across a reload and a failed one, the band heights (their legend and labels those
  `lens.ts` gives, Readable the default from the plain file, both packed at the least gap in one order,
  True to scale each band as thick as its uptake on one scale and, after its programme's end, as much
  thinner as its uptake is, Readable's outline the one True to scale draws, both readings, an older
  stored `curve` or `fill` drawn and stored as `total`, the choice across a reload with its SVG
  preloaded, offered only in the river, the selection, zoom and scroll kept, heights that fail to load
  leaving a reading chosen after in the heights drawn, True to scale then the other reading chosen
  before they arrive and failing leaving both groups of radios as the river is drawn, each file drawn
  within 1.5 s at a 4× CPU throttle), no influence
  switches, a hidden category, the marks of older works fading with their band, works and events
  drawn, labelled on selection clear of every band's name, mark and other label and written only when shown, hovered and switched off, drawn within 1.5 s of its arrival at a 4× CPU throttle, a deep link, the dark theme's label ink, a faded label's ink blended by its band's opacity, a failed fetch), the Lifecycles view
  (its tab and hash, a panel per programme, by category in one column each and by first year with
  nothing stored, wrapped in lines at 400 px, a stored choice winning over that, each
  panel's label, the controls shown only there, the rule at the pointer's year in every panel and
  the hovered one's readout against the data, also through a resize, a panel previewed, selected
  by a press and by Enter, in place at its size and outlined as on hover with its works marked
  below its baseline and their tooltip, cleared by Escape, a second press and a press off the
  panels but not on the tools or the reading panel, the arrow keys reading a year, the works switch, the tab
  order against the displayed order, the scale with the readout following it (relative to peak
  every point linear; in works per million the option's label, every point of both lines on one
  square-root axis, its top value printed, the quarter-height tick labelled a sixteenth of the
  top, the readout's words and counts, before the first year too, the choice across a reload and
  an old stored `absolute` reading as the default), each line one path at full opacity on both
  scales, grouping and
  sorting and their memory across a reload, a hidden category hiding and the search fading as the
  river fades, the fit select (“Fit into”, only there, its three options, disabled ungrouped,
  an older stored “In rows” read as rows once), in rows (one row per group, one
  width fitted to the fullest row, a year's rule at one x down each column, Tab along the rows, a
  selection by decade leaving every panel in place with its works apart in the narrow plot, the
  choice across a reload, a hidden fullest category widening the rest, the rows scrolling
  together below the minimum width), in columns (one column per group in group order, panels
  top-down in sort order at one left, no headings by category and headings by decade, one width
  from the number of columns, Tab down each column, a selection leaving every panel in place, a
  hidden category widening the rest, the choice across a reload, the fitted sizes left alone by
  hovers in another view), the lines' widths,
  a programme selected on the river arriving open on the first visit and on a
  return and a discipline opening nothing, a deep link, its ids, a selected person's entry ticked on the baseline of each of their programmes' panels at its year (also while their name in a programme's reading panel is hovered), kept through a resize and a scale switch and gone when cleared, the keyboard's controls told, both lines at 3:1 or more on
  every ground in both themes and generativity in its category's hue, a failed fetch), and the
  theme (auto follows
  the system, a choice sticks and survives a reload, a river band's gradient and the swatches
  take the theme's palette, the network canvas recolours by the palette ratio, the median over a column of pixels inside a sphere). Headless
  Chromium renders WebGL through SwiftShader, so the network checks take a few seconds longer.
- The dataset is validated by the zod schema in `src/lib/model.ts` at load time and in
  `tests/model.test.ts`, and its Markdown by `src/lib/prose.ts` and `tests/prose.test.ts`. Invalid
  data breaks the page, so run the tests after editing JSON or Markdown.

## Gotchas

- `astro check` needs TypeScript 6. The 7.x native compiler lacks the API it uses, so the
  devDependency is pinned to 6.
- `@playwright/test` is pinned to 1.63.0 (Chromium build 1243, Firefox build 1543); install its
  browsers with `pnpm exec playwright install chromium firefox`, and check a newer release's
  `browsers.json` before bumping the pin, which downloads about 170 MB of browsers. Reproduce a
  reported interaction bug in Playwright's Firefox as well as in Chromium; a native trackpad pinch,
  which Playwright cannot make, can be injected into a headless Firefox-based browser through
  Marionette (`WORK/river/zen-pinch/zen_pinch_map.py`).
- `astro preview` daemonises. Stop it with `pnpm exec astro preview stop`.
- `astro build` uses its own Vite cache (`node_modules/.vite-build`, set in `astro.config.mjs`),
  so a build beside a running dev server leaves the server's pre-bundled three.js alone. If
  the network view in `pnpm dev` fails with 504 “Outdated Optimize Dep”, restart the dev server.
- Astro's dev server and preview use port 4321.
- The site lives at the root of its host. Asset URLs in `.astro` files go through
  `import.meta.env.BASE_URL`, so a base path would need only `BASE` in `astro.config.mjs`.
- `public/_headers` sets Cloudflare's response headers (hashed `/_astro/` assets cached for a
  year), and `src/pages/404.astro` is the page for an unknown path: without a `404.html` Cloudflare
  Pages answers every unknown path with the home page.
- `end_year: null` means ongoing: `CONFIG.years.ongoing` stands in for its end, and the river
  draws to the year after it.
- A programme's end year follows the measured end of its generative phase (Wolfgang, 2026-10-20):
  `WORK/importance/composite/ends.py`, run inside `composite.py`, reads it from the programme's core
  top-decile rate alone (decline D, status, confidence, range, verdict under `derived.lifecycle.end`
  in `index.json`; `lifecycle.decline` is D). A work is top-decile when its citations reach the pipeline's
  own bar, the 90th percentile of its year and subfield over articles with a reference list, early years
  estimated from the field's bar (corrected for its lean before 1990), books on the articles' bar, a book chapter or conference paper against its own type's bar, a non-English
  work against its own language's bar, and a canon work counted in the canon alone (Wolfgang, 2026-10-22;
  `WORK/importance/top-decile/README.md`, `WORK/importance/bar-check/README.md`,
  `WORK/importance/languages/README.md`); the core share is each era's judged share, linear between the eras'
  midpoints and resampled from its Jeffreys posterior; the end rule's thin floor is 1.05 such works a year. After a re-measurement run `composite.py`, then
  `python3 -I WORK/importance/composite/ends.py` (it lists the end years that depart; `--write` sets
  them in place), `pnpm river-index` and `pnpm river-pin`. `tests/end-years.test.ts` reads the rule's choice
  from `ends.py --json` (the rule lives there alone) and requires every end to be it, or to carry an `end_note`; three do:
  Gaia Theory's and Complexity Economics', ongoing, and Second-order Cybernetics', 1985 (`docs/data-review.md`,
  section 1).
  An influence's year may not lie after its target's end, so a moved end can break the data.
- A programme's start and peak follow their measured ranges (Wolfgang, 2026-10-21):
  `WORK/importance/composite/dates.py`, run inside `composite.py`, leaves each canon work out in turn and
  redraws the end rule's samples (the yearly counts and each era's core share), and stores the emergence and peak with their ranges under
  `derived.lifecycle.dating` (`lifecycle.ranges` in `importance.json`, clipped to the start and to 2024,
  the rules reading them unclipped, with the end rule's range where it ends the record; the method page
  states the rules, and the panel gives only the record's years). A peak year
  stays in its range or takes its nearest year; a start, the founding work, stays while the emergence range
  begins within five years of it. After the composite, `python3 -I WORK/importance/composite/dates.py`
  lists departures (`--write` sets them); `tests/start-peak-years.test.ts` requires a `start_note` or
  `peak_note` on each departure and on no other (none now).
- A person's key status in the 51 measured paradigms follows the citation rule (Wolfgang, 2026-12-09):
  the key people are the affiliated people with the most citations in the paradigm's literature, as many as
  it has, in that order; `WORK/people/rulings.py --json` gives the rule. `key-rulings.*` record the cases as ruled
  against the flags before the rulings, so `rulings.py` is not run plainly again, since that would measure the
  rulings against the new flags. The ranks keep the old order of the people who were key before and stay key, with
  those made key after them in the rule's order. `WORK/people/apply-rulings.py` sets the flags, ranks and `key_note`s from `my-rulings.json` and is
  idempotent. `tests/key-status.test.ts` requires a `key_note` on each key person outside the rule's top k and each
  person inside it who is not key, and none elsewhere; there are 162 (66 named for a contribution, 12 kept by
  the notes' reasons, 4 by editorial judgement, 1 in a freed place, 76 kept out to hold the count, 3 as a
  precursor or critic; `docs/data-review.md`, section 6). The 15 unmeasured disciplines keep their judged keys
  (82) and carry none.
- The measured canon is its own list, `WORK/importance/biblio/canon_research/`: `site-works.json`, the
  site's papers and books of the day each canon was resolved, frozen, and the histories' sourced works in
  `group-*.json`. The works the site shows (`src/data/works.json`) are chosen for the reader and never
  enter the measurement, so adding or trimming one moves no index and no pin; `tests/canon.test.ts` runs the
  canon's inputs, `canon.py` and the composite under an audit hook and fails if `works.json` is opened.
  Adding a canon work is a re-measurement and a new pin (`WORK/importance/composite/README.md`, “The canon”).
- Retired code (an earlier bar timeline with its layout engine and judge, removed on 2026-10-19) and
  the commit hashes, branch and tag names the records cite belong to the project's private development
  history, which this repository does not carry.
- A person's biography is `src/data/people/<name>.md`: its header gives `name`, `more` (the page
  the panel's “More on …” link opens) and `sources` (the pages and notes it was written from, never
  shown), and its body is one paragraph of two or three sentences (at most 80 words, no em dash or
  promotional words; `tests/prose.test.ts`, which also requires one for everyone in three or more
  paradigms). The panel names a person without a link; with no
  biography, its “More on …” link opens their Wikipedia article.
- `src/data/wikipedia.json` maps every person and idea to its English Wikipedia article
  title, or null where no article covers it as the paradigm means it; the panel links them.
  `tests/model.test.ts` fails when a name has no entry. For new names, `pnpm -s wikipedia >
  candidates.json` lists exact-title and search candidates with their descriptions; review
  each against its paradigm (namesakes and generic articles are the traps) before adding it.
- `docs/data-review.md` records the sourced rationale for every bounded end year, the
  discipline/programme split and each relationship. Change the data and that file together.

## The page

- `src/layouts/Base.astro` holds the head, the colour-scheme switch, the masthead slot and
  the footer (the copyright, its name linking the author's site, and the method page link); the method page (framing, approach, what every
  map shows, the measurement, where measurement and judgement agree, the limits, then each map) is
  written in `src/data/method.md` and rendered by `src/lib/method.ts` into `src/pages/method.astro`, its text ending with “Last modified”, the
  day and short hash of the commit the site is built from, linked on GitHub (`builtCommit` in
  `src/lib/commit.ts`, which stops the build outside a git checkout); its
  header gives the title and description, each `##` heading a contents entry anchored by its text
  (“## The timeline” is `#the-timeline`), `{programmes}` and the other names in braces the figures
  `methodValues` computes from the data (an unknown name stops the build), an image on a line of its
  own, `![alt](timeline "Caption")`, a screenshot detail in both themes at half the WebP's pixel size, and
  a term over a `: definition` line a definition list; the tests that hold its figures to the data read
  its rendered text (`methodText`); and
  `src/pages/data/[file].json.ts` serves the data files, with the Markdown assembled into
  `descriptions.json` (a summary and a description by paradigm id) and into `people.json` (a `bio` and
  `more` beside the affiliations of each person who has one).
- `src/pages/index.astro` builds the data at build time (`buildViewData` in
  `src/lib/view/data.ts`) and embeds its paradigms and relationships (`splitViewData`); the works,
  people and Wikipedia titles are `/data/details.json`, which `later.ts` fetches once the first view
  is drawn (sooner for a person's link, the Lifecycles view and the network) and writes into the
  page's data in place, the panel and the river's work labels catching up on arrival (62 KiB
  gzipped embedded, 93 KiB later);
  `src/lib/view/` draws and drives them in the browser. `types.ts` declares the embedded
  data, its lookups (`ViewContext`), `Drawing` and the `ZoomControl` every view's zoom
  implements, `selection.ts` what can be selected and its hash tokens, `highlight.ts` turns
  selection, hover and filter state into opacities and classes, `interact.ts` wires the river's
  pointer, focus and keyboard events and holds the `MapHandlers` the network view reports through
  too (a press activates what it went down on, moving under 5 px, and no hover is previewed between its press and release; a press on a work never clears its
  band's selection; the river previews what the pointer is on only once the pointer rests (nothing marks it before,
  by Wolfgang's choice), 100 ms after it
  last moved 4 px, so a pass across bands redraws the river once, where it stops; a work's line, or a
  strand where it lies on one of its own bands, gives the point to the band, the background within 6 px
  above or below a band gives it to the nearest band, and a strand's hit area, its ribbon widened by 4 px
  either side beneath the bands (`.phit`), gives the background beside it to the strand), `details.ts` builds the
  reading panel (`words.ts` holds how an influence reads, `cite.ts` a work's citation), `filters.ts` and `hash.ts` do what their names say, `display.ts` wires the Show
  flyout and its Influences switch with one child switch per relationship type, `graph.ts` walks
  lineages with distances, `layout3d.ts` and `space.ts` lay out and draw the network view,
  `people3d.ts` draws people in the network view (behind a Show switch, off by default), `ties3d.ts`
  the ties of shared people there (likewise),
  `tip.ts` is the works' tooltip the river and the Lifecycles view share (the counter-river's wedges and the people's
  moves too, and the network's ties through `showTip`), `counter.ts` and `moves.ts` draw the counter-river and the people's moves into the river (`entries.ts`
  reads a person's entries for them and the panel), `river.ts` fetches and drives the
  river, `lifecycles.ts` fetches the four series it reads and draws and drives the Lifecycles view (its
  scales, sort keys, grouping, path data and the fitted panels' size are pure functions in `src/lib/lifecycles.ts`,
  tested in `tests/lifecycles.test.ts`), `registry.ts` lists the views in tab order, the river first (each
  one's hash name and aliases, tab label, announcement, Fit label, the element it draws into,
  its loading and failure note, its head strip, its `mount` and its empty panel), from which
  `index.astro` writes the tabs, tabpanels, notes and strips and the hash, the tabs and the
  panel read; the registry is metadata only, every `mount` importing its view's module on
  demand, so the build never evaluates view code (`tests/view/registry.test.ts`), `lazy.ts`
  makes a view the first time it is shown, by the URL or its tab, with one failure policy,
  `views.ts` is the tab switch, `theme.ts` the colour-scheme switch, and `page.ts` is the entry
  point that holds the state.
  `src/styles/main.css` sets tokens and page layout and imports the map, works, network, river,
  Lifecycles and reading-panel CSS in `src/styles/view/`. `map.css` holds the contract every SVG view
  shares with `interact.ts` (marks are `.pbar` and `.pconn` with a `data-id`; `.is-hidden` takes
  no pointer), so each view styles its marks from nothing.
- A new view touches: its entry in `registry.ts`; its module, exporting a `mount(env)` that
  returns a `Drawing` (`env.surface`, the `div` to draw into, `env.strip` when the entry declares a
  `strip`); its stylesheet in `src/styles/view/`, imported by `main.css`, for its surface and
  strip; in `index.astro`, its kind added to the `views` of each Show switch it shares (the
  `switches` list and `influenceViews`); and the per-view checks in `scripts/verify-views.mjs`
  and `scripts/screenshot.mjs`. A switch of its own adds a `DisplayState` field, its initial
  value and a `wireToggle` line in `page.ts`, and an entry in `switches`; a choice of readings
  under Show is a fieldset of radios (`.display-choice`) with `data-views`, wired in `page.ts`
  by `wireStoredRadios` (`display.ts`), which keeps it in local storage, as the Lifecycles
  view's scale is (`lifecycles-scale`). The tabs, tabpanels,
  loading note (`.view-note`, shown after 0.4 s), failure note and head strip come from the
  entry.
- Each Show switch, and each strip in the map head, names the views it belongs to in
  `data-views` (`"river lifecycles"`); a rule `index.astro` writes from the registry hides it in
  the others, and the Show button counts the switches off among the current view's (a group's
  own switch, `data-group`, counts through its members). A switch in `switches` naming no view,
  or a view the registry lacks, stops the build; markup naming an unknown view logs an error,
  and a switch with no `data-views` shows and counts in every view.
- The category bar and `.map-head` (the map tools and the views' head strips) are sticky; the
  river's strip (`.river-axis-strip`) carries its year axis, which the river repeats in a strip along its area's foot
  (`.river-axis-foot`, added by `river.ts` below the scrolling area). At 600 px and below the bar is one
  row that scrolls sideways (`.categories-row`, its ends faded) and the map tools take two rows,
  the search field's label left to screen readers (the end of `main.css`).
- An influence's width in every view follows one curve of its strength
  (`src/lib/influence-width.ts`: 0 at strength 3, 1 at 10, by the power 1.5): the network's
  `edgeWidth` and the river's strand share both scale by it.
  Strengths were judged on 2026-10-14 against citation reach renormalised on the background
  (`WORK/importance/strength/judgements/README.md`).
- SVG classes carry a `p` prefix (`pbar`, `pconn`, `paxis`); the names are the timeline's, kept
  as a contract: `.pbar` marks a paradigm (a river band and its labels and thread, a Lifecycles
  panel) and `.pconn` an influence (a river strand). The highlight holds a state per paradigm
  (`paradigms`) and per influence (`influences`), whatever the view draws. A hover with nothing
  selected sets everything outside the hovered group back to 0.7 (`HOVER_BACKDROP`). The river
  previews a hovered band, influence or person as the selection it would be (`Highlight.preview`,
  `riverHighlight`): the same fading by influence distance, nothing pressed, the hover's own network
  lit; a year pointed at or a work hovered sets everything outside its group back to 0.4. The band a
  selection or a hover centres on carries `is-centre` (`ParadigmState.centre`), which `river.css`
  draws opaque and more saturated. The river writes only the properties that changed. The highlight's opacities are never set in CSS: each view's `apply` writes them and the stylesheet
  reads them, `--o` per band through `applyMarks` (`highlight.ts`) and per panel through
  `applyPanels`, and per work's lines in `applyRiver` (`river.ts`); the river adds `--og` and
  its fades' `--fa`, `--fm` and `--fb`, and the network view sets its materials and labels.
- The river's lines and its axis strip mark the decades from `decadeTicks`
  (`src/lib/river/decades.ts`).
- Category colours live in `CONFIG.colors.categories` (light) and
  `CONFIG.colors.categoriesDark`, both validated with the dataviz palette checker on all
  pairs against their surface, since any band can sit beside any other. The dark palette is
  the light one lifted uniformly in OKLCH lightness by `liftPalette` in `src/lib/palette.ts`;
  `pnpm palette` prints it and `tests/palette.test.ts` fails if the pinned numbers drift
  from the rule. Changing a light colour means re-deriving the dark one and
  re-running the checker for both modes.
- Colour reaches the page as custom properties: neutral tokens in `main.css` under `:root`
  and `html[data-theme="dark"]` (repeated under a `prefers-color-scheme` media block for
  the case where no script set the attribute), and `--bg` plus `--cat-N` and `--cat-N-ink` per
  category emitted by `index.astro` from `CONFIG` for each theme. The river and Lifecycles SVGs and the panel reference those
  properties, so a theme change repaints them without JavaScript; the network view reads the
  numbers and recolours through `setTheme()`. The theme is resolved before first paint by
  an inline head script from `localStorage` (`theme`) or the system scheme; the switch in
  the masthead offers Auto, Light and Dark (`src/lib/view/theme.ts`).
- Every view implements `Drawing` (`types.ts`): `apply(highlight)`, and where it needs them
  `setDisplay` (the Show switches' `DisplayState`), `reveal` (bring a selection into sight),
  `setTheme` and `zoom` (what the zoom buttons drive; they hide in a view drawn without one).
  The river applies through
  `applyMarks` onto its bands and writes its strands' opacities itself; the network view writes material opacity,
  emissive and visibility. Every present drawing is applied, and given the display state, on
  every change, so a hidden view is current when shown.
- Every view's module is imported as a chunk when the view is first shown, by the URL or its
  tab; a link to another view never fetches the river. The home page names the river's chunk and
  its imports in `<link rel="modulepreload">` (the `preload-modules` integration in
  `astro.config.mjs`, which reads the chunk names from the client bundle and stops the build when
  it cannot find them), and an inline head script in `index.astro` preloads the stored reading's
  SVG in the stored heights when the hash opens the river (it repeats `riverFile`'s naming, which
  `pnpm verify` holds it to). A view that could not be made (`lazy.ts`) writes its note in its tabpanel: “could not
  be loaded” with a reload button, or the reason a `ViewFailure` gives (the network's missing
  WebGL). A chunk that cannot be fetched (`chunk`; a tab opened before a deploy asks for it
  under its old name) reloads the page once, guarded in `sessionStorage` and keeping the hash;
  after that the view is not tried again in the page, since Chromium keeps a failed dynamic
  import for the page's life and never asks the server again (measured on Chromium 153). A
  `ViewFailure` is final too; any other failure, such as the river's or the Lifecycles view's
  fetch, is tried again the next time the tab opens. `pnpm verify` asserts each of the three.
- The network view (`src/lib/view/space.ts`) is drawn in three dimensions.
  Its layout is computed at build time by `src/lib/view/layout3d.ts` with d3-force-3d
  (hand-written types in `src/types/`), seeded by `CONFIG.graph.seed`, rounded to a tenth of a
  unit and served with the people's as `/data/network.json` (`buildNetworkLayout`), which the
  view fetches beside its chunk, so the first load of the page carries none of it;
  `tests/view/layout3d.test.ts` pins determinism, the cube bounds, the rounding and core
  separation. The cube (`CONFIG.graph.bound`, 600) is wide enough that 4.6 % of the people (29 of 630) sit on
  its faces and no paradigm at its bound; `tests/view/layout3d.test.ts` fails past 5 % or with a paradigm
  on a face, when it is to grow. Programmes are spheres sized by peak significance. A discipline is a large
  balloon at 18 percent opacity around a small solid core (`disciplineCoreRadius`, a
  little wider than its influences), which its influences leave from; the layout keeps
  `disciplineCollideRadius` clear around the centre. Links from a discipline are short
  (`disciplineLinkDistance`) and the repulsion settles the programmes it fed just outside
  its surface. The balloon is drawn last, writes no depth, is picked only where nothing
  solid is under the pointer, and does not occlude labels. A label hides behind a solid sphere,
  and on each render gives way on screen: in order of rank (the selection's and the hover's, then
  those lit, then programmes before disciplines, by size) each keeps its place below its sphere,
  moves above it, or hides where both meet a label placed before it (44 of 50 show at 1280 × 800);
  while the view moves a label keeps its place with 3 px of overlap and changes only after wanting
  the change three frames running, settling when the orbit ends, and fades out over 0.15 s, so an
  orbit makes no label flicker (verify counts reversals within six frames);
  people's names, ranked below the paradigms', keep their place or hide.
  Under the Show switch Shared people (off at first) `ties3d.ts` draws one tie per pair of paradigms
  someone is affiliated with, dated or not (`sharedTies` in `src/lib/people.ts`): dashes 8 units long
  and 6 apart from core to core in `--fg-2`, unlit, its radius half of `tieWidth` (a quarter of a
  strength-6 influence's width for one person, that width for the most shared tie shown), and a short,
  wide cone at the later paradigm where everyone on the pair has both entries dated and moved that way, three
  years or more apart. A tie shows with both its
  ends (a hidden category, or a discipline with the disciplines off, hides it), refits no frame, and
  fades as an influence does: whole with an end selected or hovered, or both ends lit, and otherwise
  as faint as its fainter sphere (`opacityOf`), times an unconnected influence's opacity while
  something is selected. Each tie is one mesh
  of dashes (and one cone), made the first time the switch is on, with an invisible tube of radius 3 the
  pointer finds, gaps included, while the tie is drawn whole (a faded tie takes no pointer) and no sphere,
  core, influence or person is under it (before the balloons); a tie under the
  pointer lists its people in the shared tooltip, which goes when the tie does, and previews nothing,
  and a press on it does nothing. The panel's key draws a tie with its head. A line between two cores
  is placed by `coreToCore` (`core3d.ts`), for influences and ties alike.
  The scene renders on demand only, never in a loop. The
  camera aims at the centre of the nodes shown (the programmes, and the disciplines and the people
  while their switches are on) from the nearest distance at which each lies inside the frame with
  `cameraMargin` to spare for the labels; a change of those switches refits it, moving the camera
  unless the reader has moved it since, and Fit returns to it. Hover and
  activation are raycasts reported through the same `MapHandlers` as the river; a press
  that travels over 4 px is an orbit. The dolly runs from a tenth of the programmes' frame to twice
  the whole layout's (`dollyRange`); a pinch never reaches the page (ctrl+wheel is cancelled on the
  container even mid-orbit, and Safari's gesture events dolly by their scale). A selection's direct
  neighbours stand at 0.86 here (`NEIGHBOUR_OPACITY`), where the other views draw them at 0.68. The container is `#space` and carries
  `data-ready="true"` after the first frame and `data-paradigms-shown`, `data-edges-shown`,
  `data-people-shown`, `data-ties-shown`, `data-ties-directed` and `data-ties-faded`, the counts of
  drawn paradigms, influences, people, ties, ties with a head and ties below full strength, after
  each apply. No element id may equal a hash token.
- The river (`src/lib/river/`) is drawn at build time: `renderRiver` turns the pin
  (`src/lib/river/pinned.json`) and the measured indices (`src/data/importance.json`) into
  geometry, `riverSvg` writes it with colours only as `var(--cat-N)` and `var(--bg)` (so a theme
  change repaints it; a gradient's stops of its own category carry only their share, `--m`, of
  the gradient's `--c`, which `river.css` mixes, so the page needs that stylesheet), and
  `src/pages/timeline/[lens].svg.ts` (at `/timeline/`) serves the two readings, shape and shade
  (`shade`, the default) and core and halo (`halo`), each with its band heights Readable (`total`,
  the default: `shade`, `halo`) or True to scale (`scale`: `shade-scale`, `halo-scale`; `RIVER_FILES`
  in `lens.ts`, which also holds the Show choice's legend and labels, `HEIGHTS_LEGEND` and
  `HEIGHTS_LABELS`, the page's and the method page's one source for their words, and
  reads an older page's stored `curve`, `fill` or `measured` as `total`, `HEIGHTS_RENAMED`), cached
  under `node_modules/.cache/complexity-paradigms`. Each of the four files has two budgets: under
  100 KiB gzipped (`tests/river/svg.test.ts`; Cloudflare Pages serves it gzipped or in Brotli; 80.5
  and 75.1 KiB Readable, 81.0 and 76.7 to scale, each with the year axis's `data-near`, 4.3 KB raw;
  its outlines and names' paths simplified to 0.5 and 0.25 px, `riverSvg`; each to stay at 90 KiB or
  less, which leaves room for a few more programmes) and drawn within 1.5 s of its arrival at a 4×
  CPU throttle (`pnpm verify`; about 0.9 s now). Both heights stack the bands
  (`src/lib/river/stack.ts`, no solve) in the pinned order at every year. `scale` makes each band as
  thick as its uptake, on one factor that gives the bands the area of the eased bands (the S-curve
  with the afterlife, `heights.band`), centred on the pinned middle line (below); its outline is the
  bands' measured total.
  `total` draws its bands in the outline True to scale draws (the outermost bands' edges, each band at
  its own thickness, at every year), filled with the bands' eased heights (`heights.eased`, through
  the kernel) on a factor smooth in time and corrected each pass by the smoothed shortfall, a capped
  Newton step (`GAIN`), over a fixed 16 stackings, the last measured and not corrected: the shortfall
  (the largest smoothed log ratio of the outlines' heights) falls at every stacking, 0.47 to 0.060, and
  the drawn outlines end within 1.14 px of each other at every whole year (1.22 after 24, 1.28 after
  48: what is left is what a factor smooth over the kernel's years cannot follow;
  `tests/river/stack.test.ts` allows 1.2 and holds the fall, `Stack.settle`), and in each
  year every band clear of the floor stands to its eased height by one factor within about 1 % (1.37
  in 1970, 0.85 in 2010: the true total is wider than the eased bands before 2000 and narrower after).
  Each band is frozen with the factor it was stacked on, so the band a stack draws is the band it
  stacked. The stacks are made once per mode and data whatever the reading (`stackRiver`'s key), so a
  cold build stacks each once: the first Readable file takes about 9 s, which includes stacking to
  scale, and every other file about 4.5. Every input is smooth before it is stacked, so the edges and
  centrelines summed from it are smooth by construction: uptake and the outline are read through a
  Gaussian kernel of 2.5 years, the floor is met by a smooth maximum, each lane's slot is raised to a
  smooth cover at or above it, and each lane carries half the least gap (`RIVER.gap`) either side on
  a ramp over the eight years before it first appears and after it last does, its slot with it, so a
  lane entering or leaving moves the others over those years and two neighbours stay a gap apart
  whatever lane comes between; up to 12 px of room, spread by the kernel, goes where a gap between
  years would still come out short, and after `total`'s passes the stack takes room alone until none
  does, so every gap drawn keeps the 4 px. On the drawn edges (second differences every half year from
  five years past emergence to the end), the largest is 1.00 px Readable and 1.15 to scale, the median
  0.47 and 0.48, and the centrelines turn back by 0.5 px or more 85 and 86 times;
  `tests/river/stack.test.ts` holds both readings of each file to fixed bounds a little above these
  (1.05 and 1.25 px, 0.52 and 0.55 px, 90 and 95 reversals). A band's thickness is taken vertically,
  as a streamgraph's (`verticalOutlineOf`), so a name is fitted on its thickness across the band (the
  vertical one times the cosine of the line's slope, 0.5 px to spare, and a bow of up to 1.4 em;
  `labels.ts`), and the centrelines follow from the stack, so the strands' paths and widths, the weak
  lines, the works and the names follow the stack. In both heights the floor (kept to the band's last
  year, after the end too, so every name fits), the thread, the opening and the taper are the same
  (`bandOn`). Every search the stack makes is bounded and throws when its target is out of reach, a
  year whose floors and gaps alone overfill its outline throws naming it (`yearFactor`), a to-scale
  canvas over three times the river's throws, and the closing's grid (`closedShape`, 32 bytes a cell;
  the largest drawn is about 0.26 M cells) throws past 4 M cells, so a runaway shape fails at once (an
  unbounded box filled 4 GB in 6 s; a dev server's runaway took the desktop session down twice).
  `tests/river/render.test.ts` and `works.test.ts` run over all four files; shape and shade shades a
  band by generativity over its own peak, and core and halo draws the band as a pale halo with a solid
  core whose share of its height is min(1, (T/U) / 0.25) (`RIVER.core`, linear so the programmes'
  differences show in full; Wolfgang, 2026-10-22), T/U the core top-decile over all matched works per
  million of the home fields (`coreShare`: none where both are 0, the whole band where only T counts).
  The pin (`pinned.json`) holds what the drawing reads and nothing else: the band order `perm`, from
  which each year's order follows (the bands present that year, in that order, each present from its
  thread or first eased year to its last, `lanesOf` in `stack.ts`), and which the audit walks; the
  strands' `splits`; the scale `k`, px a unit; and the `middle` line, px a year, the stack to scale is
  centred on. The order, the strands' structure (which influences are strands, their order and
  splits) and the scale read the eased band (`heights.band`), afterlife included, which the pin check
  covers; `scale`'s area is the eased bands' (`heights.band` summed); the strands' widths and the gap
  audit read the band drawn. The audit counts a gap only where both bands
  are drawn (a body ends at its last centre while its height tapers on). `src/lib/view/river.ts` fetches the reading the
  first time the River tab opens (the choices are kept in `localStorage`, `river-lens` and `river-heights`, stored once a chosen
  drawing is in; the readings, the heights and the keys are in `src/lib/river/lens.ts`, and a switch
  of either keeps the selection, the zoom and the scroll), inserts it into `#river-area`, whose full size is
  2340 × 1361 (the river's own extent over all its years and `RIVER.frameMargin`, 24 px, above and
  below it, `stack.ts`; the page's `--river-height` caps the area at it), scrolling both ways (ctrl+wheel, which a trackpad pinch sends in Chromium and Firefox, Safari's gesture events, and a two-finger
  pinch zoom about the pointer, up to eight times full size), and opens it, on its first `reveal`, as wide as the area and centred vertically (Fit returns there, and keeps it as the area resizes); the zoom goes down to the whole river in the area (the smaller of its width's and its height's ratio, the height less the SVG's margins), which keeps to the area's right edge (`margin-left: auto` in river.css; the axes follow it);
  at full size with the selection's band start or strand in view when the URL names one; and on a
  screen 600 px wide or less (`NARROW`, `src/lib/view/display.ts`) at full size scrolled to its latest years. A scroll the
  code makes goes through the zoom's `scrollTo`, which keeps the position the area restores when
  its tab opens again; draws its year axis in the sticky
  map head (`.river-axis-strip`) and along the area's foot (`.river-axis-foot`), both moved with the
  area's horizontal scroll; pointing at either axis reads the nearest year, which a rule marks
  across the river (`.pyear-rule`) and both axes, and, with nothing selected or hovered, lights the
  programmes at 60 % or more of their own peak generativity then (`nearPeakYears` in
  `src/lib/generative.ts`, from the composite's `gen_rel` at build time, carried by the SVG as
  `data-near`, about 4 KB before compression; `tests/generative.test.ts`) as a hovered group, every
  other band stepping back even in a year that lights none, and the panel lists them strongest
  first; a selection keeps its bands and panel under the rule, leaving the axis
  clears the year after 100 ms, a touch moving over it reads nothing, and a press or a tap keeps it
  until pressed again, the panel's “Clear <year>” or Escape; on the axis the year's label leaves out
  the decade labels within 28 px (`AXIS_CLEARANCE`). A year reaches the page as a `YearReport`
  (`interact.ts`: keep it or toggle it, shown under a pointer or only as kept). The head axis is a slider named “Year”, its instructions in `aria-describedby`,
  its range the measured years and its value and text (“1960, 7 programmes near their peak”) the
  year shown however it came; the arrow keys step and keep a year (Shift ten) from the year shown,
  Home and End the measured ends, and Escape lets go; and it applies the
  highlight to every `.pbar` and `.pconn` element with an id (a band's thread and labels and a
  strand's copies beneath and over other bands carry it too); the strands it lights move into the
  SVG's `plift` group, over the bands and cores and under every label (a point on a lifted strand
  that lies on one of its own bands is that band's, for hover and press, at rest too, `interact.ts`), in the colours they have at rest (which their
  bands have where they join them), and back when no longer lit. In shape and shade
  a strand crossing another band is drawn over it or beneath it, decided once per crossing, so it
  never threads through a band (`src/lib/river/layering.ts`): over when the strand is more intense
  than the band (OKLab distance from the light surface, by `OVER_MARGIN`) over more than half the
  area where they overlap. A band's body is its outline and the stubs of its strands, closed round
  their junctions in windows (`render.ts`); a strand whose centre, outside its own band and short of
  clear of it, comes within its half-width, its fillet radius and the least gap of another band (at
  its source, or likewise at its target) has no stub at that end (57 of the 80 strands in shape and
  shade, at one end or both; 9 of the 10 evolutions keep theirs at the source), its ribbon cut along the body's edge from where its
  outer edge leaves it (to where its far edge enters it), its colour following the body's shade to
  where the stub would have ended, so no body fills part of the gap beside another band and ends in
  it with a step. A copy of the strand (`pover`) over the bodies is masked by the whole of
  each band it crosses over (outline `river-ob-N` and windows `river-ow-N`) and hidden while the
  strand is lit; crossing strands are drawn weakest first; the labels lie in groups of their own
  (`plabels`) over the copies, opaque, their ink blended into the surface by the band's `--o`
  (river.css), so a faded label reads as it did inside its faded band. An ancestral thread eases on
  a smoothstep in intensity into its band's colour at its start and ends where the body takes it
  over (a founded band's body holds it from where its founders' stubs begin, each once past every
  band it crosses on its way in, closed with the founders' radius, so the front never fills the
  gutter round a crossing), so it never shows
  through the body; with the halo a threaded band's core fades in over two years. Works and events are marks inside their band at their year (`src/lib/river/works.ts`): on the
  centreline with the halo, off it towards the programmes they also shaped in shape and shade,
  clear of every label and of each other (on the band's edge, a mark's width along it, or just
  outside it where a label fills a thin band). A selection shows the labels of its bands' works (a band's, an
  influence's two, a person's), each right or left of its mark, at its height or up to three lines
  off, clear of every band's name, every mark and event line and every other work label, on any
  band; the few with no clear place (12 and 17 of 186 in shape and shade, Readable and to scale, 14 and 16 with the halo; `tests/river/works.test.ts` allows 16 %) show on hover alone. The SVG carries only where each label goes (`data-l`); the page writes the label from the
  works (`/data/details.json`) when it is first shown. The Show switch “Works and events” covers the
  river too. Influences drawn as no strand (below strength 6, with no room to leave their source,
  or between neighbours too close for them to cross the gap, never clear of either) are thin lines
  in the strands' colours (`pweak`), shown only while lit, from their source's border to their
  target's, each end on the side facing the other band (read where the line arrives) and leaving
  along that band's edge, so no line runs more than half a pixel inside a band
  (`tests/river/works.test.ts`); each is drawn through a fade mask like a strand's, at its bands'
  opacity where it leaves and enters them. With the halo the
  strands run over the halos and under the cores and labels, drawn solid in the colours they show
  over the surface. Every strand is drawn through a fade mask
  (`river-f-N`) that eases from its bands' opacity at its ends to its own in between, so a strand
  the highlight fades leaves a lit band without dropping off at its edge. Every id in the river
  SVG starts with `river-`, so no element of another view can answer the river's `url(#…)`
  references. `node scripts/river-gaps.mjs [url]`, against
  a running preview, compares screenshots with and without each strand at rest and with every
  band selected, in both readings (about half an hour), and exits 1 where a strand vanishes in
  the open or drops off next to a base; a strand beneath a band at least as intense is faint by design. The pin is tied to what it was made
  from (`solveInputs` and `checkPinned` in `src/lib/river/pinned.ts`): a programme added,
  removed or redated, any dated influence between programmes added, removed or changed in its
  strength, type or year (the weak ones too, which the lane order reads for kin, links and regions),
  or changed measured indices (any part of `importance.json` but `U` and `T`, the works per million, which only the Lifecycles view reads), or a change to the eased bands' heights (the digest holds them at every year and half year, so an edit to `heights.ts` or a RIVER setting it reads that moves a band counts, and one that moves none does not), or a change to a setting the scale's and the middle line's rules read (`RIVER` and the stack's `STACK`, both in the digest; a change to their code the pin's exact tests catch) stop the build with a message naming `pnpm river-pin`; a peak, a
  significance or an undated influence does not, so strength re-judgements are batched before a
  new pin. `pnpm river-pin` (`pinRiver` in `scripts/river/solve.ts`) takes about 50 seconds. It settles the
  band order first (`planRiver` in `scripts/river/solve.ts`): the pinned one while the programmes
  are the same (`keptOrder`), a given one with `--perm=file`, or, when a programme is added or
  removed or with `--reorder`, the lane search's, started from a braid (an order per decade)
  seeded by the pinned band order with each new programme after its strongest partner, several
  on one partner strongest link first, then by id (`seedOrder` in `scripts/river/order.ts`), so a fresh order is searched from near the pinned
  one. The braid that times the strands' splits is then annealed from the order drawn, a founder's
  first flight growing with its distance from its target in it. The scale is set so the river to
  scale's tallest year, its bands as drawn, fills `RIVER.fill` (0.8095) of the fixed frame `RIVER.height` less its margins and 20 px (1590 px), in which the middle line is read too (`fitScale`, a
  bounded secant over stackings from a fixed start), and the middle line is that of the eased bands
  laid out in the band order on a weighted-wiggle baseline (`middleLine` in `stack.ts`; Wolfgang,
  2026-11-02); `tests/river/pinned.test.ts` requires the pin to hold exactly what the two rules give.
  So a new pin of unchanged data reproduces the pin byte for byte, and a `--perm` pin depends on the data and that
  order alone (`tests/river/solve-plan.test.ts`, on short anneals). `--out=file` writes the pin
  elsewhere than the page's, and `renderRiver(lens, model, { pinned })` draws such a pin (`heights`
  in the same options chooses its heights). The pinned order is the lane search's with the earliness weight (`SOLVE.early`; Wolfgang,
  2026-11-01; lane cost 12 500, `WORK/river/early-sources/` compares it with the order before). An
  influence of strength 6 and up with no room for a strand is a thin line: Chaos Theory's founder 235
  into Dynamical Disease & Physiological Complexity, two years after its own start, in both heights,
  and the neighbours packed closest, Chaos Theory → Complexity Science (5) and Resilience Thinking →
  Planetary Boundaries & Tipping Points (106) in Readable, Commons & Polycentric Governance
  → Resilience Thinking (151) to scale (`tests/river/render.test.ts` names them).
  Strands leaving one source towards the same side nest (`reflight`): one that crosses more trunks
  leaves before one that crosses fewer whose flight it overlaps. A band is at
  least `floor` units thick (1.6) from emergence to its end; with 50 bands the scale is about 6.7 px a
  unit, so the floor clears the smallest label (9.5 px), which the audit checks.
  A fresh order comes from the lane search in `scripts/river/lanes.ts`, which anneals one order
  for all time on the lane objective (strands, hubs, regions, kin, and Evolution pairs at 30 per
  point per band between; a strand's charge per band between its ends is its strength times its
  earliness, 3 at its target's start and for every founder, falling to 1 ten years after the start,
  `SOLVE.early`, which the pinned order predates). A fifth of its steps move a block: a run of up to six bands past the
  run after it, or a fragment of bands linked by strands or Evolution next to a partner. The
  Evolution charge rises from 0.02 of its weight to all of it over the first 60 % of each run.
  It keeps the best of four seeds and is deterministic (`LANE_SEARCH` in
  `scripts/river/solve.ts`). Without the block moves and the ramp, an Evolution-linked block stays
  wherever it starts. `pnpm river-lanes` scores an order on that objective and runs the search
  alone, caching the braid's start by the pin's inputs, the pinned order and the earliness weight (`lanesKey`). On the 40 programmes of 2026-10-18 its best seed reached 7852–7889 from each of three starts (single
  seeds 7852–8350), against 9252 for the hand-moved order it replaced and 8230–9084 for the
  one-band search. `WORK/river/early-sources/index.html` draws the order before the earliness weight beside
  the pinned one. `tests/river/` pins the audit (no gap below 4 px, every band
  labelled) as a snapshot; a layout change is looked at in the browser, then accepted with
  `vitest -u`. The design record is in `WORK/river/`. `pnpm river-index` derives
  `importance.json` through the schema in `src/lib/river/importance.ts` (every series one value
  per year), and `tests/river/importance.test.ts` requires the committed file to equal that
  derivation. The indices depend on a programme's start year alone among its fields, and record it
  as `lifecycle.seed`; a start year edited since the measurement stops the build, naming
  `WORK/importance/composite/composite.py` and `pnpm river-index`, then `pnpm river-pin`. The
  ranges read the end year too, outside the pin: an end range only where the end rule ends the record
  (`ends.choose`), which `tests/end-years.test.ts` checks against the committed file.
  `composite.py` corrects the abstract drift by each programme's own abstract coverage, scaling only
  its matches outside titles (`WORK/importance/drift/own-coverage.md`), and reads its seven common
  scales from `WORK/importance/composite/scale.json`, pinned on the 50 programmes of 2026-10-22 with top-decile
  work counted on the pipeline's own bar (Wolfgang), so adding or removing a programme moves no other programme's dates; every run compares the live means
  with the pin and warns past 10 %, where `tests/composite-scale.test.ts` fails too. A re-pin
  (`composite.py --pin`) is a decision: re-read every programme's dates with it
  (`docs/data-review.md`, section 1).
- The disciplines' counter-river (design: `docs/superpowers/specs/2026-11-06-discipline-counter-river-design.md`;
  prototype and its audit: `WORK/river/counter-river/`). The build writes each drawing's field
  (`src/lib/river/field.ts`: every band's centre and half per 3-px column, its thread before its body, the halo's
  core; about 9 KiB gzipped) to `/timeline/field/<file>.json`, cached beside the SVG. The river fetches it the first
  time a counter-river is needed, `counterRiver` (`src/lib/river/counter.ts`, pure) computes the selection's tubes
  and `src/lib/view/counter.ts` draws them into the SVG as `.pcounter`, under the lifted strands, the people's moves and
  the labels. It
  shows for a selected discipline (its influences into shown programmes), a selected influence from a discipline,
  and a selected programme while the river-only Show switch Discipline influences is on (off at first, untouched by
  a discipline link, `data-adds`, so the Show button does not count it as hidden); never at rest or on a hover. While
  it shows, the bands it lights (every programme fed, a skipped entry's too, the selection, and a programme's
  direct neighbours) stand at 1 and the rest at 0.1, written through the highlight (`painted` in `river.ts`, so the
  strands' ends follow); the lit ones are cut out of it (their cores with the halo), and a discipline opens the
  river fitted. A wedge holding the keyboard's focus keeps it across a redraw. Each
  wedge is a `.pwedge` with its relationship's id, so `interact.ts` treats it, and its year, as the influence; a
  hovered or focused wedge glows (filters `river-counter-glow-dark` and `-light`) and `wireTip` shows the
  influence. `tests/river/counter.test.ts` runs the checks of `tests/river/counter-audit.ts` on all 52 selections
  in the four drawings, the residues local to an entry listed by name (`ALLOWED`).
- People's moves on the river (design: `docs/superpowers/specs/2026-11-11-people-layer-design.md`, “River”;
  `src/lib/view/moves.ts`, the geometry in `src/lib/river/moves.ts`). A selected person shows their path: a ring on
  each programme they entered, on its band's centreline at the entry year (the band's nearest column where the year
  is off it), and a line between consecutive entries whatever their gap, an entry on a discipline skipped; the
  person's highlight is kept as it is. A selected programme, while the river-only Show switch People's moves is on
  (off at first, `data-adds`), shows the directed moves into and out of it (`arrivalsOf`,
  `departuresOf`) with a programme at the far end, each a line from the person's ring on
  the other programme to theirs on this one; the far ends stand at 1 and every other band keeps the selection's
  fading, through `painted`; with the counter-river showing too, the union of both sets stands at 1 and the rest at
  0.1, as the counter-river's lit bands do. A person hovered on the river,
  by a move's line or ring, or by their name in a selection's panel while the river is shown, has their whole path
  drawn over whatever the selection shows, `is-hot`, until the pointer leaves. Never at rest. They are drawn in the
  browser on the counter-river's field (fetched once per drawing, `fieldOf` in `river.ts`) as `.pmoves`, over the
  counter-river and the lifted strands and under the labels and the works: the selection's moves and the hovered
  path in a group each (`.pmoves-base`, `.pmoves-hover`), each redrawn only when it changes, so the mark under the
  pointer stays; lines `.pmove` (a transparent 8-px `.pmove-hit` beside each for the pointer) and dots
  `.pmove-dot`, a ring the band shows through (r 3.5, unfilled, taking the pointer inside), each with `data-person`,
  in ink (stroked `--fg-2`, a hovered person's `--fg`),
  no category colour and no arrowhead; a move with an end in a hidden category is not drawn, one the search fades
  is `is-hidden` and takes no pointer. `interact.ts` reports a hover or press on one as its person (a press never
  clears that person), and `wireTip` shows the person and “A 1990 → B 1995” on a line, “A since 1990” on a dot.
  `#river-area[data-moves]` is the number of lines drawn, `pending` while the field loads.
- The Lifecycles view (`src/lib/view/lifecycles.ts`, a chunk) reads `/data/lifecycles.json`
  (`lifecyclesFile` in `src/lib/lifecycles.ts`: I, G, U and T at eight significant figures, at
  which every readout and sort key equals the full values', served on one line by
  `src/pages/data/[file].json.ts`), which the page fetches with the view's chunk in an idle moment
  once its first view is drawn and the details are in (`warmLifecycles` in `page.ts`, the shared
  promise in `prefetch.ts`, which the river's year axes read too; the head script preloads it on a
  link that opens the view), and draws
  without waiting for the details, marking a selected panel's works when they arrive; it draws
  into `#lifecycles-area` a panel per programme with measured indices, by category in one column
  each and by first year unless the selects in the map tools say otherwise (`lifecycles-group`,
  `lifecycles-fit` and `lifecycles-sort` in local storage; the first of `GROUPS`, `FITS` and `SORTS`
  in `src/lib/lifecycles.ts` is the default, but `lines` on a screen 600 px wide or less, `NARROW` in
  `src/lib/view/display.ts`); the disciplines have none and are not drawn. Grouped,
  the “Fit into” select (`lifecycles-fit`: `columns`, the default, `lines`, a wrapped grid, or `rows`; disabled
  ungrouped; an older page's `lifecycles-rows` set to true reads as `rows` once and is removed)
  sets each group in one row, or one column, of panels of one width: the fullest shown row, or
  the shown columns side by side, filling the area (`rowSize` and `columnSize`: 80 to 300 px,
  scrolling sideways together below the minimum); in columns by category the headings are hidden
  in CSS (the category bar names the columns), staying the groups' labels. A selected or hovered person's entry in each of their programmes is an 8 px tick rising from that
  panel's baseline (`.lc-entry`, `data-year`, in the foreground ink, round cap; a person's name in a selected programme's reading panel hovers them; a year before the first drawn year sits at the first), and only
  their panels are drawn again when the person changes. A selected programme's
  panel keeps its place and size in every fit, outlined as on hover (`.is-selected`,
  `aria-pressed`), and marks its works in the row below its baseline in place of the year labels;
  a click in the area on no panel clears the selection. The lines are 1.5 px in a wrapped panel
  and 1.25 px in a fitted one.
  The scale under Show (`lifecycles-scale`: `peak`, the default, or `works`; any other stored
  value, an older page's `absolute` or `field`, reads as the default) draws uptake and
  generativity (I and G), each relative to its own maximum, or, as “Works per million in its
  fields”, all matched works (U, solid) and core top-decile works (T, dashed) per million works of
  the programme's home fields, on one square-root axis per panel (`worksHeight`) topped by the
  larger of U's and T's maxima up to `last` (`worksTop`), whose value the plot prints, with a dotted tick at a quarter
  of the height labelled with its value, a sixteenth of the top (`worksAt`); relative to peak
  stays linear. Each line is one path at full opacity over its whole span. The readout gives percentages,
  or “works” and “core top works” as counts (`worksText`: whole numbers from 10, one decimal from 1,
  two significant figures below), before the first year too. I and G are each over their own mean and have no common unit, so no view draws
  them on one axis. Each plot is an SVG drawn in pixels at its own size
  and redrawn by a `ResizeObserver`, so a fitted panel's strokes and text never stretch. Uptake is solid in `--cat-N`, generativity dashed in `--cat-N-ink`,
  the category's second ink (`categoryTokens` in `src/lib/palette.ts`): the fill darkened (each
  channel at 0.7) in the light theme, and in the dark one, where that darkened fill
  sinks into the surface (1.9–3.1:1), the fill lifted by `INK_LIFT` in OKLCH lightness, hue kept. Panels take no background of their own
  (hover and selection only outline them), so both lines sit on the surface or the peak band, which
  steps away from the lines; `pnpm verify` requires 3:1 for both on every ground. A search fades a
  panel through the `--o` that `applyPanels` in `highlight.ts` writes. The view needs two things the highlight carries for it: the selection itself
  (`Highlight.selected`; a selected person's or influence's paradigms are `focus` too, and select
  no panel) and `ParadigmState.off`, a hidden category, which hides a panel, beside `hidden`, which
  the search sets too and which only fades it. Every id in the view starts with `lifecycles-`.
  The design record is in `WORK/small-multiples/`.
- three is pinned to 0.186.0: pnpm's minimum release age refuses a release published in
  the last days, which 0.186.1 was when this was added.
- A paradigm's summary and description are `src/data/paradigms/<name>.md`: a YAML header with `id`,
  `summary` and, where a text may call it by another name, `aliases` (`[autopoiesis, enactivism]`) between `---` lines, then the description, a blank line starting a new paragraph
  in the panel and the lines within one joined. A file is named after its record's name as a link
  token (`slugOf` in `model.ts`, “Chaos Theory” → `chaos-theory.md`), so renaming a paradigm or
  person renames its file. `src/lib/prose.ts` reads both folders through Vite (the build, the
  tests and `pnpm dev`, which reloads on an edit; never the tsx scripts) and stops the build on a
  misnamed file, a header that does not parse or names no record, or a biography of more than one
  paragraph. The descriptions are drafted content; `src/data/CONTENT-DRAFT.md` lists the claims
  still to check at the source. The loader sets the text as it reads it (`typeset`, with the
  smartypants package): straight quotes and apostrophes curly, ` - ` and `--` an en dash, `...` an
  ellipsis, so the files may be typed with a plain keyboard (a quoted bare year, '1984', and ’tis
  still want typing curly). `tests/prose.test.ts` requires a summary and a description for every
  paradigm, and in both folders no em dash, no backslash and none of the common Markdown marks but
  `*emphasis*` (headings, quotes, lists, rules, links, code, `_emphasis_`). A ` #` in a header
  starts a YAML comment, so the loader refuses one; a summary holding ` #` or `: ` goes in double
  quotes.
- A description follows the shape every one has: one paragraph of 70 to 170 words (median 120,
  `tests/prose.test.ts` fails past 170) in three to six sentences (most four or five; one has
  eight), each under about 60 words: the founding works, each with its year in parentheses and its
  author's full name at first mention, then the turns, the spread into other fields and the
  successors, each thread in the order of its events. It says what people did and wrote and
  evaluates nothing; an argument is put in a clause, never staged as a question and its answer.
  The summary is one phrase ending in a full stop, mostly a noun phrase (“Grids of cells updating
  by local rules, …”) and sometimes a “How …” clause, of 10 to 20 words (8 to 27 now). A source
  behind a new claim goes under the paradigm's entry in `docs/data-review.md`.
- In descriptions, relationship `year_note`s and the notes of people and works, a book's title
  is wrapped in asterisks (`*Cybernetics*`), which the panel sets in italics (`prose()` in
  `details.ts`; a work's note is a native tooltip, which drops the marks); a paper's title goes
  in curly quotes, which the JSON notes need typed and the Markdown gets from `typeset`.
  `tests/model.test.ts` fails on a malformed mark, and on an author written as "et al." (list
  every author; the citation shortens long lists).
- The descriptions, the biographies and the notes on affiliations and influences link the people and
  paradigms they name, found at build time by `src/lib/autolink.ts` (applied in `buildViewData`): a
  person by their full name as `people.json` spells it, or, in a text about one of their paradigms, by
  that name without its middle and leading initials (“Herbert Simon”, “Doyne Farmer”; a short form two
  people share links neither); a paradigm by its name or an alias in any case; a straight and a curly
  apostrophe alike; the longest name first and only its first mention in a text, never the text's own
  subject, and nothing inside a title (`*…*`), any curly quotation (“…”) or a proper name (“Dynamical
  Systems Collective”, “Beijer Institute of Ecological Economics”, a journal before its volume).
  `[[Target]]` or `[[Target|shown text]]` forces a link (a forced link after an automatic one to the
  same target makes two) and `[[!text]]` stops that one mention; a target naming nothing, a mark inside
  a title and a mark's text in italics stop the build. The page's data (embedded, and
  `/data/details.json`) carry each link as `[[p12|text]]` or `[[q-slug|text]]`, which `prose()` in
  `details.ts` draws as an `a.link` to that hash, selected in place by `wireDetailButtons` unless a
  modifier opens it elsewhere (a person's is plain text until the people arrive); the reuse files under
  `/data/` serve the text without marks (`plainOf`). `tests/__snapshots__/autolinks.txt` lists every
  link with the words before it (653 now): review its diff after editing prose, stop a wrong link with
  `[[!…]]`, and accept with `vitest -u`.

## Conventions

- British English in prose and comments. Identifiers keep the API vocabulary they mirror
  (`color`).
- Comments state what the code does now, one line where possible; no JSDoc parameter
  lists, no history.
- New prose (a description, a biography, a note) takes the measured shape of its siblings:
  count their words, sentences and paragraphs and read three of them before writing, and match
  their register.
- Documentation and records (`docs/`, `WORK/`, data notes) keep historical detail only where it is
  essential: the evidence a current value rests on, or a dead end worth a warning. How a value
  used to be, earlier dates, superseded rounds and who changed what when go; git keeps them.
- Commits: `area: imperative summary`, staged by path. Pushing to `main` deploys.
- Claude may merge into `main` and push it, given Wolfgang's explicit consent to that deploy:
  a push to `main` publishes the site, so each one needs his yes. Other branches push freely.
