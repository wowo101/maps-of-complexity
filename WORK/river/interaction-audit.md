# River interaction audit (2026-10-22, branch lane-compare at 1b56dffd)

Status: complete. Each symptom has a cause with evidence and a fix; the ranked improvements
follow. Improvements 2, 5 and 6 are superseded by the hover at rest (the last section), which
cuts a sweep's raster work by 90 % and its main-thread time by half.

How it was measured: the branch built into a scratch outDir and served on 127.0.0.1:8871; the
same probes run against 8ad78501 (2026-10-21 00:31, the last commit before the 10-21 interaction
changes: lit strands unsaturated, lifted under the labels, the own-band press, the pointermove
re-check, labels on demand, lazy details; 47 programmes against 50 now) built from a scratch
worktree on 8872. Headless
Chromium 1243 at 1500 × 1100, the river fitted on a bare URL. Real pointer input only
(`page.mouse`, or `Input.dispatchMouseEvent` through CDP paced in real time where Playwright's
waits for a frame would hide a race); assertions on the hash, the panel's heading, `--o` and the
classes on `.pbar`/`.pconn`, and an event log captured on `#river-area`. The probe scripts were
throwaway and are not kept. Raster times are software raster (headless); they
show proportions, not what a GPU-rastering browser on Wolfgang's machine takes.

## Symptom 1 – a hovered band does not stand out; the rest is only slightly dimmed

**Cause.** The hover works as the code intends – and the code gives the hovered group no mark of
its own. With nothing selected, `computeHighlight` (src/lib/view/highlight.ts:122–124) keeps the
hovered band and its direct neighbours at opacity 1 – exactly their resting opacity – and
multiplies everything else by `HOVER_BACKDROP` = 0.7. The river writes `is-lit` on the group's
bands (`applyMarks`, highlight.ts:175) but no rule in `river.css` reads `.pbar.is-lit`. The only
cue the group had was `filter: saturate(1.6)` on lit strands, which 2593d7fe (2026-10-21, “draw
lit strands in their colours at rest”) removed, on the argument that the lifted strands already
read as lit “against the faded rest” – true for a selection (unconnected bands at 0.16, their
strands at 0.06), not for a hover (everything outside the group at 0.7 of its resting strength).

The design Wolfgang remembers is the timeline's (removed 1ed7c86a, 2026-10-19; it was the opening
view until 9c022a5f, 10-17): `.ptimeline .pbar.is-lit .pbar-shape { filter: saturate(1.7)
brightness(1.06) }`, a 1.25 px `var(--fg)` hairline on lit bars, `saturate(1.6)` on lit
influences, the rest stepping back through `--o`. The river never carried the band part.

**Evidence.** `hover.mjs`, 12 hovers on bands 12, 1, 7 and 18: every one sets `hover-band`, lights
the band and its neighbours (`is-lit`, `--o` 1) and puts the rest at `--o` 0.70 (e.g. band 1:
13 bands at 1.00, 37 at 0.70) – correct by the code, 12/12. The 8ad78501 build gives the same
numbers (9/9). Screenshots: `WORK/river/interaction-audit/s-cur-rest.png` and
`s-cur-hover12.png` (this branch), `s-old-hover12.png` (8ad78501, saturated lit strands): the
current hover leaves band 12 and its neighbours exactly as at rest.

**Fix (a design choice for Wolfgang).** Give the hovered group a mark again, preferably without
filters on bands (a filter on a long band group is likely costly to raster; not measured here):
- a hairline on the hovered band – write `is-hovered` from `ParadigmState.hovered` in
  `applyMarks` and add `.priver .pbar.is-hovered .pbody { stroke: var(--fg); stroke-width: 1 }`,
  as `:focus-visible` already does (river.css:46);
- and a stronger backdrop in the river alone, for example 0.4 instead of 0.7 for paradigms and
  their strands (a per-view factor passed into `computeHighlight`, or a river-only constant),
  so the neighbours at 1 read as the group;
