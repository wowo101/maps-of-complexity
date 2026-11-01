// What the Lifecycles view draws, without the DOM: each programme's two lines up to the last
// measured year on one of two scales (uptake and generativity, each relative to its own peak,
// linear; or all matched and core top-decile works per million works of the home fields, on one
// square-root axis per panel topped by the larger maximum, with a tick at a quarter of its height),
// a count of works as the readout writes it, the keys it can be sorted by, the panels in their
// groups and order, one size for the panels when the groups are fitted into one row or one column
// each, and a series as SVG path data with a gap wherever it has no value.

export type Scale = "peak" | "works";
export type GroupBy = "category" | "none" | "decade";
export type SortBy = "start" | "generative" | "uptake" | "kept" | "name";
// how the groups are set: wrapped in lines, one row each, or one column each
export type Fit = "lines" | "rows" | "columns";

export const SCALES: readonly Scale[] = ["peak", "works"];
// the first of each is the default: the panels grouped by category, one column each (wrapped in lines
// on a narrow screen, NARROW in view/display.ts), by first year, each line relative to its own peak
export const GROUPS: readonly GroupBy[] = ["category", "none", "decade"];
export const SORTS: readonly SortBy[] = ["start", "generative", "uptake", "kept", "name"];
export const FITS: readonly Fit[] = ["columns", "lines", "rows"];
// what the selects in the map tools call them
export const GROUP_LABELS: Record<GroupBy, string> = { none: "None", category: "Category", decade: "Decade of first year" };
export const SORT_LABELS: Record<SortBy, string> = { start: "First year", generative: "Generative peak", uptake: "Uptake peak", kept: "Uptake kept today", name: "Name" };
export const FIT_LABELS: Record<Fit, string> = { lines: "Lines", rows: "One row each", columns: "One column each" };

// a coordinate as the plots write it, to a tenth of a pixel
export const px = (n: number): number => +n.toFixed(1);

type Series = (number | null)[];
// What the view reads of the measured indices (src/data/importance.json): uptake and generativity,
// and all matched and core top-decile works per million works of the home fields
export interface Indices {
  years: readonly [number, number] | [number, number];
  last: number;
  programmes: Record<string, { I: Series; G: Series; U: Series; T: Series }>;
}
// What the view fetches (/data/lifecycles.json): the four series it reads of the measured indices,
// each value to eight significant figures, at which every readout and sort key is the one the full
// values give (tests/lifecycles.test.ts); the rest of importance.json, served whole, it never reads
export const LIFECYCLES_FIGURES = 8;
type Measured = { years: readonly number[]; last: number; programmes: Record<string, Record<"I" | "G" | "U" | "T", Series>> };
export function lifecyclesFile(imp: Measured): Indices {
  const round = (s: Series) => s.map((v) => (v === null ? null : Number(v.toPrecision(LIFECYCLES_FIGURES))));
  return {
    years: [imp.years[0]!, imp.years[1]!],
    last: imp.last,
    programmes: Object.fromEntries(Object.entries(imp.programmes).map(([id, p]) => [id, { I: round(p.I), G: round(p.G), U: round(p.U), T: round(p.T) }])),
  };
}
// a panel's two lines: uptake or all works solid, generativity or top works dashed
export interface Lines {
  solid: Series;
  dashed: Series;
}
export interface Programme {
  id: number;
  name: string;
  category: string;
  startYear: number;
}
interface SortKey {
  start: number;
  // the years of generativity's and uptake's maxima
  generative: number;
  uptake: number;
  // uptake in the last measured year over its maximum
  kept: number;
}
export interface Group {
  // the category, the decade ("1950s"), or null when not grouped
  heading: string | null;
  ids: number[];
}

// the values from the first year up to the last measured one
const measured = (imp: Indices, s: Series): Series => s.slice(0, imp.last - imp.years[0] + 1);
const maxOf = (s: Series): number => Math.max(0, ...s.filter((v): v is number => v !== null));

// The top of a programme's axis in works per million: the larger of U's and T's maxima up to the
// last measured year, or 1 where both are zero throughout. U is U's in the dataset; T can pass it
// in a few early years, since all works are corrected by one relevance sample and top works by
// another (the core judgement)
export function worksTop(imp: Indices, id: number): number {
  const p = imp.programmes[String(id)];
  return (p && Math.max(maxOf(measured(imp, p.U)), maxOf(measured(imp, p.T)))) || 1;
}

// A count's height on a panel's works axis, 0 at the baseline and 1 at `top`: its square root over
// the top's, so a programme's top works, a tenth or less of all its works in most years, rise far
// enough off the baseline to show their shape
export const worksHeight = (v: number, top: number): number => Math.sqrt(v / top);
// the second labelled tick on the works axis, at a quarter of its height
export const WORKS_TICK = 0.25;
// the count at a height of the works axis: a quarter of the height is a sixteenth of the top
export const worksAt = (height: number, top: number): number => top * height * height;

