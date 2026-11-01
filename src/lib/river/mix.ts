// A colour as a mix of a category's colour into the surface, or of two such mixes; resolved to a
// hex colour for a theme (the label ink) or written as CSS on the theme's custom properties.
import * as d3 from "d3";
import { CATEGORIES, CONFIG } from "../config";
import type { ThemeName } from "../palette";

// `cat`'s colour mixed into the surface by `f` (cat -1 is the surface itself), or the mix of two
// colours, `f` of the way from the first to the second
export type Mix = { cat: number; f: number } | { of: [Mix, Mix]; f: number };
export const SURFACE: Mix = { cat: -1, f: 1 };

export function mixHex(mix: Mix, theme: ThemeName): string {
  const m = flat(mix), surface = CONFIG.colors.surface[theme];
  if ("of" in m) return d3.color(d3.interpolateRgb(mixHex(m.of[0], theme), mixHex(m.of[1], theme))(m.f))!.formatHex();
  if (m.cat < 0) return d3.color(surface)!.formatHex();
  const palette = theme === "light" ? CONFIG.colors.categories : CONFIG.colors.categoriesDark;
  return d3.color(d3.interpolateRgb(surface, palette[CATEGORIES[m.cat]!])(m.f))!.formatHex();
}

// a blend of two mixes of the same colour into the surface is one mix of it, as both blend in sRGB
export function flat(m: Mix): Mix {
  if (!("of" in m)) return m;
  const a = flat(m.of[0]), z = flat(m.of[1]);
  if (!("of" in a) && !("of" in z) && a.cat === z.cat) return { cat: a.cat, f: a.f + (z.f - a.f) * m.f };
  return { of: [a, z], f: m.f };
}

// a mix laid over the surface at opacity `o`, as one opaque mix: each category's share scaled by o
export function overSurface(m: Mix, o: number): Mix {
  if ("of" in m) return { of: [overSurface(m.of[0], o), overSurface(m.of[1], o)], f: m.f };
  return m.cat < 0 ? m : { cat: m.cat, f: m.f * o };
}

// a share of a mix as CSS writes it
export const mixShare = (f: number) => `${(100 * f).toFixed(1)}%`;

export function mixCss(mix: Mix): string {
  const m = flat(mix);
  if ("of" in m) return `color-mix(in srgb, ${mixCss(m.of[0])} ${mixShare(1 - m.f)}, ${mixCss(m.of[1])})`;
  if (m.cat < 0) return "var(--bg)";
  return m.f >= 1 ? `var(--cat-${m.cat})` : `color-mix(in srgb, var(--cat-${m.cat}) ${mixShare(m.f)}, var(--bg))`;
}
