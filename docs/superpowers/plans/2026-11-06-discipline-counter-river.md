# The disciplines' counter-river – implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** draw a selected discipline (or a selected programme's discipline influences, behind a Show switch) on the river as the counter-river the design fixes.

**Architecture:** the build derives, for each of the river's four drawings, a compact *field* (every band's centre, half-height, core half and thread per 3-px column) from the stack's exact geometry, served as `/timeline/field/<file>.json`. A pure module computes a selection's counter-river from a field. A view module draws it into the river's SVG, and `river.ts` drives it from the highlight and the display state.

**Tech stack:** TypeScript, Astro static endpoints, d3 (already used), vitest, Playwright (`scripts/verify-views.mjs`).

**Spec:** `docs/superpowers/specs/2026-11-06-discipline-counter-river-design.md`. The reference implementation is `spectrum()` and `drawSpectrum()` in `WORK/river/counter-river/prototype.html`. The checks to port are in `WORK/river/counter-river/audit.mjs`.

## Global constraints

- Work on the branch `counter-river`. Never push `main` (a push deploys). Wolfgang tests before a deploy.
- The river's four SVGs, their budgets and the pin do not change. `pnpm test` keeps passing, including `tests/river/svg.test.ts`.
- All geometry is in the river's canvas units (2340 × 1361), with columns 3 apart.
- The constants are the spec's: width `120 × (0.2 + 0.8 × widthWeight(strength))`, lines `max(2, round(width / 14))`, stroke `1.1 + 0.08 × strength`, ground fill 0.12, mouth 0.92, unlit bands 0.1, funnel `clamp(2.2 × (width − entry thickness), 60, min(420, x_entry − 20))`, departure `D = clamp(|Δ| / 0.4, max(300, 2 × funnel), x_entry − 30)`, flow over ±6 columns with `exp(−((centre − entry) / 55)²)` and the target ×6, `m1` clamped to `3|Δ| / D`, pull `1 + 1e6 / (1 + d)²`, after-entry fade over 200 units (`(1 − r)⁴`, height `× (1 − r)`), detachment a smoothstep over the whole departure, keep-gain ratchet, two passes averaging ±6 columns with the last ten columns kept, entries within 60 units of the left edge skipped, shared tips within 3 units.
- British English in prose and comments. Comments state what the code does now. Commits are `area: imperative summary`, staged by path, ending with the attribution line.
- Run `pnpm check` and `pnpm test` before each commit that touches TypeScript.

## Review focus

1. **Switching reading or heights while a counter-river shows.** It must be recomputed from the new drawing's field, with no stale wedges. Task 4's verify step pins it.
2. **Switching theme while a counter-river shows.** Entry colours are read from the theme's custom properties and must repaint. Task 4.
3. **A hidden category under a selected discipline.** Wedges into hidden programmes vanish and the band restacks. If all are hidden, nothing is drawn and nothing errors. Tasks 2 and 4.
4. **A field file that fails to load.** The river keeps working with no counter-river, and the next selection tries again. Task 3.
5. **Pressing a wedge.** It selects that influence, and the river then shows that one wedge. Task 4.

---

### Task 1: The field

**Files:**
- Create: `src/lib/river/field.ts`
- Modify: `src/lib/river/render.ts` (add `field` to `RiverGeometry`)
- Create: `src/pages/timeline/field/[lens].json.ts`
- Test: `tests/river/field.test.ts`

**Interfaces:**
- Produces:
  - `interface FieldBand { id: number; cat: number; k0: number; centre: number[]; half: number[]; core: number[] | null; body: number }`. The arrays are per column from `k0`. `body` is the first column of the body; columns before it are thread. `core` is the halo's core half, or null.
  - `interface RiverField { step: 3; width: number; height: number; leftMiddle: number; bands: FieldBand[] }`. `leftMiddle` is the river's middle at x = 0, from the smoothed outline forward-filled from its first column.
  - `riverField(g: RiverGeometry): RiverField`
  - `encodeField(f: RiverField): string` and `decodeField(s: string): RiverField`, round to 0.25 px.
  - `RiverGeometry.field: RiverField`

