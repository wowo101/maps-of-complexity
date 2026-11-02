// The river's constants: canvas, heights, strands, drawing and labels. The values are the
// prototype's agreed ones (WORK/river/README.md lists what each was measured against).
import * as d3 from "d3";
import { CONFIG } from "../config";

export type { Lens } from "./lens";

export const RIVER = {
  // canvas width, px, shown at full size in a map area that scrolls both ways; `height` is the fixed
  // frame the scale and the middle line are read in, the canvas being the river's own extent and
  // `frameMargin` above and below (stack.ts)
  width: 2400,
  height: 1700,
  margin: { left: 30, right: 60, top: 50, bottom: 40 },
  // the space, px, above the river's topmost edge and below its lowest on the canvas, which is the river's
  // own extent and these two margins high (stack.ts); `height` and `margin` are the fixed frame the
  // scale and the middle line are read in
  frameMargin: 24,
  // the share of the frame (the fixed height less its margins and 20 px) the river to scale's tallest year
  // fills, its bands as drawn: the pin's scale, px a unit, follows from it (fitScale in
  // scripts/river/solve.ts); 0.8095 is what the river drew when the scale was solved with the layout
  fill: 0.8095,
  // the years drawn, to one past the ongoing end, so an ongoing band runs on to the edge
  years: [1925, CONFIG.years.ongoing + 1] as const,
  // heights: the S-curve's width in decades of the index per unit; a band opens over `taper`
  // years, is a thread (`thread` units) before it emerges, never thinner than `floor` units from
  // emergence to its end, and tapers over `tail` years after it
  sWidth: 0.45,
  // with the halo, the core's share of the band: min(1, (T/U) / `ref`) to the power `power`; linear,
  // a share of 0.25 filling the band (on the pipeline's own top-decile bar), so the programmes'
  // differences show in full (Wolfgang, 2026-10-22)
  core: { power: 1, ref: 0.25 },
  taper: 5,
  thread: 0.3,
  // (1.6 units clear the smallest label, 9.5 px, while the scale stays above 5.9 px a unit; 6.69 now)
  floor: 1.6,
  tail: 8,
  // strands: influences of strength `threshold` and up; a strand is `share` of the source's peak
  // times 0.2 plus 0.8 of its width weight (influence-width.ts, 1 at strength 10); it flies `before` years before its year and merges `after` years after; a
  // founder is an influence within `after` years of its target's start; a source dwells `dwell`
  // years before anything leaves it; a founder flies `founderFlight` years plus its distance from its
  // target in the band order
  threshold: 6,
  share: 0.2,
  before: 6,
  after: 3,
  dwell: 3,
  founderFlight: 4,
  // a strand's width, px: `swBase` plus `swMul` times its share of the source's peak
  swBase: 2.0,
  swMul: 0.5,
  // readings: in core and halo, the halo's opacity (the strands' too); in shape and shade, the
  // power on generativity over its peak for the shade; the opacity of everything else (bands,
  // cores, strands in shape and shade, threads)
  halo: 0.4,
  gamma: 1.5,
  opacity: 0.92,
  // geometry, px: the least gap between neighbours; fillet radius per px of strand width (plus
  // 2 px); a founded front's closing radius per px of its founders' stack; where a thread meets
  // its band; a thread's lane in the stack
  gap: 4,
  fillet: 0.2,
  frontR: 0.25,
  threadR: 8,
  threadPx: 2.5,
  // labels: type sizes, px; the bend a label's stretch may have per type size; width per character
  labelMin: 8,
  labelMax: 12,
  labelBend: 0.9,
  glyph: 0.58,
} as const;

// a year's x and an x's year on the canvas
export const xOf = d3.scaleLinear().domain([...RIVER.years]).range([RIVER.margin.left, RIVER.width - RIVER.margin.right]);
export const PX_PER_YEAR = xOf(RIVER.years[0] + 1) - xOf(RIVER.years[0]);
export const yearAt = (x: number) => RIVER.years[0] + (x - RIVER.margin.left) / PX_PER_YEAR;
// every year the river covers
export const YEARS = Array.from({ length: RIVER.years[1] - RIVER.years[0] + 1 }, (_, i) => RIVER.years[0] + i);
export const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
