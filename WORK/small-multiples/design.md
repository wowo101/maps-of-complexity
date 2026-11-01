# Lifecycles: the small-multiples view (design)

**Status: built and live** (agreed with Wolfgang on 2026-10-16, with his feedback of 2026-10-16 and 17
applied: thinner lines, groups fitted into rows or columns, a selection marked in place, a click off the
panels clearing it, “Fit into”, no category headings in columns, and the second scale drawing works per
million on a square-root axis, each line drawn uniformly). The decisions and departures are in `done.md`,
which wins where the two differ.

## What it shows

The third tab, **Lifecycles** (`#lifecycles`, `#lifecycles/p12`), after the river and the network. One panel per
research programme with measured indices (the 44 in `src/data/importance.json`); the seven
disciplines have none and do not appear, which the view's empty reading panel says.

Each panel keeps the sketch's design (`WORK/importance/composite/trajectories.html`):

- the programme's name, and below it its years (`1943–1980`, `1998–ongoing`);
- one shared time axis, 1925 to the last measured year (`last` in the indices, 2024), with
  gridlines and labels at 1950, 1975 and 2000 as in the sketch, and a baseline;
- **uptake** as a solid line in the category colour (`var(--cat-N)`);
- **generativity** as a dashed line (4 3) in the category's second ink (`var(--cat-N-ink)`: the
  peak colour in the light theme, the fill lifted in OKLCH lightness in the dark one; `done.md`);
- both lines 1.5 px in a wrapped panel and 1.25 px in a panel fitted into a row or column;
- the stated peak window (`peak_start`–`peak_end` in `paradigms.json`) as a neutral band
  (stepping away from the lines' colours, lighter than the surface in the light theme and darker in
  the dark one) behind both, and short ticks below the baseline at the first and last years;
- generativity drawn first, uptake over it, as in the sketch.

The sketch's “rank (stated N)” line is dropped; the years stay.

**Scale** under Show, shown only in this view:

- **Relative to peak** (default): uptake (I, solid) and generativity (G, dashed), each over its
  own maximum up to `last` on a linear axis, so every panel shows the shape and timing of its programme's life,
  not its size.
- **Works per million in its fields**: all matched works (U, solid) and core top-decile works
  (T, dashed), both per million works of the programme's home fields, as `importance.json` carries
  them from the composite. Both lines of a panel share one square-root axis (height ∝ √value, 0 at
  the baseline), topped by U's maximum up to `last` (`worksTop`, the larger of the two maxima,
  which is U's for every programme); its value is printed at the top left of the plot (“4,219”,
  small, muted, beside a dotted line at the top), and a second tick at a quarter of the height
  carries its value, a sixteenth of the top (“264”), in the same small muted type beside a fainter
  dotted line, so the compression can be read. The square root lifts top works, whose peak is a
  tenth of all works' in the median programme, from near the baseline to about a third of the
  height, so their shape shows; the readout gives the true counts. The size of a programme's
  literature and its top-decile core share can be read. The home fields
  differ in size, so heights across panels are indicative. I and G are not drawn on one axis: each
  is built from indicators divided by their own means, so they have no common unit
  (`generativity-check.md`).

