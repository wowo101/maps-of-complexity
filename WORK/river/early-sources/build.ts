// Runnable only at commit 7827ec8 or before: its pins (pinned-early.json, and the page's pin then) hold
// the solved layout's centrelines, which the river no longer reads, and lack its middle line, so
// checkPinned and the drawing refuse them now. index.html is the record it made.
// Writes WORK/river/early-sources/index.html: the page's river (its pinned band order, solved on today's data)
// above the river solved with the early-source rule (SOLVE.early in scripts/river/solve.ts; pinned-early.json, by
// `pnpm river-solve --reorder --out=WORK/river/early-sources/pinned-early.json`), both drawn by renderRiver and
// riverSvg as the site draws them, in both readings and themes, with their lane costs on the objective with the
// rule and the bands the new order moves. Self-contained: the site's built stylesheet and its label font are
// inlined, so run `pnpm build` first; then, from the repo root, `pnpm exec tsx WORK/river/early-sources/build.ts`.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CATEGORIES, CONFIG } from "../../../src/lib/config";
import { loadModel } from "../../../src/lib/model";
import { categoryDeclarations, categoryIndex } from "../../../src/lib/palette";
import { RIVER, xOf } from "../../../src/lib/river/config";
import { LENSES, type Lens } from "../../../src/lib/river/lens";
import { checkPinned, PINNED_RIVER, type PinnedRiver } from "../../../src/lib/river/pinned";
import { renderRiver } from "../../../src/lib/river/render";
import { riverData } from "../../../src/lib/river/strands";
import { riverSvg } from "../../../src/lib/river/svg";
import { laneTerms, type LaneProblem } from "../../../scripts/river/lanes";
import { lanesKey, riverLanes } from "../../../scripts/river/solve";

const HERE = "WORK/river/early-sources";
const model = loadModel();
const { programmes } = riverData(model);
const byId = new Map(programmes.map((p) => [p.id, p]));
const improved = JSON.parse(readFileSync(join(HERE, "pinned-early.json"), "utf8")) as PinnedRiver;
for (const [label, pin] of [["the page's pin", PINNED_RIVER], ["pinned-early.json", improved]] as const) {
  const problems = checkPinned(model, pin);
  if (problems.length) throw new Error(`${label} does not cover the data: ${problems.join("; ")}`);
}

// the lane problem, from river-lanes' cache when it was built on these inputs (the braid takes ~40 CPU-s)
const cacheFile = "node_modules/.cache/complexity-paradigms/river/lane-problem.json";
const cached = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : null;
const lanes: LaneProblem = cached?.key === lanesKey(model) ? cached.lanes : riverLanes(model).lanes;

const RIVERS = [
  { key: "a", title: "The pinned order (the page's river)", note: "the order of 2026-10-21, re-solved on the corrected canon; 19 of the strands that reach a programme within five years of its start rise at more than 45 degrees", pin: PINNED_RIVER },
  { key: "b", title: "With the early-source rule", note: "a fresh lane search in which a strand reaching its target at its start costs three times as much per band between them, falling to once ten years later; 16 of those strands rise at more than 45 degrees; not pinned", pin: improved },
] as const;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cost = (perm: number[]) => laneTerms(lanes, perm);

