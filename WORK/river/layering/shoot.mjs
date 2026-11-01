// Screenshots the comparison page's sections into WORK/river/layering/shots/: every crop and the
// whole river, in both readings and both themes, at rest and with the selection, the two drawings
// side by side; exits 1 on a page error or a drawing that did not render.
// Usage: node WORK/river/layering/shoot.mjs [url] (the page served from WORK/river/layering)
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const url = process.argv[2] ?? "http://127.0.0.1:4594/index.html";
const out = "WORK/river/layering/shots";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1800, height: 1200 }, deviceScaleFactor: 2 });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.goto(url);
const set = async (name, value) => {
  await page.locator(`input[name="${name}"][value="${value}"]`).evaluate((i) => { i.checked = true; i.dispatchEvent(new Event("change")); });
  await page.waitForTimeout(300);
};
// every host holds a drawn river: an SVG with bands and a box of its crop's aspect
const check = async () => page.evaluate(() => [...document.querySelectorAll(".host")].map((h) => {
  const svg = h.shadowRoot?.querySelector("svg.priver"), r = svg?.getBoundingClientRect();
  return { crop: h.dataset.crop, layering: h.dataset.layering, bands: svg?.querySelectorAll(".pbody").length ?? 0, h: r?.height ?? 0 };
}).filter((x) => x.bands < 40 || x.h < 50));
// the controls stay at the top, out of the sections' screenshots
await page.addStyleTag({ content: ".controls { position: static; }" });
const shots = [];
for (const theme of ["light", "dark"]) {
  await set("theme", theme);
  for (const lens of ["shade", "halo"]) {
    await set("lens", lens);
    const bad = await check();
    if (bad.length) errors.push(`undrawn: ${JSON.stringify(bad)}`);
    for (const state of ["rest", "sel"]) {
      await set("state", state);
      const sections = await page.locator("section").all();
      for (const s of sections) {
        const crop = await s.locator(".host").first().getAttribute("data-crop");
        const file = `${out}/${crop}-${lens}-${state}${theme === "dark" ? "-dark" : ""}.jpg`;
        await s.screenshot({ path: file, type: "jpeg", quality: 82, scale: crop === "all" ? "css" : "device" });
        shots.push(file);
      }
    }
  }
}
console.log(`${shots.length} screenshots; ${errors.length ? `errors: ${errors.join("; ")}` : "no errors"}`);
await browser.close();
process.exit(errors.length ? 1 : 0);
