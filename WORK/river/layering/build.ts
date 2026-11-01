// Writes WORK/river/layering/index.html: the river as the site drew it before the layering shipped
// (every strand beneath the bands, threads stepping into their bands) beside the shipped drawing, in
// both readings and themes, at rest and with a selection lit by the site's own highlight code, as
// zoomed crops of three dense areas and as a whole. Self-contained: the site's built stylesheet,
// its label font and the highlight code are inlined. The earlier drawings are the river SVGs of a
// build of 79fbee77 (data-followups before the layering shipped), on the same band order: from
// the repo root, after `pnpm build`,
//   pnpm exec tsx WORK/river/layering/build.ts <directory holding that build's shade.svg and halo.svg>
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { CONFIG } from "../../../src/lib/config";
import { loadModel } from "../../../src/lib/model";
import { categoryDeclarations } from "../../../src/lib/palette";
import { LENSES } from "../../../src/lib/river/lens";
import { renderRiver } from "../../../src/lib/river/render";
import { riverSvg } from "../../../src/lib/river/svg";

const HERE = "WORK/river/layering";
const BEFORE = process.argv[2];
if (!BEFORE) throw new Error("name the directory holding the earlier build's river SVGs");
const model = loadModel();
const byId = new Map(model.paradigms.map((p) => [p.id, p]));

// the crops, in the SVG's coordinates (2340 × 1500), and the band each lights with a selection
export const CROPS = [
  { key: "st", title: "Systems Thinking and System Dynamics, 1957–75", box: [760, 600, 420, 230], select: 5 },
  { key: "cs", title: "The complex systems bands, 1985–2008", box: [1400, 820, 520, 340], select: 9 },
  { key: "up", title: "The upper river, 1993–2016: Cybernetics and Autopoiesis to Active Inference", box: [1640, 60, 520, 420], select: 29 },
] as const;
const OVERVIEW_SELECT = 5;

const FORMS = ["before", "shipped"] as const;
type Form = (typeof FORMS)[number];
const TITLES: Record<Form, { title: string; note: string }> = {
  before: { title: "Before: strands beneath the bands", note: "the site until 2026-10-19" },
  shipped: { title: "Shipped: over where the band is fainter, per crossing", note: "in shape and shade a strand comes over a band that is mostly fainter there, for the whole crossing; labels on top" },
};

// the drawings, and their sizes
const svgs: Record<string, string> = {};
const sizes: string[] = [];
for (const lens of LENSES) {
  const drawn: Record<Form, string> = { before: readFileSync(join(BEFORE, `${lens}.svg`), "utf8"), shipped: riverSvg(renderRiver(lens, model)) };
  for (const form of FORMS) {
    const svg = drawn[form];
    svgs[`${lens}-${form}`] = svg;
    sizes.push(`<tr><td>${lens === "shade" ? "Shape and shade" : "Core and halo"}</td><td>${form}</td><td class="n">${(Buffer.byteLength(svg) / 1024).toFixed(0)} KB</td><td class="n">${(gzipSync(svg).byteLength / 1024).toFixed(0)} KB</td><td class="n">${(svg.match(/<mask /g) ?? []).length}</td><td class="n">${(svg.match(/<stop /g) ?? []).length}</td></tr>`);
  }
}

// the site's highlight code, bundled
const esbuild = createRequire(resolve("node_modules/.pnpm/esbuild@0.28.2/node_modules/esbuild/package.json"))("esbuild") as { buildSync(o: object): { outputFiles: { text: string }[] } };
const bundle = esbuild.buildSync({ entryPoints: [join(HERE, "page-entry.ts")], bundle: true, format: "iife", write: false, minify: true, target: "es2022" }).outputFiles[0]!.text;

// the data the highlight reads, from the built page
const page = readFileSync("dist/index.html", "utf8");
const viz = JSON.parse(page.match(/<script type="application\/json" id="viz-data">([\s\S]*?)<\/script>/)![1]!);
const data = JSON.stringify({ paradigms: viz.paradigms, relationships: viz.relationships, works: viz.works, people: [] });