- or restore `saturate()` on lit strands only (cheap: a handful of strands), if the colour
  objection of 2593d7fe can live with it.

**Secondary finding – the panel's hover preview dies after a panel action.** After “Clear
selection” pressed with the mouse, or a paradigm selected from a link in the panel and then
Escape, `renderPanel("select")` focuses the panel's `h2` (page.ts:138–143, focus inside the
panel), and from then on `renderPanel("hover")` returns early (page.ts:129) on every hover
until the reader clicks something outside the panel. The map still highlights; the panel stays
on “How to read the river”. Reproduced by `sequences.mjs` (`after Clear selection button:
heading="How to read the river"`, `activeElement` = the panel's H2; the same after a panel link
and Escape). Fix: focus the heading only when the selection was made from the panel with the
keyboard (`:focus-visible` on the pressed button), or make the hover rule “the keyboard is in the
panel” test `panel.matches(":focus-within")` together with the last input being a key, or blur
the heading on the next pointerover of the map.

## Symptom 3 – a click on a band sometimes needs a second click

**Cause.** A press that comes soon after the pointer reaches a band races the hover's redraw. The
hover (`pointerover` → `onHover` → `applyRiver`) changes what lies under the stationary pointer:
the band's works' lines appear (`.pwork-links.is-on` while the anchor is hovered, river.ts:66,
each with an 8 px transparent hit stroke, works.css `.pwork-hit`), a strand's copy over the band
(`pover`) is hidden or shown (`.pover.is-lit { display: none }`), or, while a selection is on, a
strand is lifted over the point with pointer events. In the logs Chromium moves a still pointer's
target to the new element only at a later frame (the `pointerout`/`pointerover` pair arrives after
the `pointerdown`), and the river's frames after a hover take 60–140 ms here (more on a slower
machine, see symptom 2). When the press falls inside that window, `pointerdown` goes to
the band and, after the late boundary update, `pointerup` to the new element; the `click` is then
dispatched to their common ancestor (`g.pzoom` or the SVG), `selectionOf` returns null
(interact.ts:39–44) and `toggle(null)` (page.ts:167) **clears the current selection**, or does
nothing when none was set. A quick retry within the double-click interval arrives with
`detail` 2 and is dropped by `if (e.detail > 1 …) return` (interact.ts:88), so the reader may need
a third press or a pause (`detail.mjs`: a second press 150 ms after the first logs `click bar1
detail=2` and changes nothing).

This is the mechanism 81f7ffbf (2026-10-14) fixed for focus and touch – a DOM change between
mousedown and mouseup sends the click to the common ancestor – coming back through the hover
itself whenever the hit test lags the DOM.

A second, simpler path ends the same way: **a hand that moves a pixel or two during the press**.
At the fitted scale many bands are a few pixels high, so a press near a band's edge comes up on
the background; `pointerdown` was on the band, `pointerup` on the SVG, the click goes to the SVG
and `toggle(null)` clears the selection (or does nothing). A browser counts such a press as a
click; the river throws it away.

A third: a work's line lies over the band at the point pressed. The lines of the selected band's
works (and of the hovered band's) are drawn above everything (`links` after `layers` and `marks`,
src/lib/river/svg.ts:202, 211) with an 8 px hit stroke, so a press on another band there
activates the work's anchor – with that band selected, it toggles it off.

**Evidence.** `human.mjs`: 120 clicks paced like a person (moves every 8 ms along a path from the
last point, a 120 ms pause, a 90 ms press), each at a point where the band's own body is on top at
rest, selections chaining from one click to the next. Every miss below with a selection on cleared
it; with none, nothing happens.

