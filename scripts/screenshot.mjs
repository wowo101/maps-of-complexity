// Screenshots the visualisation and reports what was drawn in the view the URL opens (the river
// on a bare URL), with the wedges of a counter-river and the lines of people's moves, for visual review.
// Usage: node scripts/screenshot.mjs [url] [outfile] [--dark] [--zoom=N] [--scale=works] [--group=G] [--fit=F] [--width=N] [--height=N] [--latency=ms] [--kbps=N] [--lens=shade|halo] [--heights=total|scale] [--moves] [--shared] [--clip=x,y,w,h]
// Defaults: the astro preview URL and screenshots/latest.png; --dark emulates a system
// dark colour scheme; --zoom presses the zoom button N times; --scale chooses the Lifecycles
// view's scale (peak or works), --group its grouping (none, category or decade) and --fit
// how its groups are fitted (lines, rows or columns), --lens the river's reading (shade or halo) and --heights its bands' heights (total, Readable, or scale, True to scale), before the page loads; --width
// sets the viewport's width (1500 px) and --height its height (2400 px, so a long view is captured whole; a laptop's
// height shows what a reader first sees); --latency adds that many milliseconds to every request and
// --kbps caps the download rate (kilobytes a second), so the request chain's round trips show in
// the time to drawn; --moves turns on the river's People's moves and --shared the network's Shared people before the capture; --clip captures that page rectangle instead of the full page. Exit code 1 if the page
// logged errors or nothing was drawn.
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const flag = (name) => process.argv.find((a) => a === `--${name}` || a.startsWith(`--${name}=`))?.split("=")[1] ?? process.argv.includes(`--${name}`);
const dark = flag("dark") === true;
const movesOn = flag("moves") === true;
const sharedOn = flag("shared") === true;
const url = args[0] ?? "http://localhost:4321/";
const out = args[1] ?? "screenshots/latest.png";
mkdirSync(dirname(out), { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: Number(flag("width")) || 1500, height: Number(flag("height")) || 2400 }, colorScheme: dark ? "dark" : "light" });
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push(String(e)));

for (const [name, key] of [["scale", "lifecycles-scale"], ["group", "lifecycles-group"], ["fit", "lifecycles-fit"], ["lens", "river-lens"], ["heights", "river-heights"]])
  if (typeof flag(name) === "string") await page.addInitScript(([k, v]) => localStorage.setItem(k, v), [key, flag(name)]);
if (flag("latency") || flag("kbps")) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: Number(flag("latency")) || 0, downloadThroughput: Number(flag("kbps")) * 1024 || -1, uploadThroughput: -1 });
}
// the time to drawn is the page's own clock, from the start of the navigation, at the first
// frame with a paradigm drawn
await page.goto(url, { waitUntil: "commit" });
const visible = '[role="tabpanel"]:not([hidden])';
const drawn = await page
  .waitForFunction((sel) => document.querySelectorAll(`${sel} .pbar, ${sel} .p3d-label`).length > 0 && Math.round(performance.now()), visible, { timeout: 40000 })
  .then((h) => h.jsonValue())
  .catch(() => { errors.push("no paradigm marks drawn within 40 s"); return null; });
await page.waitForLoadState("load");
// The network view reports its first frame, the river and the Lifecycles view their arrival
await page
  .waitForFunction((sel) => !document.querySelector(`${sel} #space`) || document.querySelector(`${sel} #space`)?.getAttribute("data-ready") === "true", visible, { timeout: 40000 })
  .catch(() => errors.push("network view did not report ready within 40 s"));
await page
  .waitForFunction((sel) => !document.querySelector(`${sel} #river-area`) || document.querySelector(`${sel} #river-area`)?.getAttribute("data-ready") === "true", visible, { timeout: 40000 })
  .catch(() => errors.push("river did not report ready within 40 s"));
await page
  .waitForFunction((sel) => !document.querySelector(`${sel} #lifecycles-area`) || document.querySelector(`${sel} #lifecycles-area`)?.getAttribute("data-ready") === "true", visible, { timeout: 40000 })
  .catch(() => errors.push("the Lifecycles view did not report ready within 40 s"));
await page.waitForLoadState("networkidle");
for (const [on, id] of [[movesOn, "optPeopleMoves"], [sharedOn, "optSharedPeople"]]) if (on) await page.evaluate((id) => { const box = document.getElementById(id); if (box && !box.checked) box.click(); }, id);
// a counter-river and people's moves are drawn once their field arrives
await page.waitForFunction(() => { const a = document.getElementById("river-area"); return !a || a.offsetParent === null || a.dataset.counter !== undefined || !document.querySelector("#river-area svg"); }, null, { timeout: 5000 }).catch(() => {});
// (moves are expected for --moves and for a link to a person; elsewhere their count is read as it is)
if (movesOn || /[#/]q-/.test(url)) await page.waitForFunction(() => { const a = document.getElementById("river-area"); return !a || a.offsetParent === null || Number(a.dataset.moves) > 0; }, null, { timeout: 5000 }).catch(() => {});

const counts = await page.evaluate((sel) => ({
  view: document.body.dataset.view,
  // the network view counts the spheres it draws; the river draws more than one element for some
  // bands and strands: count their ids
  paradigms: document.querySelector(`${sel} #space`) ? Number(document.getElementById("space").dataset.paradigmsShown) : new Set([...document.querySelectorAll(`${sel} .pbar`)].map((e, i) => e.dataset.id ?? `l${i}`)).size,
  connections: document.querySelector(`${sel} #space`) ? Number(document.getElementById("space").dataset.edgesShown) : new Set([...document.querySelectorAll(`${sel} .pconn`)].map((e) => e.dataset.id)).size,
  requests: performance.getEntriesByType("resource").length + 1,
}), visible);
// Zoom goes through the + button
for (let i = 0; i < Number(flag("zoom") || 0); i++) await page.click("#zoomIn");
await page.waitForTimeout(flag("zoom") ? 600 : 0);
const shown = await page.evaluate((sel) => ({
  works: [...document.querySelectorAll(`${sel} .pwork`)].filter((w) => getComputedStyle(w).display !== "none").length,
  labels: [...document.querySelectorAll(`${sel} .pwork-label`)].filter((w) => getComputedStyle(w).display !== "none").length,
  people: document.getElementById("space")?.dataset.peopleShown,
  ties: document.getElementById("space")?.dataset.tiesShown,
  wedges: document.querySelectorAll(`${sel} .pcounter .pwedge`).length,
  moves: document.getElementById("river-area")?.dataset.moves,
}), visible);
const clip = typeof flag("clip") === "string" ? Object.fromEntries(flag("clip").split(",").map((v, i) => [["x", "y", "width", "height"][i], Number(v)])) : undefined;
await page.screenshot({ path: out, fullPage: !clip, clip });
await browser.close();

console.log(`${out}: ${counts.view} view, ${dark ? "dark" : "light"} scheme, ${counts.paradigms} paradigms, ${counts.connections} connections, ${counts.requests} requests, drawn after ${drawn} ms; works shown ${shown.works}, labels ${shown.labels}, people ${shown.people ?? "-"}, ties ${shown.ties ?? "-"}, wedges drawn ${shown.wedges}, moves drawn ${shown.moves ?? "-"}`);
for (const e of errors) console.log(`  ERROR ${e}`);
process.exit(errors.length ? 1 : 0);