// the site's stylesheet without its web fonts, and the label font (Archivo, Latin) inlined; inside
// each drawing's shadow root the theme's selectors on <html> become :host-context
const astro = "dist/_astro";
const css = readdirSync(astro).filter((f) => f.endsWith(".css")).map((f) => readFileSync(join(astro, f), "utf8")).join("\n").replace(/@font-face\{[^}]*\}/g, "");
const shadowCss = css.replace(/html\[data-theme=(?:"|)dark(?:"|)\]\s*/g, ':host-context(html[data-theme="dark"]) ');
const fontFile = readdirSync(astro).find((f) => /^archivo-latin-wdth-normal\..*\.woff2$/.test(f));
if (!fontFile) throw new Error("no Archivo font in dist/_astro: run pnpm build first");
const font = `@font-face{font-family:"Archivo Variable";font-style:normal;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${readFileSync(join(astro, fontFile)).toString("base64")}) format("woff2-variations");}`;
const own = `
:root { --bg: ${CONFIG.colors.surface.light}; ${categoryDeclarations("light")} } html[data-theme="dark"] { --bg: ${CONFIG.colors.surface.dark}; ${categoryDeclarations("dark")} }
body { background: var(--bg); color: var(--fg); margin: 0; padding: 24px 32px 64px; font-family: var(--sans); }
h1 { font-size: 26px; margin: 0 0 8px; } h2 { font-size: 18px; margin: 32px 0 6px; } h3 { font-size: 14px; margin: 0 0 4px; font-weight: 600; }
p, li { max-width: 72em; line-height: 1.45; font-size: 14px; }
.controls { position: sticky; top: 0; z-index: 2; background: var(--bg); padding: 10px 0; display: flex; gap: 24px; flex-wrap: wrap; border-bottom: 1px solid var(--line); }
.controls fieldset { border: 0; padding: 0; margin: 0; display: flex; gap: 4px; align-items: center; font-size: 13px; }
.controls legend { float: left; margin-right: 8px; color: var(--fg-3); }
.controls label { border: 1px solid var(--line); border-radius: 6px; padding: 4px 10px; cursor: pointer; }
.controls input { position: absolute; opacity: 0; }
.controls label:has(input:checked) { background: var(--fg); color: var(--bg); }
.row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
body[data-layout="stacked"] .row { grid-template-columns: minmax(0, 1fr); }
.panel .note { font-size: 12px; color: var(--fg-3); margin: 0 0 6px; }
.host { border: 1px solid var(--line); overflow: hidden; }
.overview .row { grid-template-columns: minmax(0, 1fr); }
.meta { font-size: 13px; color: var(--fg-2); }
table { border-collapse: collapse; font-size: 13px; margin: 8px 0; }
th, td { text-align: left; padding: 3px 12px 3px 0; border-bottom: 1px solid var(--line); }
td.n, th.n { text-align: right; font-variant-numeric: tabular-nums; }
`;
const shadowOwn = `:host { display: block; } svg.priver { display: block; width: 100%; height: auto; overflow: hidden; }`;

const radio = (group: string, value: string, label: string, checked: boolean) => `<label><input type="radio" name="${group}" value="${value}"${checked ? " checked" : ""}><span>${label}</span></label>`;
const panels = (key: string, box: readonly number[], select: number) =>
  `<div class="row">${FORMS.map((l) => `<div class="panel"><h3>${TITLES[l].title}</h3><p class="note">${TITLES[l].note}</p><div class="host" data-layering="${l}" data-box="${box.join(" ")}" data-select="${select}" data-crop="${key}"></div></div>`).join("")}</div>`;
const name = (id: number) => byId.get(id)!.name;

