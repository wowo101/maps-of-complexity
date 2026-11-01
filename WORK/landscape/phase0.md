# Phase 0: the timeline removed

**Done (Wolfgang's decision of 2026-10-19).** The timeline is gone from the code, so the restructure and
the extension in `overview.md` met no timeline in the data work. Its code is recoverable from the local
tag `archive/timeline` (commit 5d2130c5).

- **Removed**: `src/lib/layout/` (engine, lanes, entry, connections, checker, structure, strength,
  cache, pin, marks, `pinned.json`), the timeline's view modules (`timeline.ts`, `draw.ts`,
  `zoom.ts`, `params.ts`, `view-layout.ts`, the bar marks of `works.ts`), `timeline.css`, the
  layout and lab scripts (`layout-stats`, `layout-pin`, `layout-lab`, `layout-lab-shots`,
  `scripts/lab/`) with the dev server's lab middleware, `tests/layout/`, `tests/lab/`, the
  timeline's parts of other tests, the CONFIG entries only the timeline read (`dimensions`,
  `timeline`, `layout`, `geometry`, `ui`), the Peaks display state, and the relationships'
  `timeline` flag in the schema and the data.
- **Where the shared pieces live**: `decadeTicks` in `src/lib/river/decades.ts`; `ZoomControl` in
  `src/lib/view/types.ts`; the work lines' highlight in `applyRiver`; the Lifecycles view's mark radius
  in it; the works' tooltip in `src/lib/view/tip.ts`; the data's year range and ongoing end in
  `CONFIG.years`.
- **The river is self-sufficient**: its solve's braid starts from the river's own pinned band order
  (`seedOrder` in `scripts/river/order.ts`, a new programme after its strongest partner), and
  `pnpm river-solve --reorder` runs without the timeline.
- **The removal changed no other view**: the river's SVGs built from a cold cache were byte-identical
  to the starting commit's, and `pnpm verify` lost only its three timeline-only checks. The view
  surface is always a `div`, and the category tokens are fill and ink.
