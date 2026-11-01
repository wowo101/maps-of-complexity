// Prints the dark-mode category palette derived from the light one by `liftPalette` in
// src/lib/palette.ts (every hue and chroma kept, all lightnesses lifted by the same
// amount to the top of the validator's dark band), with each colour's contrast against
// its theme's surface, and the contrast of the neutral tokens. Paste the palette into
// CONFIG.colors.categoriesDark and validate it with the dataviz palette checker, all
// pairs, mode dark, against the dark surface. Then each category's second ink per theme (the
// Lifecycles view's generativity line), against its fill and its surface.
// Usage: pnpm palette (tsx resolves the TypeScript imports)
import { CONFIG } from "../src/lib/config.ts";
import { categoryTokens, contrast, liftPalette, toOklch } from "../src/lib/palette.ts";

const { light: LIGHT, dark: DARK } = CONFIG.colors.surface;
const lifted = liftPalette(CONFIG.colors.categories);

console.log("category".padEnd(42), "light    L      light  ->  dark     L      dark");
for (const [name, hex] of Object.entries(CONFIG.colors.categories)) {
  const l = toOklch(hex);
  const d = toOklch(lifted[name]);
  console.log(name.padEnd(42), hex, l.L.toFixed(3), contrast(hex, LIGHT).toFixed(2) + ":1", " -> ", lifted[name], d.L.toFixed(3), contrast(lifted[name], DARK).toFixed(2) + ":1");
}
console.log("\nCONFIG.colors.categoriesDark =", JSON.stringify(lifted, null, 2));
console.log("\nvalidator input:", Object.values(lifted).join(","));

const neutrals = { "bg-2": "#232320", fg: "#ecebe6", "fg-2": "#b9b6ad", "fg-3": "#8f8c84", line: "#3a3935", "line-2": "#6e6b62" };
console.log("\nneutral tokens against", DARK);
for (const [k, v] of Object.entries(neutrals)) console.log(k.padEnd(8), v, contrast(v, DARK).toFixed(2) + ":1");

for (const theme of ["light", "dark"]) {
  const surface = CONFIG.colors.surface[theme];
  console.log(`\nsecond ink, ${theme}: fill -> ink, OKLCH L C h, contrast with the fill and the surface`);
  for (const [name, t] of Object.entries(categoryTokens(theme))) {
    const k = toOklch(t.ink);
    console.log(name.padEnd(32), t.fill, "->", t.ink, k.L.toFixed(3), k.C.toFixed(3), ((k.h * 180) / Math.PI).toFixed(1).padStart(6), contrast(t.ink, t.fill).toFixed(2) + ":1", contrast(t.ink, surface).toFixed(2) + ":1");
  }
}
