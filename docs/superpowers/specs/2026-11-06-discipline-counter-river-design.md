# The disciplines' counter-river on the timeline – design

Status: accepted by Wolfgang on 2026-11-06, from the prototype in `WORK/river/counter-river/`
(`prototype.html`, its audit `audit.mjs` and the README there). Built on the branch `counter-river`
(plan: `docs/superpowers/plans/2026-11-06-discipline-counter-river.md`); the geometry is
`src/lib/river/counter.ts`, which departs from the prototype in rules 1, 3 and 5 below.

## Intent

The river draws the 50 measured research programmes. The 16 disciplines (statistical mechanics,
dynamical systems, game theory and the rest; `kind: "discipline"` in `src/data/paradigms.json`) are
not measured, so they have no band, and 73 of the 202 influences touch one. Three moments show the
gap, in Wolfgang's words, most glaring first:

1. A link to a discipline in a programme's description selects it and the river shows nothing for it.
2. A description names a discipline as an influence, and nothing on the river corresponds to it.
3. Tracing influences between disciplines and programmes is something he would like to explore.

The counter-river answers all three. When a discipline is selected, it appears as one translucent band
running in from the river's left edge, as tall as its influences into programmes are strong in sum. As
the river widens, the band dissolves into one wedge per influence, and each wedge flows against the
river's direction of reading into the programme it fed. Each wedge lands on that band's exact edges at
the influence's year, in the band's own colour and along the river's flow there. With a programme
selected, the same drawing shows the disciplines that fed it, stacked into its influence profile.

## Goals

- A selected discipline is visible on the river, as the sum of its influences into programmes, each
  traceable to its entry.
- A selected programme can show where its discipline influences came from, behind a Show switch.
- Every wedge ends exactly where and when the influence entered: at the influence's year (or where the
  band begins, if it had not begun), on the band's top and bottom edges there, in the band's visible
  colour there, at the angle of the river's flow there.
- Width encodes strength on one scale for every discipline. The band's height at the left is the sum.
- The wedges read as independent connections: each follows its own smooth course, and no two detached
  wedges cross or overlap.

## Non-goals

- No measurement of a discipline is drawn. The counter-river shows influences only, with no uptake,
  generativity, peak or significance.
- Influences into disciplines and between disciplines (21 of the 73) are not drawn on the river. The
  panel and the network view keep them.
- Nothing is shown at rest. The counter-river appears only for a selection (below).
- The river's layout, pin, band order and SVG files do not change.

## Anti-goals (failure even if it technically works)

- Wedges that bend where they need not: reversing direction, dipping and springing back, or hugging
  the river's bulges. The accepted prototype has no reversal in Statistical Mechanics or Dynamical
  Systems.
- A band that sticks together and then lets wedges go in a lump, or detaches from itself at the left.
- Wedges squeezed to a line by the no-overlap rule, or a strong influence drawn thinner than a weak one
  because it enters earlier.
- Opacity banding or seams where tubes meet, or glows adding up between neighbouring tubes.
- Discipline and programme of the same family indistinguishable.

## When it shows

- **A discipline selected** (by a link in a description or the panel, by the network view, or by the
  hash): its counter-river shows. Every programme it fed is lit.
- **A programme selected, and the Show switch "Discipline influences" on**: the counter-river of the
  disciplines that fed it shows, each discipline with its one influence into this programme. The switch
  is the river's own (Wolfgang, 2026-11-06): `data-views="river"`, off at first, and a link to a
  discipline does not turn it on. The network view's "Disciplines" switch stays as it is.
- **Nothing else**: no counter-river at rest, on a hover preview (my call: a counter-river appearing
  and vanishing under a sweeping pointer would flicker), for a person, an influence between programmes
  or a kept year.
- While it shows, every band the selection does not light is drawn at opacity 0.1 instead of the
  highlight's own fade (the prototype's value, against 0.22 without it). Wolfgang asked for the bands
  below to fade more. Lit bands are the selection itself, the programmes the counter-river enters and,
  for a programme, its direct neighbours. Lit bands are drawn at full opacity while it shows, as in
  the accepted prototype (my call). Today's highlight draws direct neighbours at 0.68. The wedges'
  entry colours assume full opacity.
