# The river as a view of the site: design

**The layout solve this record describes is retired.** No quadratic programme lays the bands out:
both drawings stack them in the pinned band order, and `pnpm river-pin` makes the pin (the band
order, the strands' splits, the scale and the middle line the stack to scale is centred on);
`WORK/river/README.md` and `CLAUDE.md` describe the river as it is. The record below is otherwise
as written.

**Status: the design the river was built to on 2026-10-14, as `src/lib/river/`,
`src/lib/view/river.ts` and `scripts/river-solve.ts`. The river (the Timeline to readers) has grown
since: it is the site's first view, with 50 programmes, works and events on the bands and weak
influences drawn on selection; `WORK/river/README.md` states the current design and its settings.**
It was ported from a prototype (V16, `WORK/river/lanes3.ts`, retired).

## What it is

A third tab, **River**, beside Timeline and Network. The 40 programmes are bands over time
(1925–2027, a linear axis); influences of strength 6 and up are strands between them; ancestral
threads lead into the bands that have canon works older than their seed. A switch in the Show panel
chooses between the two readings Wolfgang wants to keep:

- **Shape and shade** (default): the band's height is uptake, its shade generativity (0.15 to full
  colour, by G over its peak to the power 1.5); bands and strands at 0.92.
- **Core and halo**: the same band as a translucent halo (opacity 0.4), with a solid core whose
  share of its height is min(1, (T/U) / 0.25), T/U the core top-decile over all matched works
  (`RIVER.core` in `src/lib/river/config.ts`; Wolfgang, 2026-10-22;
  `WORK/river/uptake-generativity-consistency.md`); strands at the halo's opacity.
The river is 2400 × 1500 units with 8–12 px labels, shown at full size in a map area of its own
that scrolls both ways (mostly horizontally, as a timeline does). Every band is at least 1.5 index
units (about 10 px) thick from its emergence to its end, so the smallest label fits on every
band in both readings, and no drawn gap between neighbours falls below 4 px in either. The layout is solved once, on the larger of
the two indices, and holds for both.

The disciplines are not drawn in the river, as now.

## Behaviour

- **Hash**: `#river`, `#river/p12`, `#river/r3`, as the network view does. The reading is kept in
  `localStorage` (`river-lens`), not in the hash.
- **Selection and hover** work as on the timeline: `computeHighlight` gives every band and strand
  its opacity, and the river writes it as `--o` onto every element of that band or strand (body,
  core, thread, label; ribbon, casing, the copy beneath other bands). A press on a band or a strand
  selects it; the panel, search, category buttons and influence-type switches apply unchanged.
- **Show panel**: the reading switch appears only on the River tab; Peaks, Works and People do not
  apply to it and are hidden there, as Peaks is on the network view. Disciplines is hidden too.
- **Map area and zoom**: the River tab's map area is as tall as the window below the sticky tools
  and scrolls both ways; it opens at full size, scrolled to the left edge and centred vertically.
  The zoom buttons scale the SVG (up to 3 times, down to the width of the column), keeping the point
  in the middle of the view in place; Fit fits the river to the column's width. A year axis sticks
  to the top of the map area and scrolls horizontally with the river.
- **Theme**: colours come from the custom properties the timeline already uses (`--cat-N`, `--bg`),
  so a theme change repaints the river without script. The shade reading's gradient stops use
  `color-mix(in srgb, var(--cat-N) x%, var(--bg))`.
- **Loading**: each reading is a static SVG built at build time and fetched the first time it is
  shown, like the network chunk; nothing is computed in the browser.

## Build

- **Data**: `scripts/river-index.ts` derives `src/data/importance.json` from
  `WORK/importance/composite/index.json`: per programme I, G and `gen_rel` per year, the lifecycle,
  the ancestors, and the last settled year (about 40 KB). A zod schema validates it at load time, as
  the other data files are validated.
- **Layout**: the lane order and the QP solve need Python with scipy and take 3–4 minutes, so they
  do not run at build. Their result is pinned in `src/lib/river/pinned.json` (the lane order, each
  strand's split year, each band's centre per year, the scale), as the timeline's lanes are pinned.
  `pnpm river-solve` re-solves through `qp/layout.py` (moved to `scripts/river/`) and rewrites it.
  A test fails when the pinned file does not list exactly the dataset's programmes and strands.
- **Drawing**: build-time TypeScript under `src/lib/river/`, split by the port plan (heights,
  strands, geometry, closing, bodies, ribbons, labels), writes the two SVGs into the build. The
  geometry takes about 5 s per reading; the result is cached under
  `node_modules/.cache/complexity-paradigms`, keyed by the data, the pinned file and the source.
- **Size**: the prototype's SVG is 2.9 MB, 1.7 MB of it band outlines repeated in each strand's
  mask. Masks reference one shared outline per band, and paths are simplified to 0.3 px and written
  in relative coordinates. Target: under 400 KB per reading before compression, checked by a test.

## Tests and checks

- `tests/river/`: the pinned file against the dataset; the geometry audit the prototype prints
  (gaps below the minimum, strand ends off their band's edge, strands turning back, body windows
  cut) as a snapshot, as `tests/layout/engine.test.ts` does for the timeline; the size bound.
- `pnpm verify`: the River tab and its hash; a band and a strand selected by a press; hover; the
  reading switch and its memory across a reload; the influence-type switches; the theme recolouring
  a band. `pnpm screenshot` follows the river tab.

## Not in this step

Works and events on the bands; labels in later bulges;
drawing the 20 influences below strength 6 (the panel lists them; the method page will say the
river draws 6 and up); the two-level order (oldest programmes central). Merging the branch follows
once the river is on the page.

