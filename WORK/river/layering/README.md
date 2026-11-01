# The river's layering: what crosses what

**Shipped (2026-10-19), Wolfgang's decision: “Over” for shape and shade, in its static form, with
one side per crossing. Core and halo keeps its order.** The rule is `src/lib/river/layering.ts`,
drawn by `src/lib/river/svg.ts`; the comparison page `index.html` in this folder shows the site
before and as shipped.

## The rule

- **A strand never threads through a band.** For each crossing – a strand and another band, the
  whole x-range where they overlap – the side is decided once: the strand is drawn **over** the
  band when it is the more intense of the two, by more than `OVER_MARGIN` (0.06), over more than
  half of the area where they overlap; otherwise **beneath** it. The area is sampled every 2 px
  along the strand where its centre runs inside the band (widened by half its width): at each
  sample, the vertical overlap of the strand's ribbon and the band's drawn outline, the strand's
  intensity (its colour at its opacity) and the band's (its shade at 0.92). So a strand comes in
  front of a band that is mostly pale where they meet and goes behind one that is mostly saturated
  there; a short saturated stretch does not pull it over a band that is pale for the rest, as a
  mean of the differences would.
- **Intensity** is a colour's OKLab distance from the light surface, drawn at its opacity, over
  the largest any full category colour reaches (0–1); a mix of complementary colours greys out
  and counts as fainter. The dark theme takes the light theme's decisions.
- On the current band order 72 of 181 crossings go over, in 26 of the 65 strands. Most crossings
  are clear-cut: 166 have a share of 0 or 1, and ten fall between 0.2 and 0.95. The two examples Wolfgang named
  from the prototype (Cybernetics → Systems Ecology through General Systems Theory; Operations
  Research & Systems Analysis → Systems Thinking through Cybernetics) no longer cross those bands
  on this order; `tests/river/layering.test.ts` checks the rule for every strand.
- **Drawing**: a strand that crosses over at least one band has a copy (`pconn pover`, its
  full-length ribbon and casing, the same as its copy beneath other bands) over the band bodies,
  masked by the whole of each band it crosses over: the band's outline (`river-ob-N`) and its
  closed windows round the junctions (`river-ow-N`), solid white, nothing else. The test asserts
  exactly that, and fails on a mask with a partial fill. The copy is hidden while its strand is
  lit (the page lifts the strand itself). Crossing strands are drawn weakest first (one band's
  founders together, at their strongest), so the strongest lies on top.
- **Layers** in shape and shade: decade lines, threads, the strands' copies beneath other bands,
  strands, weak lines, band bodies, the copies over the bands, labels, `plift` (lit strands), marks,
  work links, works. Lit strands go over the labels, as before.
- **Labels** lie in groups of their own (`pbar plabels`) over the copies. Faded as a group over
  a faded body, a white label would blend into the body's colour and all but vanish (the
  prototype's fault); instead the group stays opaque and the ink is blended into the surface by
  the band's opacity (`color-mix` on `--ink` and `--o`, `src/styles/view/river.css`), which is what
  the label showed inside its faded band before. A hidden band's labels fade as a group, so they
  leave no glyph-shaped marks on strands passing beneath. At rest the labels read exactly as
  before; `pnpm verify` checks a faded label's ink against its band's opacity, and fails with the
  group faded instead.
- **Core and halo** is unchanged in order: strands over the halos, under the cores and labels.

## Threads into their bands

**Current state**: an ancestral thread eases from its category's colour at 0.8 at its earliest
ancestor into the colour the band's body shows at its start, on a smoothstep in intensity (seven
stops), and reaches it where the body takes it over; it is drawn only up to there and fades out
over its last 1.5 px inside the body. The body takes it over at the thread's own stub (half a year
before the start), or for a founded band where its first founder's stub begins (up to 1.5 years
before the start, and only once the founder has passed every band it crosses on its way in), from
where the body now also holds the thread, as wide as the thread is there, closed with the
founders' radius: the thread's own, larger, fills the gutter between founders arriving from
either side with a block. With the
halo the thread eases into the halo's colour, and a threaded band's core fades in over its first
two years. Checked on every programme with a thread or a precursor stretch (24), both readings.

