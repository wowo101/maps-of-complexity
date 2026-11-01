# Lifecycles: implementation decisions

The decisions taken in building the view described in `design.md`, with their reasons, and what is left
open. The view is live; every browser check added for it was shown failing on the build before its
change.

## Data

- `importance.json` carries, per programme, I and G (which the river and the view's “Relative to peak”
  scale read) and U and T, all matched and core top-decile works per million works of the home fields,
  which only the works scale reads (Wolfgang, 2026-10-17; `generativity-check.md`). `deriveImportance`
  copies them from the composite unrounded, null after `last`. The view itself reads
  `/data/lifecycles.json`: I, G, U and T at seven significant figures, the fewest that change no
  readout (four change 149 of 16 000 and one peak year; `tests/lifecycles.test.ts`).
- The pinned river's input digest (`solveInputs`) covers the importance file without U and T, so adding
  them left the river untouched. `tests/river/pinned.test.ts` pins that a change to I, G, `genRel`, the
  lifecycle, the ancestors, `last` or the years changes the digest and a change to U and T does not,
  lists the fields a programme carries (so a new series is named there), and requires that no river
  module, page or solve script but `importance.ts` and `pinned.ts` names U or T.
- In 14 early programme-years T exceeds U (Resilience Thinking 1984–92, Commons & Polycentric
  Governance 1974–76, Cybernetics 1944, Second-order Cybernetics 1975), by at most 1.6 per million: U
  is corrected by the precision of a sample of matched works, T by the core judgement of the top-decile
  works, and in those years the first found almost nothing on topic and the second some. The data are
  drawn as measured; the works axis takes the larger of the two maxima, which is U's for every
  programme (T's maximum is 1–30 % of U's, median 10 %).
- `/data/importance.json` is served on one line; indented, its series would take several times the
  bytes.

## Pure functions

`src/lib/lifecycles.ts` (beside `src/lib/works.ts`, the same kind of DOM-free helper) holds the scales,
the sort keys, the grouping and sorting, the fitted size and the path data (`tests/lifecycles.test.ts`).
A series' peak year is the first year it reaches its maximum; “uptake kept today” is uptake in the last
measured year over its maximum. Decade headings read “1950s”.

## The view

- `Highlight` carries the selection, and each paradigm's `off` (its category hidden) beside `hidden`
  (also failing the search): a hidden category hides a panel, a search fades it, and a selected
  programme differs from a selected person's or influence's paradigms. A search writes the faded
  opacity (0.1) as `--o` through `applyPanels`; nothing in CSS sets opacity. Only the search fades a
  panel; a selection's distance does not, since every panel is its own plot.
- The scale is part of `DisplayState` (`scale`), set by radios under Show and kept in local storage
  (`wireStoredRadios`); group and sort are wired by the view's module, as the river wires its reading
  (`storedChoice`/`storeChoice`, shared). The Show switch “Works and events” covers this view too.
- **Generativity's dashed line** is the category's second ink, `--cat-N-ink` (`categoryTokens` in
  `src/lib/palette.ts`): the fill darkened in the light theme, the fill lifted by 0.12 in OKLCH
  lightness in the dark one (`INK_LIFT`), hue kept, chroma shed only where the gamut runs out. The lift
  puts a dark ink as far from its fill (about 1.5–1.6:1) as the light ink sits from its, so the two
  lines read apart by the same step in both themes; dashed against solid does the rest. A mix with
  `--fg` came out near-white in every category. `pnpm palette` prints the inks.
- **Grounds**: a panel takes no background of its own (hover and selection outline it in `--line-2`),
  so both lines sit on the surface or on the peak band, which steps away from the lines (white in the
  light theme, black at 50 per cent in the dark one, both about 1.12:1 from the surface). Measured on
  every panel, at rest, hovered and selected: uptake at least 3.01:1 (light) and 3.23:1 (dark),
  generativity at least 4.92:1 and 5.27:1. A tinted ground takes uptake below 3:1.
- Defaults: ungrouped and sorted by first year (Wolfgang, 2026-10-16); a stored choice wins.
- Each plot is SVG drawn in pixels at its own size (a `ResizeObserver` redraws it), so strokes and
  text never stretch. Lines are 1.5 px in a wrapped panel and 1.25 px in a fitted one, the dash 4 3 at
  every width; each line is one path at full opacity over its whole span (Wolfgang, 2026-10-17), the
  data before a programme's first year being cleaned at the source.
- The hovered panel's readout replaces its years line (“1985 — uptake 56% — generativity 66%”, or
  “2010 — works 5.3 — top works 0.95”) rather than floating over the plot, so it never covers a line;
  in a fitted panel the words hide (kept in the DOM) and the keys narrow, so it fits 125 px. The rule
  follows the pointer anywhere over a panel; the arrow keys read a year on a focused panel.