- [ ] **Step 1: Write the failing tests** in `tests/river/field.test.ts`, over all four `RIVER_FILES`:
  - `it("matches the drawn edges")`: for every band and every 10th column of its body, `centre ∓ half` equals `debug.bandAt(id).edge(∓1, x)` within 0.5.
  - `it("carries the thread")`: for a band with a thread (Chaos Theory, id 8), columns before `body` have `half` equal to the thread's half-width within 0.25.
  - `it("has cores only with the halo")`.
  - `it("round-trips")`: `decodeField(encodeField(f))` is within 0.25 everywhere.
  - `it("stays small")`: the gzipped `encodeField` output is under 80 KiB.
- [ ] **Step 2: Run** `pnpm vitest run tests/river/field.test.ts`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement.** Sample each band's body outline (`verticalOutlineOf` over `lines`, `halfD`) and its thread (`threadLines`, `tw`), and `coreD` in the halo. Expose the thread's line and half in `render.ts`. Encode as integers ×4, delta-coded per array, in one JSON line. The endpoint serves `encodeField(cachedRiverGeometry(...).field)` for each `RIVER_FILES` entry, mirroring `src/pages/timeline/[lens].svg.ts`. Reuse the existing cache, so a cold build adds no stacking.
- [ ] **Step 4: Run** `pnpm vitest run tests/river/field.test.ts`, then `pnpm check`. Expected: PASS.
- [ ] **Step 5: Commit** `river: derive each drawing's field for the counter-river`.

### Task 2: The counter-river's geometry

**Files:**
- Create: `src/lib/river/counter.ts`
- Create: `tests/river/counter-audit.ts` (the checks, as functions)
- Test: `tests/river/counter.test.ts`, `tests/river/counter-audit.test.ts`

**Interfaces:**
- Consumes: `RiverField` (Task 1), `widthWeight` (`src/lib/influence-width.ts`).
- Produces:
  - `interface CounterInfluence { id: number; source: number; target: number; year: number; strength: number }`
  - `interface CounterTube { id: number; source: number; target: number; year: number; strength: number; entry: { x: number; top: number; bot: number; thread: boolean; moved: boolean }; width: number; funnel: number; riseFrom: number; flow: number; upper: [number, number][]; lower: [number, number][]; lines: [number, number][][]; detached: number[] }`
  - `interface CounterRiver { tubes: CounterTube[]; skipped: number[]; total: number; names: { source: number; y0: number; y1: number }[] }`
  - `counterRiver(field: RiverField, influences: CounterInfluence[], lens: Lens): CounterRiver`. The core is the entry in the halo.
  - `COUNTER` (the constants above)
  - `auditCounter(c: CounterRiver): string[]`, from `counter-audit.ts`, with the README's thresholds.

- [ ] **Step 1: Write the check tests** in `tests/river/counter-audit.test.ts`. Each check reports a hand-made tube that breaks it, and passes an unbroken one:
  - twist (upper below lower);
  - x going back;
  - jump over 6;
  - kink over 1.2;
  - squeeze under 60 % before the funnel;
  - reversal over 4 before the funnel;
  - tip jump over 6;
  - entry slope off the flow by over 0.12;
  - overlap over 0.5 between detached tubes;
  - a gap over 0.5 at the left edge;
  - parting over 3 and touching again under 0.5.
- [ ] **Step 2: Run** `pnpm vitest run tests/river/counter-audit.test.ts`. Expected: FAIL (module missing). Then implement `counter-audit.ts`, and the same command gives PASS.
- [ ] **Step 3: Write the failing geometry tests** in `tests/river/counter.test.ts`. Selections come from `loadModel()`: each discipline with its influences into programmes, and each programme with the influences into it from disciplines (52).
  - `it("draws every selection cleanly in <file>")` for each of the four files: `auditCounter` is empty, apart from an `ALLOWED` list naming residues local to an entry. The spec's rule: a reversal, squeeze, overlap or detachment is never allowed. Report those to Wolfgang.
  - `it("lands on the entry")`: each tube's last upper and lower points equal its entry's top and bottom, at `xOf(year)`, or at the band's first column when `moved`.
  - `it("skips the left edge")`: Statistical Mechanics (21) → Phase Transitions (22), 1925, is in `skipped`.
  - `it("gives Statistical Mechanics and Dynamical Systems no reversal")` in shape and shade, Readable.
  - `it("keeps a strong early influence wide")`: for Chaos Theory (8), the Dynamical Systems tube is at full width (≈100) 300 units before its funnel.
  - `it("draws nothing for no influences")`.
