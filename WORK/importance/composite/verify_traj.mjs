// trajectories.html: 40 panels, the field-share switch redraws them on one scale, no errors
import { chromium } from "@playwright/test";
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
const errs = []; p.on("pageerror", (e) => errs.push(String(e)));
await p.goto("file://" + process.argv[2]);
const n1 = await p.locator(".panel").count(); const d1 = await p.locator(".panel path").nth(1).getAttribute("d");
await p.locator('input[value="field"]').check();
const n2 = await p.locator(".panel").count(); const d2 = await p.locator(".panel path").nth(1).getAttribute("d");
await p.screenshot({ path: process.argv[3], fullPage: true });
console.log(JSON.stringify({ n1, n2, changed: d1 !== d2, errors: errs }));
await b.close(); process.exit(n1 === 40 && n2 === 40 && d1 !== d2 && !errs.length ? 0 : 1);
