// The method page's screenshot details, in both themes, as WebP in public/method/ (src/lib/method.ts
// shows them): node scripts/method-shots.mjs [url]   (a running preview; http://localhost:4321/ by default)
// Each detail is 680 CSS px wide at twice the pixel density, the width of the page's text column; the
// PNGs go to node_modules/.cache/method-shots/ and scripts/method-webp.py converts them, printing
// each image's CSS size, which the page reads from the files
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:4321/";
const OUT = new URL("../node_modules/.cache/method-shots/", import.meta.url).pathname;
const W = 680;
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

// a page at the given hash with the stored choices set before it loads
async function open(theme, hash, store = {}, viewport = { width: 1600, height: 1000 }) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 2, colorScheme: theme });
  await page.addInitScript(([s, t]) => {
    localStorage.setItem("theme", t);
    for (const [k, v] of Object.entries(s)) localStorage.setItem(k, v);
  }, [store, theme]);
  await page.goto(url + hash, { waitUntil: "load" });
  return page;
}

// scroll the river so the page point (x, y) sits in the middle of its area, the area in the window
async function centreRiver(page, x, y) {
  await page.evaluate(([x, y]) => {
    const r = document.querySelector("#river-area"), b = r.getBoundingClientRect();
    r.scrollBy(x - (b.left + b.width / 2), y - (b.top + b.height / 2));
    r.scrollIntoView({ block: "center" });
  }, [x, y]);
  await page.waitForTimeout(300);
}

// the centre of a river band's body between two years, in window coordinates
async function bandAt(page, id, from, to) {
  return page.evaluate(([id, from, to]) => {
    const svg = document.querySelector("#river-area svg.priver"), el = svg.querySelector(`.pbar[data-id="${id}"][tabindex] .pbody`) ?? svg.querySelector(`.pbar[data-id="${id}"][tabindex]`);
    const b = el.getBoundingClientRect(), ticks = [...document.querySelectorAll(".river-axis-strip text")].map((t) => [Number(t.textContent), t.getBoundingClientRect()]).filter(([y]) => y);
    const [y0, r0] = ticks[0], [y1, r1] = ticks.at(-1), px = (r1.left - r0.left) / (y1 - y0), x = (yr) => r0.left + r0.width / 2 + (yr - y0) * px;
    return { x: (x(from) + x(to)) / 2, y: b.top + b.height / 2 };
  }, [id, from, to]);
}

// the pointer moved off the map (a press on a zoom button leaves it over the map head, and a scroll
// can bring a band under it), and the river checked to show no hover: at rest no band lit, centred or
// faded; with a selection (`selected`) only the selected band centred. Throws otherwise, so no
// detail is taken with a stray hover
async function settle(page, selected = null) {
  await page.mouse.move(2, 2);
  await page.waitForTimeout(300);
  const s = await page.evaluate(() => {
    const bars = [...document.querySelectorAll("#river-area .pbar[tabindex]")];
    return { lit: bars.filter((b) => b.classList.contains("is-lit")).length, centre: bars.filter((b) => b.classList.contains("is-centre")).map((b) => Number(b.dataset.id)), faded: bars.filter((b) => (parseFloat(b.style.getPropertyValue("--o")) || 1) < 1).length };
  });
  const ok = selected === null ? s.lit === 0 && s.centre.length === 0 && s.faded === 0 : s.centre.length === 1 && s.centre[0] === selected;
  if (!ok) throw new Error(`the river shows a hover before its detail is taken: ${JSON.stringify(s)}`);
}

async function clipAt(page, name, x, y, h) {
  const sc = await page.evaluate(() => [scrollX, scrollY]);
  await page.screenshot({ path: `${OUT}${name}.png`, fullPage: true, clip: { x: sc[0] + x - W / 2, y: sc[1] + y - h / 2, width: W, height: h } });
}