The choice is kept in `localStorage` (`lifecycles-scale`: `peak` or `works`; any other stored
value, an older page's `absolute` or `field` among them, reads as the default).

**Group by** and **Sort by** (two selects in the map tools, shown only in this view):

- group by: none (default, one run of panels without headings), category (in the category bar's
  order, a heading per group), decade of the first year (a heading per decade);
- sort by, within each group: first year (default), generative peak (year of G's maximum), uptake
  peak (year of I's maximum), uptake kept today (I at `last` over its maximum, highest first), name.

Both are kept in `localStorage` (`lifecycles-group`, `lifecycles-sort`), and a stored choice wins
over the default. Ties break by name. The ungrouped default is Wolfgang's (2026-10-16).

**Fit into** (a third select, between the two, shown only in this view and enabled only
while a grouping is chosen; it keeps its value while disabled):

- **Lines** (default): the wrapped grid, panels about 240 px or wider, as many to a line as fit.
- **One row each**: each group is exactly one row under its heading, every panel one width, the
  one at which the fullest shown group fills the map's width, so a year falls at the same
  horizontal position in every row and reading down a column compares the groups at one moment.
- **One column each**: each group is one column, the columns left to right in group order, its
  panels top-down in sort order. By decade the decade's heading tops its column; by category no
  heading is drawn, since the category bar above lists the categories in the same order and the
  panels carry their colours (the name stays the column's label for assistive technology). Every
  column has one width, from the number of shown groups.

Fitted into rows or columns, a plot's height keeps the wrapped panels' proportions (88 px at
260 px wide); no panel is narrower than 120 px (below it the groups keep 120 px and scroll
sideways together, the headings of rows staying put) or wider than 300 px. Widths are computed
from the shown groups, so a hidden category that emptied the fullest row, or took a column away,
widens the others. The choice is kept in `localStorage` (`lifecycles-fit`: `lines`, `rows`,
`columns`); an older page's `lifecycles-rows` set to true reads as `rows` once, when no fit is
stored, and is removed. `rowSize` and `columnSize` in `src/lib/lifecycles.ts` compute the size.

## Interaction

- **Hover a year.** A pointer anywhere over a panel draws a vertical rule at that year in every
  panel; the hovered panel shows the year and both values (relative to peak as “uptake” and
  “generativity” in percentages; in works per million as “works” and “top works”, counts written
  by `worksText`: whole numbers from 10, thousands separated, one decimal from 1, two significant
  figures below). Hovering a panel previews the programme in the
  reading panel, as hover does in the other views.
- **Select.** Click, or Enter on a focused panel, selects the programme. Its panel stays where it
  is, at its size, in every fit, outlined as hover outlines a panel, for as long as it is selected;
  no panel moves. Its works and events (those whose anchor is the programme, as in the river)
  are marked in the row below the baseline at their years, in place of the year labels, with the
  river's glyphs: paper or book a circle, event a ring (an event over several years trails a
  line to a second ring at its end year), software a square, every glyph spread a mark's width
  apart from the next where years crowd, in the narrowest fitted panel too. Hovering a mark shows its reference in the shared works tooltip. The
  reading panel shows the programme as on hover; the hash becomes `#lifecycles/p12`. Escape,
  clicking the selected panel again, or a click in the view on no panel (the ground, a heading,
  the gaps between panels) clears the selection; a click on another panel selects that one. The
  tools above the map and the reading panel lie outside the view's area and leave it alone.
- **Across views.** A programme selected in another view arrives selected, its panel scrolled into
  sight. A discipline, person or influence selected elsewhere selects no panel; the selection
  stays in the shared state for the other views.
- **Filters.** A hidden category hides its panels (and an empty group heading, row or column).
  Search fades the panels that do not match to the opacity the river gives their bands (`--o`,
  written by `highlight.ts`), as the other views fade marks.
- **Keyboard.** Panels are focusable in their displayed order (in rows, along each row from left
  to right; in columns, down each column and then the next); Enter selects, Escape clears; the arrow keys on a focused panel move the year rule
  (from the programme's first year; Shift by ten, Home and End to the ends) and announce the
  year's two values.
- **Zoom.** The view has no zoom; the zoom buttons hide in it, as the registry provides.
- **Theme.** Colours come from the category custom properties, so a theme change repaints without
  script.

## The empty reading panel

- Intro: “Each panel shows one research programme from 1925 to 2024. The solid line is its
  uptake, the dashed line its generativity. The seven disciplines are not measured and have no
  panel.” (years and count from the data).
- Keys: uptake, generativity, the peak years and ticks, the works' marks in a selected panel.
- How: hover, click (“Click a panel to keep it selected and show its works and events; click it
  again, or anywhere off the panels, to clear it.”), the scale under Show (“Under “Show”, choose
  each line relative to its own peak, or all works and top works per million in the programme’s
  fields, on a square-root axis.”), group, sort and fit, and the starting programmes.

## How it is built

- **Registry.** One `ViewSpec` entry in `src/lib/view/registry.ts` (kind `lifecycles`, label
  “Lifecycles”, empty-panel text and key) and one module, `src/lib/view/lifecycles.ts`, loaded as a
  chunk on first open, implementing `Drawing` (`apply`, and `setDisplay` for its switch). Grouping,
  sorting, the scales and the fitted size are pure functions in `src/lib/lifecycles.ts` with unit
  tests. CSS in `src/styles/view/lifecycles.css`, scoped to the view's surface.
- **Data.** The view reads I, G, U and T of `src/data/importance.json`, which a route serves at
  seven significant figures as `/data/lifecycles.json` (`lifecyclesFile`; the whole file stays
  at `/data/importance.json`); the view fetches it on first open. The river keeps reading it at build
  time, all but U and T, which its pinned digest leaves out. The page embeds the indices' first and last measured years (`ViewData.measured`) for the
  empty panel's intro.
- **Works.** The view reuses `spreadMarks` and `workGlyph` from `src/lib/works.ts` and the shared
  works tooltip (`wireTip`, whose citation comes from `src/lib/view/cite.ts`).
- **Ids.** Every id in the view starts with `lifecycles-`; no id equals a hash token.
- **Tests.** Unit tests for grouping, sorting, the sort keys, both scales (the works one a
  square root, relative to peak linear), the works axis's top and quarter tick, the method page's figures for the square root, the counts' format, the paths (a null leaves a gap) and the fitted size in rows and columns (fitted to the
  fullest row or the number of columns, the minimum and maximum, the proportions).
  `scripts/verify-views.mjs` checks the tab and hash, the deep link, the panel count against the
  dataset, the empty panel's text, hover drawing the rule in every panel, a selection leaving
  every panel's place and size as it was and adding none, the selected panel outlined as a
  hovered one is and its works drawn below the baseline, apart, a mark's tooltip, Escape, a press
  on the ground, a heading or a gap clearing and one on the tools or the reading panel not, the
  scale switch and its persistence (the
  option's label; relative to peak every point linear; in works per million every point of both
  lines at the square root of its count over the top, within a pixel, the top value printed, the
  quarter tick at a quarter of the height labelled a sixteenth of the top, the readout's words and
  counts, before the first year too; an old stored `absolute` reading as the default), each line
  one path at full opacity on both scales, group
  and sort changing the order, a hidden category, search fading, selection carried from the
  river, and the dark theme's colours; the fit select (its label “Fit into”, its options,
  disabled ungrouped, the old key read once); in rows: one row per group, one width fitted to the
  fullest row, a year's rule at one x down each column, Tab along the rows, a selection by decade
  leaving every panel in place with its works apart in the narrow plot and their tooltip, the
  choice across a reload, a hidden fullest category widening the rest, and the rows scrolling
  together below the minimum; in columns: one column per group sharing one left, top-down order,
  no headings by category and headings by decade (and headings kept in rows and lines), one width,
  Tab down each column, a selection leaving every panel in place, a hidden category widening the
  rest, the choice across a reload; and the lines' widths.
  `scripts/screenshot.mjs` covers the view (`--scale`, `--group`, `--fit` and `--width`). Each new
  check is shown failing once on the broken state.
- **Method page.** “How the views draw it” has the Lifecycles view: what a panel draws, what a
  selection shows, the fit options, what the two scales mean (relative to peak for shape and timing; works per million for the
  size of a programme's literature and how much of it is top-decile core work, on a square-root
  axis and why, with the caveat that the home fields differ in size, so heights across programmes
  are indicative), and the limits that matter for reading it (the ±4-year smoothing,
  the last measured year). CLAUDE.md's description of the page and its views, and the README's,
  say the same.
