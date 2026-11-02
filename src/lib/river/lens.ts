// The river's two readings, the default first, and the local-storage key that keeps the one last
// chosen; free of the river's drawing code, so the page's head script and the view share them
export const LENSES = ["shade", "halo"] as const;
export type Lens = (typeof LENSES)[number];
export const LENS_KEY = "river-lens";

// The bands' heights, the default first, both stacked in the pinned order in the outline of the
// bands' measured total (stack.ts): each band eased, so the small programmes stay visible (`total`),
// or each in proportion to its uptake (`scale`); and the key that keeps the one last chosen
export const HEIGHTS = ["total", "scale"] as const;
export type HeightScale = (typeof HEIGHTS)[number];
export const HEIGHTS_KEY = "river-heights";
// a value an older page stored, read once as the one it became and stored so
export const HEIGHTS_RENAMED: Readonly<Record<string, HeightScale>> = { curve: "total", fill: "total", measured: "total" };
// the Show choice's legend and its options' labels, the page's one place for their words
export const HEIGHTS_LEGEND = "Band heights";
export const HEIGHTS_LABELS: Readonly<Record<HeightScale, string>> = {
  total: "Readable",
  scale: "True to scale",
};

// A reading's SVG under /timeline/: the default heights under the reading's name (`shade`, `halo`),
// the other with its key after it (`shade-scale`, `halo-scale`)
export const riverFile = (lens: Lens, heights: HeightScale): string => (heights === "total" ? lens : `${lens}-${heights}`);
export const RIVER_FILES = LENSES.flatMap((lens) => HEIGHTS.map((heights) => ({ lens, heights, file: riverFile(lens, heights) })));