- [ ] **Step 4: Run** `pnpm vitest run tests/river/counter.test.ts`. Expected: FAIL.
- [ ] **Step 5: Implement** `counterRiver` by porting `spectrum()` from the prototype.
  - Read bands from the field, not from SVG sampling.
  - Each entry's top and bottom are `centre ∓ half` (`∓ core` in the halo) at `xOf(year)`, or the thread's, or the band's first body column when `moved`.
  - The smoothed band centres for the flow average ±5 columns.
  - Keep the two-pass fit, the ratchet and the after-entry fade exactly as the spec lists them.
- [ ] **Step 6: Run** `pnpm vitest run tests/river/counter.test.ts`, then `pnpm check`. Expected: PASS. Write any residue on the `ALLOWED` list into the commit body.
- [ ] **Step 7: Commit** `river: compute the disciplines' counter-river from a field`.

### Task 3: Drawing it in the river

**Files:**
- Create: `src/lib/view/counter.ts`
- Create: `src/styles/view/counter.css` (imported by `src/styles/main.css`)
- Modify: `src/lib/view/river.ts` (`loadRiver`: fetch the field, draw on `apply`, the band opacities, `reveal`)

**Interfaces:**
- Consumes: `counterRiver`, `CounterRiver` (Task 2), `decodeField` (Task 1), `Highlight`, `ViewData`.
- Produces:
  - `counterOf(h: Highlight, data: ViewData, display: DisplayState): CounterInfluence[]`. With a discipline selected, its influences into shown programmes. With a programme selected and `display.disciplineInfluences`, the influences into it from disciplines. With an influence from a discipline selected, that one. Otherwise `[]`.
  - `drawCounter(svg: SVGSVGElement, c: CounterRiver, lit: ReadonlySet<number>, data: ViewData): void`. It clears and draws `<g class="pcounter">` before the first `.plabels`, with:
    - a mask cutting out the lit bands' bodies and windows (cores only in the halo);
    - one opaque group per discipline at opacity 0.12 in `var(--cat-N-ink)`;
    - each tube's rise gradient into the band's colour, read from the SVG's `river-s-N`, `river-t-N` or core fill at the entry, at its body opacity over `--bg`;
    - the lines with their gradient;
    - the names and years.

    Each tube is `<g class="pwedge" data-id="<relationship id>" tabindex="0" role="button" aria-label="<source> fed into <target>, <year>">`.
  - `.pcounter` hides when the counter-river is empty.

- [ ] **Step 1: Implement `counterOf` and `drawCounter`.** The colours come from the gradients the SVG already carries, so a theme change repaints through the custom properties. Then in `river.ts`:
  - **Field.** Fetch `/timeline/field/<file>.json` once per file, on the first non-empty `counterOf`.
  - **Failure.** A failed fetch draws nothing, logs nothing to the console as an error, and is tried again on the next apply.
  - **Recompute.** Compute and draw on every `apply`, and after `setLens` or `setHeights` insert a new SVG.
  - **Opacities.** While the counter-river shows, set `--o` to 1 on lit bands and 0.1 on the rest, after `applyRiver`.
  - **Reveal.** `reveal` for a discipline calls `drawn.reset()`, the fit.
- [ ] **Step 2: Run** `pnpm check && pnpm test`. Expected: PASS.
- [ ] **Step 3: Look at it.** `pnpm build && pnpm preview`, then `pnpm screenshot 'http://localhost:4321/#p21' .superpowers/cr-21.png`, and the same with `--dark`, and for `#p20` and `#p42`. Read each image. The drawing should match the prototype's (`WORK/river/counter-river/prototype.html`).
- [ ] **Step 4: Commit** `river: draw a selected discipline's counter-river`.

### Task 4: Switch, hover, tooltip, press and keyboard