| run | one click selects | misses: race (`click g`) | off the edge (`click svg`) | work line on top |
|---|---|---|---|---|
| unthrottled, still during the press | 119/120 | 0 | 0 | 1 |
| unthrottled, 2 px movement during the press | 111/120 | 3 (2 work lines appearing, 1 strand copy) | 4 | 2 |
| CPU ×4, 1 px movement | 115/120 | 3 | 1 | 1 |
| 8ad78501, CPU ×4, 1 px movement (run beside a trace) | 117/120 | 0 | 2 | 1 |

A race in the log: `pointerdown bar7 | focusout bar71 … | pointerout bar7 <-> work82 | pointerover
work82 | moved 37 | pointerup work82 | click g detail=1` – the press went down on band 7, the
hover had just shown a line of one of band 7's works under the pointer, the late boundary update
moved the release onto it, the click went to `g.pzoom` and band 71's selection was cleared. In
every `click g` and `click svg` miss the `pointerdown` target was the intended band, so activating
the pointerdown target would have selected it (7 of the 9 misses of the 2 px run).

Regression? Not in the mechanism: 8ad78501 (before the 10-21 interaction commits) misses the same
ways (3/120 against 5/120 at ×4, too few to separate). What has grown is the cost of each hover
(symptom 2), which widens the race window. Playwright's own `mouse.move`/`mouse.click` waits for a frame after each event and hides
the race entirely: 60/60 centreline clicks pass and 209/220 clicks sampled over the bands' areas,
the misses there all at points where a strand's copy is on top at rest (the strand is what the
reader sees there). `pnpm verify`'s one-click checks therefore cannot catch this; a check needs
CDP input paced in real time and a pixel or two of movement during the press.

**Fix.** Make activation independent of what `click` is retargeted to:
1. In `wireMap` (interact.ts:87–90), take the selection at `pointerdown` (`selectionOf(e.target,
   e)` and the point) and activate it on the `click` that follows when the pointer moved less than
   about 5 px; fall back to the click's own target only when there was no recorded press (a
   keyboard-made click). A press then selects what it went down on, whatever the hover redrew
   and wherever a trembling hand released it.
2. Clear the selection only from a press that went down on the background, never from a click
   retargeted to `g.pzoom` or the SVG after a press on a mark.
3. Narrow the `detail > 1` guard (interact.ts:88) to a second press on the same target, so a quick
   retry on a band after a lost click counts.
4. Take the works' lines out of the hit test where they were not asked for: they are drawn above
   every band; let `.pwork-hit` take the pointer only on the work's own hover or with its anchor
   selected, not while the anchor is merely hovered (river.ts:66 shows them on `anchor.hovered`),
   or draw the hit strokes beneath the bands' bodies. This removes both the race in which a line
   appears under the pointer and part of the band → work hover flips (symptom 1's sweep: 37 of
   2 156 centreline points hovered a work instead of the band).

Item 1 alone covers every `click g` and `click svg` miss measured; item 4 the line-on-top ones.

## Symptom 2 – responsiveness is flaky

**Cause.** Every change of what the pointer rests on redraws the whole river, and the pointer
changes it about twice per band it crosses.

1. *Each hover change repaints and re-rasters everything visible.* The hover multiplies every
   band and strand outside the group by 0.7, so the opacity of ~280 elements changes (measured:
   1 137 style changes and 208 node moves for 4 band-to-band hovers), all their tiles are
   invalidated, and the masks of the strands touching the group switch on (`is-faded`). Measured
   input to screen, unthrottled on this desktop with software raster: a hover onto a band
   114–183 ms to its first frame and up to 265 ms to the frame after its last raster task, with
   180–410 ms of raster CPU; a click selecting a band 116–142 ms. While the pointer sweeps across
   bands, main-thread frames take a median 56–63 ms (p90 68–80, max 113–140; style recalculation
   10–13 ms, commit 6–8 ms, paint 5–7 ms per pass) – 15–18 frames a second. The handler itself is
   10–22 ms (35–106 ms at CPU ×4): `applyRiver` about 60 % of it (its own code, `setProperty`,
   `querySelectorAll` and `classList.toggle`), then `renderPanel("hover")` rebuilding the
   paradigm's whole panel, then `computeHighlight`. Moves inside one band cost nothing comparable
   (frames median 2 ms, hit testing ~1 ms a move, the `elementsFromPoint` re-check over lifted
   strands included), so the pointermove path is not the problem.
