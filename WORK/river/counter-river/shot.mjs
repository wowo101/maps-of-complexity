import { chromium } from "@playwright/test";
const [url, out, sel = "21", path = "wavy", clip] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ colorScheme: process.env.DARK ? "dark" : "light", viewport: { width: 1500, height: 1100 }, deviceScaleFactor: +(process.env.DSF || 1) });
const errs = []; p.on("console", (m) => m.type() !== "log" && errs.push(m.text())); p.on("pageerror", (e) => errs.push(String(e)));
await p.goto(url); await p.waitForSelector("#wrap svg"); await p.waitForFunction(() => document.getElementById("busy").textContent === "", null, { timeout: 60000 });
await p.selectOption("#sel", sel); if (await p.$("input[name=path]")) await p.check(`input[name=path][value="${path}"]`);
await p.waitForTimeout(300); await p.waitForFunction(() => document.getElementById("busy").textContent === "", null, { timeout: 60000 });
const info = await p.evaluate(() => ({ images: document.querySelectorAll("#wrap svg image").length, lines: document.querySelectorAll("#wrap svg path[stroke^='url(#mock-l']").length, note: document.getElementById("note").textContent }));
const o = { path: out, fullPage: !clip }; if (clip) { const [x, y, w, h] = clip.split(",").map(Number); o.clip = { x, y, width: w, height: h }; }
await p.screenshot(o); console.log(JSON.stringify(info), errs); await b.close();