// each river's SVG per reading, its ids prefixed so four can share the page, with a year axis
const decades = Array.from({ length: 11 }, (_, i) => 1930 + 10 * i);
const axis = `<g class="cmp-years">${decades.map((y) => `<text x="${xOf(y).toFixed(1)}" y="34" text-anchor="middle">${y}</text>`).join("")}</g>`;
const svgOf = (pin: PinnedRiver, lens: Lens, prefix: string) => {
  const g = renderRiver(lens, model, { pinned: pin });
  const svg = riverSvg(g).replace(/(id="|#)river-/g, `$1river-${prefix}-`).replace("</svg>", `${axis}</svg>`);
  return { svg, audit: g.audit };
};
const drawn = RIVERS.map((r) => ({ ...r, cost: cost(r.pin.perm), lens: Object.fromEntries(LENSES.map((l) => [l, svgOf(r.pin, l, `${r.key}${l}`)])) as Record<Lens, ReturnType<typeof svgOf>> }));

// the bands the new order moves: those outside the longest common subsequence of the two orders
function lcs(a: number[], b: number[]): Set<number> {
  const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i]![j] = a[i] === b[j] ? L[i + 1]![j + 1]! + 1 : Math.max(L[i + 1]![j]!, L[i]![j + 1]!);
  const keep = new Set<number>();
  for (let i = 0, j = 0; i < n && j < m;) { if (a[i] === b[j]) { keep.add(a[i]!); i++; j++; } else if (L[i + 1]![j]! >= L[i]![j + 1]!) i++; else j++; }
  return keep;
}
const A = PINNED_RIVER.perm, B = improved.perm, kept = lcs(A, B);
const name = (id: number | undefined) => (id === undefined ? "–" : byId.get(id)!.name);
const between = (perm: number[], id: number) => { const i = perm.indexOf(id); return `${esc(name(perm[i - 1]))} / ${esc(name(perm[i + 1]))}`; };
const swatch = (id: number) => `<span class="sw" style="background: var(--cat-${categoryIndex(byId.get(id)!.category)})"></span>`;
const moved = B.filter((id) => !kept.has(id));
const movedRows = moved.map((id) => `<tr><td>${swatch(id)}${esc(name(id))}</td><td class="n">${A.indexOf(id) + 1}</td><td class="n">${B.indexOf(id) + 1}</td><td>${between(A, id)}</td><td>${between(B, id)}</td></tr>`).join("");
const rankRows = programmes.map((p) => p.id).sort((x, y) => A.indexOf(x) - A.indexOf(y)).map((id) => { const d = B.indexOf(id) - A.indexOf(id); return `<tr${kept.has(id) ? "" : ' class="moved"'}><td>${swatch(id)}${esc(name(id))}</td><td class="n">${A.indexOf(id) + 1}</td><td class="n">${B.indexOf(id) + 1}</td><td class="n">${d > 0 ? `+${d}` : d}</td></tr>`; }).join("");
let pairs = 0;
for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) if (B.indexOf(A[i]!) > B.indexOf(A[j]!)) pairs++;

const fmt = (v: number) => Math.round(v).toLocaleString("en-GB");
const costLine = (c: (typeof drawn)[number]["cost"]) => `lane-order cost <strong>${fmt(c.total)}</strong> <span class="terms">(strand ${fmt(c.strand)}, hub ${fmt(c.hub)}, region ${fmt(c.region)}, kin ${fmt(c.kin)}, Evolution ${fmt(c.evo)})</span>`;
const auditLine = (a: (typeof drawn)[number]["lens"]["shade"]["audit"]) => `gaps below ${RIVER.gap} px: ${a.gaps}; closest ${a.closest.toFixed(1)} px; bands turning back: ${a.turningBack.length}; strands off angle: ${a.offAngle}; short ribbons: ${a.shortRibbons}; unlabelled: ${a.unlabelled.length}`;

// the site's stylesheet without its web fonts, and the label font (Archivo, Latin) inlined
const astro = "dist/_astro";
const css = readdirSync(astro).filter((f) => f.endsWith(".css")).map((f) => readFileSync(join(astro, f), "utf8")).join("\n").replace(/@font-face\{[^}]*\}/g, "");
const fontFile = readdirSync(astro).find((f) => /^archivo-latin-wdth-normal\..*\.woff2$/.test(f));
if (!fontFile) throw new Error("no Archivo font in dist/_astro: run pnpm build first");
const font = `@font-face{font-family:"Archivo Variable";font-style:normal;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${readFileSync(join(astro, fontFile)).toString("base64")}) format("woff2-variations");}`;
const light = `--bg: ${CONFIG.colors.surface.light}; ${categoryDeclarations("light")}`;
const dark = `--bg: ${CONFIG.colors.surface.dark}; ${categoryDeclarations("dark")}`;
const own = `
:root { ${light} } html[data-theme="dark"] { ${dark} }
body { background: var(--bg); color: var(--fg); margin: 0; padding: 24px 32px 64px; font-family: var(--sans); }
main { max-width: none; }
h1 { font-size: 26px; margin: 0 0 8px; } h2 { font-size: 18px; margin: 28px 0 4px; }
p, li { max-width: 72em; line-height: 1.45; font-size: 14px; }
.controls { position: sticky; top: 0; z-index: 2; background: var(--bg); padding: 10px 0; display: flex; gap: 24px; flex-wrap: wrap; border-bottom: 1px solid var(--line); }
.controls fieldset { border: 0; padding: 0; margin: 0; display: flex; gap: 4px; align-items: center; font-size: 13px; }
.controls legend { float: left; margin-right: 8px; color: var(--fg-3); }
.controls label { border: 1px solid var(--line); border-radius: 6px; padding: 4px 10px; cursor: pointer; }
.controls input { position: absolute; opacity: 0; }
.controls input:checked + span { font-weight: 600; }
.controls label:has(input:checked) { background: var(--fg); color: var(--bg); }
.meta { font-size: 13px; color: var(--fg-2); margin: 2px 0; } .terms { color: var(--fg-3); }
.frame { overflow-x: auto; border-bottom: 1px solid var(--line); }
.frame svg { display: block; overflow: visible; }
body[data-size="fit"] .frame svg { width: 100%; height: auto; }
body[data-size="full"] .frame svg { width: 2340px; height: 1500px; }
body[data-lens="shade"] svg[data-lens="halo"], body[data-lens="halo"] svg[data-lens="shade"],
body[data-lens="shade"] .audit-halo, body[data-lens="halo"] .audit-shade { display: none; }
.priver mask[id*="-f-"] { mask-type: alpha; }
.cmp-years text { font-size: 13px; fill: var(--fg-3); }
table { border-collapse: collapse; font-size: 13px; margin: 8px 0; }
th, td { text-align: left; padding: 3px 10px 3px 0; border-bottom: 1px solid var(--line); vertical-align: top; }
td.n, th.n { text-align: right; font-variant-numeric: tabular-nums; }
tr.moved td { font-weight: 600; }
.sw { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 6px; }
details summary { cursor: pointer; font-size: 14px; margin-top: 12px; }
`;