What caused the step: the thread kept its full colour until two years before its stub and then
changed into the band's – often pale – start colour, and it ran on beneath the body, which showed
it through: in shape and shade faintly, with the halo as a darker block with a hard right edge
(Systems Thinking's founded front, where the founders' stubs start 1.5 years before the band). A
precursor stretch without a thread (System Dynamics, Operations Research, Cellular Automata) was
already continuous: before its emergence a band takes the shade of its emergence year.

**Dead end, measured**: masking the thread by its band's body (instead of ending it) cost about a
fifth more raster work on every highlight change with one mask over the whole thread, and twice
the main thread's time (45 → 87 ms per selection) with a mask over its last stretch only.

## Costs (measured 2026-10-19)

| reading | | SVG | gzipped | masks |
|---|---|---|---|---|
| shape and shade | before | 423 KB | 66 KB | 101 |
| | shipped | 464 KB | 74 KB | 127 |
| core and halo | before | 398 KB | 70 KB | 101 |
| | shipped | 412 KB | 71 KB | 101 |

(KB here are 1000 bytes; the test bounds the file at 500 × 1024 bytes, which the shipped shape
and shade keeps without a change.) The prototype's per-x masks (a gradient per crossing, a stop
every 4 px) took it to 547 KB; one side per crossing needs no gradients, and only strands with a
crossing over get a copy.

Render time (`perf.mjs`, headless Chromium, the River tab at Fit 1600 × 1000, medians over nine
bands selected and cleared, two runs): shape and shade, a selection 143–146 ms of raster before
and 147–151 shipped, the main thread 43–46 and 45–49 ms; clearing it 85–96 and 97–107 ms of
raster. Core and halo: the same before and after (107–112 and 107–118 ms raster per selection).

## Why this rule and not the others (the prototype, 2026-10-18)

- **Beneath** (the site before): a saturated strand vanished behind a pale stretch that is barely
  darker than the background; the upper river's strands into Active Inference and Diverse
  Intelligence were nearly invisible.
- **Veil** (a band drawn in its category colour through an alpha mask of its shade, so strands show
  through pale stretches in proportion): continuous, but across the dense areas it turned the bands
  into a tangle of half-visible lines, muddy in the dark theme, and cost the most raster time
  (217–254 ms per selection against 145–150).
- **Over, per x** (a gradient mask comparing the two intensities every 4 px): a strand could switch
  sides within a crossing, in front of a band for part of it and behind it for the rest. Replaced by
  one side per crossing.
- **Over, dynamic** (the page re-weighing every crossing for a selection through custom properties):
  about 40 ms more main thread on every highlight change, hover included, for little difference,
  since the strands a selection lights are lifted anyway.

## The comparison page and screenshots

`index.html` (self-contained): three crops – the start of Systems Thinking and System Dynamics
(selection: Systems Thinking), the complex systems bands 1985–2008 (Complex Adaptive Systems), the
upper river 1993–2016 (Autopoiesis & Enactivism) – and the whole river (Systems Thinking), each as
Before and Shipped side by side; switches for reading, theme, at rest or selection lit (the site's
own `computeHighlight` and `applyRiver`, bundled), and side by side or stacked. Each drawing sits
in its own shadow root, so the two copies keep their ids. `shoot.mjs` writes `shots/` (not kept): every section in
both readings and themes, at rest and with the selection (`<crop>-<reading>-<rest|sel>[-dark].jpg`).

## How to run

From the repo root, after `pnpm build`:

```
pnpm exec tsx WORK/river/layering/build.ts <dir>   # index.html; <dir> holds shade.svg and halo.svg
                                                   # from dist/river of a build of 79fbee77
node WORK/river/layering/shoot.mjs [url]           # shots/ (not kept), from index.html served from this folder (default port 4594)
node WORK/river/layering/perf.mjs name=url ...     # render times of built sites served side by side
node WORK/river/layering/peek.mjs url out.png x,y,w,h [--lens=halo] [--dark] [--select=ID] [--scale=N]
```