- A click on a work's mark only reads it (tooltip). Works dated before 1925 sit at the plot's left edge.

## Fitting

- **One row each**: `rowSize` gives every panel one column width, the fullest shown row's panels and
  12 px gaps filling the area's content width; the plot's height is the width times 88/260. Columns use
  the same rule with the number of shown groups (`columnSize`). **Minimum 120 px**: at 120 the
  1950/1975/2000 labels stay clear of one another; at 110 they nearly touch. **Maximum 300 px** (this
  build's choice, for rows and columns): with most categories hidden a row of one or two panels would
  draw plots several hundred pixels high.
- The rows scroll as one block (the area scrolls sideways, each group as wide as the fullest row) under
  sticky headings; Chrome keeps a sticky box inside the scroller's padding, so `left: 0` holds them at
  the content edge.
- **Fit into** (`lifecycles-fit`: `lines`, `rows` or `columns`) is a select between Group by and Sort
  by, disabled ungrouped. Columns are a CSS grid on the area, each group spanning two rows through
  `subgrid`, so the headings share one row and the first panels one top; a hidden group must not take
  the grid's display (`:not([hidden])`). Columns by category draw no headings (each group is a
  `role="group"` labelled by its hidden heading); columns by decade, rows and lines keep them.
- Names are cut with an ellipsis in narrow panels; the full name is in the panel's label and the
  reading panel's preview.

## Selection

A selected panel keeps its place and size in every fit, marked by the hover outline (`.is-selected`,
`aria-pressed`), so neither a selection nor its clearing moves any panel; `reveal` scrolls it into
sight when the selection arrives from another view or a deep link. It draws its works 9 px below the
baseline in place of its year labels (a fitted plot has 19 px of height for its lines, so shrinking it
was ruled out), the glyphs spread by `spreadMarks` with a gap of a mark's width plus 2 px, a
multi-year event's end ring spread with them in year order (otherwise the Macy conferences' end ring
landed on the Hixon Symposium's). A click off the panels inside the view's own area clears the
selection; the tools in the map head and the reading panel, outside it, never reach its listener.

## The works scale (Wolfgang, 2026-10-17)

- **Works per million in its fields** (`works`) draws U (solid) and T (dashed) over `worksTop`, the
  larger of their maxima up to `last`. It replaced a scale that drew I and G on one axis, which have no
  common unit (`generativity-check.md`). A stored `absolute` (or `field`) reads as the default, `peak`.
- **Counts** (`worksText`): whole numbers from 10 up with en-GB thousands separators; one decimal from
  1 to 10, a value from 9.95 rounding to “10”; two significant figures below 1, so a small programme's
  top works do not read as 0.0.
- **A square-root axis**: both lines at `worksHeight`, the square root of the count over the top.
  Top works peak at a tenth of all works' peak in the median programme, which the square root draws at
  about a third of the height instead of a tenth, so the dashed line's shape shows in every panel (the
  method page prints both figures; `tests/lifecycles.test.ts` recomputes them). The top value prints at
  the plot's top left beside a dotted line in `--line-2` (this build's addition); a second tick at a
  quarter of the height carries its value, a sixteenth of the top, on a fainter dotted line in
  `--line`, moved along its line past the top's label where a fitted plot is too low to stack them
  (`clearTickValue`).
- Relative to peak stays linear.

## Left open

- The modulepreload links are static, so `#network` and `#lifecycles` fetch the river's chunk and
  `works.js` (7.8 KB raw) unused; the Lifecycles view's own chain (its chunk, then `lifecycles.json`)
  and the network's chunk are not preloaded.
- At 600 px and below the river opens at full size scrolled to its latest years, which shows about a
  third of today's bands at once.
- A shared `#river/p12` opens as the river but is rewritten to `#p12` in the address bar.
- The 10 px year labels in `--fg-3` are 3.20:1 in the light theme, as are the river's axis labels; a
  darker tertiary token would change every view.
- In works per million each panel has its own axis, so two panels' heights compare only through their
  printed tops; a shared axis would flatten all but the largest few (tops from about 11 to 18 000).
- The empty panel's keys name the lines uptake and generativity, each with a sentence on what the line
  is on the works scale; a key that switched with the scale would need the empty panel to know the
  view's display state.
- The Show button counts only switches, so a non-default scale is not counted as “hidden”.
- Fitted below the minimum, the sideways scrollbar sits at the foot of the area, often below the
  window; the cut-off last column is the only cue at the top.
- A hovered panel and the selected one look alike while both show, as asked.