const radio = (group: string, value: string, label: string, checked: boolean) => `<label><input type="radio" name="${group}" value="${value}"${checked ? " checked" : ""}><span>${label}</span></label>`;
const html = `<!doctype html>
<html lang="en-GB" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>River: the pinned order against the early-source rule</title>
<style>${font}\n${css}\n${own}</style>
</head>
<body data-lens="shade" data-size="fit">
<main>
<h1>The river in two band orders</h1>
<p>Both rivers are drawn from the same data and code (2026-11-01), each solved once by <code>pnpm river-solve</code> on the uptake band the river draws: above, the order the page pins; below, the best order the lane search found with the early-source rule (${fmt(drawn[1]!.cost.total)} against ${fmt(drawn[0]!.cost.total)} on the lane-order objective with the rule, which reads only the order; the positions are the quadratic programme's for each). Same scale, same frame. A lower lane cost is a reason to look, not a verdict. ${moved.length} bands move: the fewest whose removal leaves the other bands in the same order in both (where several such sets exist, one is listed; the full table below gives every rank); ${pairs} of ${(A.length * (A.length - 1)) / 2} band pairs swap.</p>
<div class="controls">
<fieldset data-set="lens"><legend>Reading</legend>${radio("lens", "shade", "Shape and shade", true)}${radio("lens", "halo", "Core and halo", false)}</fieldset>
<fieldset data-set="theme"><legend>Theme</legend>${radio("theme", "light", "Light", true)}${radio("theme", "dark", "Dark", false)}</fieldset>
<fieldset data-set="size"><legend>Size</legend>${radio("size", "fit", "Fit", true)}${radio("size", "full", "Full size", false)}</fieldset>
</div>
${drawn.map((r) => `<section>
<h2>${esc(r.title)}</h2>
<p class="meta">${esc(r.note)}; ${costLine(r.cost)}</p>
<p class="meta audit-shade">audit, shape and shade: ${auditLine(r.lens.shade.audit)}</p>
<p class="meta audit-halo">audit, core and halo: ${auditLine(r.lens.halo.audit)}</p>
<div class="frame">${r.lens.shade.svg}${r.lens.halo.svg}</div>
</section>`).join("\n")}
<h2>Bands the new order moves</h2>
<p class="meta">Rank from the top (1 is the highest band); the neighbours above and below in each order.</p>
<table><thead><tr><th>band</th><th class="n">pinned</th><th class="n">with the rule</th><th>between, pinned</th><th>between, with the rule</th></tr></thead><tbody>${movedRows}</tbody></table>
<details><summary>Every band's rank in both orders</summary>
<table><thead><tr><th>band</th><th class="n">pinned</th><th class="n">with the rule</th><th class="n">change</th></tr></thead><tbody>${rankRows}</tbody></table>
</details>
<p class="meta">Built by <code>WORK/river/early-sources/build.ts</code>; categories: ${CATEGORIES.map((c) => `${swatch(programmes.find((p) => p.category === c)!.id)}${esc(c)}`).join(" ")}</p>
</main>
<script>
for (const input of document.querySelectorAll(".controls input")) input.addEventListener("change", () => {
  const set = input.name, v = input.value;
  if (set === "theme") document.documentElement.dataset.theme = v; else document.body.dataset[set] = v;
});
</script>
</body>
</html>
`;
writeFileSync(join(HERE, "index.html"), html);
console.log(`index.html: ${(html.length / 1e6).toFixed(2)} MB; costs ${fmt(drawn[0]!.cost.total)} and ${fmt(drawn[1]!.cost.total)}; ${moved.length} bands moved: ${moved.map(name).join(", ")}`);