- Critique influences (7 from disciplines) are drawn as wedges like the rest, and the tooltip words
  them as the panel does.
- A programme hidden by its category gets no wedge, and the band at the left restacks without it.

## What it looks like

All numbers are in the river's canvas units (px at full size, 2340 × 1361), as in the prototype.

- **Width**: a wedge's width before it narrows is `120 × (0.2 + 0.8 × widthWeight(strength))`. That is
  `widthWeight` from `src/lib/influence-width.ts`, the blend the river's strands use, giving 120 at
  strength 10, about 100 at 9 and 39 at 5. The band at the left is the wedges stacked, as tall as
  their sum.
- **Lines**: each wedge carries `max(2, round(width / 14))` field lines, evenly spaced across it, so
  the spacing is about the same everywhere. A line's stroke width is `1.1 + 0.08 × strength`. Lines
  never cross.
- **Fill**: each discipline's wedges are drawn opaque inside one group of opacity 0.12, in the
  family's second ink (`--cat-N-ink`), so overlaps and seams never add up. Over that, each wedge's
  last stretch rises into the target band's colour. The rise's gradient runs from transparent at
  `entry − L` through the ink at 0.06 halfway, to the band's colour at 0.38 at 85 % and at 0.92 at the
  entry, where `L = clamp(1.2 × funnel, 200, x_entry − 20)`.
- **Line colour**: the family's second ink at 0.1, rising over the same stretch to the band's colour
  at 0.4 at the entry. On the hovered wedge in the dark theme, these are 0.22 and 0.75.
- **The band's colour at the entry** is the band's visible colour there, as drawn in the current file:
  its gradient at that x, at its body's opacity over the ground, or its thread's where the entry is on
  the thread.
- **In core and halo**, a wedge lands on the core's edges in the core's colour (Wolfgang,
  2026-11-06). It passes over halos as the strands do, and only the lit bands' cores are cut out of the
  drawing. Its entry, flow and colour are read from the core.
- **Glow marks the hovered wedge** (Wolfgang, 2026-11-06). At rest the counter-river has no glow, and
  there is no switch. Hovering a wedge, or its entry year, gives that wedge's lines the glow, with the
  glow's line opacities. In the dark theme that is a neon glow, two blurs (4 and 12) merged under the
  lines, the narrower twice. In the light theme it is a soft halo, blurs of 6 and 14 merged once each.
  The filter goes on the hovered wedge's lines as one group, and the fill takes none.
- **Lit bands** are cut out of the whole drawing (a mask of their bodies and windows), so the
  counter-river passes beneath them and over the faded ones. There is no border round lit bands:
  Wolfgang tried one and had it removed.
- **Labels**: the discipline's name at the left edge, centred in its stretch of the band, italic, in
  the family's second ink, its size `clamp(0.55 × stretch height, 11, 26)`. Each entry gets its year
  above the band's top edge, ending 6 units left of the entry. Labels lie above the drawing and below
  the river's own labels.

## The geometry (the agreed algorithm)

The prototype's `spectrum()` in `WORK/river/counter-river/prototype.html` is the reference. Each rule
below was reached by fixing a defect the audit or Wolfgang found, so a deviation from one needs a
reason. Columns are 3 units apart.

1. **Entries.** For each influence, find the band's exact top and bottom at `xOf(year)`, from its body,
   or from its ancestral thread where the body has not begun, back to the thread's exact first x. If neither exists there, use the first x
   where the body exists (the tooltip then says it enters where the band begins). An influence whose
   entry lies within 60 units of the canvas's left edge is not drawn (Statistical Mechanics → Phase
   Transitions, 1925). Tubes landing on one band within 3 units of each other share its thickness by
   width, in a fixed order.
