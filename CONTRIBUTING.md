# Contributing

Corrections are the most useful contribution: a wrong date, a missing or misjudged influence, a
misattributed work, a person left out. Please open an
[issue](https://github.com/wowo101/maps-of-complexity/issues) with the claim and a source – a
founding paper, a history of the field, a reference list – ideally with the page.

The maps are an editorial work: which paradigms exist, how they are grouped and how strongly they
influenced each other are judgements, explained on the [method page](https://maps-of-complexity.pages.dev/method/)
and recorded with their reasons in `docs/data-review.md`. A disagreement about a judgement is welcome
as an issue too; say what you would change and why.

## Changing the data or the code

- The data lives in `src/data/*.json`. A change to it goes together with its reasoning in
  `docs/data-review.md`, and `pnpm test` must pass: the schema in `src/lib/model.ts` and the tests
  check every file.
- Some changes reach the measurement or the Timeline's layout: a programme's start year, a canon
  work, an influence between programmes. The build then stops with a message naming the step to
  run (`pnpm river-index`, `pnpm river-solve`); `CLAUDE.md` describes these pipelines.
- Code changes run `pnpm check` and `pnpm test`; changes to what the page draws or how it responds
  are checked in a browser with `pnpm verify` against `pnpm preview`.
- British English in prose and comments; comments say what the code does now.
