// Renders public/apple-touch-icon.png (180 px, light palette, square: iOS rounds it) from public/favicon.svg.
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";

const svg = readFileSync("public/favicon.svg", "utf8");
const square = svg.replaceAll(' rx="6"', "");
if (square === svg) throw new Error("favicon.svg has no rounded tile to square off");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 180, height: 180 }, colorScheme: "light" });
await page.setContent(`<style>html,body{margin:0}img{display:block}</style><img width="180" height="180" src="data:image/svg+xml;base64,${Buffer.from(square).toString("base64")}">`);
await page.waitForFunction(() => document.images[0].complete && document.images[0].naturalWidth > 0);
await page.screenshot({ path: "public/apple-touch-icon.png" });
await browser.close();
console.log("public/apple-touch-icon.png");