2. *Half the hover changes are the hover going back to rest in a gutter.* `leave`
   (interact.ts:63–68) clears the hover as soon as the pointer is over the background, so crossing
   the 2–4 px gutter between two adjacent bands runs a full apply to the resting state and a second
   to the next band; when a frame lands in between, the whole river flashes back to full strength.
   A vertical sweep across the fitted river (`crossing.mjs`, four columns): 14/49/78/77 panel
   rebuilds, of which 7/27/42/40 were returns to rest between two marks – roughly one wasted
   repaint for every useful one, and a visible flicker.
3. *The hover flips between a band and its own works.* A band's hover shows its works' lines
   (8 px hit strokes, drawn above everything); the pointer on one becomes a work's hover, which
   lights only the anchor and the work's programmes and hides the band's other lines; off the line
   the band's hover returns and shows them again. Along a band's centreline 37 of 2 156 sampled
   points hovered a work rather than the band (`sweep.mjs`), each flip a full repaint.
4. *A lost click looks like no response* (symptom 3), and its retry within the double-click time
   is dropped (`detail > 1`).

Against 8ad78501 the per-hover cost is the same within noise (frames median 54 against 56 ms,
both traced while another probe ran; hover latencies 98–155 against 114–183 ms to the first frame), so this is the river's standing cost at 50 programmes and 6 390 elements,
not a step introduced on 10-21. Raster in a GPU-rastering browser is cheaper than these software
numbers; the proportions (full repaint per change, two changes per crossing) hold.

**Fix.** In order of effect: defer the hover's clearing (improvement 2), stop the work lines
taking the pointer on a band's hover (improvement 4), then reduce the work and the repaint of each
change (improvements 5–7).

## Improvements, ranked by effect

1. **Activate what the press went down on** – src/lib/view/interact.ts:87–90. Record
   `selectionOf(e.target, e)` at `pointerdown`; on `click`, use it if the pointer moved under
   ~5 px; clear only from a press that went down on the background. Fixes every `click g` and
   `click svg` miss of symptom 3 (7 of 9 in the 2 px run) and stops a lost click from clearing the
   selection. Narrow the `detail > 1` guard to the same target.
2. **Defer the clear in gutters** – interact.ts:63–68. On `pointerout` to a non-mark, schedule
   `onHover(null)` ~80–120 ms later and cancel it on the next `enter`; clear at once on
   `pointerleave` of the area. Removes about half of all hover applies and panel rebuilds on a
   sweep and the flash to rest between adjacent bands. Add a `sameTarget(t, current)` guard in
   `enter` and in the `focusout` branch so a repeat of the current hover (another child of the same
   band, or `onHover(pointed)` on every press that blurs a band, interact.ts:67) runs nothing.
3. **Give the hovered group a mark** – highlight.ts:72, 122–124; river.css. A hairline on the
   hovered band (`is-hovered` from `ParadigmState.hovered`, styled as `:focus-visible` at
   river.css:46) and a river-specific backdrop nearer 0.4 than 0.7; or `saturate()` back on the
   few lit strands. Restores symptom 1's design.
4. **Works' lines out of the band's hover hit test** – river.ts:66, works.css `.pwork-hit`,
   svg.ts:202/211. Show the lines on the anchor's hover if wanted, but let only the work's own
   hover or a selection give their 8 px hit strokes pointer events (or draw the hit strokes beneath
   the bodies). Removes the line-on-top misses, the race through appearing lines and the band ↔
   work flips.
