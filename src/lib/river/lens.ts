// The river's two readings, the default first, and the local-storage key that keeps the one last
// chosen; free of the river's drawing code, so the page's head script and the view share them
export const LENSES = ["shade", "halo"] as const;
export type Lens = (typeof LENSES)[number];
export const LENS_KEY = "river-lens";
