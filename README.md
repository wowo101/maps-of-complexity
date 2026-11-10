# Maps of Complexity

Interactive maps of the research programmes that study complexity – from statistical mechanics
and cybernetics to Gaia theory, actor-network theory and the free energy principle – the influences
between them, and how widely each was taken up and how much new work it produced, year by year.

**Site:** https://maps-of-complexity.pages.dev/ · **How it was made:**
https://maps-of-complexity.pages.dev/method/

The maps show 66 paradigms – 50 research programmes and 16 disciplines they drew on – in seven
families, with 202 dated and graded influences, 252 landmark works and events, and 630 people. The
selection, the grouping and the grading are the author's reading of the field, made from sources and
tested against the literature in [OpenAlex](https://openalex.org/); the method page sets out the
framing, the approach and the limits.

## Three views

- **Timeline** – the 50 programmes as bands over time, stacked in the outline of their measured
  total, each as high as the programme's uptake (eased so the small programmes stay readable, or true
  to scale) and shaded by how close it is to its own generative peak, with the stronger influences as
  strands between them.
- **Network** – the paradigms and their influences in three dimensions (three.js), with the
  disciplines and people under *Show*.
- **Lifecycles** – a small panel per programme of its uptake and generativity over time, grouped,
  sorted and scaled as you choose.

Hovering previews a paradigm in the reading panel; selecting one keeps it and fades the rest by how
far away it is in the graph of influences. The view and the selection live in the URL (`#p12`,
`#network/p12`, `#lifecycles/p12`).

## Data

The data in `src/data/` is the source of truth, validated by the schema in `src/lib/model.ts` and
the prose loader in `src/lib/prose.ts` at build time and by the tests:

| file | holds |
|---|---|
| `paradigms.json` | each paradigm: name, family, kind (programme or discipline), start, end, peak, significance, key concepts |
| `relationships.json` | each influence: source, target, type (Foundation, Evolution, Application, Synthesis, Critique), strength 0–10, year and the work that carried it |
| `paradigms/<name>.md` | a summary (in the header) and a description per paradigm (drafts; `src/data/CONTENT-DRAFT.md` lists claims still to check), served as `/data/descriptions.json` |
| `works.json`, `people.json` | landmark works and events, and people with their part in each paradigm |
| `people/<name>.md` | a biography of the people who worked in three or more paradigms, served inside `/data/people.json` |
| `wikipedia.json` | the Wikipedia article for each person and idea, where one fits |
| `importance.json` | the measured indices the views draw, derived from `WORK/importance/` |

`docs/data-review.md` records the sourced reasoning behind every date, family and influence.
`WORK/` holds the research records behind the measurements – queries, judged samples, scripts and
notes; its `README.md` is the map. The site serves the data files under `/data/`.

## Running it

Node is pinned in `mise.toml` (`mise install`), pnpm by the `packageManager` field.

```bash
pnpm install
pnpm dev          # http://localhost:4321/
pnpm check        # type check
pnpm test         # unit and data tests
pnpm build        # static site in dist/
pnpm preview      # serve dist/ on port 4321
pnpm verify       # browser checks of the three views against a running preview
```

`pnpm verify`, `pnpm screenshot` and `pnpm method-shots` need Playwright's browsers
(`pnpm exec playwright install chromium firefox`); `pnpm method-shots` also needs Python 3 with
Pillow. `pnpm river-pin` makes the Timeline's pin anew (band order, strand timing, scale and middle
line) in about a minute, after the data it covers changes. Re-running the measurement needs network access to OpenAlex; the raw response
cache is not part of this repository (see `WORK/README.md`). `CLAUDE.md` is the detailed guide to
the code and its conventions.

## Corrections and contributions

Errors are likely in a map of this size. Please open an
[issue](https://github.com/wowo101/maps-of-complexity/issues) for a wrong date, a missing or
misjudged influence, a misattributed work or a bug, ideally with a source. `CONTRIBUTING.md` says
how changes to the data and the code are checked.

## Licences

- **Data** (`src/data/*.json`): public domain under CC0 1.0 (`src/data/LICENSE`); attribution is
  welcome.
- **Source code**: Mozilla Public License 2.0 (`LICENSE`).
- **The site's texts, images and visual design**: Creative Commons Attribution-ShareAlike 4.0
  (`LICENSE-CC-BY-SA-4.0`).

The typefaces (Literata, Archivo) are under the SIL Open Font License; d3 and three.js under the ISC
and MIT licences. The project was researched and built with Claude, Anthropic's AI model; the method
page says who did what.

## Deployment

Every push and pull request is type-checked, tested and built; a push to `main` here deploys the
site to Cloudflare Pages (`.github/workflows/deploy.yml`, which needs the repository secrets
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`).