2. **Order and slots.** Each tube's relative place in the river at its entry is `s`, its centre within
   the river's smoothed outline there. That outline is at least as tall as the band, and is smoothed by
   four passes of an 81-column box. Tubes are ordered by `s` once, for their whole length. At the left
   they are stacked in that order into a level band, centred on the river's middle at its left edge.
3. **Narrowing.** Each tube narrows from its width to the entry's thickness over the last 80 % of its
   departure (`D`, rule 4), eased in and out (smootherstep), so it thins along its whole way from the band
   (Wolfgang, 2026-11-06, over a funnel at the end and a fast-then-gentle taper). Before that it keeps its
   full width. Its funnel, `clamp(2.2 × (width − entry thickness), 60, min(420, x_entry − 20))`, still sets
   where it turns to the river's flow and where its colour starts rising.
4. **Course.** Each tube leaves its slot on one cubic Hermite curve that ends exactly at its entry.
   - The curve starts flat at the slot. Its departure length is
     `D = clamp(|Δ| / 0.4, max(300, 2 × funnel), x_entry − 30)`, where Δ is the slot-to-entry height.
   - It ends at slope `m1`, which is the river's flow at the entry, clamped to `3|Δ| / D` when it has
     Δ's sign, and 0 when it doesn't. The flow is the slopes of the bands' smoothed centres (an
     11-column average) over six columns either side of the entry, each weighted by
     `exp(−((centre − entry) / 55)²)`, the target band six times.
   - Any remaining difference between the flow and `m1` is turned in over the funnel only.
   - The curve moves one way only, which is why the band dissolves without bends.
