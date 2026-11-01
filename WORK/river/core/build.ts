// Writes WORK/river/core/index.html: the core-and-halo river drawn with several core scalings, the
// core's share of the band being min(1, (T/U) / ref) ^ power: the present square root (ref 1), a 0.75
// power and a linear share, both scaled so a share of 0.4 fills the band. Same pin, data and code
// otherwise. Run `pnpm build` first; then, from the repo root, `pnpm exec tsx WORK/river/core/build.ts`.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CONFIG } from "../../../src/lib/config";
import { loadModel } from "../../../src/lib/model";
import { categoryDeclarations } from "../../../src/lib/palette";
import { RIVER, xOf } from "../../../src/lib/river/config";
import { renderRiver } from "../../../src/lib/river/render";
import { riverSvg } from "../../../src/lib/river/svg";

const model = loadModel();
const VARIANTS = [
  { key: "a", title: "Linear, 0.4 fills the band (present setting)", power: 1, ref: 0.4 },
  { key: "b", title: "Linear, 0.3 fills the band", power: 1, ref: 0.3 },
  { key: "c", title: "Linear, 0.25 fills the band", power: 1, ref: 0.25 },
  { key: "d", title: "Linear, 0.2 fills the band", power: 1, ref: 0.2 },
];
const decades = Array.from({ length: 11 }, (_, i) => 1930 + 10 * i);
const axis = `<g class="cmp-years">${decades.map((y) => `<text x="${xOf(y).toFixed(1)}" y="34" text-anchor="middle">${y}</text>`).join("")}</g>`;
const core = RIVER.core as { power: number; ref: number };
const drawn = VARIANTS.map((v) => {
  core.power = v.power;
  core.ref = v.ref;
  const svg = riverSvg(renderRiver("halo", model)).replace(/(id="|#)river-/g, `$1river-${v.key}-`).replace("</svg>", `${axis}</svg>`);
  return { ...v, svg };
});
const astro = "dist/_astro";
const css = readdirSync(astro).filter((f) => f.endsWith(".css")).map((f) => readFileSync(join(astro, f), "utf8")).join("\n").replace(/@font-face\{[^}]*\}/g, "");
const fontFile = readdirSync(astro).find((f) => /^archivo-latin-wdth-normal\..*\.woff2$/.test(f))!;
const font = `@font-face{font-family:"Archivo Variable";font-style:normal;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${readFileSync(join(astro, fontFile)).toString("base64")}) format("woff2-variations");}`;
const own = `:root { --bg: ${CONFIG.colors.surface.light}; ${categoryDeclarations("light")} } html[data-theme="dark"] { --bg: ${CONFIG.colors.surface.dark}; ${categoryDeclarations("dark")} }
body { background: var(--bg); color: var(--fg); margin: 0; padding: 24px 32px 64px; font-family: var(--sans); }
h1 { font-size: 26px; margin: 0 0 8px; } h2 { font-size: 18px; margin: 28px 0 4px; } p { max-width: 72em; line-height: 1.45; font-size: 14px; }
.frame { overflow-x: auto; border-bottom: 1px solid var(--line); } .frame svg { display: block; width: 100%; height: auto; overflow: visible; }
.priver mask[id*="-f-"] { mask-type: alpha; } .cmp-years text { font-size: 13px; fill: var(--fg-3); }`;
const html = `<!doctype html><html lang="en-GB" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>River: three core scalings</title><style>${font}\n${css}\n${own}</style></head><body><main>
<h1>Core and halo: three core scalings</h1>
<p>The core's share of a band is min(1, (T/U) / ref), T/U being the programme's core top-decile works over all its matched works, now counted on the pipeline's own top-decile bar (2026-10-22), which halves the median T/U (0.146 to 0.072 over the drawn years). Four references: the share at which the core fills the band. Same data, pin and code otherwise.</p>
${drawn.map((d) => `<section><h2>${d.title}</h2><div class="frame">${d.svg}</div></section>`).join("\n")}
</main></body></html>`;
writeFileSync("WORK/river/core/index.html", html);
console.log(`index.html: ${(html.length / 1e6).toFixed(2)} MB`);