for (const theme of ["light", "dark"]) {
  // the whole river, zoomed out as far as it goes, with the year axes above and below it
  let page = await open(theme, "", { "river-lens": "shade" }, { width: 1400, height: 1000 });
  await page.waitForSelector("#river-area svg.priver");
  await page.waitForTimeout(800);
  for (let i = 0; i < 12; i++) await page.click("#zoomOut");
  await page.waitForTimeout(800);
  // the area as tall as the river zoomed out (the viewport less what the area holds below it), so
  // the detail shows the river and its axes, not the area's room past it
  const spare = await page.evaluate(() => { const a = document.querySelector("#river-area"), s = a.querySelector("svg.priver"); return a.clientHeight - s.getBoundingClientRect().height; });
  if (spare > 8) {
    await page.setViewportSize({ width: 1400, height: Math.round(1000 - spare + 8) });
    await page.waitForTimeout(400);
    for (let i = 0; i < 12; i++) await page.click("#zoomOut");
    await page.waitForTimeout(800);
  }
  await settle(page);
  const head = await page.locator(".river-axis-strip").boundingBox(), foot = await page.locator(".river-axis-foot").boundingBox();
  const sy = await page.evaluate(() => scrollY);
  await page.screenshot({ path: `${OUT}timeline-${theme}.png`, fullPage: true, clip: { x: head.x, y: sy + head.y, width: head.width, height: foot.y + foot.height - head.y } });
  await page.close();

  // a detail at full size, in each reading: the Santa Fe line around 1990
  for (const lens of ["shade", "halo"]) {
    page = await open(theme, "#river", { "river-lens": lens });
    await page.waitForSelector("#river-area svg.priver");
    for (let i = 0; i < 3; i++) { await page.click("#zoomIn"); await page.waitForTimeout(150); }
    let c = await bandAt(page, 9, 1985, 1998);
    await centreRiver(page, c.x, c.y);
    await settle(page);
    c = await bandAt(page, 9, 1985, 1998);
    await clipAt(page, `${lens}-${theme}`, c.x, c.y, 400);
    await page.close();
  }

  // a selection: Complexity & Organisation with its influences and works
  page = await open(theme, "#river", { "river-lens": "shade" });
  await page.waitForSelector("#river-area svg.priver");
  for (let i = 0; i < 3; i++) { await page.click("#zoomIn"); await page.waitForTimeout(150); }
  await page.evaluate(() => (location.hash = "#river/p50"));
  await page.waitForTimeout(800);
  let c = await bandAt(page, 50, 1995, 2006);
  await centreRiver(page, c.x, c.y);
  await settle(page, 50);
  c = await bandAt(page, 50, 1995, 2006);
  await clipAt(page, `selection-${theme}`, c.x, c.y, 440);
  await page.close();

  // the network view
  page = await open(theme, "#network", {}, { width: 1300, height: 1000 });
  await page.waitForSelector('#space[data-ready="true"]', { timeout: 60000 });
  await page.waitForTimeout(1200);
  // the whole graph as the view frames it
  await page.click("#zoomReset");
  await page.waitForTimeout(1000);
  const space = await page.locator("#space").boundingBox(), ny = await page.evaluate(() => scrollY);
  await page.screenshot({ path: `${OUT}network-${theme}.png`, fullPage: true, clip: { ...space, y: space.y + ny } });
  await page.close();

  // Lifecycles: the first rows of panels, on each scale
  for (const [scale, name] of [["peak", "lifecycles-peak"], ["works", "lifecycles-works"]]) {
    page = await open(theme, "#lifecycles", { "lifecycles-scale": scale, "lifecycles-group": "none", "lifecycles-sort": "start" }, { width: 1100, height: 900 });
    await page.waitForSelector("#lifecycles-area svg", { timeout: 30000 });
    await page.waitForTimeout(600);
    // the panels of the first two rows that lie wholly inside the first W px, so none is cut
    const clip = await page.evaluate((w) => {
      const area = document.querySelector("#lifecycles-area").getBoundingClientRect();
      const rs = [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0);
      const tops = [...new Set(rs.map((r) => Math.round(r.top)))].sort((a, b) => a - b).slice(0, 2);
      const keep = rs.filter((r) => tops.includes(Math.round(r.top)) && r.right <= area.left + w);
      const x0 = area.left, y0 = Math.min(...keep.map((r) => r.top)) - 8, x1 = Math.max(...keep.map((r) => r.right)) + 2, y1 = Math.max(...keep.map((r) => r.bottom)) + 8;
      return { x: x0, y: y0 + scrollY, width: x1 - x0, height: y1 - y0 };
    }, W + 120);
    await page.screenshot({ path: `${OUT}${name}-${theme}.png`, fullPage: true, clip });
    await page.close();
  }
}
await browser.close();
execFileSync("python3", ["-I", new URL("method-webp.py", import.meta.url).pathname, OUT, new URL("../public/method/", import.meta.url).pathname], { stdio: "inherit" });
