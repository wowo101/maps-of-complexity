// Renders the sketch's SVG to PNG with the repository's Playwright Chromium (local file only).
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
const [src, dest] = process.argv.slice(2);
const svg = readFileSync(src, "utf8");
const w = Number(/width="(\d+)"/.exec(svg)[1]), h = Number(/height="(\d+)"/.exec(svg)[1]);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
await page.setContent(`<body style="margin:0">${svg}</body>`);
await page.screenshot({ path: dest });
await browser.close();
