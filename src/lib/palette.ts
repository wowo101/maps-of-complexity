// Colour maths for the palettes: OKLCH conversions, the dark palette derived from the
// light one by a uniform lightness lift, and the per-category tokens each theme emits
// as CSS custom properties (the fill and a second ink for lines).

import { rgb } from "d3";
import { CATEGORIES, CONFIG, type Category } from "./config";

export type ThemeName = "light" | "dark";

// The validator's dark lightness band (OKLCH L); the lift stops at its top
export const DARK_BAND: [number, number] = [0.48, 0.67];

const hexToLinear = (h: string): [number, number, number] => {
  const c = rgb(h);
  const lin = (v: number) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return [lin(c.r), lin(c.g), lin(c.b)];
};
const linearToHex = ([r, g, b]: [number, number, number]): string => {
  const enc = (v: number) => Math.round(255 * (Math.max(0, Math.min(1, v)) <= 0.0031308 ? 12.92 * Math.max(0, v) : 1.055 * Math.min(1, v) ** (1 / 2.4) - 0.055));
  return rgb(enc(r), enc(g), enc(b)).formatHex();
};
const inGamut = (c: [number, number, number]) => c.every((v) => v >= -1e-6 && v <= 1 + 1e-6);

export function oklab([r, g, b]: [number, number, number]): [number, number, number] {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function oklabToLinear([L, a, b]: [number, number, number]): [number, number, number] {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
}

interface Oklch {
  L: number;
  C: number;
  h: number;
}
export const toOklch = (hex: string): Oklch => {
  const [L, a, b] = oklab(hexToLinear(hex));
  return { L, C: Math.hypot(a, b), h: Math.atan2(b, a) };
};
const fromOklch = ({ L, C, h }: Oklch): string => linearToHex(oklabToLinear([L, C * Math.cos(h), C * Math.sin(h)]));
const fits = (c: Oklch) => inGamut(oklabToLinear([c.L, c.C * Math.cos(c.h), c.C * Math.sin(c.h)]));

// Every hue and chroma kept, every lightness lifted by the same amount, the largest
// multiple of 0.005 that keeps all of them inside the band; chroma is shed only where
// the gamut runs out at the higher lightness. A uniform lift keeps every pairwise
// lightness difference, which is part of what separates the pairs.
export function liftPalette(light: Record<string, string>): Record<string, string> {
  const entries = Object.entries(light).map(([name, hex]) => [name, toOklch(hex)] as const);
  const lift = Math.floor((DARK_BAND[1] - Math.max(...entries.map(([, c]) => c.L))) / 0.005) * 0.005;
  return Object.fromEntries(entries.map(([name, c]) => [name, lifted(c, lift)]));
}

// A colour lifted in OKLCH lightness by `by`, its hue kept and its chroma shed only where the
// gamut runs out
function lifted(c: Oklch, by: number): string {
  const out = { ...c, L: c.L + by };
  while (!fits(out) && out.C > 0.02) out.C -= 0.005;
  return fromOklch(out);
}

// The dark theme's second ink for a line lifts the fill by this much: a line in it stands about as
// far from one in the fill (1.54–1.64:1) as the light theme's darkened fill does from its fill
// (1.55–1.82:1), and clears 3.6:1 on every ground the Lifecycles view draws it on
const INK_LIFT = 0.12;

// WCAG relative luminance and contrast
const luminance = (hex: string): number => {
  const [r, g, b] = hexToLinear(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string): number => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// A darker shade of a CSS colour, each channel at 0.7
function darken(color: string): string {
  const c = rgb(color);
  return rgb(c.r * 0.7, c.g * 0.7, c.b * 0.7).formatHex();
}

interface CategoryTokens {
  fill: string;
  // a second line colour, further from the surface than the fill: the fill darkened in the light
  // theme, and lifted by INK_LIFT in the dark one, where the darkened fill sinks into the surface
  ink: string;
}
export const categoryIndex = (c: Category): number => CATEGORIES.indexOf(c);
// The CSS custom property carrying a category's fill in the current theme, or with the suffix
// "-ink" its second ink
export const categoryVar = (c: Category, suffix = ""): string => `var(--cat-${categoryIndex(c)}${suffix})`;

export function categoryTokens(theme: ThemeName): Record<Category, CategoryTokens> {
  const palette = theme === "dark" ? CONFIG.colors.categoriesDark : CONFIG.colors.categories;
  const out = {} as Record<Category, CategoryTokens>;
  for (const c of CATEGORIES) out[c] = { fill: palette[c], ink: theme === "dark" ? lifted(toOklch(palette[c]), INK_LIFT) : darken(palette[c]) };
  return out;
}

// The `--cat-N` and `--cat-N-ink` declarations for one theme
export function categoryDeclarations(theme: ThemeName): string {
  const tokens = categoryTokens(theme);
  return CATEGORIES.map((c, i) => `--cat-${i}: ${tokens[c].fill}; --cat-${i}-ink: ${tokens[c].ink};`).join(" ");
}
