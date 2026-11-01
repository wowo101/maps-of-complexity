import { describe, expect, it } from "vitest";
import { CATEGORIES, CONFIG } from "../src/lib/config";
import { DARK_BAND, categoryDeclarations, categoryTokens, contrast, liftPalette, toOklch } from "../src/lib/palette";

describe("dark palette", () => {
  it("is the light palette lifted by the rule in palette.ts", () => {
    expect(liftPalette(CONFIG.colors.categories)).toEqual(CONFIG.colors.categoriesDark);
  });
  it("keeps every hue and sits inside the dark band", () => {
    for (const c of CATEGORIES) {
      const light = toOklch(CONFIG.colors.categories[c]);
      const dark = toOklch(CONFIG.colors.categoriesDark[c]);
      const d = dark.h - light.h;
      expect(Math.abs(Math.atan2(Math.sin(d), Math.cos(d)))).toBeLessThan(0.02);
      expect(dark.L).toBeGreaterThanOrEqual(DARK_BAND[0]);
      expect(dark.L).toBeLessThanOrEqual(DARK_BAND[1] + 1e-9);
    }
  });
  it("clears 3:1 against each theme's surface", () => {
    for (const c of CATEGORIES) {
      expect(contrast(CONFIG.colors.categories[c], CONFIG.colors.surface.light)).toBeGreaterThanOrEqual(3);
      expect(contrast(CONFIG.colors.categoriesDark[c], CONFIG.colors.surface.dark)).toBeGreaterThanOrEqual(3);
    }
  });
  it("emits one fill and one ink token per category and theme", () => {
    for (const theme of ["light", "dark"] as const) {
      const decl = categoryDeclarations(theme);
      for (let i = 0; i < CATEGORIES.length; i++) for (const suffix of ["", "-ink"]) expect(decl).toContain(`--cat-${i}${suffix}: #`);
    }
  });
  it("gives each category a second ink that keeps its hue, stands apart from the fill and clears 4.5:1 against the surface", () => {
    const light = categoryTokens("light"), dark = categoryTokens("dark");
    for (const c of CATEGORIES) {
      expect(toOklch(light[c].ink).L).toBeLessThan(toOklch(light[c].fill).L);
      const fill = toOklch(dark[c].fill), ink = toOklch(dark[c].ink);
      const d = ink.h - fill.h;
      expect(Math.abs(Math.atan2(Math.sin(d), Math.cos(d)))).toBeLessThan(0.02);
      expect(ink.L).toBeGreaterThan(fill.L);
      // chroma is shed only where the gamut runs out at the higher lightness
      expect(ink.C).toBeGreaterThan(0.65 * fill.C);
      for (const t of [light, dark]) expect(contrast(t[c].ink, t[c].fill)).toBeGreaterThanOrEqual(1.45);
      expect(contrast(light[c].ink, CONFIG.colors.surface.light)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(dark[c].ink, CONFIG.colors.surface.dark)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
