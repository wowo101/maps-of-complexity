// Times the river in builds served side by side, each given as name=url of its home page (the
// site before the layering and the shipped one, say). For each reading it loads the River tab at
// Fit (1600 × 1000, the whole river in view), then selects nine bands in turn and clears each
// selection, tracing every change: raster time (RasterTask) and main-thread time (RunTask on the
// renderer's main thread) from the change until 800 ms later; medians per change. Also the first
// load's raster and main thread from navigation to the drawn river plus 1.5 s.
// Usage: node WORK/river/layering/perf.mjs before=http://127.0.0.1:4592/complexity-paradigms/ shipped=http://127.0.0.1:4591/complexity-paradigms/
import { chromium } from "@playwright/test";

const SITES = Object.fromEntries(process.argv.slice(2).map((a) => [a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1).replace(/#.*$/, "")]));
const BANDS = [5, 6, 11, 9, 29, 12, 22, 1, 33];
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const browser = await chromium.launch();

function sums(trace) {
  const events = JSON.parse(trace.toString()).traceEvents;
  const names = new Map(events.filter((e) => e.name === "thread_name").map((e) => [`${e.pid}:${e.tid}`, e.args.name]));
  let raster = 0, main = 0;
  for (const e of events) {
    if (e.ph !== "X" || !e.dur) continue;
    const thread = names.get(`${e.pid}:${e.tid}`) ?? "";
    if (e.name === "RasterTask") raster += e.dur;
    if (e.name === "RunTask" && thread === "CrRendererMain") main += e.dur;
  }
  return { raster: raster / 1000, main: main / 1000 };
}
const CATS = ["devtools.timeline", "disabled-by-default-devtools.timeline", "cc", "toplevel", "__metadata"];

for (const lens of ["shade", "halo"]) {
  for (const [site, url] of Object.entries(SITES)) {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
    await page.addInitScript((v) => localStorage.setItem("river-lens", v), lens);
    await browser.startTracing(page, { categories: CATS });
    await page.goto(`${url}#river`);
    await page.waitForSelector('#river-area[data-ready="true"] svg.priver');
    await page.waitForTimeout(1500);
    const load = sums(await browser.stopTracing());
    const per = { sel: [], clear: [] };
    for (const id of BANDS) {
      for (const [kind, hash] of [["sel", `#river/p${id}`], ["clear", "#river"]]) {
        await browser.startTracing(page, { categories: CATS });
        await page.evaluate((h) => { location.hash = h; }, hash);
        await page.waitForTimeout(800);
        per[kind].push(sums(await browser.stopTracing()));
      }
    }
    const row = { lens, site, loadRaster: load.raster, loadMain: load.main, selRaster: median(per.sel.map((s) => s.raster)), selMain: median(per.sel.map((s) => s.main)), clearRaster: median(per.clear.map((s) => s.raster)), clearMain: median(per.clear.map((s) => s.main)) };
    console.log(Object.entries(row).map(([k, v]) => `${k} ${typeof v === "number" ? v.toFixed(0) : v}`).join("  "));
    await page.close();
  }
}
await browser.close();
