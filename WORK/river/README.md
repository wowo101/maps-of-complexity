# The river

**State: the river is the site's first view, beside the network and Lifecycles, with works and events on
the bands, weak influences on selection and highlighting drawn at once. The bands are stacked in the
pinned band order in the outline of their measured total, Readable (eased) by default or true to scale, in
both readings; in shape and shade a strand runs over a band that is fainter over their crossing
(`layering/README.md`), and the core in core and halo is the share of new core work of note
(`uptake-generativity-consistency.md`).** The code is `src/lib/river/` (the drawing, at build time),
`src/lib/view/river.ts` (the tab), `scripts/river-pin.ts` with `scripts/river/` (the pin: band order, strand timing, scale, middle line) and
`src/data/importance.json` (the measured indices); the design is
`../../docs/river-design.md`. This folder keeps the design record and
the rendering research (`research-rendering.md`).

The 50 programmes (disciplines left out) are bands over time: x is the year, 1925–2027, linear, on a
canvas 2340 px wide and as high as the river's own extent with 24 px above and below it (1361 px;
`src/lib/river/config.ts`, `stack.ts`), shown at full size in a map area that scrolls both ways;
a band's height comes from the measured indices. Influences of strength 6 and up between programmes
are strands between bands (71 of the 104 between programmes); the weaker ones, and any with no room to
leave their source, are thin lines in the strands' colours shown only while their network is lit.
Works and events are marks inside their bands.

## The agreed view