5. **Write only what changed in `applyRiver`** – river.ts:55–105, highlight.ts:168–180. Chromium
   already drops style writes that do not change the value (0 of 1 137 were no-ops), so the gain is
   JavaScript, not raster: skip `setProperty`/`toggle` by comparing with the last written state
   held in a `WeakMap`, iterate cached node lists instead of four `querySelectorAll`s per apply,
   and compute the `.pwork-links` state only for works whose anchor or ends changed. `applyRiver`
   with its `setProperty`, `querySelectorAll` and `toggle` calls is about 60 % of the JavaScript
   in the profile of a hover sweep (1.25 of 2.0 s self time); how much a diff saves is not
   measured. The root classes `has-selection` and `hover-band` (river.ts:75–76) serve one rule
   about lifted strands; setting them on `.plift` instead would keep their style invalidation to
   that group (small).
6. **Debounce the panel preview** – page.ts:182–189. `renderPanel("hover")` rebuilds the
   paradigm's full panel on every hover change (twice per crossing today). Render the preview
   after the hover has rested ~120 ms, or cache one built node per paradigm (the content changes
   only with `details.ready`). In the CPU profile of a hover sweep the panel's DOM building and
   `computeHighlight` together are about a sixth of the JavaScript; also fix the focus trap
   (page.ts:129, 138–143) from symptom 1.