**Files:**
- Modify: `src/lib/view/types.ts` (`DisplayState.disciplineInfluences: boolean`)
- Modify: `src/pages/index.astro` (a switch `{ id: "optDisciplineInfluences", label: "Discipline influences", views: ["river"], on: false }`)
- Modify: `src/lib/view/page.ts` (initial `disciplineInfluences: false`, `wireToggle("optDisciplineInfluences", (disciplineInfluences) => setDisplay({ disciplineInfluences }))`; `showLayerFor` does not turn it on)
- Modify: `src/lib/view/interact.ts` (`targetOf`: `.pwedge` resolves to `{ kind: "relationship", id }`, ahead of `.pbar`)
- Modify: `src/lib/view/tip.ts` (`wireInfluenceTip(root: HTMLElement, data: ViewData)`: over `.pwedge` or its year, the `.work-tip` shows `linkPhrase` wording, the year, `typeLabel`, "Strength N of 10.", "Enters where the band begins." when moved, and `prose(yearNote)`)
- Modify: `src/lib/view/counter.ts`, `src/styles/view/counter.css` (the hover glow: the filter `river-counter-glow`, dark blurs 4 and 12 with the narrower merged twice, light 6 and 14, on the hovered wedge's lines only, with line opacities 0.22 → 0.75 in the dark theme)
- Test: `scripts/verify-views.mjs`

- [ ] **Step 1: Write the failing verify checks** in `scripts/verify-views.mjs`, in the river section, each asserting on the DOM:
  - **Discipline link.** A link to Statistical Mechanics opens the river fitted, as at Fit, with `.pcounter .pwedge` counting 6 and a "Statistical Mechanics" name text.
  - **Programme, switch off and on.** `#p17` with the switch off has no `.pwedge`. With it on, 3 wedges. Following a discipline link leaves the switch off.
  - **Nothing at rest or on hover.** No `.pwedge` at rest, or while a band is hovered with nothing selected.
  - **Tooltip and glow.** Hovering a wedge shows `.work-tip` containing "fed into" and "Strength", and gives that wedge, and only it, the class `is-hot`.
  - **Press.** Pressing a wedge selects the influence (the hash names it), and one `.pwedge` remains.
  - **Keyboard.** Tab reaches a wedge, and Enter selects it.
  - **Cut-out.** The lit bands are in the counter-river's mask.
  - **Hidden category.** Hiding Ecology & Earth Systems drops the wedge into Ecological Economics, leaving 5.
  - **Reading and heights.** Switching to core and halo, and to True to scale, redraws: the wedge count stays and the paths differ.
  - **Theme.** Switching theme changes a wedge's computed entry colour.
- [ ] **Step 2: Run** `pnpm build && pnpm preview` and `pnpm verify`. Expected: the new checks fail.
- [ ] **Step 3: Implement** the switch, the `.pwedge` target, the tooltip and the hover glow, the latter as `is-hot` on the wedge, wired in `counter.ts` with `pointerenter` and `pointerleave`, and on focus.
- [ ] **Step 4: Run** `pnpm check && pnpm test && pnpm build && pnpm preview && pnpm verify`. Expected: all pass.
- [ ] **Step 5: Commit** `river: switch, tooltip, glow and selection for the counter-river`.

### Task 5: Counts, visual test and documents

**Files:**
- Modify: `scripts/screenshot.mjs` (print `wedges drawn: N` from `.pcounter .pwedge`)
- Modify: `src/data/method.md` (“The timeline”: replace "the disciplines are not drawn" with a short account of the counter-river), `CLAUDE.md` (the river paragraph, the Show switches, the verification list, `field.ts` and `counter.ts`)
- Test: screenshots

- [ ] **Step 1: Add the count**, then run `pnpm screenshot` for `#p21`, `#p20`, `#p8` (with the switch on through the URL if `verify` sets it, or `localStorage`) and `#p42`, in both themes and in all four drawings (`--lens=halo`, `--heights=scale`). Read every image. Each wedge should land on its band and no bend should be visible. Compare the counts with the data: 6 for Statistical Mechanics, 8 for Dynamical Systems, 1 for Earth System Science.
- [ ] **Step 2: Update the documents.** Grep for "not drawn" and "disciplines" in `src/data/method.md` and `CLAUDE.md`, and fix every claim the feature changes. `docs/data-review.md` stays. Run `pnpm test`, because the method page's figures are tested.
- [ ] **Step 3: Commit** `docs: describe the counter-river` together with the screenshot count change.
- [ ] **Step 4: Have an independent reviewer** check the branch, follow up its findings, and re-run `pnpm check`, `pnpm test` and `pnpm verify`.