- **Heights**: two, both stacked in the pinned band order at every year, a 4 px gap between neighbours,
  in the outline of the bands' measured total (`src/lib/river/stack.ts`): True to scale draws each
  band as thick as its uptake I on one scale; Readable, the default, shares that outline by the eased
  band, uptake on an S-curve (a logistic on log10 of the index, centred on the median programme's
  peak, 0.45 decades per unit) up to the programme's end and in proportion to uptake after it. From
  emergence to its end a band is at least 1.6 units thick (about 10 px at 50 programmes), so the
  smallest label (8 px) fits; it tapers over 8 years after its end. The pin is made on the eased
  band: the band order (each year's order is the bands present then, in it), the strands' splits, the
  scale (the river to scale's tallest year fills 0.8095 of the fixed 1590 px frame it is read in) and the middle line the stack
  to scale is centred on (a weighted-wiggle layout of the eased bands).
- **Shape and shade** (the default): the band's height is uptake; its shade runs from
  0.15 of the category colour to the full colour by G relative to its own peak, to the power 1.5.
  Bands and strands at 0.92 opacity.
- **Core and halo**: the same band as in shape and shade, drawn as a halo in the category colour
  at 0.4 opacity; inside it a solid core whose share of the band's height is min(1, (T/U) / 0.25), T and U
  the core top-decile and all matched works per million works of the home fields: how much of the
  work on the programme is new core work of note, the ratio of the two lines on the Lifecycles
  works scale. No core where U and T are both 0; the whole band where only T counts or T > U
  (Resilience Thinking 1983–93, Commons and Second-order Cybernetics 1974–76, Cybernetics 1944,
  artefacts of the early off-topic judgement). Strands run over the halos and under the cores and labels,
  drawn solid in the colours they show at the halo's opacity, and keep their source's colour until
  they merge.
- **Lifecycle**: the band starts at the record's `start_year` (the seed) and is a thread until
  emergence; a founder (an influence within 3 years of its target's start) forms the target's
  front, which starts as wide as its founders' stack. Canon works older than the seed, and the few
  judged precursors the programme cites (at most four ancestors), are dots on an ancestral thread
  from the earliest of them to the seed; the thread is a lane of its own in the stack (2.5 px), so it
  runs in the gaps between bands, and it widens into the band.
- **Order**: one band order for all time (the lane order), annealed for strands crossing few bands,
  each charged three times at its target's start and once ten years on (`SOLVE.early`), hubs amid
  their region, kin close, and every Evolution child beside its parent where it starts. Influence
  types do not weigh in the order. A new pin keeps the pinned order while the programmes stay the
  same (Wolfgang, 2026-10-15). The pinned order is the lane search's with that earliness weight
  (lane cost 12 500; Wolfgang, 2026-11-01; `early-sources/` compares it with the order before).
- **Nesting**: strands leaving one source towards the same side leave in order of distance, the one
  crossing more trunks first, so they never cross where they leave (`reflight` in
  `scripts/river/solve.ts`); `early-sources/tangle-before.png` and `tangle-after.png` show a source's
  strands before and after the rule.
- **The lane search** (`scripts/river/lanes.ts`) gives a fresh order, when a programme is added
  or removed or with `--reorder`:
  - It anneals from the bands' mean rank in the braid, 60 000 steps a seed.
  - Most steps move one band by up to four places. A fifth move a block: a run of up to six bands
    past the run after it, or a fragment of bands linked by strands or Evolution next to a
    partner.
  - The Evolution charge rises from 0.02 of its weight to all of it, in 50 steps over the first
    60 % of each run, so linked bands can pass one another while the search is hot.
  - It keeps the best of four seeds (3–6) and is deterministic.
  - Without the block moves and the ramp, a block tied by Evolution pairs stays where it starts:
    that kept the Complex Systems bands at the bottom.
- **Placement**: no layout is solved. Each year's bands are stacked in the band order
  (`src/lib/river/stack.ts`); the stack to scale is centred on the pinned middle line, which a new pin
  derives from the eased bands laid out on a weighted-wiggle baseline (each year's shift the
  slot-weighted mean of the bands' own moves), and Readable fills that stack's outline.
- **Drawing**: each band is one body with the stubs of its strands, closed so only inner corners
  round (fillet 0.2 × strand width + 2 px, 2.5 times that for Evolution; a founded front a
  quarter of its founders' stack). A strand whose centre, outside its source and short of clear of it,
  comes within its half-width, its fillet radius and the least gap of another band (or likewise at
  its target) has no stub at that end: its ribbon starts where its outer edge leaves the body (ends
  where its far edge enters it), cut along the body's edge, so no body fills part of a gap between
  bands and ends in it with a blunt edge or a step. Strands are ribbons over a surface-coloured casing, matched (where they have stubs) in
  colour and opacity to their stubs; cores and threads are drawn at 0.92 opacity, halos and strands
  at 0.4. A strand leaves the side of its source that faces its target where it arrives. Evolution
  has no casing; Application is 0.6 as wide and lighter; Critique is drawn like any strand. In shape
  and shade a strand crossing another band runs over it where the band is mostly fainter than the
  strand across their overlap and beneath it otherwise, one side for the whole crossing
  (`layering/README.md`); crossing strands are drawn weakest first and labels lie over every strand
  at rest. Where a strand's stub is cut from its body by another band, its full length is drawn
  beneath that band, so it never breaks off. An ancestral thread eases into its band's colour at its
  start along its whole length and ends where the body takes it over; with the halo a threaded
  band's core fades in over two years. In the core and halo, strands are their bands' category
  colours at the halo's opacity all along. Ancestor dots are drawn over everything.
- **Labels** run along the centreline, as early as the band allows, 8–12 px by thickness, on a
  stretch that bends from its chord by at most 0.9 of the type size; a label's length is measured
  along the centreline and labels keep clear of each other along their whole length; a band
  running at the right edge may carry its label on into the margin; bands
  over 50 years get a second label in their widest stretch at least 35 years later, placed after
  every first label.

## How to run

```
pnpm river-index     # src/data/importance.json from WORK/importance/composite/index.json
pnpm river-pin       # the pin, about 50 s; rewrites src/lib/river/pinned.json
pnpm river-lanes     # the band order scored on the lane objective; --search runs the lane search
pnpm build           # draws both readings into dist/river/shade.svg and halo.svg (cached)
pnpm verify          # the River tab in the browser, against a running preview
```

The river is pinned: the build draws from `src/lib/river/pinned.json` and refuses to build when
anything the pin was made from has changed (a programme added, removed or redated, any dated
influence between programmes in its strength, type or year, weak ones included, the measured
indices, or the eased bands' heights); `pnpm river-pin` then rewrites the pin. It also refuses
indices measured for another start year, which `composite.py` and `pnpm river-index` renew before
the pin. `pnpm river-pin` anneals the braid order (below), which times the strands' splits, keeps
the pinned lane order or searches a fresh one (four anneals, about two minutes more), and derives
the scale and the middle line by their rules; so a new pin of unchanged data is the same file.

`tests/river/` checks the data, the pin against the dataset, the geometry, the audit (gaps below
4 px, bands without a label or thinner than the smallest label, strand ends off their band, body
windows cut, bands turning back, as a snapshot), the SVG writer (no colour but the theme's, under
100 KB gzipped and 6 300 elements) and the cache.

## Settings

The drawing's constants are in `src/lib/river/config.ts` (canvas, heights, strands, readings,
geometry, labels; `fill`, the share of the frame the river to scale fills, sets the pin's scale), the
pin's in `SOLVE` at the top of `scripts/river/solve.ts` (annealing steps, the lane order's prices).
Changing a pin constant needs `pnpm river-pin`; changing a drawing constant only a build, unless it
moves the eased bands, which the pin check then names.

## Measured, and tried

- **The braid order**, an annealed order per decade of bands and strands, survives only to time
  the strands (flight years from the number of bands between source and target) and to seed the
  lane order. A fresh lane order is searched from a braid seeded by the pinned band order, a new
  programme after its strongest partner, several on one partner strongest link first (`seedOrder`);
  the splits come from a braid annealed from the band order drawn (`planRiver`). Dropping it changes
  the layout.
- **The lane cost does not measure what Wolfgang judges.** Block moves in an earlier prototype's
  lane search (runs of 2–8 bands) reached a lower cost (7167 against 7384) on an order he liked
  less, so low-cost orders are orders to look at, not to pin unseen; the best orders of an earlier
  programme set are in `improved-lane-orders.json` (`complex-systems-order.md`). Every one of them moves Commons away from Resilience Thinking, by 6
  to 20 bands, and Catastrophe Theory to one of the last two places. Weighing the order by influence
  type and an accretion term (oldest bands central) moved 43–64 pairs each and was dropped; the wish
  for accretion stands, as a two-level order (families as blocks by age, hubs in the middle).
- **Compaction** at weight 30 turns twelve bands back and leaves fourteen half-years below 4 px;
  at 10 four half-years remain (Self-Organised Criticality / Commons, 1991–92, closest 2.6 px). A
  smaller preferred gap changes nothing on the canvas: the fit scales freed height back into the
  bands. Empty space inside the stack is 40–60 % of its height in every period.
- **A narrower canvas** (1300 × 1600, dropped for a scrolling map area) steepens every slope. With
  these settings it left 11 bands without labels, 43 half-years with gaps below 4 px and 10 bands
  turning back; stiffer bands (curvature weight 150, slope span 3), labels measured along their line
  and the gap correction brought this to none, none and 8. A higher cap on the slope correction
  alone changed nothing.
- **A frame of 1500 px for 44 programmes** fitted 6.3 px a unit and put floor-height bands under the
  smallest label; at 1700 px (k 7.21) no gap is below 4 px and every band is labelled.
- **Ancestral threads in the band order**, with one band order for all time, cost little (half-years with
  gaps below 4 px and bands turning back, 4 and 5 without them, 4 and 4 with). Tried on decade
  orders, they took their rank from later decades, crossed the early river and pulled bands into
  S-bends.
- **A quadratic programme for every band's centreline**, solved by ADMM in Python, laid the river out
  until the eased drawing was dropped; once only the order, the scale and a middle line were drawn
  from it, it cost ten minutes a run for positions nothing drew. Its order per year equals the band
  order filtered by presence in every year; the weighted-wiggle middle line that replaced its middle
  (Wolfgang, 2026-11-02) lies up to 18.9 px from it (9.3 px on average, most around 1980).
- **Strand outlines from a smooth union** of distance fields bulged; band bodies closed in windows
  round the junctions replaced them (`research-rendering.md`).

## Open

- The smallest labels (8 px) on the thinnest bands: Second-order Cybernetics, Complex Thought &
  Critical Complexity, Cynefin, Complexity Sociology, Bayesian Brain, Basal Cognition & Diverse
  Intelligence.
- Complexity & Organisation's front keeps holes where its founders pass close to Complex Thought &
  Critical Complexity.
- Where a strand joins the band next to its source (Cellular Automata → Agent-Based Modelling) its
  colour has under 1.5 years to change and steps; 39 strands have under two years of ribbon (the
  strands are the same in both readings).
- Labels in later bulges; the two-level order.