5. **No overlap, only between detached wedges.** A tube's detachment is a smoothstep over its whole
   departure. In each column a weighted isotonic fit moves whole tubes, never their edges apart, among the
   tubes that have begun to leave the band (detachment 0.02 or more); each takes room in proportion to its
   detachment. A tube joins the fit when it begins to leave, at the place it holds then among those already
   out, and keeps that order. A detached wedge may therefore pass over the part of the band that has not yet
   separated. (In the prototype every tube took part in one fixed order, which made Process Philosophy →
   Dissipative Structures reverse in True to scale.) Two neighbours keep apart by their half-heights in
   proportion to the less detached of them, so a tube just leaving moves clear of a neighbour gradually (a
   fixed separation made it jump clear in one step, Wolfgang's case 2). Two details make the pull continuous:
   - **Weights.** A tube's pull is `1 + 1e6 / (1 + distance to its entry)²`.
   - **After the entry.** A tube stays in the fit for 400 units, on the same curve of distance, faded by
     `(1 − r)⁴` with its height shrinking by `(1 − r)`, where r is a smoothstep over those 400 units. At 200
     a later wedge into the same band stepped down where the earlier one had entered (Wolfgang's case 3).
     Without this, neighbours snap back in one column.
6. **Keep a push's gain.** After a first fit, a tube pushed the way it is heading keeps the gain until
   its own curve catches up, never past its entry's height and never within its funnel.
7. **Two passes.** That first fit, averaged over six columns either side, is what each tube wants in a
   second fit. The tube's own curve is kept for its last ten columns. This takes the corners off where
   tubes meet without letting them overlap.

Dead ends the prototype went through, each with its symptom:
- Following each tube's own local streamline: the band detached at the left, and tubes squeezed to a
  line around band starts.
- Fitting tube edges instead of whole tubes: squeezes in 25 of 52 selections.
- Following the river's outer edges: 59 reversals in 31 selections.
- A per-tube release clock: tubes parted and closed again.
- Smoothing after the fit: overlaps up to 44 units.

## Interaction

- **Hover.** Hovering a wedge or its entry year gives that wedge the glow (above) and shows a tooltip in the site's tooltip, the `.work-tip`
  of `src/lib/view/tip.ts` and `src/styles/view/works.css`, following the pointer. Wolfgang asked for
  the site-wide style. It shows:
  - the influence as the panel phrases it, "Statistical Mechanics fed into Dissipative Structures &
    Synergetics" (`linkPhrase` in `src/lib/view/words.ts`);
  - its year and type label (`typeLabel`) and "Strength 9 of 10", as the panel gives it;
  - "enters where the band begins" when the entry moved;
  - the relationship's `year_note`, with `*titles*` in italics.
- **Press** (my call): pressing a wedge selects that influence, as pressing a strand does. The river
  then shows that one wedge as its counter-river, and the panel shows the influence.
- **Opening the river on a discipline** (by a link, the hash or a selection made in another view):
  the river zooms out to fit the whole river, as the Fit button does, so every wedge shows at once
  (Wolfgang, 2026-11-06). This is `reveal`'s case for a discipline, and `pnpm verify` asserts it.
- **Keyboard** (my call): a wedge is reachable by Tab when it shows, and Enter selects it, as a band is.
  This keeps the river's keyboard contract; the builder may decide the focus order.

## Where it is computed

Left to the builder, within these constraints:

- **Per drawing.** The geometry is computed for each of the river's four drawings: shape and shade or
  core and halo, Readable or True to scale. Their bands' edges differ, so each needs its own geometry.
- **SVGs stay as they are.** The river's SVGs keep their budgets (under 100 KiB gzipped, drawn within
  1.5 s at a 4× CPU throttle). The counter-river adds nothing to them.
- **Testable.** The algorithm lives in one pure TypeScript module, run under vitest. Its inputs are the
  bands' edges, centres and visible colours per column, with each band's thread.
- **My recommendation.** Have the build emit those per-column inputs for each drawing as a small file
  fetched when a counter-river is first needed, and compute the selection's geometry in the browser.
  The stack already has the exact edges (`RiverGeometry.debug.bandAt(id).edge`). Precomputing all 52
  selections' paths for four drawings would be large, and sampling the SVG in the browser, as the
  prototype does, is slower and not testable at build time.
- **Speed.** A selection's counter-river appears within 1.5 s at a 4× CPU throttle, the river files'
  own bar. The prototype's time was not measured.

## Checks

- **Tests.** The audit's checks become vitest tests over every discipline and every programme a
  discipline fed (52 selections), in all four drawings. Each must first be seen failing on a deliberately
  broken input. Thresholds as in `WORK/river/counter-river/README.md`:
  - no twist, jump or kink;
  - no squeeze and no reversal before a tube narrows;
  - the tip landing on its last column;
  - the entry angle within 0.12 of the flow;
  - no overlap between detached wedges;
  - the band touching at the left edge;
  - no parting and touching again.

  The prototype's five residues are the baseline. The build should match or better them, and a test
  may allow those named cases explicitly. The audit only ran on shape and shade, Readable, so the
  other three drawings may show residues of their own. One that is local to an entry (a small step,
  kink or entry angle, or tubes into one band touching again) may be listed as allowed. A reversal,
  squeeze, overlap, detachment or anything visible at full size goes back to Wolfgang with
  screenshots before any constant is tuned (my call).
- **`pnpm verify`.** It gains checks that the counter-river shows:
  - for a discipline selected by a link;
  - for a programme with the switch on, and not with it off;
  - not on a hover or at rest;
  - with its tooltip on hover, in the site's tooltip, and the hovered wedge's glow;
  - with the whole river fitted when a discipline link opens it;
  - with a press on a wedge selecting the influence;
  - with lit bands cut out;
  - in both themes.
- **`pnpm screenshot`** gains the counter-river's counts (wedges drawn), so a screenshot can be compared
  with the data.

## Documents to change in the same work

- `src/data/method.md`, “The timeline”: it says the disciplines are not drawn. Describe the
  counter-river instead.
- `CLAUDE.md`: the river's description and the verification list.
- `docs/data-review.md`: no change needed. It says no view draws a discipline's measurement, which
  stays true.

## Left to the builder

- Module and file names, where the computation runs (within the constraints above), the fetch and
  cache, and the SVG structure of the drawing.
- How the counter-river joins the river's `apply` and highlight cycle, and how the highlight carries
  "counter-river showing" to the river view.
- The tooltip's exact markup within the site's tooltip.
- The narrow screen (600 px and below): the river already scrolls at full size there, and nothing
  specific was asked.
