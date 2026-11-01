# Review of 66adc9dd (independent, read-only, 2026-10-23)

Measured against the preview on :4330, Chromium 1243 and Firefox 155, fitted river at 1500 × 1000.

1. **Medium: the hover sticks after one move out of the river from a gap** (`interact.ts:106`). `leave` calls `targetOf(e.target)` without coordinates, so the SVG background reads as null and it returns early. A hover that `nearBand` gave stays when the pointer leaves the SVG in one move (a flick to the masthead or panel, or out of the window): 6 of 6 in both engines. The control, leaving from inside a band, clears 3 of 3. Fix: in `leave`, treat a `pointerout` from the SVG itself, with `shown` set and `relatedTarget` outside the SVG, as leaving a mark (`pointed = null`, schedule the clear).
2. **Medium: the probe sees only `.pbody`** (`interact.ts:42`). Threads, halo cores and ancestor marks are `.pbar` without `.pbody`, and they lie on top where they are. The probe skips them and returns a farther band or none. Of the gap points with any band layer within 6 px, 16 % (shade) and 23 % (halo) get another band or none. In a slow sweep a thread flips the preview A→B→A, and 1 px from a thread the preview falls back to rest. Fix: `.closest(".pbar:not(.pworks)")`; labels already take no pointer.
3. **Low: the decade lines take the pointer** (`.paxis line`, stroke painted, `river.css:49`). That leaves a 1-px column per decade in every gap that is neither background nor band. A press there clears the selection (4 of 4, within 2 px of a band), and the hover stays. Fix: `.priver .paxis { pointer-events: none; }`.
4. **Low: the verify check uses the same `.pbody` probe as the code**, so it cannot catch item 2. It does fail on the code before the commit, where every gap press cleared: hash "" against `#pN`, hover "none". The far-point check passes on the old code too. `interaction-audit.md` says 12 points are pressed, but the check accepts 8.
5. **Low: the cost.** Twelve `elementFromPoint` calls take about 1.5 ms per probe at 1× in Chromium, and `pointerdown` runs the probe twice (`selectionOf`, then `targetOf`, line 144). Compute the target once.

**Clean:**
- The preload's credentials match the fetch, so it is reused. On `#lifecycles`, Chromium makes one request (the preload) and no fetch.
- On a bare URL the warm fetch runs once, and opening the tab fetches nothing more.
- An aborted warm fetch is tried again by the tab, which draws in both engines.
- `warmed` runs once, and costs no request when Lifecycles is the first view.
- No race: `anchorWorks` reads the page's data in place. The page's `ready → apply` runs before the view's redraw, which redraws the selected panel last.
- Keyboard and focus are unchanged.
- `nearBand` cannot fire outside `#river-area`.
- `CLEAR_DELAY` holds no flicker of its own; the only flicker is item 2's.
- `inSvg` and `CLICK_SLACK` hold.
- A tap in a gap now selects, as intended.

**Docs:** CLAUDE.md's “the background within 6 px … gives it to the nearest band” overstates until items 2 and 3 are fixed.
