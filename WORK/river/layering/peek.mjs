// Screenshots a rectangle of the site's river, in the SVG's own coordinates, at full size and
// twice the pixel density: node WORK/river/layering/peek.mjs url out.png x,y,w,h [--lens=halo] [--dark] [--select=ID]
import { chromium } from "@playwright/test";

const [url, out, rect] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const flag = (n) => process.argv.find((a) => a.startsWith(`--${n}`))?.split("=")[1] ?? process.argv.includes(`--${n}`);
const [x, y, w, h] = rect.split(",").map(Number);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1800 }, deviceScaleFactor: Number(flag("scale")) || 2, colorScheme: flag("dark") ? "dark" : "light" });
if (typeof flag("lens") === "string") await page.addInitScript((v) => localStorage.setItem("river-lens", v), flag("lens"));
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(url);
await page.waitForSelector('#river-area[data-ready="true"] svg.priver');
if (typeof flag("select") === "string") {
  await page.evaluate((id) => { location.hash = `#river/p${id}`; }, flag("select"));
  await page.waitForTimeout(400);
}
// full size: the SVG at its own width, the area scrolled so the rectangle's corner is at its top left
const box = await page.evaluate(([x, y]) => {
  const area = document.querySelector("#river-area"), svg = area.querySelector("svg.priver");
  const [, , W, H] = svg.getAttribute("viewBox").split(" ").map(Number);
  svg.style.width = `${W}px`; svg.style.height = `${H}px`;
  const top = svg.getBoundingClientRect().top - area.getBoundingClientRect().top + area.scrollTop;
  area.scrollLeft = x; area.scrollTop = top + y;
  const r = svg.getBoundingClientRect();
  return { left: r.left, top: r.top };
}, [x, y]);
await page.waitForTimeout(150);
await page.screenshot({ path: out, clip: { x: box.left + x, y: box.top + y, width: w, height: h } });
console.log(out, errors.length ? `errors: ${errors.join("; ")}` : "no errors");
await browser.close();
process.exit(errors.length ? 1 : 0);