const html = `<!doctype html>
<html lang="en-GB" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>River: what crosses what, shipped</title>
<style>${font}\n${css}\n${own}</style>
<style id="shadow-css">${font}\n${shadowCss}\n${shadowOwn}</style>
</head>
<body data-lens="shade" data-state="rest" data-layout="columns">
<main>
<h1>The river's layering: before and shipped</h1>
<p>The same river (the page's pinned positions on the band order of 2026-10-18) as the site drew it before and as it draws it now. <strong>Before</strong>: every strand passes beneath every band it crosses, and a strand the highlight lights is lifted over all bands; a thread steps from its full colour into its band's over its last two years and shows through the band's start. <strong>Shipped</strong>, in shape and shade: where a strand crosses another band, it is drawn over the band if the strand is the more intense over most of the area where they overlap (both measured as their colour's distance from the surface), and beneath it if not, for the whole crossing; labels lie over every strand at rest, lit strands over them; crossing strands are drawn weakest first. In both readings a thread eases into its band's colour along its whole length and ends where the band takes it over; with the halo, a threaded band's core fades in. Core and halo otherwise keeps its order: strands over the halos, under the cores and labels. The selection lights each crop's band through the site's own highlight code: ${CROPS.map((c) => `${c.title.split(",")[0]}: ${name(c.select)}`).join("; ")}.</p>
<div class="controls">
<fieldset><legend>Reading</legend>${radio("lens", "shade", "Shape and shade", true)}${radio("lens", "halo", "Core and halo", false)}</fieldset>
<fieldset><legend>Theme</legend>${radio("theme", "light", "Light", true)}${radio("theme", "dark", "Dark", false)}</fieldset>
<fieldset><legend>State</legend>${radio("state", "rest", "At rest", true)}${radio("state", "sel", "Selection lit", false)}</fieldset>
<fieldset><legend>Layout</legend>${radio("layout", "columns", "Side by side", true)}${radio("layout", "stacked", "Stacked", false)}</fieldset>
</div>
${CROPS.map((c) => `<section><h2>${c.title}</h2><p class="meta">Selection: ${name(c.select)}</p>${panels(c.key, c.box, c.select)}</section>`).join("\n")}
<section class="overview"><h2>The whole river</h2><p class="meta">Selection: ${name(OVERVIEW_SELECT)}</p>${panels("all", [0, 0, 2340, 1500], OVERVIEW_SELECT)}</section>
<h2>Sizes</h2>
<table><thead><tr><th>reading</th><th>layering</th><th class="n">SVG</th><th class="n">gzipped</th><th class="n">masks</th><th class="n">gradient stops</th></tr></thead><tbody>${sizes.join("")}</tbody></table>
<p class="meta">Built by <code>WORK/river/layering/build.ts</code>; the rule is in <code>src/lib/river/layering.ts</code>, drawn by <code>src/lib/river/svg.ts</code>.</p>
</main>
${Object.entries(svgs).map(([k, s]) => `<template id="svg-${k}">${s}</template>`).join("\n")}
<script type="application/json" id="data">${data.replace(/</g, "\\u003c")}</script>
<script>${bundle}</script>
<script>
const { Graph, computeHighlight, applyRiver } = Layering;
const data = JSON.parse(document.getElementById("data").textContent);
const ctx = { data, graph: new Graph(data.relationships), paradigms: new Map(data.paradigms.map((p) => [p.id, p])), relationships: new Map(data.relationships.map((r) => [r.id, r])), people: new Map() };
const sheet = new CSSStyleSheet();
sheet.replaceSync(document.getElementById("shadow-css").textContent);
const hosts = [...document.querySelectorAll(".host")];
const highlight = (select) => computeHighlight(ctx, { selected: document.body.dataset.state === "sel" ? { kind: "paradigm", id: select } : null, hovered: null, hoveredInfluence: null, matches: () => true });
function light(host) {
  const svg = host.shadowRoot && host.shadowRoot.querySelector("svg");
  if (svg) applyRiver(svg, highlight(Number(host.dataset.select)));
}
function draw() {
  const lens = document.body.dataset.lens;
  for (const host of hosts) {
    const root = host.shadowRoot || host.attachShadow({ mode: "open" });
    root.adoptedStyleSheets = [sheet];
    root.replaceChildren(document.getElementById("svg-" + lens + "-" + host.dataset.layering).content.cloneNode(true));
    const svg = root.querySelector("svg");
    svg.setAttribute("viewBox", host.dataset.box);
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    svg.classList.add("works-on");
    light(host);
  }
  document.body.dataset.drawn = lens;
}
for (const input of document.querySelectorAll(".controls input")) input.addEventListener("change", () => {
  const set = input.name, v = input.value;
  if (set === "theme") document.documentElement.dataset.theme = v;
  else document.body.dataset[set] = v;
  if (set === "lens") draw();
  if (set === "state") for (const host of hosts) light(host);
});
draw();
</script>
</body>
</html>
`;
writeFileSync(join(HERE, "index.html"), html);
console.log(`index.html: ${(html.length / 1e6).toFixed(2)} MB`);
