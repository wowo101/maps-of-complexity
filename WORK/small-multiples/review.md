# Lifecycles view: independent review

**Every finding is fixed but one, left open: the 10 px year labels in `--fg-3` are 3.20:1 in the light
theme.** What the review and its fixes established:

- **The empty panel's key uses the method page's wording**: uptake “how much the wider literature uses
  the programme's name, draws on its founding works and writes about it in books”, generativity “how
  much new work of note the programme itself produces – its core work among the most cited in its
  field”. G is an amount, not a proportion: 0.7 times the top-decile core works per million works of
  the home fields, plus 0.3 for the canon's own publication years, so a programme with few works, all
  highly cited, scores low.
- **Method page**: each index already allows for the size of its fields and of the literature, so a
  share compares standing, not absolute size; the ticks mark the programme's first and last years;
  shares begin once eight programmes have begun (the composite never retires one).
- **Opacity is never set in CSS** here either: `applyPanels` in `highlight.ts` writes `--o` on a panel
  the search leaves out (`tests/view/highlight.test.ts`; the browser check compares each panel's
  opacity with the shared highlight's).
- **Contrast**: panels take no background on hover or when open (an outline only), and the peak band
  steps away from the lines, so uptake keeps at least 3.01:1 (light) and 3.23:1 (dark) on every ground.
  A tinted hover dropped it to 2.74.
- **Keyboard**: the arrow keys move the rule on a focused panel (Shift by ten, Home and End) and
  announce the year's values; each panel's label gives its peaks and the uptake kept.
- **Checks that could not fail were rewritten**: the tab order against the panels' reading order by
  their boxes after a sort change; the rule's year and both values against the panel's gridlines and
  the data; contrast in both themes on every ground; the controls hidden in the other views; a view
  already made revealing the selection on return.
- **One glyph helper**: `workGlyph` in `src/lib/works.ts` draws the work glyph for every view; the
  selects' options come from `GROUPS`/`SORTS`.
- **The river pin's digest leaves `Is` and `Gs` out, soundly**: no river code reads them, they are
  functions of I, G and the start years, which stay in the digest, and leaving fields out fails safe
  (a new field still stops the build). `tests/river/pinned.test.ts` holds both the digest test and an
  assertion that no river source reads them.
