// Renders genrel.svg and canon.svg beside this script to PNG at 2x with Playwright's Chromium.
// node WORK/generativity-1960s/shot.mjs /path/to/node_modules/@playwright/test
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";
const here = path.dirname(fileURLToPath(import.meta.url));
const { chromium } = await import(pathToFileURL(path.join(process.argv[2], "index.mjs")).href);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 420 }, deviceScaleFactor: 2 });
for (const f of ["genrel", "canon"]) {
  await page.goto(pathToFileURL(path.join(here, `${f}.svg`)).href);
  await page.screenshot({ path: path.join(here, `${f}.png`) });
}
await browser.close();