7. **Make the hover's dimming cheap to raster** – a larger change, to be tried on a branch with
   the latency probe before adopting: draw the backdrop as one veil (an HTML overlay with
   `will-change: opacity` and the surface colour at 30–60 %) above the SVG, and the hovered group
   (`<use>` of its bands' bodies and its lifted strands) in a small overlay SVG above the veil.
   A hover then re-rasters the group's area instead of the whole visible river; the selection's
   graded fade can stay as it is.
8. **Pinch zoom by transform, size at the end** – river.ts:185–197, 212–222. Each ctrl+wheel
   event resizes the SVG, rewrites the axis strip's `innerHTML` and forces layouts
   (`getBoundingClientRect`, `getComputedStyle`, `scrollLeft`): handler median 23 ms, frames
   median 42 ms, 66 layouts for 22 handled events (`pinch.mjs`). Scale the SVG with a CSS
   transform during the gesture and set its size once it pauses (~150 ms), or at least coalesce
   `at()` to one call per animation frame.
9. **Tooltip writes per move** – tip.ts:34–52. Every pointermove over the area writes
   `tip.hidden = true` even when hidden, and over a precursor mark rebuilds its node on each move.
   Return early when nothing changes. Small.

Not found: no `is-through` class exists in the code or its history (the brief named it). The
pointer-events rules in play: `none` on `.priver .is-hidden`, on lifted strands during a band's
hover with no selection (`.priver.hover-band:not(.has-selection) .plift .pconn`), on `.plabel`,
`.pwork-link` and `.pwork-end`; `stroke` on `.pwork-hit`.

## What a check for these needs

`pnpm verify`'s click checks go through Playwright's `mouse.click`, which waits for a frame
between events and cannot see the race or the moving hand. A check that can fail on today's code:
CDP `Input.dispatchMouseEvent` paced in real time (moves every 8 ms, press without waiting, 90 ms
hold, 2 px of movement during it) over a hundred points sampled inside bands' bodies, asserting
the hash after each; today it fails at 111/120 (`node_modules/.audit-scripts/human.mjs 1 120 90
120 2`). For symptom 1 a DOM check of the hovered band's hairline class and the backdrop's `--o`.
For the gutters: a vertical sweep counting panel rebuilds against distinct marks.

## Gaps between bands, and Firefox (2026-10-23)

**Report**: clicking a band still does not reliably select it (Wolfgang, on Zen, a Firefox browser).

- **The engine is not the cause.** With Playwright's Firefox 155 beside Chromium 1243, presses at points where a band
  lies on top at rest select it in both: 120 of 120 random points, nothing selected and with a selection, with a
  pause before the press and without. Hit tests that look like Firefox misses come from fractional test coordinates
  within a pixel or two of a band's edge, which Firefox rounds to whole pixels; points 3 px inside give 43 of 43.
- **The gaps are.** In the fitted river, the view a bare link opens, a quarter of the area between the outermost
  bands is background (0.23 of a column sampled every 37 px), a band shows a median 10 px of height and a tenth of
  them 4 px or less, and 7 of the 50 have no spot 7 px tall. A press there, or a pixel off a thin band, lands on
  the background and clears the selection.
- **Fix**: a press or hover on the background within 6 px above or below a band goes to the nearest band, any of
  its marks counting (body, thread, a halo's core; above first on a tie; `nearBand` in `src/lib/view/interact.ts`);
  farther off it is the background. The decade lines take no pointer, so they leave no 1 px column in a gap. A
  hover a band's reach gave clears when the pointer leaves the river in one move. `pnpm verify` presses up to 12
  gap points (10 at least) and one farther than 6 px from every band, and moves out of the river from a gap; the
  review of the first version is `review-66adc9dd.md`.

## Pinch in Zen (2026-10-23)

**Report**: a pinch over the river zooms the page in Zen 1.23 (Wayland). Firefox turns a native trackpad pinch over an
area with a non-passive wheel listener into ctrl+wheel events for the page and zooms only if the page lets them pass.
Injected into a headless Zen through Marionette (`windowUtils.sendNativeTouchpadPinch`, `zen-pinch/zen_pinch_map.py`),
at 12 ms steps: over the river every step reaches the page as ctrl+wheel and is cancelled, and the page stays at 1.0;
over the masthead the page zooms to 1.6. On the site as deployed (017068fe) the pinch zoomed the page over the sticky
map head that lies over the river's top once it is scrolled into view (the tools, the search field, the year strip),
and nowhere over the river itself. A non-passive listener on the whole map column (`page.ts`) cancels it there and over
the Lifecycles view: every spot holds at 1.0 on the branch.

## Hover at rest (2026-12-08)

**Report**: hovers respond late and sometimes flip back and forth; they also respond too eagerly when the
pointer moves slowly towards a fiddly target; thin strands are hard to hit; a hovered strand, or any hover
over a selection, leaves the panel alone (Wolfgang).

- **Cause.** Each hover change re-fades every band and strand on screen, so the browser redraws the whole
  visible river. Headless Chromium, 1920 × 1200, one change: about 80 ms of main thread (script 17, style 16,
  layout 12, paint 19) and 370 ms of software raster; headless Firefox 70 ms median to its painted frame.
  Switching off masks, filters or gradients changes this little: the cost is the number of marks changed.
  The hover logic itself ends on the right band (60 of 60 quick moves in Chromium, 59 of 60 in Firefox);
  the flip-back is each band crossed on the way drawn in turn, at that cost.
- **Fix.** The preview of what the pointer is on follows only once the pointer rests (nothing marks it
  before: an outline drawn at once, white in the dark theme, was tried and dropped, Wolfgang 2026-12-09), 100 ms after it last moved 4 px
  (`interact.ts`). The panel previews a hover over a selection too, and a hovered strand; over a selection
  only a hover the pointer moved into on the view's surface previews, and a hover from a view that reports
  as the pointer passes (Lifecycles, network) waits 100 ms (`page.ts`). A strand's ribbon, widened by 4 px
  either side beneath the bands, takes the pointer beside it.
- **Measured** (headless Chromium, 1920 × 1200, one vertical sweep across the fitted river ending at rest,
  before → after): at 300 px/s main thread 2.7 → 1.1 s, raster 5.6 → 0.7 s; at 100 px/s main thread 5.2 →
  2.4 s, raster 10.5 → 0.6 s; full previews 18–24 → 1. A settled hover costs what it did. At 40 px/s and
  slower the pointer counts as resting and each band previews. Strands under 160 px² of their own area on
  screen gain 2.7 times their pointer area; a press 3 px beside a 1 px strand selected the band below it
  before and selects the strand now.

