// Drives review.html: cards render, accept/reject persist across a reload, the filter hides decided rows, export downloads decisions.json
import { chromium } from "@playwright/test";
const url = "file://" + process.argv[2];
const b = await chromium.launch(); const ctx = await b.newContext({ acceptDownloads: true, viewport: { width: 1400, height: 900 } }); const p = await ctx.newPage();
const errs = []; p.on("pageerror", (e) => errs.push(String(e)));
await p.goto(url);
const cards = await p.locator(".card").count(), rows = await p.locator(".row").count(), dots = await p.locator("#scatter circle").count();
const first = p.locator(".row").first(), id = await first.getAttribute("data-id");
await first.locator(".acc").click();
const second = p.locator(".row").nth(1); await second.locator(".rej").click();
await p.reload();
const d1 = await p.locator(`.row[data-id="${id}"]`).getAttribute("data-d");
const counts = await p.locator("#counts").textContent();
await p.locator('header [data-f="open"]').click();
const openRows = await p.locator(".row").count();
const [dl] = await Promise.all([p.waitForEvent("download"), p.locator("#export").click()]);
const path = await dl.path(); const fs = await import("node:fs"); const exp = JSON.parse(fs.readFileSync(path, "utf8"));
const decided = exp.decisions.filter((r) => r.decision).length;
await p.locator('header [data-f="all"]').click();
await p.screenshot({ path: process.argv[3], fullPage: false });
// clean up this test's own decisions
await p.evaluate(() => localStorage.clear());
console.log(JSON.stringify({ cards, rows, dots, persisted: d1, counts, openRows, exported: exp.decisions.length, decided, errors: errs }));
const ok = cards === 40 && dots === 40 && d1 === "accept" && openRows === rows - 2 && exp.decisions.length === rows && decided === 2 && !errs.length;
await b.close(); process.exit(ok ? 0 : 1);
