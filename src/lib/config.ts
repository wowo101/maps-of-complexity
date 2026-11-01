// All tunable constants for the visualisation.

// In the category bar's order, which the Lifecycles view's columns follow: by the earliest start year
// of each family's programmes (tests/model.test.ts holds the data to it)
export const CATEGORIES = [
  "Dynamics & Self-Organisation",
  "Cybernetics & Systems",
  "Ecology & Earth Systems",
  "Complex Systems",
  "Symbiosis & Relational Ontologies",
  "Mind & Cognition",
  "Social & Organisational Complexity",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const CONFIG = {
  // The years the data may name, from `first` to `ongoing`, which also stands in for the end of a
  // paradigm whose end_year is null
  years: { first: 1850, ongoing: 2026 },
  graph: {
    // Programme radius range, driven by peak significance on a square-root scale
    radiusRange: [9, 24] as [number, number],
    // A discipline is a large translucent balloon around a small solid core, a little
    // wider than its influences, which leave from it. The layout keeps `collideRadius`
    // clear around the centre, and short links draw the programmes it fed towards it
    disciplineRadius: 110,
    disciplineCoreRadius: 2.5,
    disciplineCollideRadius: 7,
    disciplineLinkDistance: 80,
    // Width of an influence at its source, from strength 3 to 10 on the shared width curve
    // (influence-width.ts); a discipline's is fixed;
    // every influence narrows to `edgeTip` at its target
    edgeWidth: [3, 11] as [number, number],
    disciplineEdgeWidth: 3,
    edgeTip: 1.5,
    // Forces: link distance range (strong influences are short), repulsion, collision
    // padding around each core, and the pull towards the centre
    linkDistance: [230, 120] as [number, number],
    charge: -900,
    collidePadding: 22,
    centring: 0.03,
    // Half-size of the cube the nodes stay inside, wide enough that under 5 % of the people and no
    // paradigm are pressed against its faces (tests/view/layout3d.test.ts)
    bound: 600,
    // Camera start: a three-quarter view aimed at the centre of the nodes shown, far enough for
    // each of them to lie inside the frame with this margin
    cameraDirection: [0.55, 0.35, 1] as [number, number, number],
    cameraMargin: 1.1,
    // Dolly range: the nearest as a fraction of the programmes' frame distance, the farthest of the whole layout's
    dollyRange: [0.1, 2] as [number, number],
    // Seed for the simulation's random source, so every build lays out the same way
    seed: 0.42,
    // People sit around the paradigms, which stay where they are: a person of one paradigm
    // at `linkDistance` from its surface, a person of several pulled between them. Radius
    // runs with the number of paradigms, from one to the most any person has
    people: {
      radius: [2.5, 10] as [number, number],
      linkDistance: 45,
      bridgeLinkDistance: 90,
      charge: -40,
      collidePadding: 4,
    },
  },
  colors: {
    // Page surfaces per theme; the other neutral tokens live in main.css
    surface: { light: "#f3f2ee", dark: "#1b1b19" },
    // Validated with the dataviz palette checker on all pairs, against the light
    // surface: a band can sit beside any other, so no pair may collapse
    categories: {
      "Mind & Cognition": "#8c74e5",
      "Cybernetics & Systems": "#b55e58",
      "Social & Organisational Complexity": "#a53290",
      "Complex Systems": "#0f6abc",
      "Dynamics & Self-Organisation": "#a18a00",
      "Ecology & Earth Systems": "#3b6912",
      "Symbiosis & Relational Ontologies": "#009d91",
    } satisfies Record<Category, string>,
    // The light palette lifted uniformly in OKLCH lightness by `liftPalette` in
    // src/lib/palette.ts (scripts/dark-palette.mjs prints it); validated with the
    // checker on all pairs, mode dark, against the dark surface. tests/palette.test.ts
    // fails if these numbers drift from the rule.
    categoriesDark: {
      "Mind & Cognition": "#957def",
      "Cybernetics & Systems": "#bf6761",
      "Social & Organisational Complexity": "#af3c99",
      "Complex Systems": "#1e73c6",
      "Dynamics & Self-Organisation": "#aa9319",
      "Ecology & Earth Systems": "#43721e",
      "Symbiosis & Relational Ontologies": "#1da69a",
    } satisfies Record<Category, string>,
    // A label on a category's colour takes whichever of these contrasts more with it
    text: "#ffffff",
    textOnLight: "#1a1a2e",
  },
};