// Every programme's two lines, each value between 0 and 1, from the first year to the last
// measured: relative to its peak uptake and generativity each over its own maximum; in works per
// million all works and top works both at their height on the panel's square-root axis
export function scaleSeries(imp: Indices, scale: Scale): Map<number, Lines> {
  const out = new Map<number, Lines>();
  const over = (s: Series, m: number) => s.map((v) => (v === null ? null : v / m));
  for (const [key, p] of Object.entries(imp.programmes)) {
    const id = Number(key);
    if (scale === "peak") {
      const I = measured(imp, p.I), G = measured(imp, p.G);
      out.set(id, { solid: over(I, maxOf(I) || 1), dashed: over(G, maxOf(G) || 1) });
    } else {
      const top = worksTop(imp, id);
      const height = (s: Series) => s.map((v) => (v === null ? null : worksHeight(v, top)));
      out.set(id, { solid: height(measured(imp, p.U)), dashed: height(measured(imp, p.T)) });
    }
  }
  return out;
}

// A count of works per million as the readout and the axis's top write it: whole numbers from 10 up
// (with thousands separated, “17,820”), one decimal from 1 (“3.4”), two significant figures below
// (“0.42”), and 0 as “0”
export function worksText(v: number | null | undefined): string {
  if (v == null) return "–";
  if (v >= 9.95) return Math.round(v).toLocaleString("en-GB");
  if (v >= 1) return v.toFixed(1);
  return v > 0 ? v.toPrecision(2) : "0";
}

// the year of a series' maximum, its first if it reaches it more than once
function peakYear(imp: Indices, s: Series): number {
  const m = measured(imp, s);
  const top = maxOf(m);
  return imp.years[0] + m.findIndex((v) => v === top);
}

export function sortKeys(imp: Indices, programmes: Programme[]): Map<number, SortKey> {
  const out = new Map<number, SortKey>();
  for (const p of programmes) {
    const ix = imp.programmes[String(p.id)];
    if (!ix) continue;
    const at = measured(imp, ix.I).at(-1) ?? 0;
    out.set(p.id, { start: p.startYear, generative: peakYear(imp, ix.G), uptake: peakYear(imp, ix.I), kept: at / (maxOf(measured(imp, ix.I)) || 1) });
  }
  return out;
}

const byName = (a: Programme, b: Programme) => a.name.localeCompare(b.name, "en");
// earliest first, except the uptake kept, highest first; ties by name
const ORDER: Record<SortBy, (a: SortKey, b: SortKey) => number> = {
  start: (a, b) => a.start - b.start,
  generative: (a, b) => a.generative - b.generative,
  uptake: (a, b) => a.uptake - b.uptake,
  kept: (a, b) => b.kept - a.kept,
  name: () => 0,
};

// The programmes with sort keys, in their groups (categories in `categories`' order, decades
// earliest first, an empty group left out) and sorted within each
export function arrange(programmes: Programme[], keys: Map<number, SortKey>, categories: readonly string[], group: GroupBy, sort: SortBy): Group[] {
  const shown = programmes.filter((p) => keys.has(p.id));
  // a copy sorted in place, since toSorted would raise the browser floor past Firefox 113
  const sorted = [...shown].sort((a, b) => ORDER[sort](keys.get(a.id)!, keys.get(b.id)!) || byName(a, b));
  if (group === "none") return [{ heading: null, ids: sorted.map((p) => p.id) }];
  const headingOf = group === "category" ? (p: Programme) => p.category : (p: Programme) => `${Math.floor(p.startYear / 10) * 10}s`;
  const headings = group === "category" ? categories.filter((c) => shown.some((p) => p.category === c)) : [...new Set(shown.map(headingOf))].sort();
  return headings.map((heading) => ({ heading, ids: sorted.filter((p) => headingOf(p) === heading).map((p) => p.id) }));
}

// The panels fitted into rows or columns: the gap between two side by side, the narrowest and
// widest a panel's plot is drawn, and the plot's height over its width (the wrapped panels' 88 px
// at about 260 px wide)
export const FIT_GAP = 12;
export const FIT_MIN = 80;
export const FIT_MAX = 300;
export const FIT_RATIO = 88 / 260;
interface FitSize {
  // every panel's plot, in pixels
  width: number;
  height: number;
  // the panels side by side and the gaps between them
  span: number;
}
// One size for `n` panels side by side in `avail` pixels; never narrower than FIT_MIN (the span then
// wider than `avail`) nor wider than FIT_MAX
function fitSize(n: number, avail: number): FitSize {
  const k = Math.max(1, n);
  const width = Math.min(FIT_MAX, Math.max(FIT_MIN, Math.floor((avail - (k - 1) * FIT_GAP) / k)));
  return { width, height: Math.round(width * FIT_RATIO), span: k * width + (k - 1) * FIT_GAP };
}
// In rows of `counts` panels, one size for every panel, the fullest row fitting `avail`
export const rowSize = (counts: readonly number[], avail: number): FitSize => fitSize(Math.max(0, ...counts), avail);
// In `groups` columns, one size for every panel, the columns side by side fitting `avail`
export const columnSize = (groups: number, avail: number): FitSize => fitSize(groups, avail);

// Path data through a series' values, the i-th at x(i), y(v); a null ends the line, which starts
// again at the next value
export function linePath(values: Series, x: (i: number) => number, y: (v: number) => number): string {
  return values.map((v, i) => (v === null ? "" : `${i > 0 && values[i - 1] !== null ? "L" : "M"}${px(x(i))},${px(y(v))}`)).join("");
}
