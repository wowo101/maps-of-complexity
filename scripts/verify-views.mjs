// Drives the page in Playwright and asserts on the DOM: a bare URL opens the river, the views
// draw the dataset, the switch and the hash agree, the selection
// carries across views, a hidden category hides a programme in every view, the network view
// loads, hovers by raycast, orbits without selecting, and zooms by wheel, buttons and pinch, the
// Show flyout opens and closes, its switches hide influences by type in the network and the
// Show button counts the current view's switches, the theme follows the system or a stored
// choice and repaints the river, the panel and the network canvas, the works and people layers
// switch, filter and select, the network's ties of shared people count, hide, show their people and take the ink, a programme's panel prints its measured ranges (an ongoing one's no end), the search field's clear button empties it, the river scrolls,
// zooms, selects by pointer and keyboard and reads two ways, its year axes light the programmes near
// their peak of generativity in the year pointed at and draws people's moves, and the Lifecycles view
// rules a year across its panels, marks a selected one and its works in place, clears on a press
// off the panels, scales, groups, sorts, fits its groups into rows or columns and filters. Prints what it saw and exits 1 on any failure.
// Usage: node scripts/verify-views.mjs [url]
import { readFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import { countWord } from "../src/lib/count-words.mjs";

const url = process.argv[2] ?? "http://localhost:4321/";
const failures = [];
const check = (name, ok, saw) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${saw !== undefined ? ` (saw ${JSON.stringify(saw)})` : ""}`);
  if (!ok) failures.push(name);
};
const hash = (page) => new URL(page.url()).hash;
// The river previews a hover once the pointer has rested on it 100 ms (interact.ts); a check of a
// hover waits this long after the pointer stops
const REST = 300;
const ready3d = (pg) => pg.waitForFunction(() => document.querySelector("#space")?.getAttribute("data-ready") === "true", null, { timeout: 40000 }).then(() => true, () => false);
// The spread of the projected labels widens when the camera dollies in
const labelSpread = (pg) =>
  pg.evaluate(() => {
    const xs = [...document.querySelectorAll("#space .p3d-label")].filter((el) => el.style.display !== "none").map((el) => Number(/translate\(([-\d.]+)px/.exec(el.style.transform)?.[1] ?? NaN)).filter(Number.isFinite);
    return Math.max(...xs) - Math.min(...xs);
  });

// The Show flyout holds the switches; open it before touching one
const openDisplay = async (pg) => {
  if ((await pg.getAttribute("#displayButton", "aria-expanded")) !== "true") await pg.click("#displayButton");
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});

await page.goto(url, { waitUntil: "load" });
// what the page draws: its embedded data and the works, people and titles it fetches after
const data = await page.evaluate(async (u) => ({ ...JSON.parse(document.getElementById("viz-data").textContent), ...(await (await fetch(new URL("data/details.json", u.replace(/#.*$/, "")))).json()) }), url);
const p7 = data.paradigms.find((p) => p.id === 7);
const names = new Set(data.paradigms.map((p) => p.name));

// the river's drawn size in its area: whole when it lies inside it both ways (the SVG and its
// margins) and fills it one way; wide when it is exactly as wide as the area; right when its right
// edge meets the area's (scrolled to the end, where it is wider); centred when scrolled to the middle
// of its height
const fitOf = () => {
  const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), r = svg.getBoundingClientRect(), b = a.getBoundingClientRect(), css = getComputedStyle(svg);
  const h = r.height + parseFloat(css.marginTop) + parseFloat(css.marginBottom);
  const whole = r.width <= a.clientWidth + 1 && h <= a.clientHeight + 1 && (Math.abs(r.width - a.clientWidth) <= 2 || Math.abs(h - a.clientHeight) <= 2);
  const wide = Math.abs(r.width - a.clientWidth) <= 1, right = Math.abs(r.right - (b.left + a.clientLeft + a.clientWidth)) <= 1;
  const centred = Math.abs(a.scrollTop - (a.scrollHeight - a.clientHeight) / 2) <= 2;
  return { w: Math.round(r.width), h: Math.round(h), area: [a.clientWidth, a.clientHeight], whole, wide, right, centred, top: a.scrollTop, left: a.scrollLeft };
};
// zoomed out as far as the river goes: the whole of it in its area
const zoomOutAll = async (pg) => {
  for (let i = 0; i < 12; i++) await pg.click("#zoomOut");
  await pg.waitForTimeout(200);
};
// A bare URL opens the river, the first view
const riverReady = (pg) => pg.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 }).then(() => true, () => false);
// a point on a band's label line where the band itself is on top (no strand or mark over it), the
// nearest to `at` of the way along it, with the river's area scrolled to put it in the middle
const bandPoint = (pg, id, at = 0.3) =>
  pg.evaluate(([id, at]) => {
    const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), el = document.getElementById(`river-mid-${id}`);
    a.scrollIntoView({ block: "end" });
    const place = (f) => {
      const q = el.getPointAtLength(el.getTotalLength() * f), toScreen = () => new DOMPoint(q.x, q.y).matrixTransform(svg.getScreenCTM());
      const r0 = toScreen(), box = a.getBoundingClientRect();
      a.scrollLeft += r0.x - box.left - a.clientWidth / 2;
      a.scrollTop += r0.y - box.top - a.clientHeight / 2;
      return toScreen();
    };
    for (let k = 0; k <= 20; k++) {
      const f = at + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.02;
      if (f < 0.05 || f > 0.95) continue;
      const r = place(f);
      if (document.elementFromPoint(r.x, r.y)?.closest(".pbar")?.dataset.id === String(id)) return [r.x, r.y];
    }
    const r = place(at);
    return [r.x, r.y];
  }, [id, at]);
const tabsOnLoad = await page.evaluate(() => [...document.querySelectorAll('.view-switch [role="tab"]')].map((t) => t.dataset.view));
check("the tabs are the river, the network and the lifecycles, in that order", JSON.stringify(tabsOnLoad) === JSON.stringify(["river", "network", "lifecycles"]), tabsOnLoad);
check(
  "a bare URL opens the river: its tab selected, its panel shown, the others hidden, no hash",
  hash(page) === "" && (await page.getAttribute('.view-switch [data-view="river"]', "aria-selected")) === "true" && (await page.isVisible("#view-river")) && (await page.isHidden("#view-network")) && (await page.isHidden("#view-lifecycles")),
  { hash: hash(page), selected: await page.getAttribute('.view-switch [data-view="river"]', "aria-selected") },
);
check("on a bare URL the river is drawn", await riverReady(page), await page.textContent("#view-river .view-note").catch(() => null));
check("on a bare URL the panel reads the river's key", (await page.textContent("#panel h2")) === "How to read the timeline", await page.textContent("#panel h2"));
{
  // the key says what each reading draws: uptake as the band in both, the shade relative to the
  // programme's own generative peak, the core as the share of new core work of note
  const text = (await page.textContent("#panel")) ?? "";
  const want = [
    "Shape and shade: thicker means more uptake (how much the wider literature uses it), darker nearer its own generative peak (when it produced the most new work of note).",
    "Core and halo: the pale halo is uptake; the solid core is the share of new core work of note.",
  ];
  const missing = want.filter((w) => !text.includes(w));
  check("the river's key says the band is uptake in both readings and the core the share of new core work", missing.length === 0 && !/solid core generativity|darker more generative/.test(text), missing);
}
check("Fit is labelled for the river", (await page.getAttribute("#zoomReset", "aria-label")) === "Fit the timeline to the window", await page.getAttribute("#zoomReset", "aria-label"));
// An old link naming a programme opens it in the river
{
  const op = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await op.goto(`${url}#p12`, { waitUntil: "load" });
  const drawn = await riverReady(op);
  const seen = { hash: hash(op), tab: await op.getAttribute('.view-switch [data-view="river"]', "aria-selected"), focus: await op.locator('#river-area .pbar[data-id="12"].is-focus').count(), h2: await op.textContent("#panel h2") };
  check("#p12 opens the river with programme 12 selected", drawn && seen.hash === "#p12" && seen.tab === "true" && seen.focus > 0 && seen.h2 === data.paradigms.find((p) => p.id === 12).name, seen);
  await op.goto(`${url}#timeline/p12`, { waitUntil: "load" });
  await op.reload({ waitUntil: "load" });
  await riverReady(op);
  check("a link naming the timeline opens the river, keeping its selection", hash(op) === "#p12" && (await op.isVisible("#view-river")) && (await op.locator('#river-area .pbar[data-id="12"].is-focus').count()) > 0, hash(op));
  await op.close();
}

// The search field's clear button shows while there is a query and empties it
check("search clear hidden while the field is empty", await page.isHidden("#searchClear"));
await page.fill("#search", "Gaia");
check("search clear shows with a query", await page.isVisible("#searchClear"));
await page.click("#searchClear");
check("search clear empties the field, hides itself and keeps focus", (await page.inputValue("#search")) === "" && (await page.isHidden("#searchClear")) && (await page.evaluate(() => document.activeElement?.id)) === "search", { value: await page.inputValue("#search"), focus: await page.evaluate(() => document.activeElement?.id) });
check("the Show button says what it does on hover", /^Choose what the map shows/.test((await page.getAttribute("#displayButton", "title")) ?? ""), await page.getAttribute("#displayButton", "title"));

// Hover, then switch: the hover must clear
await page.mouse.move(...(await bandPoint(page, 7)));
await page.waitForTimeout(REST);
check("hover previews in the panel", (await page.textContent("#panel h2")) === p7.name, await page.textContent("#panel h2"));
await page.click('.view-switch [data-view="network"]');
check("hash is #network after switching", hash(page) === "#network", hash(page));
check("network tab is announced", (await page.textContent("[aria-live]")) === "Network view", await page.textContent("[aria-live]"));
check("network panel shown", await page.isVisible("#view-network"));
check("panel returns to the key after switching", (await page.textContent("#panel h2")) === "How to read the network", await page.textContent("#panel h2"));
check("Fit is labelled for the network view", (await page.getAttribute("#zoomReset", "aria-label")) === "Reset view", await page.getAttribute("#zoomReset", "aria-label"));
check("network view reports ready", await ready3d(page), await page.textContent("#view-network .view-note").catch(() => null));
check("network view has one canvas", (await page.locator("#space canvas").count()) === 1, await page.locator("#space canvas").count());
check("network view labels every paradigm", (await page.locator("#space .p3d-label").count()) === data.paradigms.length, await page.locator("#space .p3d-label").count());
// the disciplines start off: most programmes' labels show, and no discipline's
const shown = await page.evaluate(() => [...document.querySelectorAll("#space .p3d-label")].filter((el) => el.style.display !== "none").map((el) => el.textContent));
const programmeNames = new Set(data.paradigms.filter((p) => p.kind === "programme").map((p) => p.name));
check("most programmes' labels and no discipline's are shown at the start view", shown.filter((n) => programmeNames.has(n)).length >= programmeNames.size - 4 && shown.every((n) => programmeNames.has(n)), { shown: shown.length, others: shown.filter((n) => !programmeNames.has(n)) });
check("canvas lets a single finger scroll", (await page.evaluate(() => getComputedStyle(document.querySelector("#space canvas")).touchAction)) === "pan-y", await page.evaluate(() => getComputedStyle(document.querySelector("#space canvas")).touchAction));
// The camera frames the nodes shown: with the defaults the programmes' labels span most of the area
// one way; the disciplines and people on refit it wider, off again back to the programmes
{
  const fp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await fp.goto(`${url.replace(/#.*$/, "")}#network`, { waitUntil: "load" });
  await ready3d(fp);
  const framed = () =>
    fp.evaluate(() => {
      const c = document.querySelector("#space canvas").getBoundingClientRect();
      const at = [...document.querySelectorAll("#space .p3d-label")].filter((el) => el.style.display !== "none").map((el) => [...el.style.transform.matchAll(/translate\(([-\d.]+)px,\s*([-\d.]+)px\)/g)].at(-1)).filter(Boolean).map((m) => [Number(m[1]), Number(m[2])]);
      const span = (k, w) => (Math.max(...at.map((p) => p[k])) - Math.min(...at.map((p) => p[k]))) / w;
      return { fill: Math.max(span(0, c.width), span(1, c.height)), shown: Number(document.getElementById("space").dataset.paradigmsShown) };
    });
  const flip = async (id) => {
    await openDisplay(fp);
    await fp.click(id);
    await fp.keyboard.press("Escape");
  };
  const first = await framed();
  await flip("#optDisciplines");
  await flip("#optPeople");
  const both = await framed();
  await flip("#optDisciplines");
  await flip("#optPeople");
  const again = await framed();
  const programmeCount = data.paradigms.filter((p) => p.kind === "programme").length;
  check("the network frames the nodes shown: the programmes fill it, both layers on refit it wider, off again back",
    first.fill >= 0.75 && first.shown === programmeCount && both.fill < first.fill * 0.9 && both.shown === data.paradigms.length && Math.abs(again.fill - first.fill) < 0.005,
    { first, both, again });
  await fp.close();
}
await page.click('.view-switch [data-view="river"]');
await page.click('.view-switch [data-view="network"]');
check("switching away and back keeps one canvas", (await page.locator("#space canvas").count()) === 1, await page.locator("#space canvas").count());

// The empty panel offers no buttons; select by the hash, carry to the river and back
const emptyButtons = await page.locator("#panel .panel-empty button").count();
check("the empty panel offers no buttons", emptyButtons === 0 && (await page.locator("#panel .panel-empty").count()) === 1, emptyButtons);
await page.evaluate(() => (location.hash = "#network/p7"));
await page.waitForFunction((name) => document.querySelector("#panel h2")?.textContent === name, p7.name, { timeout: 3000 }).catch(() => {});
check("a hash selects in the network", hash(page) === "#network/p7", hash(page));
check("network selection reads in the panel", (await page.textContent("#panel h2")) === p7.name, await page.textContent("#panel h2"));
await page.click('.view-switch [data-view="river"]');
check("hash is #p7 after switching to the river", hash(page) === "#p7", hash(page));
check("the river's band carries is-focus", (await page.locator('#river-area .pbar[data-id="7"].is-focus').count()) > 0);
await page.click('.view-switch [data-view="network"]');
await page.keyboard.press("Escape");
check("Escape clears in the network", hash(page) === "#network", hash(page));

// Sweep the canvas until the panel previews a node. Hover previews leave the panel
// alone while it has focus, so any focus left there goes first.
await page.evaluate(() => document.activeElement?.blur());
const cbox = await page.locator("#space canvas").boundingBox();
// The sweep runs on whole pixels: a click event reports whole-pixel coordinates, so a hover at a half
// pixel on a node's rim could find it where the click at the same point misses it.
let hit = null;
outer: for (let y = Math.round(cbox.y + 20); y < cbox.y + cbox.height - 20; y += 24)
  for (let x = Math.round(cbox.x + 20); x < cbox.x + cbox.width - 20; x += 24) {
    await page.mouse.move(x, y);
    const h2 = await page.textContent("#panel h2");
    if (names.has(h2)) {
      hit = { x, y, name: h2 };
      break outer;
    }
  }
check("pointer sweep finds a node", hit !== null, hit);
if (hit) {
  const hp = data.paradigms.find((p) => p.name === hit.name);
  await page.mouse.click(hit.x, hit.y);
  check("click on a node selects it", hash(page) === `#network/p${hp.id}`, hash(page));
  await page.keyboard.press("Escape");
  await page.click(`.categories button[data-category="${hp.category}"]`);
  await page.mouse.move(hit.x + 1, hit.y);
  await page.mouse.move(hit.x, hit.y);
  check("hidden category node is not hoverable in the network", (await page.textContent("#panel h2")) !== hit.name, await page.textContent("#panel h2"));
  await page.click(`.categories button[data-category="${hp.category}"]`);
  // An orbit drag over the same spot must not select
  await page.mouse.move(hit.x, hit.y);
  await page.mouse.down();
  await page.mouse.move(hit.x + 80, hit.y + 30, { steps: 6 });
  await page.mouse.up();
  check("an orbit drag does not select", hash(page) === "#network", hash(page));
}

// Zoom by wheel, buttons and pinch
await page.click("#zoomReset");
const spread0 = await labelSpread(page);
await page.mouse.move(cbox.x + cbox.width / 2, cbox.y + cbox.height / 2);
await page.mouse.wheel(0, 300);
check("plain wheel leaves the network camera alone", Math.abs((await labelSpread(page)) - spread0) < 0.5, { before: spread0, after: await labelSpread(page) });
await page.keyboard.down("Control");
await page.mouse.wheel(0, -300);
await page.keyboard.up("Control");
check("ctrl+wheel dollies in", (await labelSpread(page)) > spread0 * 1.05, { before: spread0, after: await labelSpread(page) });
await page.click("#zoomIn");
const spreadIn = await labelSpread(page);
await page.click("#zoomReset");
check("Fit restores the start camera", Math.abs((await labelSpread(page)) - spread0) < 0.5 && spreadIn > spread0, { start: spread0, zoomed: spreadIn, reset: await labelSpread(page) });
const touchCtx = await browser.newContext({ viewport: { width: 1500, height: 1100 }, hasTouch: true });
const tp = await touchCtx.newPage();
await tp.goto(`${url}#network`, { waitUntil: "load" });
await ready3d(tp);
const tbox = await tp.locator("#space canvas").boundingBox();
const tcx = tbox.x + tbox.width / 2;
const tcy = tbox.y + tbox.height / 2;
const tspread0 = await labelSpread(tp);
const cdp = await touchCtx.newCDPSession(tp);
await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: tcx - 40, y: tcy, id: 1 }, { x: tcx + 40, y: tcy, id: 2 }] });
for (let i = 1; i <= 6; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: tcx - 40 - i * 25, y: tcy, id: 1 }, { x: tcx + 40 + i * 25, y: tcy, id: 2 }] });
await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
check("a pinch dollies in", (await labelSpread(tp)) > tspread0 * 1.05, { before: tspread0, after: await labelSpread(tp) });
await touchCtx.close();

// Switching clears the network hover; keyboard on the tabs
await page.click('.view-switch [data-view="river"]');
check("switching to the river clears the network hover", (await page.textContent("#panel h2")) === "How to read the timeline", await page.textContent("#panel h2"));
await page.focus('.view-switch [data-view="river"]');
await page.keyboard.press("ArrowRight");
check("ArrowRight selects the network tab", (await page.getAttribute('.view-switch [data-view="network"]', "aria-selected")) === "true");
check("ArrowRight moves focus", (await page.evaluate(() => document.activeElement?.dataset.view)) === "network");

// Deep links
await page.goto(`${url}#network/r3`, { waitUntil: "load" });
await ready3d(page);
check("deep link opens the network view with a relationship", (await page.textContent("#panel h2"))?.includes(" fed into "), await page.textContent("#panel h2"));
check("deep link does not focus the canvas", (await page.evaluate(() => document.activeElement?.tagName)) !== "CANVAS", await page.evaluate(() => document.activeElement?.tagName));
await page.goto(`${url}#graph/p7`, { waitUntil: "load" });
await page.reload({ waitUntil: "load" });
check("a link to the former graph view opens the network view", hash(page) === "#network/p7" && (await page.isVisible("#view-network")), hash(page));
await page.goto(`${url}#3d/p7`, { waitUntil: "load" });
await page.reload({ waitUntil: "load" });
check("a link to the former 3D view opens the network view", hash(page) === "#network/p7" && (await page.isVisible("#view-network")), hash(page));
// Editing the hash in place is a hashchange, not a load; the panel shows it was handled
await page.goto(`${url}#network/p999`, { waitUntil: "load" });
const handled = await page
  .waitForFunction(() => document.querySelector("#panel h2")?.textContent === "How to read the network", null, { timeout: 5000 })
  .then(() => true, () => false);
check("hashchange to an unknown id clears the panel", handled, await page.textContent("#panel h2"));
check("unknown id is dropped from the hash on hashchange", hash(page) === "#network", hash(page));
await page.goto(`${url}#network/p999`, { waitUntil: "load" });
await page.reload({ waitUntil: "load" });
check("unknown id is dropped from the hash on load", hash(page) === "#network", hash(page));
// A hash change writes only hashes that carry the new selection, so a reload at any moment
// keeps it
const firstRel = data.relationships[0].id;
await page.evaluate(() => {
  window.__writes = [];
  const replace = history.replaceState.bind(history);
  history.replaceState = (a, t, u) => {
    window.__writes.push(String(u));
    replace(a, t, u);
  };
});
await page.evaluate((id) => (location.hash = `#r${id}`), firstRel);
await page.waitForTimeout(200);
const writes = await page.evaluate(() => window.__writes);
// The panel proves the change was handled, since a correct hash needs no write at all
const relTitle = await page.textContent("#panel h2");
const rel0 = data.relationships[0];
const handledRel = [rel0.sourceId, rel0.targetId].every((id) => relTitle.includes(data.paradigms.find((p) => p.id === id).name));
check("a hash change never writes a hash without the new selection", handledRel && writes.every((w) => w.endsWith(`r${firstRel}`)), { writes, panel: relTitle });
{
  const keys = {};
  for (const view of ["network", "lifecycles", "river"]) {
    await page.goto(view === "river" ? url : `${url}#${view}`, { waitUntil: "load" });
    await page.reload({ waitUntil: "load" });
    keys[view] = await page.textContent("#panel");
  }
  // readers know the first view as the Timeline: no empty panel calls it the river
  check("no view's empty panel names the river", Object.values(keys).every((t) => t.length > 100 && !/\briver\b/i.test(t)), Object.fromEntries(Object.entries(keys).map(([k, t]) => [k, /\briver\b/i.test(t)])));
  // the timeline's key names a person's move as the network's names a tie
  check("the timeline's key has a row for a person's move, and the network's one for a tie", keys.river.includes("A person’s move from one programme to another") && keys.network.includes("People who worked in both paradigms"), { river: keys.river.includes("move"), network: keys.network.includes("both paradigms") });
}
{
  // A programme's panel gives its record's years and no measured ranges (the method page states the rules)
  const seen = {};
  for (const p of data.paradigms.filter((q) => q.kind === "programme").slice(0, 3)) {
    await page.goto(`${url}#network/p${p.id}`, { waitUntil: "load" });
    await page.waitForSelector("#panel h2");
    seen[p.name] = { years: await page.textContent("#panel .panel-years"), measured: /Measured ranges/.test(await page.textContent("#panel")) || (await page.locator("#panel .panel-measured").count()) > 0 };
  }
  check("a programme's panel gives its years and no measured ranges", Object.values(seen).length === 3 && Object.values(seen).every((v) => /^Active /.test(v.years) && !v.measured), seen);
}
{
  // The people and paradigms a description names are links (autolink.ts) to their hash: a person's waits for
  // the people, and a click selects what it names in place; no mark shows as text
  await page.goto(`${url}#p1`, { waitUntil: "load" });
  await page.waitForFunction(() => document.querySelector('#panel .panel-desc a.link[data-select^="q-"]'), null, { timeout: 10000 }).catch(() => {});
  const links = await page.$$eval("#panel .panel-desc a.link", (bs) => bs.map((b) => ({ text: b.textContent, to: b.dataset.select, href: b.getAttribute("href") })));
  const text = await page.textContent("#panel");
  const person = links.find((l) => l.to.startsWith("q-")), paradigm = links.find((l) => /^p\d+$/.test(l.to));
  let personPanel = null, paradigmPanel = null;
  if (person && paradigm) {
    await page.click(`#panel .panel-desc a.link[data-select="${person.to}"]`);
    await page.waitForFunction((name) => document.querySelector("#panel h2")?.textContent === name, person.text, { timeout: 5000 }).catch(() => {});
    personPanel = { h2: await page.textContent("#panel h2"), hash: await page.evaluate(() => location.hash) };
    await page.goto(`${url}#p1`, { waitUntil: "load" });
    await page.waitForSelector(`#panel .panel-desc a.link[data-select="${paradigm.to}"]`);
    await page.click(`#panel .panel-desc a.link[data-select="${paradigm.to}"]`);
    await page.waitForFunction((h) => location.hash.endsWith(h), paradigm.to, { timeout: 5000 }).catch(() => {});
    paradigmPanel = { h2: await page.textContent("#panel h2"), hash: await page.evaluate(() => location.hash) };
  }
  const target = data.paradigms.find((p) => `p${p.id}` === paradigm?.to);
  check("a description links the people and paradigms it names, and a link selects what it names", links.length >= 5 && links.every((l) => l.href === `#${l.to}`) && !text.includes("[[") && personPanel?.h2 === person.text && personPanel.hash.endsWith(person.to) && paradigmPanel?.h2 === target?.name && paradigmPanel.hash.endsWith(paradigm.to), { links: links.length, person, paradigm, personPanel, paradigmPanel, marks: text.includes("[[") });
}
// Text a reader is meant to read clears WCAG AA against its background
const contrastOf = (pg, sel) =>
  pg.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const rgb = (s) => s.match(/[\d.]+/g).slice(0, 3).map(Number);
    const lum = ([r, g, b]) => [r, g, b].map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    let bgEl = el;
    let bg = getComputedStyle(bgEl).backgroundColor;
    while (bg === "rgba(0, 0, 0, 0)" && bgEl.parentElement) bg = getComputedStyle((bgEl = bgEl.parentElement)).backgroundColor;
    if (bg === "rgba(0, 0, 0, 0)") bg = getComputedStyle(document.documentElement).backgroundColor;
    const [a, b] = [lum(rgb(getComputedStyle(el).color)), lum(rgb(bg))];
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }, sel);
check("the footer text clears 4.5:1", (await contrastOf(page, ".site-footer p")) >= 4.5, await contrastOf(page, ".site-footer p"));
// A critique reads as one in the heading too
const critiqueRel = data.relationships.find((r) => r.type === "Critique");
// Set in the page: a reload straight after a hash-only goto can drop the hash in this harness
await page.evaluate((h) => (location.hash = h), `#r${critiqueRel.id}`);
await page.waitForFunction(() => document.querySelector("#panel h2")?.textContent?.includes(" was critiqued by ") || document.querySelector("#panel h2")?.textContent?.includes(" fed into "), null, { timeout: 5000 }).catch(() => {});
check("a critique's heading says it was critiqued", (await page.textContent("#panel h2"))?.includes(" was critiqued by "), await page.textContent("#panel h2"));
// The link phrase between the two names is large enough and dark enough to read
const phraseSize = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector("#panel h2 .arrow")).fontSize));
check("the link phrase is at least 17 px", phraseSize >= 17, phraseSize);
check("the link phrase clears 4.5:1", (await contrastOf(page, "#panel h2 .arrow")) >= 4.5, await contrastOf(page, "#panel h2 .arrow"));
// The footer is one line: the copyright, its name linking the author's site, and the method page
const footer = await page.evaluate(() => ({ text: document.querySelector(".site-footer").innerText.trim(), links: [...document.querySelectorAll(".site-footer a")].map((a) => a.getAttribute("href")), paragraphs: document.querySelectorAll(".site-footer p").length }));
check("the footer holds the copyright with the author's site and the method link", footer.paragraphs === 1 && footer.text.startsWith("©") && footer.links.length === 2 && footer.links[0] === "https://wolfgangwopperer.com/" && footer.links[1].endsWith("/method/"), footer);
// The category bar and the map tools stay at the top while the page scrolls
await page.goto(url, { waitUntil: "load" });
await page.reload({ waitUntil: "load" });
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
const pinned = await page.evaluate(() => ({ bar: document.querySelector(".categories").getBoundingClientRect().top, barH: document.querySelector(".categories").getBoundingClientRect().height, tools: document.querySelector(".map-tools").getBoundingClientRect().top }));
check("the category bar sticks to the top", Math.abs(pinned.bar) < 1, pinned);
check("the map tools stick below it", Math.abs(pinned.tools - pinned.barH) < 1.5, pinned);
// People and ideas link to their Wikipedia articles, once the page's details (the titles) arrive
await page.goto(`${url}#p1`, { waitUntil: "load" });
await page.reload({ waitUntil: "load" });
await page.waitForSelector('#panel .panel-list a[href^="https://en.wikipedia.org/wiki/"]', { timeout: 10000 }).catch(() => {});
const wikiLinks = await page.locator('#panel .panel-list a[href^="https://en.wikipedia.org/wiki/"]').count();
check("a paradigm's people and ideas link to Wikipedia", wikiLinks >= 3, wikiLinks);
// The method page and the data files are served
const status = async (path) => {
  const r = await page.request.get(new URL(path, url).href);
  return { status: r.status(), type: r.headers()["content-type"] ?? "", body: await r.text() };
};
const method = await status("method/");
check("the method page is served", method.status === 200 && method.body.includes("How the maps were made"), { status: method.status });
for (const [file, n] of [["paradigms", data.paradigms.length], ["relationships", data.relationships.length]]) {
  const r = await status(`data/${file}.json`);
  let length = null;
  try {
    length = JSON.parse(r.body).length;
  } catch {}
  check(`the ${file} file is served as JSON with every entry`, r.status === 200 && r.type.startsWith("application/json") && length === n, { status: r.status, type: r.type, length, want: n });
}
await page.goto(new URL("method/", url).href, { waitUntil: "load" });
check("the method page's back link is named for the map", (await page.locator(".masthead-link").getByRole("link", { name: "Maps of Complexity", exact: true }).count()) === 1, await page.locator(".masthead-link").ariaSnapshot());
// A critique reads as one in the panel; skipped while the data has none
const critique = data.relationships.find((r) => r.type === "Critique");
if (critique) {
  await page.goto(`${url}#r${critique.id}`, { waitUntil: "load" });
  await page.reload({ waitUntil: "load" });
  check("a critique reads as one in the panel", (await page.textContent("#panel .panel-cat")) === "Critique: defined against its source", await page.textContent("#panel .panel-cat"));
}

// Disciplines toggle: off at first, hiding the network's balloons, cores and their influences; on,
// it shows them; a link to a discipline turns it on
const disciplines = data.paradigms.filter((p) => p.kind === "discipline");
await page.goto(`${url}#network`, { waitUntil: "load" });
await page.reload({ waitUntil: "load" });
await ready3d(page);
const shownLabels = (pg) => pg.evaluate(() => [...document.querySelectorAll("#space .p3d-label")].filter((l) => l.style.display !== "none").map((l) => l.textContent));
const programmeEdges = data.relationships.filter((r) => [r.sourceId, r.targetId].every((id) => data.paradigms.find((p) => p.id === id).kind === "programme")).length;
const atFirst = { labels: await shownLabels(page), edges: await page.evaluate(() => Number(document.getElementById("space").dataset.edgesShown)), on: await page.isChecked("#optDisciplines") };
check("network: disciplines start off, with no discipline label and only the programmes' influences", !atFirst.on && atFirst.labels.length > 0 && atFirst.labels.every((n) => !disciplines.some((d) => d.name === n)) && atFirst.edges === programmeEdges, { on: atFirst.on, edges: atFirst.edges, programmeEdges, shown: atFirst.labels.filter((n) => disciplines.some((d) => d.name === n)) });
await openDisplay(page);
await page.click("#optDisciplines");
const withOn = await shownLabels(page);
check("network: disciplines on shows their labels", disciplines.filter((d) => withOn.includes(d.name)).length >= disciplines.length - 1, withOn.filter((n) => disciplines.some((d) => d.name === n)).length);
await openDisplay(page);
await page.click("#optDisciplines");
const withOff = await shownLabels(page);
check("network: disciplines off again shows no discipline label", withOff.every((n) => !disciplines.some((d) => d.name === n)) && withOff.length > 0, withOff.filter((n) => disciplines.some((d) => d.name === n)));
await page.evaluate((id) => (location.hash = `#network/p${id}`), disciplines[0].id);
await page.waitForTimeout(200);
check("a link to a discipline turns Disciplines on", (await page.isChecked("#optDisciplines")) && (await shownLabels(page)).includes(disciplines[0].name), await page.isChecked("#optDisciplines"));

// A hidden category hides a programme in every view: the river's band, the network's sphere and
// label, and the Lifecycles view's panel; shown again, all three come back
{
  const hp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  const p12 = data.paradigms.find((p) => p.id === 12);
  await hp.goto(url, { waitUntil: "load" });
  await riverReady(hp);
  const net = (pg) => pg.evaluate((name) => [...document.querySelectorAll("#space .p3d-label")].find((l) => l.textContent === name)?.style.display ?? "missing", p12.name);
  const seen = async () => {
    const river = await hp.evaluate(() => { const all = document.querySelectorAll('#river-area .pbar[data-id="12"]'); return { all: all.length, hidden: document.querySelectorAll('#river-area .pbar[data-id="12"].is-hidden').length }; });
    await hp.click("#tab-network");
    await ready3d(hp);
    const network = await net(hp);
    await hp.click("#tab-lifecycles");
    await hp.waitForSelector('#lifecycles-area[data-ready="true"]', { timeout: 20000 }).catch(() => {});
    const lifecycles = await hp.evaluate(() => document.querySelector('#lifecycles-area .lc-panel[data-id="12"]')?.checkVisibility() ?? "missing");
    await hp.click("#tab-river");
    return { river, network, lifecycles };
  };
  const shown = await seen();
  await hp.click(`.categories button[data-category="${p12.category}"]`);
  const hidden = await seen();
  await hp.click(`.categories button[data-category="${p12.category}"]`);
  const back = await seen();
  check(
    "a hidden category hides its programme in every view, and showing it brings it back",
    shown.river.all > 0 && shown.river.hidden === 0 && shown.network !== "none" && shown.network !== "missing" && shown.lifecycles === true &&
      hidden.river.hidden === hidden.river.all && hidden.river.all > 0 && hidden.network === "none" && hidden.lifecycles === false &&
      back.river.hidden === 0 && back.network !== "none" && back.lifecycles === true,
    { shown, hidden, back },
  );
  await hp.close();
}

// Show flyout: opens and closes by button, Escape (wherever focus is), an outside
// press and Tab in either direction; the Influences switch is the parent of one switch
// per type in the network, and the button counts every switch that is off among those the
// current view shows
const types = [...new Set(data.relationships.map((r) => r.type))];
const ofType = (t) => data.relationships.filter((r) => r.type === t).length;
const buttonText = (pg) => pg.evaluate(() => document.getElementById("displayButton").textContent.trim());
const hiddenLabel = (n) => (n ? `Show · ${n} hidden` : "Show");
const parentState = (pg) => pg.evaluate(() => ({ checked: document.getElementById("optConnections").checked, mixed: document.getElementById("optConnections").indeterminate }));
const focusedId = (pg) => pg.evaluate(() => document.activeElement?.id || document.activeElement?.tagName);
// The reload gives a fresh document: goto to the same URL alone keeps the page's state
await page.goto(`${url}#network/p7`, { waitUntil: "load" });
await page.reload({ waitUntil: "load" });
await ready3d(page);
check("display flyout is closed on load", (await page.isHidden("#displayPanel")) && (await page.getAttribute("#displayButton", "aria-expanded")) === "false");
check("display flyout lists one switch per type in the data", (await page.locator("#displayPanel input[data-type]").count()) === types.length, await page.locator("#displayPanel input[data-type]").count());
check("the network starts with people, disciplines and shared people off, counted as hidden", (await buttonText(page)) === hiddenLabel(3), await buttonText(page));
// the flyout's checks below start with every switch on
await openDisplay(page);
await page.click("#optDisciplines");
await page.click("#optPeople");
await page.click("#optSharedPeople");
await page.keyboard.press("Escape");
await page.focus("#displayButton");
await page.keyboard.press("Enter");
check("Enter on the button opens the flyout", (await page.isVisible("#displayPanel")) && (await page.getAttribute("#displayButton", "aria-expanded")) === "true");
check("the flyout is headed Show", (await page.textContent("#displayHeading")) === "Show", await page.textContent("#displayHeading"));
await page.focus("#optDisciplines");
await page.keyboard.press("Escape");
check("Escape closes the flyout", await page.isHidden("#displayPanel"));
check("Escape returns focus to the button", (await focusedId(page)) === "displayButton", await focusedId(page));
check("Escape in the flyout keeps the selection", hash(page) === "#network/p7", hash(page));
// Safari does not focus a clicked checkbox, so focus can sit on the body while it is open
await openDisplay(page);
await page.evaluate(() => document.activeElement?.blur());
await page.keyboard.press("Escape");
check("Escape with focus on the body closes the flyout", await page.isHidden("#displayPanel"), await focusedId(page));
check("Escape with focus on the body keeps the selection", hash(page) === "#network/p7", hash(page));
await page.keyboard.press("Escape");
check("a second Escape clears the selection", hash(page) === "#network", hash(page));
await openDisplay(page);
await page.click(".masthead h1");
check("a press outside closes the flyout", await page.isHidden("#displayPanel"));
await openDisplay(page);
await page.click("#displayHeading");
check("a press on the heading keeps the flyout open", await page.isVisible("#displayPanel"));
await page.locator("#displayPanel input[data-type]").last().focus();
await page.keyboard.press("Tab");
check("tabbing out closes the flyout", await page.isHidden("#displayPanel"), await focusedId(page));
await openDisplay(page);
await page.focus("#displayButton");
await page.keyboard.press("Shift+Tab");
check("shift-tabbing back from the button closes the flyout", await page.isHidden("#displayPanel"), await focusedId(page));
check("nothing hidden reads as plain Show", (await buttonText(page)) === hiddenLabel(0), await buttonText(page));

const edgesShown = (pg) => pg.evaluate(() => Number(document.getElementById("space").dataset.edgesShown));
await openDisplay(page);
await page.click(`#displayPanel input[data-type="${types[0]}"]`);
check(`network: ${types[0]} off draws the other influences`, (await edgesShown(page)) === data.relationships.length - ofType(types[0]), { shown: await edgesShown(page), want: data.relationships.length - ofType(types[0]) });
check("one type off leaves the parent mixed", JSON.stringify(await parentState(page)) === JSON.stringify({ checked: false, mixed: true }), await parentState(page));
check("the button counts one hidden", (await buttonText(page)) === hiddenLabel(1), await buttonText(page));
await page.click('.view-switch [data-view="river"]');
check("an influence type off is not counted in the river", (await buttonText(page)) === hiddenLabel(0), await buttonText(page));
await page.click('.view-switch [data-view="network"]');
await openDisplay(page);
await page.click("#optConnections");
check("a mixed parent shows every type", JSON.stringify(await parentState(page)) === JSON.stringify({ checked: true, mixed: false }) && (await page.locator("#displayPanel input[data-type]:checked").count()) === types.length, await parentState(page));
check("network: every influence drawn again", (await edgesShown(page)) === data.relationships.length, await edgesShown(page));
await page.click("#optConnections");
check("the parent off unchecks every type", (await page.locator("#displayPanel input[data-type]:checked").count()) === 0);
check("network: influences off draws none", (await edgesShown(page)) === 0, await edgesShown(page));
check("influences off counts every type", (await buttonText(page)) === hiddenLabel(types.length), await buttonText(page));
await page.click("#optDisciplines");
check("disciplines off adds to the count in the network", (await buttonText(page)) === hiddenLabel(types.length + 1), await buttonText(page));
await page.click('.view-switch [data-view="river"]');
check("the network's switches are not counted in the river", (await buttonText(page)) === hiddenLabel(0), await buttonText(page));
await openDisplay(page);
await page.click("#optWorks");
check("works off is counted in the river", (await buttonText(page)) === hiddenLabel(1), await buttonText(page));
await page.click('.view-switch [data-view="network"]');
check("works off is not counted in the network", (await buttonText(page)) === hiddenLabel(types.length + 1), await buttonText(page));
await openDisplay(page);
await page.click("#optDisciplines");
// Types switched on one at a time: the parent is mixed until the last, then checked;
// switched off one at a time it ends unchecked and not mixed
for (const t of types) await page.click(`#displayPanel input[data-type="${t}"]`);
check("every type on one by one checks the parent", JSON.stringify(await parentState(page)) === JSON.stringify({ checked: true, mixed: false }), await parentState(page));
for (const t of types) await page.click(`#displayPanel input[data-type="${t}"]`);
check("every type off one by one clears the parent", JSON.stringify(await parentState(page)) === JSON.stringify({ checked: false, mixed: false }), await parentState(page));

// A network chunk that has gone (a deploy since the page loaded) reloads the page once,
// keeping the view, and the network then loads
{
  const sp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  let refused = 0;
  await sp.route(/\/_astro\/space[^/]*\.js$/, (route) => (refused++ === 0 ? route.fulfill({ status: 404, body: "gone" }) : route.continue()));
  await sp.goto(`${url}#network/p7`, { waitUntil: "load" });
  const recovered = await ready3d(sp);
  check("a missing network chunk reloads once and the network loads", refused >= 2 && recovered && new URL(sp.url()).hash === "#network/p7", { refused, recovered, hash: new URL(sp.url()).hash, note: await sp.textContent("#view-network .view-note").catch(() => null) });
  await sp.close();
}
{
  const sp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await sp.route(/\/_astro\/space[^/]*\.js$/, (route) => route.fulfill({ status: 404, body: "gone" }));
  await sp.goto(`${url}#network`, { waitUntil: "load" });
  const note = await sp.waitForFunction(() => document.querySelector("#view-network .view-note button"), null, { timeout: 15000 }).then(() => sp.textContent("#view-network .view-note"), () => null);
  check("a chunk that stays missing offers a reload", note?.includes("Reload") ?? false, note);
  // the browser keeps a failed dynamic import for the page's life, so opening the tab again does
  // not try the view again: no request, no new error, and neither a reload nor a lost note
  await sp.evaluate(() => (window.__stayed = true));
  let asked = 0;
  const logged = [];
  sp.on("console", (m) => m.type() === "error" && logged.push(m.text()));
  await sp.route(/\/_astro\/space[^/]*\.js$/, (route) => (asked++, route.fulfill({ status: 404, body: "gone" })));
  await sp.click("#tab-river");
  await sp.click("#tab-network");
  await sp.waitForTimeout(1500);
  const again = await sp.evaluate(() => ({ stayed: window.__stayed === true, note: document.querySelector("#view-network .view-note")?.textContent ?? null, button: !!document.querySelector("#view-network .view-note button") }));
  check("reopening a network whose chunk is missing does not try it again, and keeps the page and the note", again.stayed && again.button && (again.note?.includes("could not be loaded") ?? false) && asked === 0 && logged.length === 0, { ...again, asked, logged });
  await sp.close();
}
// A browser without WebGL: the note says so, offers no reload, and the view is not tried again
{
  const sp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await sp.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      return /webgl/i.test(type) ? null : get.call(this, type, ...rest);
    };
  });
  const logged = [];
  sp.on("console", (m) => m.type() === "error" && logged.push(m.text()));
  await sp.goto(`${url}#network`, { waitUntil: "load" });
  const note = await sp.waitForFunction(() => document.querySelector("#view-network .view-note")?.textContent?.includes("WebGL"), null, { timeout: 15000 }).then(() => sp.textContent("#view-network .view-note"), () => null);
  const button = await sp.locator("#view-network .view-note button").count();
  check("without WebGL the network's note says so and offers no reload", (note?.includes("needs WebGL") ?? false) && button === 0, { note, button });
  const before = logged.length;
  await sp.click("#tab-river");
  await sp.click("#tab-network");
  await sp.waitForTimeout(1500);
  const again = await sp.evaluate(() => ({ note: document.querySelector("#view-network .view-note")?.textContent ?? null, canvases: document.querySelectorAll("#space canvas").length }));
  check("reopening a network without WebGL does not try it again", (again.note?.includes("needs WebGL") ?? false) && again.canvases === 0 && logged.length === before, { ...again, newErrors: logged.slice(before) });
  await sp.close();
}

// Theme: auto follows the system, a choice sticks and repaints the river's bands, the panel and
// the network view; all through html[data-theme] and the --cat-N custom properties
const themeOf = (pg) => pg.evaluate(() => document.documentElement.dataset.theme);

const swatch = (pg) => pg.evaluate(() => getComputedStyle(document.querySelector(".categories button .swatch")).backgroundColor);
const bodyBg = (pg) => pg.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
const rgbOf = (hex) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;
const palette = await page.evaluate(() => JSON.parse(document.getElementById("viz-data").textContent).colors);
const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// The first stop of a river band's gradient: the share of the category's colour it mixes into the
// surface, and the colour drawn, as sRGB channels from 0 to 255
const bandStop = (pg) =>
  pg.evaluate(() => {
    const s = document.querySelector("#river-s-7 stop");
    // the share is the stop's own --m (svg.ts), or in a colour of its own the mix's percentage
    const style = s.getAttribute("style"), share = Number((/--m:([\d.]+)%/.exec(style) ?? /var\(--cat-\d+\) ([\d.]+)%/.exec(style))[1]) / 100;
    const c = getComputedStyle(s).stopColor, m = /color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)/.exec(c) ?? /rgb\((\d+), (\d+), (\d+)/.exec(c);
    const scale = c.startsWith("color(") ? 255 : 1;
    return { share, drawn: [m[1], m[2], m[3]].map((v) => Number(v) * scale) };
  });
// whether a band's stop is the category's colour mixed into the theme's surface by its share
const bandIn = async (pg, cat, surface) => {
  const { share, drawn } = await bandStop(pg);
  const want = hexRgb(cat).map((v, i) => v * share + hexRgb(surface)[i] * (1 - share));
  return { ok: drawn.every((v, i) => Math.abs(v - want[i]) < 1.5), share, drawn: drawn.map(Math.round), want: want.map(Math.round) };
};
const darkCtx = await browser.newContext({ viewport: { width: 1500, height: 1100 }, colorScheme: "dark" });
const dp = await darkCtx.newPage();
await dp.goto(`${url}#p7`, { waitUntil: "load" });
await riverReady(dp);
check("auto follows a dark system scheme", (await themeOf(dp)) === "dark", await themeOf(dp));
check("dark: page surface is the dark token", (await bodyBg(dp)) === rgbOf("#1b1b19"), await bodyBg(dp));
{
  const band = await bandIn(dp, palette.dark[p7.category], "#1b1b19");
  check("dark: a river band takes the dark palette", band.ok, band);
}
check("dark: the category swatch follows", (await swatch(dp)) === rgbOf(palette.dark[data.categories[0]]), await swatch(dp));
await dp.click('.theme-switch [data-theme-choice="light"]');
check("choosing Light overrides the system", (await themeOf(dp)) === "light", await themeOf(dp));
{
  const band = await bandIn(dp, palette.light[p7.category], await dp.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()));
  check("light: the river band takes the light palette", band.ok, band);
}
await dp.reload({ waitUntil: "load" });
check("the choice survives a reload", (await themeOf(dp)) === "light" && (await dp.getAttribute('.theme-switch [data-theme-choice="light"]', "aria-checked")) === "true", await themeOf(dp));
await dp.click('.theme-switch [data-theme-choice="auto"]');
check("Auto returns to the system scheme", (await themeOf(dp)) === "dark", await themeOf(dp));
await dp.emulateMedia({ colorScheme: "light" });
// The media query's change event is delivered asynchronously
const followed = await dp.waitForFunction(() => document.documentElement.dataset.theme === "light", null, { timeout: 3000 }).then(() => true, () => false);
check("auto follows a system change", followed, await themeOf(dp));
await dp.click('.theme-switch [data-theme-choice="light"]');
await dp.click('.view-switch [data-view="network"]');
check("network view renders after a theme choice", await ready3d(dp));
await dp.keyboard.press("Escape");
// The network canvas recolours: the pixel at a programme's centre changes between themes
// by the ratio of the two palettes, the lighting being the same
const centreOf = (pg, name) =>
  pg.evaluate((name) => {
    const el = [...document.querySelectorAll("#space .p3d-label")].find((l) => l.textContent === name);
    const m = /translate\(([-\d.]+)px, ([-\d.]+)px\)/.exec(el.style.transform);
    return [Number(m[1]), Number(m[2])];
  }, name);
// Pixels on a column above a label: its sphere, whatever its size on screen (5 px up is on a
// small sphere, since the label hangs just below it)
const OFFSETS = [5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35, 38];
const columnAt = async (pg, x, y) => {
  const png = await pg.locator("#space canvas").screenshot({ clip: undefined });
  return pg.evaluate(
    async ([b64, x, y, offsets]) => {
      const img = new Image();
      img.src = "data:image/png;base64," + b64;
      await img.decode();
      const c = document.createElement("canvas");
      c.width = img.width;
      c.height = img.height;
      const g = c.getContext("2d");
      g.drawImage(img, 0, 0);
      const at = (px, py) => {
        const d = g.getImageData(px - 1, py - 1, 3, 3).data;
        const sum = [0, 0, 0];
        for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) sum[k] += d[i + k];
        return sum.map((v) => v / 9);
      };
      // the column, and the canvas's background from its corner
      return { column: offsets.map((o) => at(x, y - o)), bg: at(2, 2) };
    },
    [png.toString("base64"), Math.round(x), Math.round(y), OFFSETS],
  );
};
// The names are HTML over the canvas, in the theme's ink, and can cross the column: hidden while it is read
const noLabels = await dp.addStyleTag({ content: "#space .p3d-label { visibility: hidden !important; }" });
const [lx, ly] = await centreOf(dp, p7.name);
const { column: lightColumn, bg: lightBg } = await columnAt(dp, lx, ly);
await dp.click('.theme-switch [data-theme-choice="dark"]');
const { column: darkColumn } = await columnAt(dp, lx, ly);
await noLabels.evaluate((el) => el.remove());
// a pixel of the sphere: far from the background (the column can pass the rim of a small sphere)
// and of the category's hue, by the angle of its colour to the palette's (another sphere or a link
// can cross the column)
const hue = (c) => { const n = Math.hypot(...c); return c.map((v) => v / n); };
const catHue = hue([1, 3, 5].map((i) => parseInt(palette.light[p7.category].slice(i, i + 2), 16)));
const onSphere = lightColumn.map((l) => Math.hypot(...l.map((v, i) => v - lightBg[i])) > 80 && hue(l).reduce((s, v, i) => s + v * catHue[i], 0) > 0.97);
const want = hexRgb(palette.dark[p7.category]).map((v, i) => v / hexRgb(palette.light[p7.category])[i]);
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
// A channel near zero has a noisy ratio, so only channels with signal are compared; the
// median over the sphere's pixels ignores its antialiased rim and a name or link over it
const got = [0, 1, 2].map((i) => {
  const rs = lightColumn.flatMap((l, k) => (onSphere[k] && l[i] > 40 ? [darkColumn[k][i] / l[i]] : []));
  return rs.length >= 3 ? median(rs) : null;
});
const changed = lightColumn.some((l, k) => l.some((v, i) => Math.abs(v - darkColumn[k][i]) > 2));
check("dark: the network sphere recolours by the palette ratio", changed && got.some((r) => r !== null) && got.every((r, i) => r === null || Math.abs(r - want[i]) < 0.04), { want, got, lightColumn, darkColumn });
const labelColor = await dp.evaluate(() => getComputedStyle(document.querySelector("#space .p3d-label")).color);
check("dark: network labels take the dark ink", labelColor === rgbOf("#ecebe6"), labelColor);
await darkCtx.close();

// Works and people: works start on and people off, each counted as hidden when off; works show and
// hide with their switch in the river, fall with a hidden category, and the panel lists them;
// a name in the panel selects a person, whose programmes are the river's focus; people of
// several paradigms show in the network, fall with the Disciplines switch, hover and select as a
// person, and switching them off clears a person selection
{
  const wp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  wp.on("pageerror", (e) => errors.push(String(e)));
  const visibleWorks = (pg) => pg.evaluate(() => [...document.querySelectorAll("#river-area .pwork")].filter((w) => getComputedStyle(w).display !== "none").length);
  const progs = new Set(data.paradigms.filter((p) => p.kind === "programme").map((p) => p.id));
  const onRiver = data.works.filter((w) => progs.has(w.anchorId));
  // Sets a Show switch to `on`, whatever it was
  const setSwitch = async (pg, id, on) => {
    await openDisplay(pg);
    if ((await pg.isChecked(id)) !== on) await pg.click(id);
    await pg.keyboard.press("Escape");
  };
  await wp.goto(url, { waitUntil: "load" });
  await riverReady(wp);
  const states = await wp.evaluate(() => ["optWorks", "optPeople"].map((id) => document.getElementById(id)?.checked ?? "missing"));
  check("works and people switches exist, works on and people off", JSON.stringify(states) === "[true,false]", states);
  check("works on at first load draws every work on a programme in the river", (await visibleWorks(wp)) === onRiver.length, { shown: await visibleWorks(wp), works: onRiver.length });
  check("nothing is counted as hidden at first load", (await buttonText(wp)) === "Show", await buttonText(wp));
  await setSwitch(wp, "#optWorks", false);
  check("works off hides every work and counts as hidden", (await visibleWorks(wp)) === 0 && (await buttonText(wp)) === hiddenLabel(1), { shown: await visibleWorks(wp), button: await buttonText(wp) });
  await setSwitch(wp, "#optWorks", true);
  check("works back on draws every work", (await visibleWorks(wp)) === onRiver.length, { shown: await visibleWorks(wp), works: onRiver.length });
  const cat = data.paradigms.find((p) => p.id === 7).category;
  const inCat = onRiver.filter((w) => data.paradigms.find((p) => p.id === w.anchorId).category === cat).length;
  await wp.click(`.categories button[data-category="${cat}"]`);
  check("a hidden category hides its works", inCat > 0 && (await visibleWorks(wp)) === onRiver.length - inCat, { shown: await visibleWorks(wp), expected: onRiver.length - inCat });
  await wp.click(`.categories button[data-category="${cat}"]`);
  // A hash change keeps the page, so the switch is still on
  await wp.goto(`${url}#p7`, { waitUntil: "load" });
  const panelWorks = await wp.evaluate(() => [...document.querySelectorAll("#panel h3")].find((h) => h.textContent === "Key works and events")?.nextElementSibling?.children.length ?? 0);
  const p7people = data.paradigms.find((p) => p.id === 7);
  const fold = await wp.evaluate(() => {
    const more = document.querySelector("#panel details.panel-more");
    return { open: more?.open, summary: more?.querySelector("summary")?.textContent, key: more?.previousElementSibling?.textContent };
  });
  check(
    "the panel shows key people and folds the others",
    fold.open === false && fold.summary === `${p7people.otherPeople.length} more` && p7people.keyProponents.every((n) => fold.key.includes(n)) && p7people.otherPeople.every((n) => !fold.key.includes(n)),
    fold,
  );
  // A name in the panel selects the person; their own panel names them plainly, gives their
  // biography where there is one, and below it a link to read more (their page, else Wikipedia)
  const firstKey = data.people.find((q) => q.name === p7people.keyProponents[0]);
  const nameButton = await wp.$(`#panel button[data-select="q-${firstKey.slug}"]`);
  if (nameButton) await nameButton.click();
  const personPanel = await wp.evaluate(() => ({ cat: document.querySelector("#panel .panel-cat")?.textContent, h2: document.querySelector("#panel h2")?.textContent, h2link: !!document.querySelector("#panel h2 a"), bio: document.querySelector("#panel .panel-bio")?.textContent ?? null, more: document.querySelector("#panel .panel-more a")?.href ?? null, moreText: document.querySelector("#panel .panel-more a")?.textContent ?? null, hash: location.hash }));
  const wantMore = firstKey.more?.url ?? (data.wikipedia[firstKey.name] ? "https://en.wikipedia.org/" : null);
  check(
    "a name in the panel selects the person, whose panel names them, gives their biography and links to read more below it",
    nameButton !== null && personPanel.cat === "Person" && personPanel.h2 === firstKey.name && !personPanel.h2link && personPanel.hash === `#q-${firstKey.slug}` && (personPanel.bio !== null) === !!firstKey.bio && (wantMore === null ? personPanel.more === null : personPanel.more?.startsWith(wantMore) && personPanel.moreText.startsWith("More on ")),
    { button: nameButton !== null, bio: !!firstKey.bio, ...personPanel, bio: personPanel.bio?.slice(0, 40) },
  );
  // every biography shows as written, with its link
  const bioPage = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  const withBio = data.people.filter((q) => q.bio);
  const shownBios = [];
  for (const q of withBio) {
    await bioPage.goto(`${url.replace(/#.*$/, "")}#q-${q.slug}`, { waitUntil: "load" });
    await bioPage.waitForSelector("#panel .panel-bio", { timeout: 10000 }).catch(() => {});
    const seen = await bioPage.evaluate(() => ({ bio: document.querySelector("#panel .panel-bio")?.textContent ?? "", more: document.querySelector("#panel .panel-more a")?.href ?? "" }));
    // as written: its titles' marks and its links' marks (autolink.ts) gone
    if (seen.bio !== q.bio.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, "$1").replace(/\*/g, "") || seen.more !== new URL(q.more.url).href) shownBios.push({ name: q.name, ...seen, bio: seen.bio.slice(0, 40) });
    if (shownBios.length > 3) break;
  }
  await bioPage.close();
  check("every biography shows in its person's panel as written, with its “More on …” link", withBio.length >= 40 && shownBios.length === 0, shownBios.length ? shownBios : { bios: withBio.length });
  const theirs = firstKey.affiliations.map((a) => a.paradigmId).filter((id) => progs.has(id));
  const lit = await wp.evaluate((ids) => ids.every((id) => document.querySelector(`#river-area .pbar[data-id="${id}"]`)?.classList.contains("is-focus")), theirs);
  check("a selected person's programmes are the focus in the river", theirs.length > 0 && lit, theirs);
  await wp.evaluate(() => (location.hash = "#p7"));
  await wp.waitForTimeout(200);
  check("the panel lists the paradigm's works", panelWorks === data.works.filter((w) => w.anchorId === 7).length, panelWorks);
  await setSwitch(wp, "#optWorks", false);
  check("works off hides them all", (await visibleWorks(wp)) === 0, await visibleWorks(wp));

  const base = url.replace(/#.*$/, "");
  await wp.goto(`${base}#network`, { waitUntil: "load" });
  await ready3d(wp);
  const peopleShown = () => wp.evaluate(() => Number(document.getElementById("space").dataset.peopleShown ?? -1));
  const bridges = data.people.filter((p) => p.affiliations.length > 1).length;
  check("people start off in the network and draw nobody", (await peopleShown()) === 0, await peopleShown());
  await setSwitch(wp, "#optDisciplines", true);
  await setSwitch(wp, "#optPeople", true);
  check("people on, with the disciplines, draws everyone of several paradigms", (await peopleShown()) === bridges, { shown: await peopleShown(), bridges });
  await setSwitch(wp, "#optPeople", false);
  check("people off hides them and counts as hidden in the network (beside shared people, off)", (await peopleShown()) === 0 && (await buttonText(wp)) === hiddenLabel(2), { shown: await peopleShown(), button: await buttonText(wp) });
  await setSwitch(wp, "#optPeople", true);
  // A labelled person's sphere sits just above their label
  await wp.evaluate(() => document.activeElement?.blur());
  const labels = await wp.evaluate(() =>
    [...document.querySelectorAll("#space .p3d-person")].filter((l) => l.style.display !== "none").map((l) => {
      const r = l.getBoundingClientRect();
      return { name: l.textContent, x: r.x + r.width / 2, y: r.y + r.height / 2 };
    }),
  );
  const personNames = new Set(data.people.map((p) => p.name));
  let found = null;
  search: for (const l of labels)
    for (let dy = -4; dy >= -24; dy -= 2)
      for (const dx of [0, -3, 3]) {
        // Whole pixels: a click reports rounded coordinates, so a fractional probe can see a
        // person that the click at the same spot misses; and a point between two that both see
        // the person, so it lies inside their sphere, not on its rim, where a click can miss it
        const seen = async (x, y) => {
          await wp.mouse.move(x, y);
          const [cat2, h2] = await wp.evaluate(() => [document.querySelector("#panel .panel-cat")?.textContent, document.querySelector("#panel h2")?.textContent]);
          return cat2 === "Person" && personNames.has(h2) ? h2 : null;
        };
        const x = Math.round(l.x + dx), y = Math.round(l.y + dy), name = await seen(x, y);
        if (name && (await seen(x, y - 2)) === name && (await seen(x, y - 1)) === name) {
          found = { x, y: y - 1, name };
          break search;
        }
      }
  check("hovering a person previews them in the panel", found !== null, { labels: labels.length });
  if (found) {
    await wp.mouse.click(found.x, found.y);
    const id = data.people.find((p) => p.name === found.name).id;
    check("clicking a person selects them", hash(wp) === `#network/q-${data.people[id].slug}`, hash(wp));
    await setSwitch(wp, "#optPeople", false);
    check("people off clears a person selection", hash(wp) === "#network" && (await wp.textContent("#panel h2")) === "How to read the network", { hash: hash(wp), h2: await wp.textContent("#panel h2") });
  }
  // People fall with the Disciplines switch: someone of disciplines only is hidden
  const kind = new Map(data.paradigms.map((p) => [p.id, p.kind]));
  const ofProgrammes = data.people.filter((p) => p.affiliations.length > 1 && p.affiliations.some((a) => kind.get(a.paradigmId) === "programme")).length;
  await wp.goto(`${base}#network`, { waitUntil: "load" });
  await wp.reload({ waitUntil: "load" });
  await ready3d(wp);
  await setSwitch(wp, "#optPeople", true);
  await setSwitch(wp, "#optDisciplines", false);
  check("disciplines off hides the people of disciplines only", (await peopleShown()) === ofProgrammes, { shown: await peopleShown(), expected: ofProgrammes });

  // A person link names the person, and switches People back on if they were off
  const vn = data.people.find((p) => p.name === "John von Neumann");
  await wp.goto(`${base}#network`, { waitUntil: "load" });
  await wp.reload({ waitUntil: "load" });
  await ready3d(wp);
  await setSwitch(wp, "#optPeople", false);
  await wp.evaluate((slug) => (location.hash = `#network/q-${slug}`), vn.slug);
  await wp.waitForTimeout(200);
  const deep = await wp.evaluate(() => ({ on: document.getElementById("optPeople").checked, h2: document.querySelector("#panel h2")?.textContent, hash: location.hash }));
  check("a person deep link opens the person with People on", deep.on && deep.h2 === vn.name && deep.hash === `#network/q-${vn.slug}`, deep);
  await wp.close();
}

// Shared people in the network: one tie per pair of paradigms that share people (read from their affiliations, a
// head from their entry years), off at first; on, the ties between shown paradigms (between programmes with the disciplines off, all
// with them on), a hidden category dropping its ties, a head where everyone moved one way, the ties fading with a
// selection as influences do, the frame not refitting, a tie found under the pointer
// listing exactly its people in the tooltip (and the way they moved where all moved one way), a faded tie taking no
// pointer, a press on it keeping the selection, and the ink the theme's --fg-2 in both themes
{
  const base = url.replace(/#.*$/, "");
  const byId = new Map(data.paradigms.map((p) => [p.id, p]));
  const ties = new Map();
  for (const q of data.people) {
    // every affiliation, an undated one too; a head only from two dated entries three years apart or more
    const es = q.affiliations.map((a) => ({ id: a.paradigmId, year: a.entry?.year ?? null }));
    for (let i = 0; i < es.length; i++)
      for (let j = i + 1; j < es.length; j++) {
        const [a, b] = [Math.min(es[i].id, es[j].id), Math.max(es[i].id, es[j].id)];
        const t = ties.get(`${a}-${b}`) ?? { a, b, people: [], heads: new Set() };
        const [x, y] = [es[i], es[j]];
        t.people.push(q.name);
        t.heads.add(x.year !== null && y.year !== null && Math.abs(x.year - y.year) >= 3 ? (x.year > y.year ? x.id : y.id) : null);
        ties.set(`${a}-${b}`, t);
      }
  }
  for (const t of ties.values()) t.toward = t.heads.size === 1 && [...t.heads][0] !== null ? [...t.heads][0] : null;
  const programme = (id) => byId.get(id).kind === "programme";
  const tiesShown = (pg) => pg.evaluate(() => document.getElementById("space").dataset.tiesShown ?? "missing");
  const setSwitch = async (pg, id, on) => {
    await openDisplay(pg);
    if ((await pg.isChecked(id, { timeout: 3000 }).catch(() => null)) !== on) await pg.click(id, { timeout: 3000 }).catch(() => {});
    await pg.keyboard.press("Escape");
  };
  const tp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  tp.on("pageerror", (e) => errors.push(String(e)));
  await tp.goto(`${base}#network`, { waitUntil: "load" });
  await ready3d(tp);
  const hiddenAtRest = await buttonText(tp);
  check("shared people start off in the network and draw no tie", (await tp.locator("#optSharedPeople").count()) === 1 && !(await tp.isChecked("#optSharedPeople").catch(() => true)) && (await tiesShown(tp)) === "0", { ties: await tiesShown(tp) });
  // the frame stays: every label where it was
  const placed = () => tp.evaluate(() => [...document.querySelectorAll("#space .p3d-label")].map((el) => el.style.transform).join("|"));
  const before = await placed();
  await setSwitch(tp, "#optSharedPeople", true);
  const between = [...ties.values()].filter((t) => programme(t.a) && programme(t.b)).length;
  check("shared people on, disciplines off: a tie for each pair of programmes that share people, counted as hidden when off", (await tiesShown(tp)) === String(between) && between > 50 && (await buttonText(tp)) === hiddenLabel(2) && hiddenAtRest === hiddenLabel(3), { shown: await tiesShown(tp), want: between, button: await buttonText(tp), hiddenAtRest });
  const after = await placed();
  check("the shared people switch does not refit the frame", before === after && before.length > 0);
  await setSwitch(tp, "#optDisciplines", true);
  check("with the disciplines on, a tie for every pair of paradigms that share people", (await tiesShown(tp)) === String(ties.size), { shown: await tiesShown(tp), want: ties.size });
  const cat = byId.get(7).category;
  await tp.click(`.categories button[data-category="${cat}"]`);
  const kept = [...ties.values()].filter((t) => byId.get(t.a).category !== cat && byId.get(t.b).category !== cat).length;
  check("a hidden category drops its ties", (await tiesShown(tp)) === String(kept) && kept < ties.size, { shown: await tiesShown(tp), want: kept });
  await tp.click(`.categories button[data-category="${cat}"]`);
  const directed = (pg) => pg.evaluate(() => document.getElementById("space").dataset.tiesDirected ?? "missing");
  const headsAll = [...ties.values()].filter((t) => t.toward !== null).length;
  const headsWithAll = await directed(tp);
  await setSwitch(tp, "#optDisciplines", false);
  const headsBetween = [...ties.values()].filter((t) => t.toward !== null && programme(t.a) && programme(t.b)).length;
  check("a tie has a head exactly where everyone on it moved one way, with the disciplines on and off", headsWithAll === String(headsAll) && (await directed(tp)) === String(headsBetween) && headsBetween > 0, { withAll: headsWithAll, want: headsAll, between: await directed(tp), wantBetween: headsBetween });

  // with a programme selected a tie stays whole only with an end selected or both ends lit (the selection and its
  // neighbours); one from a neighbour to a paradigm unconnected to the selection fades, as an influence does
  {
    const shownTies = [...ties.values()].filter((t) => programme(t.a) && programme(t.b));
    const degree = (id) => shownTies.filter((t) => t.a === id || t.b === id).length;
    const sel = data.paradigms.filter((p) => p.kind === "programme").sort((p, q) => degree(q.id) - degree(p.id))[0];
    const lit = new Set([sel.id, ...data.relationships.flatMap((r) => (r.sourceId === sel.id ? [r.targetId] : r.targetId === sel.id ? [r.sourceId] : []))]);
    const whole = shownTies.filter((t) => t.a === sel.id || t.b === sel.id || (lit.has(t.a) && lit.has(t.b))).length;
    const neighbourToFar = shownTies.filter((t) => t.a !== sel.id && t.b !== sel.id && lit.has(t.a) !== lit.has(t.b)).length;
    await tp.mouse.move(5, 5);
    await tp.evaluate((id) => (location.hash = `#network/p${id}`), sel.id);
    await tp.waitForFunction((n) => document.querySelector("#panel h2")?.textContent === n, sel.name, { timeout: 3000 }).catch(() => {});
    const faded = await tp.evaluate(() => document.getElementById("space").dataset.tiesFaded ?? "missing");
    const restFaded = await tp.evaluate(async () => { location.hash = "#network"; await new Promise((r) => setTimeout(r, 200)); return document.getElementById("space").dataset.tiesFaded; });
    check("with a programme selected, the ties touching neither it nor two of its neighbours fade, a neighbour's tie to an unconnected paradigm among them, and none at rest", faded === String(shownTies.length - whole) && neighbourToFar > 0 && restFaded === "0", { selected: sel.name, faded, want: shownTies.length - whole, neighbourToFar, restFaded });
  }

  // the ties' pixels: those that change when the ties are drawn, the names hidden, closer in
  await tp.evaluate(() => document.activeElement?.blur());
  for (let i = 0; i < 3; i++) await tp.click("#zoomIn");
  const noLabels = await tp.addStyleTag({ content: "#space .p3d-label, #space .p3d-person { visibility: hidden !important; }" });
  const shot = async () => (await tp.locator("#space canvas").screenshot()).toString("base64");
  const tiePixels = async () => {
    await setSwitch(tp, "#optSharedPeople", false);
    const off = await shot();
    await setSwitch(tp, "#optSharedPeople", true);
    const on = await shot();
    return tp.evaluate(async ([off, on]) => {
      const read = async (b64) => {
        const img = new Image();
        img.src = "data:image/png;base64," + b64;
        await img.decode();
        const c = document.createElement("canvas");
        [c.width, c.height] = [img.width, img.height];
        const g = c.getContext("2d");
        g.drawImage(img, 0, 0);
        return { d: g.getImageData(0, 0, c.width, c.height).data, w: c.width };
      };
      const [a, b] = [await read(off), await read(on)];
      const out = [];
      for (let i = 0; i < a.d.length; i += 4) {
        const diff = Math.abs(a.d[i] - b.d[i]) + Math.abs(a.d[i + 1] - b.d[i + 1]) + Math.abs(a.d[i + 2] - b.d[i + 2]);
        if (diff > 30) out.push({ x: (i / 4) % a.w, y: Math.floor(i / 4 / a.w), diff, rgb: [b.d[i], b.d[i + 1], b.d[i + 2]] });
      }
      return out.sort((p, q) => q.diff - p.diff);
    }, [off, on]);
  };
  const median = (xs) => [...xs].sort((p, q) => p - q)[Math.floor(xs.length / 2)];
  // the ink: the median of the pixels the ties change most, against the theme's --fg-2
  const inkOf = async () => {
    const px = await tiePixels();
    // a pixel inside a dash: its neighbours either side along a row or a column changed too
    const at = new Set(px.map((p) => `${p.x},${p.y}`));
    const inner = px.filter((p) => (at.has(`${p.x - 1},${p.y}`) && at.has(`${p.x + 1},${p.y}`)) || (at.has(`${p.x},${p.y - 1}`) && at.has(`${p.x},${p.y + 1}`)));
    const got = inner.length >= 20 ? [0, 1, 2].map((k) => median(inner.map((p) => p.rgb[k]))) : null;
    const want = hexRgb(await tp.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--fg-2").trim()));
    return { got, want, n: px.length, inner: inner.length, ok: !!got && got.every((v, k) => Math.abs(v - want[k]) <= 12), px };
  };
  const light = await inkOf();
  await tp.click('.theme-switch [data-theme-choice="dark"]');
  const dark = await inkOf();
  await tp.click('.theme-switch [data-theme-choice="auto"]');
  await noLabels.evaluate((el) => el.remove());
  check("the ties are drawn in the theme's --fg-2 in both themes", light.ok && dark.ok && light.want.join() !== dark.want.join(), { light: { got: light.got, want: light.want, n: light.n, inner: light.inner }, dark: { got: dark.got, want: dark.want, n: dark.n, inner: dark.inner } });

  // a tie under the pointer lists its people, and where all moved one way, which; the panel previews nothing
  const tip = () => tp.evaluate(() => {
    const t = document.querySelector(".work-tip");
    const box = t && !t.hidden ? t.querySelector(".tie-tip") : null;
    return box ? { a: Number(box.dataset.a), b: Number(box.dataset.b), people: [...box.querySelectorAll("[data-person]")].map((p) => p.textContent), text: box.textContent } : null;
  });
  const rect = await tp.locator("#space canvas").boundingBox();
  let found = null;
  for (const p of light.px.filter((_, i) => i % 7 === 0).slice(0, 60)) {
    await tp.mouse.move(Math.round(rect.x + p.x), Math.round(rect.y + p.y));
    const t = await tip();
    if (t) {
      found = { ...t, x: Math.round(rect.x + p.x), y: Math.round(rect.y + p.y), h2: await tp.textContent("#panel h2") };
      break;
    }
  }
  const tie = found && ties.get(`${found.a}-${found.b}`);
  const names = (t) => [byId.get(t.a).name, byId.get(t.b).name];
  const moved = tie && tie.toward !== null ? `moved ${byId.get(tie.toward === tie.a ? tie.b : tie.a).name} → ${byId.get(tie.toward).name}` : null;
  check("a tie under the pointer lists exactly its people, and the way they moved where all moved one way, and previews nothing",
    !!tie && JSON.stringify([...found.people].sort()) === JSON.stringify([...tie.people].sort()) && names(tie).every((n) => found.text.includes(n)) && (moved === null ? !found.text.includes("moved") : found.text.includes(moved)) && found.h2 === "How to read the network",
    found ? { ...found, want: tie?.people, moved } : { tried: Math.min(60, Math.ceil(light.px.length / 7)) });
  // a tie the selection fades takes no pointer: over the same point, with a programme selected at neither end and
  // not a neighbour of both, no tooltip, and the tooltip back once the selection is cleared
  if (found) {
    const near = (id) => new Set(data.relationships.flatMap((r) => (r.sourceId === id ? [r.targetId] : r.targetId === id ? [r.sourceId] : [])));
    const [na, nb] = [near(found.a), near(found.b)];
    const away = data.paradigms.find((p) => p.kind === "programme" && p.id !== found.a && p.id !== found.b && !(na.has(p.id) && nb.has(p.id)));
    const wiggle = async () => {
      await tp.mouse.move(found.x + 1, found.y);
      await tp.mouse.move(found.x, found.y);
      return tip();
    };
    await tp.mouse.move(rect.x + 3, rect.y + 3);
    await tp.evaluate((id) => (location.hash = `#network/p${id}`), away.id);
    await tp.waitForFunction((n) => document.querySelector("#panel h2")?.textContent === n, away.name, { timeout: 3000 }).catch(() => {});
    const fadedTip = await wiggle();
    const fadedCount = await tp.evaluate(() => document.getElementById("space").dataset.tiesFaded);
    await tp.mouse.move(rect.x + 3, rect.y + 3);
    await tp.evaluate(() => (location.hash = "#network"));
    await tp.waitForFunction(() => document.querySelector("#panel h2")?.textContent === "How to read the network", null, { timeout: 3000 }).catch(() => {});
    const backTip = await wiggle();
    check("a tie the selection fades takes no pointer: no tooltip over it while faded, and the tooltip back once the selection is cleared", fadedTip === null && Number(fadedCount) > 0 && backTip?.a === found.a && backTip?.b === found.b, { away: away.name, fadedTip, fadedCount, backTip });
  }
  // a press on a tie keeps the selection (the tie's own end, which keeps it whole and so under the pointer)
  if (found) {
    const other = byId.get(found.a);
    await tp.mouse.move(rect.x + 3, rect.y + 3);
    await tp.evaluate((id) => (location.hash = `#network/p${id}`), other.id);
    await tp.waitForFunction((n) => document.querySelector("#panel h2")?.textContent === n, other.name, { timeout: 3000 }).catch(() => {});
    await tp.mouse.move(found.x + 1, found.y);
    await tp.mouse.move(found.x, found.y);
    const over = await tip();
    await tp.mouse.click(found.x, found.y);
    await tp.waitForTimeout(200);
    check("a press on a tie does nothing: the selection stays", !!over && hash(tp) === `#network/p${other.id}`, { over: !!over, hash: hash(tp) });
    await tp.mouse.move(rect.x + 3, rect.y + 3);
    await tp.waitForTimeout(100);
    check("leaving the tie hides its tooltip", (await tip()) === null);
    // a tie switched off under the pointer takes its tooltip with it
    await tp.keyboard.press("Escape");
    await tp.mouse.move(found.x + 1, found.y);
    await tp.mouse.move(found.x, found.y);
    const shownBefore = (await tip()) !== null;
    await tp.evaluate(() => document.getElementById("optSharedPeople").click());
    await tp.waitForTimeout(100);
    check("a tie hidden under the pointer takes its tooltip with it", shownBefore && (await tip()) === null && (await tiesShown(tp)) === "0", { shownBefore, ties: await tiesShown(tp) });
  }
  await tp.close();
}

// Scrolled under the sticky bars, nothing of the network shows through them: the bars look
// the same with the network drawn and with it hidden
{
  const sp = await browser.newPage({ viewport: { width: 1500, height: 800 } });
  await sp.goto(`${url.replace(/#.*$/, "")}#network`, { waitUntil: "load" });
  await ready3d(sp);
  await sp.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await sp.waitForTimeout(300);
  const bars = await sp.evaluate(() => {
    const top = document.querySelector(".categories").getBoundingClientRect();
    const tools = document.querySelector(".map-tools").getBoundingClientRect();
    return { x: 0, y: Math.max(0, top.top), width: Math.floor(tools.right), height: Math.floor(tools.bottom - Math.max(0, top.top)) };
  });
  const drawn = await sp.screenshot({ clip: bars });
  await sp.evaluate(() => (document.getElementById("space").style.visibility = "hidden"));
  const bare = await sp.screenshot({ clip: bars });
  check("the network does not show through the sticky bars", drawn.equals(bare), { clip: bars, differ: !drawn.equals(bare) });
  await sp.close();
}

// The river: its tab and hash, full size in an area that scrolls both ways, a band and a strand
// pressed, Escape, a deep link, the reading switch and its memory, a hidden category, no influence
// switches, the dark theme's label ink, and a failed fetch
{
  const base = url.replace(/#.*$/, "");
  const riverReady = (pg) => pg.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 }).then(() => true, () => false);
  // a point on a band's label line, or a strand's centre, scrolled into the middle of the area
  const pointOn = (pg, sel, at) =>
    pg.evaluate(([sel, at]) => {
      const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), el = document.querySelector(sel);
      a.scrollIntoView({ block: "end" });
      const q = el.getPointAtLength(el.getTotalLength() * at), toScreen = () => new DOMPoint(q.x, q.y).matrixTransform(svg.getScreenCTM());
      const r0 = toScreen(), box = a.getBoundingClientRect();
      a.scrollLeft += r0.x - box.left - a.clientWidth / 2;
      a.scrollTop += r0.y - box.top - a.clientHeight / 2;
      const r = toScreen();
      return [r.x, r.y];
    }, [sel, at]);
  const rp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  rp.on("pageerror", (e) => errors.push(String(e)));
  await rp.goto(`${base}#lifecycles`, { waitUntil: "load" });
  await rp.evaluate(() => localStorage.removeItem("river-lens"));
  await rp.click('.view-switch [data-view="river"]');
  check("the hash is bare after switching to the river", hash(rp) === "", hash(rp));
  check("river tab is announced", (await rp.textContent("[aria-live]")) === "Timeline view", await rp.textContent("[aria-live]"));
  check("the river reports ready", await riverReady(rp));
  const programmes = data.paradigms.filter((p) => p.kind === "programme").length;
  const bands = await rp.evaluate(() => new Set([...document.querySelectorAll("#river-area .pbar")].map((g) => g.dataset.id)).size);
  check("the river draws a band per programme", bands === programmes, { bands, programmes });
  check("the river opens in shape and shade", (await rp.getAttribute("#river-area", "data-lens")) === "shade");
  const area = () => rp.evaluate(() => { const a = document.getElementById("river-area"); return { sw: a.scrollWidth, cw: a.clientWidth, sh: a.scrollHeight, ch: a.clientHeight }; });
  const opened = await rp.evaluate(fitOf);
  check("opened by its tab with nothing selected, the river is as wide as its area, centred vertically", opened.wide && opened.right && opened.centred, opened);
  check("the year axis is drawn", (await rp.locator(".river-axis-strip text").count()) === 10);
  for (let i = 0; i < 3; i++) await rp.click("#zoomIn");
  await rp.waitForTimeout(200);
  const full = await area();
  check("zoomed in, the river scrolls both ways", full.sw > full.cw && full.sh > full.ch, full);
  await rp.click("#zoomReset");
  await rp.waitForTimeout(200);
  const fitted = await rp.evaluate(fitOf);
  check("Fit makes the river as wide as its area, centred vertically", fitted.wide && fitted.right && fitted.centred, fitted);
  await zoomOutAll(rp);
  const least = await rp.evaluate(fitOf);
  check("zoomed out as far as it goes, the whole river is in its area, at its right edge", least.whole && least.right && least.w <= fitted.w, least);
  await rp.click("#zoomReset");
  await rp.waitForTimeout(200);
  await rp.click("#zoomIn");
  await rp.waitForTimeout(200);
  check("+ after Fit widens it again", (await rp.evaluate(fitOf)).w > fitted.w + 2, await rp.evaluate(fitOf));
  await rp.click("#zoomReset");
  await rp.click("#zoomIn");
  await rp.click("#zoomIn");
  await rp.click("#zoomIn");
  await rp.waitForTimeout(200);
  const [bx, by] = await pointOn(rp, "#river-mid-10", 0.3);
  await rp.mouse.move(bx, by);
  await rp.waitForTimeout(REST);
  check("hovering a band previews it", (await rp.textContent("#panel h2")) === data.paradigms.find((p) => p.id === 10).name, await rp.textContent("#panel h2"));
  await rp.mouse.click(bx, by);
  check("pressing a band selects it", hash(rp) === "#p10", hash(rp));
  check("the selected band carries is-focus", (await rp.locator('#river-area .pbar[data-id="10"].is-focus').count()) > 0);
  await rp.keyboard.press("Escape");
  check("Escape clears in the river", hash(rp) === "", hash(rp));
  // the keyboard: Tab from the River tab reaches a band, whose focus previews it; Enter selects it
  // and Escape clears it, with the pointer off the map
  await rp.mouse.move(2, 2);
  await rp.focus('.view-switch [data-view="river"]');
  let tabbed = null;
  for (let i = 0; i < 40 && !tabbed; i++) {
    await rp.keyboard.press("Tab");
    tabbed = await rp.evaluate(() => document.activeElement?.matches("#river-area .pbar") ? document.activeElement.dataset.id : null);
  }
  check("Tab from the River tab reaches a band", tabbed !== null, tabbed);
  if (tabbed !== null) {
    const name = data.paradigms.find((p) => String(p.id) === tabbed).name;
    const pressed = () => rp.getAttribute(`#river-area .pbar[data-id="${tabbed}"][tabindex]`, "aria-pressed");
    check("a focused band previews it", (await rp.textContent("#panel h2")) === name, await rp.textContent("#panel h2"));
    await rp.keyboard.press("Enter");
    check("Enter on a focused band selects it, pressed", hash(rp) === `#p${tabbed}` && (await pressed()) === "true", { hash: hash(rp), pressed: await pressed() });
    await rp.keyboard.press("Escape");
    check("Escape clears the band selected by the keyboard", hash(rp) === "" && (await pressed()) === "false", { hash: hash(rp), pressed: await pressed() });
  }
  // a strand with some of its ribbon in the open: the centre of its ribbon, halfway between its
  // edges, sampled along it until no band covers it
  const ids = await rp.evaluate(() => [...new Set([...document.querySelectorAll("#river-area .pconn:not([mask])")].map((g) => g.dataset.id))]);
  let hit = null, strand = null;
  for (const id of ids.slice(0, 30)) {
    const pts = await rp.evaluate((id) => {
      const path = [...document.querySelectorAll(`#river-area .pconn[data-id="${id}"]:not([mask]) path`)].at(-1);
      const len = path.getTotalLength(), out = [];
      for (let i = 2; i < 40; i += 3) { const p = path.getPointAtLength((len / 2) * (i / 40)), q = path.getPointAtLength(len - (len / 2) * (i / 40)); out.push([(p.x + q.x) / 2, (p.y + q.y) / 2]); }
      return out;
    }, id);
    for (const [x, y] of pts) {
      const r = await rp.evaluate(([x, y]) => {
        const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), box = a.getBoundingClientRect();
        let s = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM());
        a.scrollLeft += s.x - box.left - a.clientWidth / 2; a.scrollTop += s.y - box.top - a.clientHeight / 2;
        s = new DOMPoint(x, y).matrixTransform(svg.getScreenCTM());
        return { x: s.x, y: s.y, id: document.elementFromPoint(s.x, s.y)?.closest(".pconn")?.dataset.id };
      }, [x, y]);
      if (r.id === id) { hit = r; break; }
    }
    if (hit) { strand = { id }; break; }
  }
  {
    check("a strand is under the pointer somewhere along it", hit !== null, { tried: ids.slice(0, 30).length });
    if (hit) {
      await rp.mouse.click(hit.x, hit.y);
      check("pressing a strand selects it", hash(rp) === `#r${strand.id}`, hash(rp));
      await rp.keyboard.press("Escape");
    }
  }
  // the reading switch, remembered across a reload
  await openDisplay(rp);
  await rp.check('input[name="riverLens"][value="halo"]');
  await rp.waitForFunction(() => document.getElementById("river-area").dataset.lens === "halo", null, { timeout: 20000 }).catch(() => {});
  check("Core and halo draws the halo reading", (await rp.getAttribute("#river-area", "data-lens")) === "halo");
  await rp.reload({ waitUntil: "load" });
  await riverReady(rp);
  check("the reading survives a reload", (await rp.getAttribute("#river-area", "data-lens")) === "halo");
  await openDisplay(rp);
  await rp.check('input[name="riverLens"][value="shade"]');
  await rp.waitForFunction(() => document.getElementById("river-area").dataset.lens === "shade", null, { timeout: 20000 }).catch(() => {});
  check("Shape and shade restores the default", (await rp.getAttribute("#river-area", "data-lens")) === "shade");
  // the river offers no influence switches (a strand's ends are part of its bands' outlines)
  const switches = await rp.evaluate(() => [document.getElementById("optConnections").closest("label"), document.querySelector("#displayPanel .display-types")].map((e) => getComputedStyle(e).display));
  check("the river's Show offers no influence switches", switches.every((d) => d === "none"), switches);
  await rp.keyboard.press("Escape");
  // a hidden category: its bands fade and no longer answer the pointer
  const cat = data.paradigms.find((p) => p.id === 10).category;
  await rp.click(`.categories button[data-category="${cat}"]`);
  const hiddenBand = await rp.locator('#river-area .pbar[data-id="10"].is-hidden').count();
  check("a hidden category's bands carry is-hidden", hiddenBand > 0, hiddenBand);
  // its strands stay faint at both ends, beside a visible band too
  await rp.waitForTimeout(600);
  const hiddenEnds = await rp.evaluate(() => {
    const svg = document.querySelector("#river-area svg.priver"), op = (e) => Number(getComputedStyle(e).opacity);
    const stop = (id, which) => { const e = svg.querySelector(`#river-fg-${id} stop:${which}-child`); return e ? Number(getComputedStyle(e).stopOpacity) : 1; };
    return [...svg.querySelectorAll(".pconn.is-hidden:not([mask])")].map((g) => +(op(g) * Math.max(stop(g.dataset.id, "first"), stop(g.dataset.id, "last"))).toFixed(2));
  });
  check("a hidden category's strands stay faint at both ends", hiddenEnds.length > 0 && Math.max(...hiddenEnds) <= 0.2, { n: hiddenEnds.length, max: Math.max(...hiddenEnds) });
  const [hx, hy] = await pointOn(rp, "#river-mid-10", 0.3);
  await rp.mouse.move(hx, hy);
  check("a hidden band does not preview", (await rp.textContent("#panel h2")) !== data.paradigms.find((p) => p.id === 10).name, await rp.textContent("#panel h2"));
  await rp.click(`.categories button[data-category="${cat}"]`);
  await rp.close();

  // a deep link selects once the river has arrived; one naming the river is written without the name
  const dl = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await dl.goto(`${base}#river/p7`, { waitUntil: "load" });
  await riverReady(dl);
  check("a deep link naming the river selects its band once drawn, and is written as #p7", (await dl.locator('#river-area .pbar[data-id="7"].is-focus').count()) > 0 && hash(dl) === "#p7", hash(dl));
  // a band linked to is scrolled so that its start is in view
  const inView = (pg, id) =>
    pg.evaluate((id) => {
      const a = document.getElementById("river-area").getBoundingClientRect(), b = document.querySelector(`#river-area .pbar[data-id="${id}"][tabindex] .pbody`).getBoundingClientRect();
      return b.left >= a.left && b.left < a.right && b.bottom > a.top && b.top < a.bottom;
    }, id);
  await dl.goto(`${base}#river/p12`, { waitUntil: "load" });
  await riverReady(dl);
  await dl.waitForTimeout(300);
  check("a deep link scrolls its band's start into the river's view", await inView(dl, 12));
  // Dissipative Structures & Synergetics starts near the right edge of the first view; the link brings it inside
  const fresh = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await fresh.goto(`${base}#river/p17`, { waitUntil: "load" });
  await riverReady(fresh);
  await fresh.waitForTimeout(300);
  const inside = await fresh.evaluate(() => {
    const a = document.getElementById("river-area").getBoundingClientRect(), b = document.querySelector('#river-area .pbar[data-id="17"][tabindex] .pbody').getBoundingClientRect();
    return Math.round((b.left - a.left) / a.width * 100);
  });
  check("a deep link puts its band's start well inside the view", inside >= 10 && inside <= 75, `${inside}% across`);
  await fresh.close();
  // Cybernetics, which starts early, linked to while the river, zoomed in, is scrolled to its right end
  for (let i = 0; i < 4; i++) await dl.click("#zoomIn");
  await dl.evaluate(() => { const a = document.getElementById("river-area"); a.scrollLeft = a.scrollWidth; });
  const early = 1;
  await dl.evaluate((id) => (location.hash = `#river/p${id}`), early);
  await dl.waitForTimeout(300);
  check("a hash change scrolls its band's start into the river's view", await inView(dl, early));
  await dl.close();

  // Where the river opens: fitted on a bare URL on a wide screen, at full size with a linked
  // selection in view, and on a narrow screen at full size at its latest years
  const sizeOf = (pg) =>
    pg.evaluate(() => {
      const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver");
      return { svg: Math.round(svg.getBoundingClientRect().width), full: Number(svg.getAttribute("width")), area: a.clientWidth, height: a.scrollHeight, view: a.clientHeight, left: Math.round(a.scrollLeft), maxLeft: a.scrollWidth - a.clientWidth };
    });
  const lateId = data.paradigms.find((p) => p.name === "Basal Cognition & Diverse Intelligence").id;
  {
    const wp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await wp.goto(base, { waitUntil: "load" });
    const drawn = await riverReady(wp);
    const s = await sizeOf(wp);
    check("a bare URL on a wide screen opens the river as wide as its area", drawn && Math.abs(s.svg - s.area) <= 1, s);
    await wp.goto(`${base}#p12`, { waitUntil: "load" });
    await wp.reload({ waitUntil: "load" });
    await riverReady(wp);
    await wp.waitForTimeout(300);
    const l = await sizeOf(wp);
    check("a link naming a selection opens the river at full size with its band's start in view", l.svg === l.full && (await inView(wp, 12)), l);
    await wp.close();
    const np = await browser.newPage({ viewport: { width: 400, height: 800 } });
    await np.goto(base, { waitUntil: "load" });
    await riverReady(np);
    await np.waitForTimeout(300);
    const n = await sizeOf(np);
    check("a bare URL on a narrow screen opens the river at full size scrolled to its latest years", n.svg === n.full && n.maxLeft > 0 && n.left >= n.maxLeft - 2, n);
    await np.close();
    // on a laptop's screen, shorter than the river is wide for it, every band lies inside the
    // area on a bare URL and after Fit
    const lp = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    await lp.goto(base, { waitUntil: "load" });
    await riverReady(lp);
    await lp.waitForTimeout(300);
    const outside = () =>
      lp.evaluate(() => {
        const a = document.getElementById("river-area"), r = a.getBoundingClientRect();
        const box = { left: r.left + a.clientLeft, top: r.top + a.clientTop, right: r.left + a.clientLeft + a.clientWidth, bottom: r.top + a.clientTop + a.clientHeight };
        const bands = [...a.querySelectorAll(".pbar[tabindex]")];
        const out = bands.filter((b) => {
          const q = b.querySelector(".pbody").getBoundingClientRect();
          return q.left < box.left - 1 || q.top < box.top - 1 || q.right > box.right + 1 || q.bottom > box.bottom + 1;
        });
        return { bands: bands.length, outside: out.map((b) => b.getAttribute("aria-label")) };
      });
    const bare = await lp.evaluate(fitOf);
    check("a bare URL at 1366×768 opens the river as wide as its area, centred vertically", bare.wide && bare.right && bare.centred, bare);
    await lp.click("#zoomIn");
    await zoomOutAll(lp);
    const fit = await outside();
    check("zoomed out as far as it goes at 1366×768, every band is inside the river's area", fit.bands === data.paradigms.filter((p) => p.kind === "programme").length && fit.outside.length === 0, fit);
    await lp.close();
  }
  // a link to another view leaves the river unfetched; its tab then fetches it and opens it as a
  // first opening does
  {
    const op = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    const asked = [];
    op.on("request", (r) => asked.push(new URL(r.url()).pathname));
    await op.goto(`${base}#network`, { waitUntil: "load" });
    const ready = await ready3d(op);
    await op.waitForTimeout(500);
    const before = { ready, scripts: asked.filter((p) => p.endsWith(".js")).length, svgs: asked.filter((p) => /\/timeline\/\w+\.svg$/.test(p)), drawn: await op.locator("#river-area svg").count() };
    check("a link to the network view fetches no river and draws none", before.ready && before.scripts > 0 && before.svgs.length === 0 && before.drawn === 0, before);
    await op.click("#tab-river");
    const drawn = await riverReady(op);
    await op.waitForTimeout(300);
    const s = await sizeOf(op);
    const svgs = asked.filter((p) => /\/timeline\/\w+\.svg$/.test(p)).length;
    check("the River tab then fetches the river once and opens it fitted", drawn && svgs === 1 && s.svg <= s.area + 1, { svgs, ...s });
    await op.goto(`${base}#lifecycles/p${lateId}`, { waitUntil: "load" });
    await op.reload({ waitUntil: "load" });
    await op.waitForSelector('#lifecycles-area[data-ready="true"]', { timeout: 40000 }).catch(() => {});
    await op.click("#tab-river");
    await riverReady(op);
    await op.waitForTimeout(300);
    const l = await sizeOf(op);
    check("a selection linked in another view is in sight when the River tab first opens", l.svg === l.full && (await inView(op, lateId)), l);
    await op.close();
  }
  // a selection made in another view is brought into sight on returning to the river
  {
    const bp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await bp.goto(`${base}#p1`, { waitUntil: "load" });
    await riverReady(bp);
    await bp.waitForTimeout(300);
    const away = !(await inView(bp, lateId));
    await bp.click("#tab-lifecycles");
    await bp.waitForSelector('#lifecycles-area[data-ready="true"]', { timeout: 40000 }).catch(() => {});
    await bp.locator(`#lifecycles-area .lc-panel[data-id="${lateId}"] .lc-name`).click();
    const picked = hash(bp);
    await bp.click("#tab-river");
    await bp.waitForTimeout(400);
    check("a selection made in another view is in sight on returning to the river", away && picked === `#lifecycles/p${lateId}` && (await inView(bp, lateId)), { away, picked, left: await bp.evaluate(() => document.getElementById("river-area").scrollLeft) });
    await bp.close();
  }
  // the same at Fit, where the river overflows its area's height: a band out of view at the top or the
  // bottom, selected in the Lifecycles view, is in sight on returning, and the refit does not undo it
  // (at 1366 × 600, where three bands lie out of view at Fit; at 1366 × 768 every one is in view)
  {
    const fp = await browser.newPage({ viewport: { width: 1366, height: 600 } });
    await fp.goto(base, { waitUntil: "load" });
    await riverReady(fp);
    await fp.waitForTimeout(300);
    let target = null;
    for (const p of data.paradigms.filter((q) => q.kind === "programme")) if (!(await inView(fp, p.id))) { target = p.id; break; }
    await fp.click("#tab-lifecycles");
    await fp.waitForSelector('#lifecycles-area[data-ready="true"]', { timeout: 40000 }).catch(() => {});
    if (target !== null) await fp.locator(`#lifecycles-area .lc-panel[data-id="${target}"] .lc-name`).click();
    await fp.click("#tab-river");
    await fp.waitForTimeout(400);
    const fitAfter = await fp.evaluate(fitOf);
    check("at Fit a band out of view, selected in another view, is in sight on returning to the river, still fitted", target !== null && (await inView(fp, target)) && fitAfter.wide, { target, fit: fitAfter });
    await fp.close();
  }

  // the dark theme: the bands take the dark palette and the labels stay legible
  const dk = await browser.newPage({ viewport: { width: 1500, height: 1100 }, colorScheme: "dark" });
  await dk.goto(`${base}#river`, { waitUntil: "load" });
  await riverReady(dk);
  // a computed fill as 0–255 channels, from rgb() or, for a colour mixed in CSS, color(srgb ...)
  const channels = () => {
    window.__rgb = (s) => {
      const m = s.match(/^rgba?\(([\d.]+), ([\d.]+), ([\d.]+)/), c = s.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)/);
      return m ? [+m[1], +m[2], +m[3]] : c ? [c[1], c[2], c[3]].map((v) => Math.round(255 * Number(v))) : null;
    };
  };
  await dk.evaluate(channels);
  const ink = await dk.evaluate(() => {
    // every label in the ink its class names for the dark theme: white or the dark ink
    const want = { light: [255, 255, 255], dark: [26, 26, 46] };
    const labels = [...document.querySelectorAll("#river-area .plabel")];
    const wrong = labels.filter((l) => String(window.__rgb(getComputedStyle(l).fill)) !== String(want[l.classList.contains("ink-d-light") ? "light" : "dark"])).length;
    return { labels: labels.length, wrong, bg: getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() };
  });
  check("the dark theme inks every river label as chosen for it", ink.labels > 0 && ink.wrong === 0 && ink.bg === "#1b1b19", ink);
  // with a selection, a faded band's label in shape and shade lies in an opaque group over the
  // strands, its ink blended into the surface by the band's opacity, as it read inside its faded band
  await dk.evaluate(() => { location.hash = "#river/p1"; });
  await dk.waitForTimeout(400);
  const faded = await dk.evaluate(() => {
    const hex = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(), bg = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const out = [];
    for (const g of document.querySelectorAll("#river-area .plabels")) {
      const o = Number(g.style.getPropertyValue("--o"));
      if (!(o < 0.5) || g.classList.contains("is-hidden")) continue;
      const l = g.querySelector(".plabel"), ink = l.classList.contains("ink-d-light") ? [255, 255, 255] : [26, 26, 46];
      const fill = window.__rgb(getComputedStyle(l).fill), want = ink.map((v, i) => o * v + (1 - o) * bg[i]);
      out.push({ id: g.dataset.id, o, opacity: getComputedStyle(g).opacity, off: Math.max(...fill.map((v, i) => Math.abs(v - want[i]))) });
    }
    return { lens: document.querySelector("#river-area svg.priver")?.dataset.lens, n: out.length, bad: out.filter((x) => x.opacity !== "1" || x.off > 3) };
  });
  check("a faded river label keeps its ink blended by its band's opacity, in an opaque group", faded.lens === "shade" && faded.n > 3 && faded.bad.length === 0, faded);
  await dk.close();

  // a failed fetch offers a reload
  const nf = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await nf.route(/\/timeline\/(shade|halo)\.svg$/, (route) => route.fulfill({ status: 404, body: "gone" }));
  await nf.goto(`${base}#river`, { waitUntil: "load" });
  await nf.waitForSelector("#view-river .view-note button", { timeout: 20000 }).catch(() => {});
  check("a river that cannot be fetched offers a reload", (await nf.textContent("#view-river .view-note"))?.startsWith("The timeline could not be loaded") === true, await nf.textContent("#river-area"));
  await nf.close();

  // a fetch that failed is tried again when the tab next opens; the area's zoom, pointer and
  // tooltip listeners are attached once, and the page has one tooltip, through reading switches too
  const rt = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  let refusedRiver = 0;
  await rt.route(/\/timeline\/(shade|halo)\.svg$/, (route) => (refusedRiver++ === 0 ? route.fulfill({ status: 404, body: "gone" }) : route.continue()));
  await rt.goto(`${base}#river`, { waitUntil: "load" });
  await rt.waitForSelector("#view-river .view-note button", { timeout: 20000 }).catch(() => {});
  await rt.click("#tab-lifecycles");
  await rt.click("#tab-river");
  const retried = await riverReady(rt);
  await openDisplay(rt);
  for (const lens of ["halo", "shade"]) {
    await rt.check(`input[name="riverLens"][value="${lens}"]`);
    await rt.waitForSelector(`#river-area[data-lens="${lens}"][data-ready="true"]`, { timeout: 20000 }).catch(() => {});
  }
  const cdp = await rt.context().newCDPSession(rt);
  const { result } = await cdp.send("Runtime.evaluate", { expression: 'document.getElementById("river-area")' });
  const { listeners } = await cdp.send("DOMDebugger.getEventListeners", { objectId: result.objectId });
  // (two pointermove listeners: the map's, along lifted strands, and the tooltip's)
  const per = Object.fromEntries(["wheel", "scroll", "touchstart", "pointerover", "click", "pointermove"].map((t) => [t, listeners.filter((l) => l.type === t).length]));
  const tips = await rt.locator(".work-tip").count();
  check("a river that failed loads on the next opening with its listeners attached once and one tooltip", refusedRiver >= 2 && retried && Object.entries(per).every(([t, n]) => n === (t === "pointermove" ? 2 : 1)) && tips === 1, { refusedRiver, retried, per, tips });
  await rt.close();
}

// On a phone the category bar is one row that scrolls sideways and stays at the top; every chip in
// it can be reached and pressed; on a desktop it wraps
{
  const base = url.replace(/#.*$/, "");
  const cp = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await cp.goto(base, { waitUntil: "load" });
  const bar = () => cp.evaluate(() => {
    const b = document.querySelector(".categories"), row = b.querySelector(".categories-row"), chips = [...b.querySelectorAll("button")];
    const tools = document.querySelector(".map-tools"), items = [...tools.children].filter((c) => c.offsetParent !== null);
    return { h: b.offsetHeight, rows: new Set(chips.map((c) => c.offsetTop)).size, scrolls: row.scrollWidth > row.clientWidth, top: Math.round(b.getBoundingClientRect().top), toolRows: new Set(items.map((c) => Math.round((c.offsetTop + c.offsetHeight / 2) / 20))).size, find: document.getElementById("search").offsetWidth, placeholder: (() => { const f = document.getElementById("search"), c = document.createElement("canvas").getContext("2d"), css = getComputedStyle(f); c.font = `${css.fontSize} ${css.fontFamily}`; return { text: f.placeholder, fits: c.measureText(f.placeholder).width <= f.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight) }; })() };
  });
  const atRest = await bar();
  await cp.evaluate(() => window.scrollTo(0, 900));
  const scrolled = await bar();
  check("on a 390 px screen the category bar is one row under 50 px that scrolls sideways and stays at the top, the map tools in two rows, the search placeholder whole", atRest.rows === 1 && atRest.h < 50 && atRest.scrolls && scrolled.top === 0 && atRest.toolRows === 2 && atRest.find >= 120 && atRest.placeholder.fits, { atRest, scrolled });
  const last = cp.locator(".categories button").last();
  await last.scrollIntoViewIfNeeded();
  await last.click();
  const pressed = await last.getAttribute("aria-pressed");
  const inside = await cp.evaluate(() => { const b = document.querySelector(".categories-row").getBoundingClientRect(), c = document.querySelector(".categories button:last-child").getBoundingClientRect(); return c.left >= b.left && c.right <= b.right + 0.5; });
  check("on a phone the bar's last category is scrolled to and pressed", pressed === "false" && inside, { pressed, inside });
  await last.click();
  await cp.setViewportSize({ width: 1500, height: 1100 });
  const wide = await cp.evaluate(() => { const row = document.querySelector(".categories-row"); return { wrap: getComputedStyle(row).flexWrap, scrolls: row.scrollWidth > row.clientWidth, label: document.querySelector(".search label").offsetWidth > 1, placeholder: document.getElementById("search").placeholder }; });
  check("on a desktop the category bar wraps and does not scroll, and the search field's label shows", wide.wrap === "wrap" && !wide.scrolls && wide.label && wide.placeholder === "Paradigm, person or idea", wide);
  await cp.close();
}

// The network's labels never overlap: at 1280 × 800, at rest, with the disciplines and the people
// on and with a programme selected, no two shown labels' or people's names' text boxes meet; at rest
// the most significant programme's label shows, and with the selection its own
{
  const base = url.replace(/#.*$/, "");
  const np = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await np.goto(`${base}#network`, { waitUntil: "load" });
  await np.waitForFunction(() => document.querySelector("#space")?.getAttribute("data-ready") === "true", null, { timeout: 40000 });
  const overlaps = () => np.evaluate(() => {
    // (a label giving way, `is-crowded`, fades out before it is hidden and is not counted)
    const shown = [...document.querySelectorAll("#space .p3d-label, #space .p3d-person")].filter((el) => el.style.display !== "none" && !el.classList.contains("is-crowded") && getComputedStyle(el).visibility !== "hidden" && Number(el.style.opacity || 1) > 0);
    const boxes = shown.map((el) => ({ name: el.textContent, r: (el.querySelector("span") ?? el).getBoundingClientRect() }));
    const out = [];
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].r, b = boxes[j].r;
      if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) out.push(`${boxes[i].name} / ${boxes[j].name}`);
    }
    return { shown: shown.length, people: shown.filter((el) => el.classList.contains("p3d-person")).length, out, names: boxes.map((b) => b.name) };
  });
  const top = data.paradigms.filter((p) => p.kind === "programme").sort((a, b) => b.significance - a.significance)[0].name;
  // (a label giving way fades out over 0.15 s before it is hidden)
  await np.waitForTimeout(300);
  const rest = await overlaps();
  await openDisplay(np);
  await np.check("#optDisciplines");
  await np.check("#optPeople");
  await np.keyboard.press("Escape");
  await np.waitForTimeout(400);
  const layers = await overlaps();
  await np.evaluate(() => { location.hash = "#network/p1"; });
  await np.waitForTimeout(400);
  const selected = await overlaps();
  const p1 = await np.evaluate(() => { const el = [...document.querySelectorAll("#space .p3d-label")].find((e) => e.textContent === document.querySelector("#panel h2")?.textContent); return el ? getComputedStyle(el).visibility !== "hidden" && el.style.display !== "none" : null; });
  check("the network's shown labels and names do not overlap, at rest, with the disciplines and people on and with a selection; the most significant programme's label and the selection's show",
    rest.out.length === 0 && layers.out.length === 0 && selected.out.length === 0 && rest.shown > 30 && layers.people > 0 && rest.names.includes(top) && p1 === true,
    { rest: rest.out.slice(0, 4), layers: layers.out.slice(0, 4), selected: selected.out.slice(0, 4), shownAtRest: rest.shown, people: layers.people, top, selectedLabel: p1 });
  await np.close();
}

// In the network a pinch never reaches the page: Safari's gesture events dolly the camera and are
// cancelled, ctrl+wheel is cancelled during an orbit too; and a selection's direct neighbours stand
// at 0.86, closer to it than in the other views (their labels carry the opacity)
{
  const base = url.replace(/#.*$/, "");
  const gp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await gp.goto(`${base}#network/p1`, { waitUntil: "load" });
  await gp.waitForFunction(() => document.querySelector("#space")?.getAttribute("data-ready") === "true", null, { timeout: 40000 });
  await gp.waitForTimeout(300);
  const spread = () => gp.evaluate(() => { const xs = [...document.querySelectorAll("#space .p3d-label")].filter((el) => el.style.display !== "none").map((el) => Number(/translate\(([-\d.]+)px/.exec(el.style.transform)?.[1] ?? NaN)).filter(Number.isFinite); return Math.max(...xs) - Math.min(...xs); });
  const before = await spread();
  const cancelled = await gp.evaluate(() => {
    const c = document.getElementById("space");
    const send = (type, init) => { const e = Object.assign(new Event(type, { bubbles: true, cancelable: true }), init); c.dispatchEvent(e); return e.defaultPrevented; };
    const wheel = new WheelEvent("wheel", { bubbles: true, cancelable: true, ctrlKey: true, deltaY: -50 });
    c.dispatchEvent(wheel);
    return [send("gesturestart", { scale: 1 }), send("gesturechange", { scale: 1.6 }), send("gestureend", { scale: 1.6 }), wheel.defaultPrevented];
  });
  await gp.waitForTimeout(200);
  const after = await spread();
  const r = data.relationships.find((x) => x.sourceId === 1 && data.paradigms.find((p) => p.id === x.targetId).kind === "programme");
  const neighbour = data.paradigms.find((p) => p.id === r.targetId).name;
  const o = await gp.evaluate((n) => [...document.querySelectorAll("#space .p3d-label")].find((el) => el.textContent === n)?.style.opacity, neighbour);
  check("in the network a pinch is cancelled (gesture events and ctrl+wheel) and dollies the camera; a selection's neighbour stands at 0.86", cancelled.every(Boolean) && after > before * 1.2 && o === "0.86", { cancelled, before: Math.round(before), after: Math.round(after), neighbour, opacity: o });
  await gp.close();
}

// Over the map head and the Lifecycles view, which have no zoom, a pinch (real ctrl+wheel input) is cancelled too;
// over the reading panel the browser keeps its zoom
{
  const base = url.replace(/#.*$/, "");
  const pp = await browser.newPage({ viewport: { width: 1500, height: 1000 } });
  await pp.goto(`${base}#lifecycles`, { waitUntil: "load" });
  await pp.waitForSelector('#lifecycles-area[data-ready="true"]', { timeout: 40000 });
  await pp.evaluate(() => { window.__wheel = []; window.addEventListener("wheel", (e) => window.__wheel.push(e.defaultPrevented)); });
  const at = (sel, fy = 0.5) => pp.evaluate(([sel, fy]) => { const r = document.querySelector(sel).getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + Math.min(r.height, innerHeight - r.top) * fy)]; }, [sel, fy]);
  const pinch = async (sel, fy) => {
    const [x, y] = await at(sel, fy);
    await pp.mouse.move(x, y);
    await pp.evaluate(() => (window.__wheel = []));
    await pp.keyboard.down("Control");
    await pp.mouse.wheel(0, -60);
    await pp.keyboard.up("Control");
    await pp.waitForTimeout(100);
    return pp.evaluate(() => window.__wheel);
  };
  const head = await pinch(".map-head"), lifecycles = await pinch("#lifecycles-area", 0.3), panel = await pinch("#panel", 0.3);
  check("a pinch over the map head and the Lifecycles view is cancelled, and over the reading panel left to the browser", head.length > 0 && head.every(Boolean) && lifecycles.length > 0 && lifecycles.every(Boolean) && panel.length > 0 && !panel.some(Boolean), { head, lifecycles, panel });
  await pp.close();
}

// An orbit makes no network label flicker: dragged 360 px in 120 steps at 1280 × 800, a label that
// changes between below its sphere, above it and hidden never changes back within six frames
// (more than two such reversals fail; the labels' every-frame placement gave about a hundred), and
// at rest no two labels overlap
{
  const base = url.replace(/#.*$/, "");
  const fp = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await fp.goto(`${base}#network`, { waitUntil: "load" });
  await fp.waitForFunction(() => document.querySelector("#space")?.getAttribute("data-ready") === "true", null, { timeout: 40000 });
  await fp.evaluate(() => {
    window.__flips = 0; window.__osc = 0; window.__frames = 0;
    const last = new Map();
    const tick = () => {
      window.__frames++;
      for (const el of document.querySelectorAll("#space .p3d-label")) {
        if (el.style.display === "none") { last.delete(el); continue; }
        const st = el.classList.contains("is-crowded") ? "h" : /--above/.test(el.firstElementChild.getAttribute("style") ?? "") ? "a" : "b";
        const was = last.get(el);
        if (!was) last.set(el, { st, prev: null, at: window.__frames });
        else if (was.st !== st) { window.__flips++; if (was.prev === st && window.__frames - was.at <= 6) window.__osc++; last.set(el, { st, prev: was.st, at: window.__frames }); }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    document.querySelector("#space").scrollIntoView({ block: "center" });
  });
  await fp.waitForTimeout(300);
  const box = await fp.locator("#space canvas").boundingBox(), cx = box.x + box.width / 2, cy = box.y + box.height / 2;
  await fp.mouse.move(cx, cy);
  await fp.mouse.down();
  for (let i = 1; i <= 120; i++) await fp.mouse.move(cx + i * 3, cy + Math.sin(i / 10) * 20);
  await fp.mouse.up();
  await fp.waitForTimeout(400);
  const seen = await fp.evaluate(() => {
    const shown = [...document.querySelectorAll("#space .p3d-label")].filter((el) => el.style.display !== "none" && getComputedStyle(el).visibility !== "hidden").map((el) => el.firstElementChild.getBoundingClientRect());
    let overlaps = 0;
    for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++) { const a = shown[i], b = shown[j]; if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) overlaps++; }
    return { frames: window.__frames, changes: window.__flips, flickers: window.__osc, shown: shown.length, overlaps };
  });
  check("an orbit makes no network label flicker, and at rest none overlap", seen.frames > 100 && seen.changes > 0 && seen.flickers <= 2 && seen.overlaps === 0, seen);
  await fp.close();
}

// With a band selected, a click on another band, or on the selected one, at a point the band's
// own lit strands cover goes to the band: it selects the other band, and clears the selected one
{
  const base = url.replace(/#.*$/, "");
  const cp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  const first = 12;
  await cp.goto(`${base}#p${first}`, { waitUntil: "load" });
  await cp.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 });
  await cp.click("#zoomReset");
  await cp.evaluate(() => document.getElementById("river-area").scrollIntoView({ block: "end" }));
  // a point on band `id` that its own strands cover once it is hovered, and a point on it they do not
  const spots = (id) => cp.evaluate(async (id) => {
    const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), band = svg.querySelector(`.pbar[tabindex][data-id="${id}"]`);
    const view = a.getBoundingClientRect(), r = band.querySelector(".pbody").getBoundingClientRect(), inv = svg.getScreenCTM().inverse();
    band.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }));
    // the hover lifts the band's strands once it has rested
    await new Promise((f) => setTimeout(f, 300));
    const lifted = [...svg.querySelectorAll(`.plift .pconn[data-source="${id}"] path, .plift .pconn[data-target="${id}"] path`)];
    let covered = null, open = null;
    for (let x = Math.ceil(Math.max(r.left, view.left)); x < Math.min(r.right, view.right) && !(covered && open); x += 3)
      for (let y = Math.ceil(Math.max(r.top, view.top)); y < Math.min(r.bottom, view.bottom); y += 2) {
        const u = new DOMPoint(x, y).matrixTransform(inv), under = lifted.some((p) => p.isPointInFill(u));
        const body = document.elementsFromPoint(x, y).find((e) => e.closest(".pbody"))?.closest(".pbar")?.dataset.id === String(id);
        if (!body) continue;
        if (under && !covered) covered = [x, y];
        if (!under && !open && document.elementFromPoint(x, y).closest(".pbar, .pconn, .pwork, .pwork-links")?.matches(`.pbar[data-id="${id}"]`)) open = [x, y];
      }
    band.dispatchEvent(new PointerEvent("pointerout", { bubbles: true, pointerType: "mouse" }));
    await new Promise((f) => setTimeout(f, 300));
    return covered && open ? { covered, open } : null;
  }, id);
  const pressAt = async (id) => {
    // the pointer off the river, so nothing under it takes the hover while the spots are found
    await cp.mouse.move(2, 2);
    const s = await spots(id);
    if (!s) return null;
    await cp.mouse.move(...s.open, { steps: 2 });
    await cp.mouse.move(...s.covered, { steps: 4 });
    await cp.mouse.click(...s.covered);
    await cp.waitForTimeout(150);
    return { at: s.covered, hash: new URL(cp.url()).hash };
  };
  const tried = [];
  for (const id of [1, 4, 7, 11, 22, 26, 27, 16]) {
    await cp.evaluate((f) => (location.hash = `#p${f}`), first);
    await cp.waitForTimeout(150);
    const r = await pressAt(id);
    if (r) tried.push({ id, ...r });
  }
  await cp.evaluate((f) => (location.hash = `#p${f}`), first);
  await cp.waitForTimeout(150);
  const own = await pressAt(first);
  // the selected band's strand, pressed where it runs over neither of its bands, is selected
  await cp.evaluate((f) => (location.hash = `#p${f}`), first);
  await cp.waitForTimeout(150);
  const strand = await cp.evaluate((f) => {
    const svg = document.querySelector("#river-area svg.priver"), view = document.getElementById("river-area").getBoundingClientRect();
    for (const conn of svg.querySelectorAll(`.plift .pconn[data-source="${f}"], .plift .pconn[data-target="${f}"]`)) {
      const r = conn.getBoundingClientRect(), ends = [conn.dataset.source, conn.dataset.target];
      for (let x = Math.ceil(Math.max(r.left, view.left)); x < Math.min(r.right, view.right); x += 2)
        for (let y = Math.ceil(Math.max(r.top, view.top)); y < Math.min(r.bottom, view.bottom); y += 2) {
          const top = document.elementFromPoint(x, y);
          if (top?.closest(".pconn") !== conn) continue;
          const body = document.elementsFromPoint(x, y).find((n) => n.closest(".pbody"))?.closest(".pbar")?.dataset.id;
          if (!ends.includes(body)) return { id: Number(conn.dataset.id), at: [x, y] };
        }
    }
    return null;
  }, first);
  // the pointer moving along that strand (its own element throughout) hovers the band where the
  // strand lies on it and the strand where it does not, as a press there would select
  const along = strand && await cp.evaluate(async ([id, off]) => {
    const conn = document.querySelector(`#river-area .plift .pconn[data-id="${id}"]`), path = conn.querySelector("path:last-child"), ends = [conn.dataset.source, conn.dataset.target];
    const r = conn.getBoundingClientRect();
    let on = null;
    for (let x = Math.ceil(r.left); x < r.right && !on; x += 2)
      for (let y = Math.ceil(r.top); y < r.bottom; y += 2) {
        if (document.elementFromPoint(x, y)?.closest(".pconn") !== conn) continue;
        if (ends.includes(document.elementsFromPoint(x, y).find((n) => n.closest(".pbody"))?.closest(".pbar")?.dataset.id)) { on = [x, y]; break; }
      }
    if (!on) return null;
    const svg = document.querySelector("#river-area svg.priver"), frame = () => new Promise((f) => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(f)), 300));
    const move = async ([x, y]) => { path.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, clientX: x, clientY: y, pointerType: "mouse" })); await frame(); return svg.classList.contains("hover-band"); };
    path.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, clientX: off[0], clientY: off[1], pointerType: "mouse" }));
    await frame();
    return { off: svg.classList.contains("hover-band"), on: await move(on), back: await move(off) };
  }, [strand.id, strand.at]);
  check("moving along a selected band's lifted strand hovers the band where the strand lies on it and the strand off it", along !== null && !along.off && along.on && !along.back, along);
  if (strand) {
    await cp.mouse.move(...strand.at, { steps: 3 });
    await cp.mouse.click(...strand.at);
    await cp.waitForTimeout(150);
  }
  check("a selected band's strand pressed off its own bands is selected", strand !== null && new URL(cp.url()).hash === `#r${strand.id}`, { strand, hash: new URL(cp.url()).hash });
  check("with a band selected, a click on another band where its own strands cover it selects that band", tried.length >= 4 && tried.every((t) => t.hash === `#p${t.id}`), tried);
  check("a click on the selected band where its own strands cover it clears it", own !== null && own.hash === "", own);
  await cp.close();
}

// In the river zoomed out to the whole of it (so a selection cannot scroll it) a press or hover on the background within 6 px above or below a band goes to the nearest
// band's marks (above first on a tie); one farther from every band clears the selection; a hover a band's reach
// gave clears when the pointer leaves the river in one move. Points are found in the state they are pressed in
// (band 12 selected, its strands lifted), since a selection can scroll the river
{
  const base = url.replace(/#.*$/, "");
  const gp = await browser.newPage({ viewport: { width: 1500, height: 1000 } });
  await gp.goto(`${base}#p12`, { waitUntil: "load" });
  await gp.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 });
  await zoomOutAll(gp);
  await gp.evaluate(() => document.getElementById("river-area").scrollIntoView({ block: "center" }));
  await gp.waitForTimeout(300);
  const reset = async () => {
    await gp.evaluate(() => (location.hash = "#p12"));
    await gp.waitForTimeout(120);
  };
  // gap points between bands (a band's mark within 40 px above and below), the nearest band within 6 px by the
  // marks on top, and a background point inside the area farther than 9 px from every band
  const spots = () => gp.evaluate(() => {
    const a = document.getElementById("river-area").getBoundingClientRect(), r = document.querySelector("#river-area svg.priver").getBoundingClientRect();
    const band = (x, y) => document.elementFromPoint(x, y)?.closest(".pbar:not(.pworks)")?.dataset.id ?? null;
    const bg = (x, y) => document.elementFromPoint(x, y)?.matches("svg.priver");
    const near = [], far = [];
    const y0 = Math.round(Math.max(a.top, r.top, 80)), y1 = Math.round(Math.min(a.bottom, r.bottom, innerHeight) - 10);
    for (let x = Math.round(Math.max(a.left, r.left) + 320); x < Math.min(a.right, r.right) - 20; x += 23) {
      const col = [], isBg = [];
      for (let y = y0; y <= y1; y++) { col.push(band(x, y)); isBg.push(bg(x, y)); }
      const at = (y) => (y >= y0 && y <= y1 ? col[y - y0] : null);
      let found = false;
      for (let y = y0 + 10; y <= y1 - 10; y++) {
        if (!isBg[y - y0]) continue;
        let want = null;
        for (let d = 1; d <= 6 && want === null; d++) want = at(y - d) ?? at(y + d);
        let any = false;
        for (let d = 1; d <= 9 && !any; d++) any = at(y - d) !== null || at(y + d) !== null;
        if (!any && !far.length) far.push({ x, y });
        let up = false, down = false;
        for (let d = 1; d <= 40; d++) { up ||= at(y - d) !== null; down ||= at(y + d) !== null; }
        // one point a column, spread down the columns in turn so the bands differ
        if (want !== null && up && down && !found && near.length < 12 && (y - y0) % 7 === near.length % 7) { near.push({ x, y, want }); found = true; }
      }
    }
    return { near, far };
  });
  await reset();
  const s = await spots();
  const pressed = [];
  for (const p of s.near) {
    await reset();
    await gp.mouse.move(p.x - 15, p.y, { steps: 2 });
    await gp.mouse.move(p.x, p.y, { steps: 3 });
    await gp.waitForTimeout(REST);
    const hovered = await gp.evaluate(() => document.querySelector("svg.priver").classList.contains("hover-band"));
    await gp.mouse.click(p.x, p.y);
    await gp.waitForTimeout(150);
    pressed.push({ ...p, hovered, hash: new URL(gp.url()).hash });
  }
  check("a press in a gap within 6 px of a band selects the nearest band, and the hover there previews it", pressed.length >= 10 && new Set(pressed.map((p) => p.want)).size >= 4 && pressed.every((p) => p.hash === (p.want === "12" ? "" : `#p${p.want}`) && p.hovered), pressed);
  await reset();
  const f = (await spots()).far[0];
  let farHash = null;
  if (f) {
    await gp.mouse.move(f.x, f.y, { steps: 3 });
    await gp.mouse.click(f.x, f.y);
    await gp.waitForTimeout(150);
    farHash = new URL(gp.url()).hash;
  }
  check("a press on the background farther than 6 px from every band clears the selection", !!f && farHash === "", { f, farHash });
  await reset();
  const g = (await spots()).near[0];
  await gp.mouse.move(g.x, g.y, { steps: 3 });
  await gp.waitForTimeout(150);
  const before = await gp.evaluate(() => document.querySelector("svg.priver").classList.contains("hover-band"));
  await gp.mouse.move(g.x, 5);
  await gp.waitForTimeout(400);
  const after = await gp.evaluate(() => document.querySelector("svg.priver").classList.contains("hover-band"));
  check("a hover a gap gave clears when the pointer leaves the river in one move", before && !after, { g, before, after });
  await gp.close();
}

// The page embeds its paradigms and relationships alone and fetches the works, people and Wikipedia
// titles once the river is drawn: held back 1.5 s, a band selected by the link shows its people as
// names and no work labels until they arrive, then its people as buttons and its labels; a link
// naming a person waits for them and selects the person
{
  const base = url.replace(/#.*$/, "");
  const lp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  const order = [];
  lp.on("request", (r) => { if (/timeline\/\w+\.svg|details\.json/.test(r.url())) order.push(r.url().replace(/.*\//, "")); });
  await lp.route(/\/data\/details\.json$/, async (route) => { await new Promise((r) => setTimeout(r, 1500)); await route.continue(); });
  await lp.goto(`${base}#p1`, { waitUntil: "load" });
  const embedded = await lp.evaluate(() => { const d = JSON.parse(document.getElementById("viz-data").textContent); return { works: d.works.length, people: d.people.length, titles: Object.keys(d.wikipedia).length, paradigms: d.paradigms.length }; });
  await lp.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 });
  const state = () => lp.evaluate(() => ({ labels: [...document.querySelectorAll('#river-area .pworks[data-id="1"] .pwork-label')].filter((t) => getComputedStyle(t).display !== "none").length, buttons: document.querySelectorAll('#panel button[data-select^="q-"]').length, names: document.querySelector("#panel .panel-list")?.textContent.length ?? 0 }));
  const before = await state();
  await lp.waitForFunction(() => document.querySelectorAll('#panel button[data-select^="q-"]').length > 0, null, { timeout: 15000 }).catch(() => {});
  const after = await state();
  check("the page embeds no works, people or titles, fetches them after the river and takes them in on arrival",
    embedded.works === 0 && embedded.people === 0 && embedded.titles === 0 && embedded.paradigms > 0 && order.indexOf("details.json") > order.findIndex((u) => u.endsWith(".svg")) && order.findIndex((u) => u.endsWith(".svg")) >= 0
      && before.buttons === 0 && before.names > 0 && before.labels === 0 && after.buttons > 0 && after.labels > 0,
    { embedded, order, before, after });
  await lp.close();
  const qp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await qp.goto(base, { waitUntil: "load" });
  const slug = await qp.evaluate(async (b) => (await (await fetch(`${b}data/details.json`)).json()).people.find((p) => p.affiliations.length > 2).slug, base);
  await qp.goto(`${base}#network/q-${slug}`, { waitUntil: "load" });
  await qp.waitForFunction(() => document.querySelector("#space")?.getAttribute("data-ready") === "true", null, { timeout: 40000 }).catch(() => {});
  const heading = await qp.textContent("#panel h2").catch(() => null);
  check("a link naming a person waits for the people and selects the person", hash(qp) === `#network/q-${slug}` && !!heading, { hash: hash(qp), heading });
  await qp.close();
}

// The river's heights under Show: both stacked in the pinned order at every year, packed at the least
// gap, in the outline of the bands' measured total: “Readable” (`total`, the default), the bands
// sharing it as their eased heights do, or “True to scale” (`scale`), each band in proportion to its
// uptake on one scale, a band after its programme's end thinning as its uptake does. Each is fetched
// as its own SVG in either reading, its legend and labels the page's one source for them (lens.ts),
// kept across a reload with the head script preloading it, shown only in the river's Show, keeping
// the selection, the zoom and the scroll, both choices rolled back to the drawing when one cannot be
// fetched, an older stored value read as the default, and drawn within 1.5 s of its arrival at a 4x
// CPU throttle
{
  const base = url.replace(/#.*$/, "");
  const imp = await (await fetch(new URL("data/importance.json", base))).json();
  const I = (id, t) => imp.programmes[String(id)]?.I[t - imp.years[0]] ?? 0;
  const progs = data.paradigms.filter((p) => p.kind === "programme" && imp.programmes[String(p.id)]);
  // the legend and labels as lens.ts writes them, the page's one place for their words
  const lensSource = readFileSync(new URL("../src/lib/river/lens.ts", import.meta.url), "utf8");
  const legendWant = lensSource.match(/HEIGHTS_LEGEND = "([^"]+)"/)?.[1];
  const labelsWant = Object.fromEntries([...(lensSource.match(/HEIGHTS_LABELS[^{]*\{([^}]*)\}/)?.[1] ?? "").matchAll(/(\w+): "([^"]+)"/g)].map((m) => [m[1], m[2]]));
  // each band at a year: its centre (on its names' path), its vertical extent and its thickness
  // across its centreline, from its outline's fill, in the SVG's units
  const measure = (pg, ids, t) => pg.evaluate(([ids, t]) => {
    const svg = document.querySelector("#river-area svg.priver");
    const [y0, y1] = svg.dataset.years.split(" ").map(Number), [ml, mr] = svg.dataset.margins.split(" ").map(Number), W = svg.viewBox.baseVal.width;
    const x = ml + ((t - y0) * (W - ml - mr)) / (y1 - y0);
    const out = {};
    for (const id of ids) {
      const mid = svg.querySelector(`#river-mid-${id}`), ob = svg.querySelector(`#river-ob-${id}`);
      if (!mid || !ob) continue;
      const L = mid.getTotalLength();
      if (mid.getPointAtLength(0).x > x || mid.getPointAtLength(L).x < x) continue;
      let lo = 0, hi = L;
      for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (mid.getPointAtLength(m).x < x) lo = m; else hi = m; }
      const p = mid.getPointAtLength(lo), a = mid.getPointAtLength(Math.max(0, lo - 1)), b = mid.getPointAtLength(Math.min(L, lo + 1));
      const at = (dx, dy) => ob.isPointInFill(new DOMPoint(p.x + dx, p.y + dy));
      if (!at(0, 0)) continue;
      const reach = (dx, dy) => { let u = 0, v = 400; for (let i = 0; i < 40; i++) { const m = (u + v) / 2; if (at(dx * m, dy * m)) u = m; else v = m; } return u; };
      const n = Math.hypot(b.x - a.x, b.y - a.y), nx = -(b.y - a.y) / n, ny = (b.x - a.x) / n;
      out[id] = { c: p.y, top: p.y - reach(0, -1), bot: p.y + reach(0, 1), across: reach(nx, ny) + reach(-nx, -ny) };
    }
    return out;
  }, [ids, t]);
  const ids = progs.map((p) => p.id);
  const hp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  hp.on("pageerror", (e) => errors.push(String(e)));
  const fetched = [];
  hp.on("request", (r) => { if (/\/timeline\/[\w-]+\.svg$/.test(r.url())) fetched.push(new URL(r.url()).pathname); });
  // the year the stacks are read at, and the programmes settled there, clear of their starts and ends
  const T = 2010;
  const settled = progs.filter((p) => p.startYear <= T - 20 && (p.ongoing || p.endYear >= T + 2)).sort((a, b) => I(b.id, T) - I(a.id, T));
  const sel = settled[0];
  await hp.goto(`${base}#river/p${sel.id}`, { waitUntil: "load" });
  await hp.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 }).catch(() => {});
  await openDisplay(hp);
  const offered = await hp.evaluate(() => { const f = document.querySelector('input[name="riverHeights"]').closest("fieldset"); return { legend: f.querySelector("legend")?.textContent.trim(), labels: Object.fromEntries([...f.querySelectorAll('input[name="riverHeights"]')].map((i) => [i.value, i.closest("label")?.textContent.trim()])), checked: f.querySelector("input:checked")?.value }; });
  check("the heights are offered in the words lens.ts gives them, Readable first and chosen", !!legendWant && Object.keys(labelsWant).length === 2 && offered.legend === legendWant && JSON.stringify(offered.labels) === JSON.stringify(labelsWant) && Object.keys(offered.labels)[0] === "total" && offered.checked === "total", { offered, legendWant, labelsWant });
  const drawnTotal = await hp.evaluate(() => ({ heights: document.querySelector("#river-area svg.priver")?.dataset.heights, stored: localStorage.getItem("river-heights") }));
  check("Readable is the default, drawn from its shape and shade", fetched.at(-1) === "/timeline/shade.svg" && drawnTotal.heights === "total" && drawnTotal.stored === null, { fetched, ...drawnTotal });
  const where = () => hp.evaluate(() => { const a = document.getElementById("river-area"), s = a.querySelector("svg.priver"); return { left: a.scrollLeft, top: a.scrollTop, width: s?.style.width }; });
  const before = await where(), selHash = hash(hp);
  // a stack at T: the bands in their order, none closer than the least gap (4 px), most at it (the
  // median within 1 px), none farther than the gap and the most room the stack adds (12 px)
  const stackAt = async () => {
    const m = await measure(hp, ids, T), order = Object.keys(m).map(Number).sort((a, b) => m[a].c - m[b].c);
    const gaps = order.slice(1).map((id, i) => m[id].top - m[order[i]].bot);
    const sorted = [...gaps].sort((a, b) => a - b);
    return { m, order, minGap: sorted[0], medianGap: sorted[sorted.length >> 1], maxGap: sorted.at(-1) };
  };
  const edgeOf = (st) => ({ top: Math.min(...Object.values(st.m).map((b) => b.top)), bot: Math.max(...Object.values(st.m).map((b) => b.bot)) });
  const total = await stackAt(), totalEdge = edgeOf(total);
  check("Readable packs the bands at the least gap", total.order.length >= 30 && total.minGap >= 3.5 && total.medianGap <= 5 && total.maxGap <= 16.5, { year: T, bands: total.order.length, minGap: +total.minGap.toFixed(2), medianGap: +total.medianGap.toFixed(2), maxGap: +total.maxGap.toFixed(2) });
  await hp.check('input[name="riverHeights"][value="scale"]');
  await hp.waitForSelector('#river-area[data-heights="scale"][data-ready="true"]', { timeout: 20000 }).catch(() => {});
  check("True to scale fetches its shape and shade", fetched.at(-1) === "/timeline/shade-scale.svg", fetched.slice(-2));
  const after = await where();
  const kept = await hp.evaluate(() => ({ heading: document.querySelector("#panel h2")?.textContent, faded: [...document.querySelectorAll("#river-area .pbar[data-id]")].some((e) => parseFloat(getComputedStyle(e).getPropertyValue("--o")) < 1) }));
  check("switching the heights keeps the selection, the zoom and the scroll", selHash === `#p${sel.id}` && hash(hp) === selHash && kept.heading === sel.name && kept.faded && JSON.stringify(after) === JSON.stringify(before), { hash: hash(hp), ...kept, before, after });
  const scale = await stackAt(), scaleEdge = edgeOf(scale);
  // to scale, two settled bands' thicknesses stand as their uptakes do (within 3 %), in Readable's order
  const [a, b] = settled.filter((p) => scale.m[p.id]).slice(0, 2), thick = (p) => scale.m[p.id].bot - scale.m[p.id].top;
  const r = thick(a) / thick(b), u = I(a.id, T) / I(b.id, T);
  const sameOrder = JSON.stringify(scale.order.filter((id) => total.order.includes(id))) === JSON.stringify(total.order.filter((id) => scale.order.includes(id)));
  check("True to scale keeps Readable's order, packed at the least gap, each band as thick as its uptake on one scale (within 3 %)", scale.order.length >= 30 && sameOrder && scale.minGap >= 3.5 && scale.medianGap <= 5 && scale.maxGap <= 16.5 && Math.abs(r / u - 1) <= 0.03, { year: T, sameOrder, minGap: +scale.minGap.toFixed(2), medianGap: +scale.medianGap.toFixed(2), maxGap: +scale.maxGap.toFixed(2), bands: [a.name, b.name], thickness: +r.toFixed(3), uptake: +u.toFixed(3) });
  check("Readable draws its bands in the outline True to scale draws (within 1.5 px)", Math.abs(totalEdge.top - scaleEdge.top) <= 1.5 && Math.abs(totalEdge.bot - scaleEdge.bot) <= 1.5, { year: T, totalEdge, scaleEdge });
  // to scale, the afterlife: a programme ended around 2000, thick above the floor 15 years on, as much
  // thinner than at its end as its uptake is
  const ended = progs.filter((p) => !p.ongoing && p.endYear <= 2005 && p.endYear >= 1990).sort((a, b) => I(b.id, b.endYear) - I(a.id, a.endYear))[0];
  const later = ended.endYear + 15;
  const atEnd = (await measure(hp, [ended.id], ended.endYear))[ended.id], atLater = (await measure(hp, [ended.id], later))[ended.id];
  const ratio = atLater && atEnd ? (atLater.bot - atLater.top) / (atEnd.bot - atEnd.top) : null, want = I(ended.id, later) / I(ended.id, ended.endYear);
  check("True to scale, a band after its programme's end is as much thinner than at the end as its uptake is (within 5 %)", ratio !== null && Math.abs(ratio / want - 1) <= 0.05, { programme: ended.name, end: ended.endYear, later, ratio: ratio && +ratio.toFixed(3), uptake: +want.toFixed(3) });
  await hp.check('input[name="riverLens"][value="halo"]');
  await hp.waitForSelector('#river-area[data-lens="halo"][data-heights="scale"][data-ready="true"]', { timeout: 20000 }).catch(() => {});
  check("core and halo draws True to scale too", fetched.at(-1) === "/timeline/halo-scale.svg", fetched.slice(-2));
  await hp.check('input[name="riverLens"][value="shade"]');
  await hp.waitForSelector('#river-area[data-lens="shade"][data-ready="true"]', { timeout: 20000 }).catch(() => {});
  await hp.reload({ waitUntil: "load" });
  await hp.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 }).catch(() => {});
  const reloaded = await hp.evaluate(() => ({ heights: document.getElementById("river-area").dataset.heights, radio: document.querySelector('input[name="riverHeights"]:checked')?.value, preload: [...document.querySelectorAll('link[rel="preload"]')].map((l) => new URL(l.href).pathname).find((h) => h.startsWith("/timeline/")) }));
  check("the heights survive a reload, the head script preloading their SVG", reloaded.heights === "scale" && reloaded.radio === "scale" && reloaded.preload === "/timeline/shade-scale.svg", reloaded);
  await hp.click("#tab-lifecycles");
  const shown = await hp.evaluate(() => getComputedStyle(document.querySelector('input[name="riverHeights"]').closest("fieldset")).display);
  check("the heights are offered only in the river's Show", shown === "none", shown);
  await hp.click("#tab-river");
  await openDisplay(hp);
  await hp.check('input[name="riverHeights"][value="total"]');
  await hp.waitForSelector('#river-area[data-heights="total"][data-ready="true"]', { timeout: 20000 }).catch(() => {});
  check("Readable restores the default heights", (await hp.evaluate(() => [document.querySelector("#river-area svg.priver").dataset.heights, localStorage.getItem("river-heights")])).join() === "total,total" && fetched.at(-1) === "/timeline/shade.svg");
  // heights that cannot be fetched leave the drawn river and its radio, and a reading chosen after
  // draws in the heights drawn, not in the ones that failed
  await hp.route(/\/timeline\/shade-scale\.svg$/, (route) => route.fulfill({ status: 404, body: "gone" }));
  // (a click: the radio goes back as soon as the fetch fails, which `check` would take for a miss)
  await hp.click('input[name="riverHeights"][value="scale"]');
  await hp.waitForFunction(() => document.querySelector('input[name="riverHeights"]:checked')?.value === "total" && document.getElementById("river-area").dataset.ready === "true", null, { timeout: 20000 }).catch(() => {});
  await hp.unroute(/\/timeline\/shade-scale\.svg$/);
  await hp.check('input[name="riverLens"][value="halo"]');
  await hp.waitForSelector('#river-area[data-lens="halo"][data-ready="true"]', { timeout: 20000 }).catch(() => {});
  const afterFail = await hp.evaluate(() => ({ heights: document.getElementById("river-area").dataset.heights, drawn: document.querySelector("#river-area svg.priver").dataset.heights, radio: document.querySelector('input[name="riverHeights"]:checked')?.value, stored: localStorage.getItem("river-heights") }));
  check("after heights that failed, a reading chosen draws in the heights drawn", fetched.at(-1) === "/timeline/halo.svg" && afterFail.heights === "total" && afterFail.drawn === "total" && afterFail.radio === "total" && afterFail.stored === "total", { fetched: fetched.slice(-3), ...afterFail });
  await hp.check('input[name="riverLens"][value="shade"]');
  await hp.waitForSelector('#river-area[data-lens="shade"][data-ready="true"]', { timeout: 20000 }).catch(() => {});
  // True to scale asked for, then the other reading before it arrives, which fails: the river stays
  // as drawn and both groups of radios say so
  await hp.route(/\/timeline\/shade-scale\.svg$/, async (route) => { await new Promise((r) => setTimeout(r, 1500)); await route.fulfill({ status: 404, body: "slow" }); });
  await hp.route(/\/timeline\/halo-scale\.svg$/, (route) => route.fulfill({ status: 404, body: "gone" }));
  await hp.click('input[name="riverHeights"][value="scale"]');
  await hp.click('input[name="riverLens"][value="halo"]');
  await hp.waitForTimeout(2500);
  await hp.unroute(/\/timeline\/shade-scale\.svg$/);
  await hp.unroute(/\/timeline\/halo-scale\.svg$/);
  const both = await hp.evaluate(() => ({ lens: document.getElementById("river-area").dataset.lens, heights: document.getElementById("river-area").dataset.heights, lensRadio: document.querySelector('input[name="riverLens"]:checked')?.value, heightsRadio: document.querySelector('input[name="riverHeights"]:checked')?.value }));
  check("True to scale, then the other reading before it arrives, failing: both choices read the river drawn", both.lens === "shade" && both.heights === "total" && both.lensRadio === "shade" && both.heightsRadio === "total", both);
  await hp.close();
  // an older page's stored heights (`curve`, `fill`) read as Readable, and are stored so
  for (const oldValue of ["curve", "fill"]) {
    const ctx = await browser.newContext({ viewport: { width: 1500, height: 1100 } });
    const op = await ctx.newPage();
    await op.addInitScript((v) => { if (!sessionStorage.getItem("seeded")) { localStorage.setItem("river-heights", v); sessionStorage.setItem("seeded", "1"); } }, oldValue);
    const asked = [];
    op.on("request", (r) => { if (/\/timeline\/[\w-]+\.svg$/.test(r.url())) asked.push(new URL(r.url()).pathname); });
    await op.goto(`${base}#river`, { waitUntil: "load" });
    await op.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 }).catch(() => {});
    const old = await op.evaluate(() => ({ heights: document.getElementById("river-area").dataset.heights, radio: document.querySelector('input[name="riverHeights"]:checked')?.value, stored: localStorage.getItem("river-heights"), preload: [...document.querySelectorAll('link[rel="preload"]')].map((l) => new URL(l.href).pathname).find((h) => h.startsWith("/timeline/")) }));
    check(`an older stored \`${oldValue}\` draws Readable, preloaded, and is stored as it`, old.heights === "total" && old.radio === "total" && old.stored === "total" && old.preload === "/timeline/shade.svg" && asked.every((a) => a === "/timeline/shade.svg"), { ...old, asked });
    await ctx.close();
  }
  // the cost of the files the river's cost below does not measure (it measures the default shade)
  for (const [lens, heights] of [["halo", "total"], ["shade", "scale"], ["halo", "scale"]]) {
    const file = heights === "total" ? lens : `${lens}-${heights}`;
    const times = [];
    for (let i = 0; i < 3; i++) {
      const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
      const tp = await ctx.newPage();
      await tp.addInitScript(([lens, heights]) => {
        localStorage.setItem("river-heights", heights);
        localStorage.setItem("river-lens", lens);
        new MutationObserver((_, obs) => {
          if (document.getElementById("river-area")?.dataset.ready !== "true") return;
          obs.disconnect();
          requestAnimationFrame(() => requestAnimationFrame(() => { window.__riverDrawn = performance.now(); }));
        }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-ready"] });
      }, [lens, heights]);
      const cdp = await ctx.newCDPSession(tp);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await tp.goto(base, { waitUntil: "load" });
      await tp.waitForFunction(() => window.__riverDrawn !== undefined, null, { timeout: 40000 }).catch(() => {});
      times.push(await tp.evaluate((file) => {
        const svg = performance.getEntriesByType("resource").find((e) => e.name.endsWith(`/timeline/${file}.svg`));
        return svg && window.__riverDrawn !== undefined ? Math.round(window.__riverDrawn - svg.responseEnd) : null;
      }, file));
      await ctx.close();
    }
    const median = times.includes(null) ? null : [...times].sort((a, b) => a - b)[1];
    check(`${file} is drawn within 1.5 s of its arrival at a 4x CPU throttle (median of three)`, median !== null && median <= 1500, times);
  }
}

// The river's cost: from the reading's arrival to its first frame drawn, at 1366 × 768 with the CPU
// slowed four times, the median of three fresh pages, within 1.5 s (the budget its size answers to).
// On a bare URL the head script preloads the SVG, so this includes loading the river's chunk too
{
  const base = url.replace(/#.*$/, "");
  const times = [];
  for (let i = 0; i < 3; i++) {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const tp = await ctx.newPage();
    await tp.addInitScript(() => {
      new MutationObserver((_, obs) => {
        if (document.getElementById("river-area")?.dataset.ready !== "true") return;
        obs.disconnect();
        requestAnimationFrame(() => requestAnimationFrame(() => { window.__riverDrawn = performance.now(); }));
      }).observe(document, { subtree: true, attributes: true, attributeFilter: ["data-ready"] });
    });
    const cdp = await ctx.newCDPSession(tp);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await tp.goto(base, { waitUntil: "load" });
    await tp.waitForFunction(() => window.__riverDrawn !== undefined, null, { timeout: 40000 }).catch(() => {});
    times.push(await tp.evaluate(() => {
      const svg = performance.getEntriesByType("resource").find((e) => /\/timeline\/\w+\.svg$/.test(e.name));
      return svg && window.__riverDrawn !== undefined ? Math.round(window.__riverDrawn - svg.responseEnd) : null;
    }));
    await ctx.close();
  }
  const median = times.includes(null) ? null : [...times].sort((a, b) => a - b)[1];
  check("the river is drawn within 1.5 s of its arrival at a 4x CPU throttle (median of three)", median !== null && median <= 1500, times);
}

// The river, further: lit strands drawn over the bands, pinch and ctrl+wheel zoom, room above
// the river at Fit, the year axis in the sticky header, a refit on resize, a band selected by one
// tap and by one click, a failed reading switch, and the browser note on the method page
{
  const base = url.replace(/#.*$/, "");
  const riverReady = (pg) => pg.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 }).then(() => true, () => false);
  const sot = data.paradigms.find((p) => p.name === "Dissipative Structures & Synergetics").id;
  const toCs = data.relationships.find((r) => r.sourceId === sot && data.paradigms.find((p) => p.id === r.targetId).name === "Complexity Science").id;
  const rp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  rp.on("pageerror", (e) => errors.push(String(e)));
  await rp.goto(`${base}#river/p${sot}`, { waitUntil: "load" });
  await riverReady(rp);
  const lifted = () => rp.evaluate((id) => document.querySelectorAll(`#river-area .plift .pconn[data-id="${id}"]`).length, toCs);
  check("a selected band's strands are drawn over the bands", (await lifted()) > 0, await lifted());
  // the river's ids are its own: a gradient or mask it refers to is never another view's element
  const clash = await rp.evaluate(() => {
    const own = new Set([...document.querySelectorAll("#river-area [id]")].map((e) => e.id));
    return [...document.querySelectorAll("[id]")].filter((e) => !e.closest("#river-area") && own.has(e.id)).map((e) => e.id);
  });
  check("no id in the river is shared with the rest of the page", clash.length === 0, clash.slice(0, 10));
  // a strand the selection fades leaves a lit band at the band's opacity and fades from there
  await rp.evaluate(() => (location.hash = "#river/p27"));
  await rp.waitForTimeout(600);
  const fades = await rp.evaluate(() => {
    const svg = document.querySelector("#river-area svg.priver"), op = (e) => (e ? Number(getComputedStyle(e).opacity) : NaN);
    const band = (id) => op(svg.querySelector(`.pbar[data-id="${id}"][tabindex]`));
    // a strand's opacity at its source and target ends: its group's, times its fade's end stops
    const stop = (id, which) => { const e = svg.querySelector(`#river-fg-${id} stop:${which}-child`); return e ? Number(getComputedStyle(e).stopOpacity) : 1; };
    const out = [];
    for (const g of new Set([...svg.querySelectorAll(".pconn:not(.is-lit):not(.pweak)")].map((e) => e.dataset.id))) {
      const el = svg.querySelector(`.pconn[data-id="${g}"]:not([mask])`), grp = op(el);
      for (const [end, which] of [[el.dataset.source, "first"], [el.dataset.target, "last"]]) {
        const b = band(end);
        if (b > 0.4) out.push({ id: g, end, band: b, strand: +(grp * stop(g, which)).toFixed(2) });
      }
    }
    return { n: out.length, dropped: out.filter((o) => Math.abs(o.strand - o.band) > 0.02).slice(0, 5) };
  });
  check("a faded strand leaves a lit band at the band's opacity, no brighter and no fainter", fades.n > 0 && fades.dropped.length === 0, fades);
  // a selection's strands and weak lines ease into the bands they join: at each end no stronger than
  // the band, a weak line, which meets its bands at their borders, at the band's opacity there; lit, a
  // strand keeps the colours it has at rest, which its bands have where it joins them (More-than-Human
  // Anthropology: one strand and six weak lines, into faded neighbours)
  await rp.evaluate(() => (location.hash = "#river/p46"));
  await rp.waitForTimeout(600);
  const joins = await rp.evaluate(() => {
    const svg = document.querySelector("#river-area svg.priver"), op = (e) => (e ? Number(getComputedStyle(e).opacity) : NaN);
    const band = (id) => op(svg.querySelector(`.pbar[data-id="${id}"][tabindex]`));
    const out = [], filters = new Set(), centreFilters = new Set();
    for (const id of new Set([...svg.querySelectorAll(".pconn.is-lit")].map((e) => e.dataset.id))) {
      const el = svg.querySelector(`.pconn[data-id="${id}"]:not([mask])`), grp = op(el), weak = el.classList.contains("pweak");
      (el.classList.contains("is-centre") ? centreFilters : filters).add(getComputedStyle(el).filter);
      // the fade's stops, outermost first; none (an unfaded line) reads as the group's opacity
      const stops = [...svg.querySelectorAll(`#river-fg-${id} stop`)].map((s) => Number(getComputedStyle(s).stopOpacity));
      const at = (k) => +(grp * (stops.length ? stops.at(k) : 1)).toFixed(2);
      // an end fainter than the group needs the fade mask drawn; a weak line's fade begins and ends
      // where its path does (the gradient's x at its first and last stop, against the path's ends)
      const masked = getComputedStyle(el.querySelector("g[mask]")).mask !== "none";
      const fg = svg.querySelector(`#river-fg-${id}`), gx = (st) => Number(fg.getAttribute("x1")) + Number(st.getAttribute("offset")) * (Number(fg.getAttribute("x2")) - Number(fg.getAttribute("x1")));
      const path = el.querySelector("path:last-of-type"), len = path.getTotalLength(), ends = [path.getPointAtLength(0).x, path.getPointAtLength(len).x];
      const sts = [...fg.querySelectorAll("stop")];
      for (const [end, k] of [[el.dataset.source, 0], [el.dataset.target, -1]]) {
        const o = { id, weak, band: band(end), end: at(k), unmasked: at(k) < grp - 0.02 && !masked };
        if (weak) o.offset = +Math.abs(gx(sts.at(k)) - ends[k === 0 ? 0 : 1]).toFixed(1);
        out.push(o);
      }
    }
    return { strands: out.filter((o) => !o.weak).length / 2, weak: out.filter((o) => o.weak).length / 2, filters: [...filters], centreFilters: [...centreFilters], bandFilter: getComputedStyle(svg.querySelector('.pbar[data-id="46"][tabindex] > .pbody')).filter, harsh: out.filter((o) => o.end > o.band + 0.02 || o.unmasked || (o.weak && (o.end < o.band - 0.02 || o.offset > 1))).slice(0, 5) };
  });
  check("a selection's strands and weak lines ease into the bands they join", joins.strands > 0 && joins.weak > 0 && joins.harsh.length === 0, joins);
  check("a lit strand keeps its colours at rest (no filter), but the selected band's own lifted strands take its richer colour", joins.filters.every((f) => f === "none") && joins.centreFilters.length === 1 && joins.centreFilters[0] === joins.bandFilter && joins.bandFilter !== "none", { filters: joins.filters, centreFilters: joins.centreFilters, bandFilter: joins.bandFilter });
  await rp.evaluate((id) => (location.hash = `#river/p${id}`), sot);
  await rp.waitForTimeout(200);
  // the marks of works older than a programme fade with the bands they belong to
  const marks = await rp.evaluate(() => {
    const seen = (e) => { let o = 1; for (; e && e.tagName !== "svg"; e = e.parentElement) o *= Number(getComputedStyle(e).opacity); return o; };
    const pairs = [...document.querySelectorAll("#river-area .pancestor")].map((c) => {
      const id = c.closest("[data-id]")?.dataset.id, band = document.querySelector(`#river-area .pbar[data-id="${id}"][tabindex]`);
      return [seen(c), band ? seen(band) : -1];
    });
    return { n: pairs.length, faded: pairs.filter(([m]) => m < 0.5).length, off: pairs.filter(([m, b]) => Math.abs(m - b) > 0.05).length };
  });
  check("a selection fades each mark of an older work with its programme", marks.n > 0 && marks.faded > 0 && marks.off === 0, marks);
  // an influence drawn as no strand shows as a dashed line while its network is selected, and
  // goes again on deselect
  const weakTarget = await rp.evaluate(() => document.querySelector("#river-area .pweak")?.dataset.target ?? null);
  check("the river has weak influences to draw on selection", weakTarget !== null);
  if (weakTarget) {
    const shown = () => rp.evaluate(() => [...document.querySelectorAll("#river-area .pweak")].filter((g) => getComputedStyle(g).display !== "none").length);
    await rp.evaluate((id) => (location.hash = `#river/p${id}`), weakTarget);
    await rp.waitForTimeout(200);
    const on = await shown();
    await rp.keyboard.press("Escape");
    await rp.waitForTimeout(200);
    const off = await shown();
    check("a selection shows its weak influences, and a deselect hides them", on > 0 && off === 0, { on, off });
    // shown, they stay where they are drawn, beneath the bands, and blend with them like a strand at rest
    await rp.evaluate((id) => (location.hash = `#river/p${id}`), weakTarget);
    await rp.waitForTimeout(200);
    const liftedWeak = await rp.evaluate(() => document.querySelectorAll("#river-area .plift .pweak").length);
    check("a lit weak influence stays beneath the bands", liftedWeak === 0, liftedWeak);
    await rp.keyboard.press("Escape");
    await rp.waitForTimeout(100);
    await rp.evaluate((id) => (location.hash = `#river/p${id}`), sot);
    await rp.waitForTimeout(200);
  }
  // works and events: a mark for every work on a programme, its band's labels on selection, a
  // citation and a lit mark on hover, and none with the switch off
  const progs = new Set(data.paradigms.filter((p) => p.kind === "programme").map((p) => p.id));
  const onRiver = data.works.filter((w) => progs.has(w.anchorId));
  const riverWorks = await rp.evaluate(() => [...document.querySelectorAll("#river-area .pwork")].filter((g) => getComputedStyle(g).display !== "none").length);
  check("the river draws a mark for every work on a programme", riverWorks === onRiver.length, { drawn: riverWorks, want: onRiver.length });
  // (one whose label the selection shows: a few show on hover alone)
  const ownWork = await rp.evaluate((ids) => ids.find((id) => !document.querySelector(`#river-area .pwork[data-id="${id}"]`).dataset.l.split(" ").includes("d")), onRiver.filter((w) => w.anchorId === sot).map((w) => w.id)).then((id) => onRiver.find((w) => w.id === id));
  if (ownWork) {
    const shown = await rp.evaluate((id) => getComputedStyle(document.querySelector(`#river-area .pwork[data-id="${id}"] .pwork-label`)).display !== "none", ownWork.id);
    check("a selected band shows its works' labels", shown);
  }
  // each band's selection shows its work labels clear of every band's name, of every work's mark
  // and of each other, in both readings, and so does each influence's and each person's that
  // focuses two bands with works; a label written only when first shown
  const withWorks = new Set(onRiver.map((w) => w.anchorId));
  const tokens = [
    ...[...withWorks].map((id) => `p${id}`),
    ...data.relationships.filter((r) => withWorks.has(r.sourceId) && withWorks.has(r.targetId)).map((r) => `r${r.id}`),
    ...data.people.filter((q) => q.affiliations.filter((a) => withWorks.has(a.paradigmId)).length > 1).map((q) => `q-${q.slug}`),
  ];
  const labelClashes = (pg) => pg.evaluate(async (ids) => {
    const svg = document.querySelector("#river-area svg.priver"), out = [];
    const unwritten = svg.querySelectorAll(".pwork-label").length === 0;
    const meet = (a, b) => a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
    const chars = [...svg.querySelectorAll(".plabel")].filter((t) => getComputedStyle(t).display !== "none").flatMap((t) => [...Array(t.getNumberOfChars()).keys()].map((i) => ({ box: t.getExtentOfChar(i), name: t.textContent })));
    const marks = [...svg.querySelectorAll(".pwork-mark")].map((m) => ({ box: m.getBBox(), work: m.closest(".pwork").dataset.id }));
    let shownAll = 0;
    for (const id of ids) {
      location.hash = `#river/${id}`;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const shown = [...svg.querySelectorAll(".pwork-label")].filter((t) => getComputedStyle(t).display !== "none");
      shownAll += shown.length;
      // a label's box from its characters' extents (getBBox runs past the last glyph's advance)
      const extent = (t) => { const a = t.getExtentOfChar(0), z = t.getExtentOfChar(t.getNumberOfChars() - 1); return { x: a.x, y: a.y, width: z.x + z.width - a.x, height: a.height }; };
      const boxes = shown.map((t) => ({ box: extent(t), work: t.closest(".pwork").dataset.id, text: t.textContent }));
      for (const [i, b] of boxes.entries()) {
        const inner = { x: b.box.x + 0.5, y: b.box.y + 1, width: b.box.width - 1, height: b.box.height - 2 };
        const name = chars.find((c) => meet(inner, c.box))?.name;
        const mark = marks.find((m) => m.work !== b.work && meet(inner, m.box))?.work;
        const label = boxes.find((o, j) => j > i && meet(inner, o.box))?.text;
        if (name || mark || label) out.push(`${id} ${b.text}: ${name ? `name ${name}` : mark ? `mark ${mark}` : `label ${label}`}`);
      }
    }
    return { unwritten, shown: shownAll, clashes: out };
  }, tokens);
  for (const lens of ["shade", "halo"]) {
    const lp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await lp.addInitScript((l) => localStorage.setItem("river-lens", l), lens);
    await lp.goto(base, { waitUntil: "load" });
    await riverReady(lp);
    const seen = await labelClashes(lp);
    check(`${lens}: no work label is written before it is shown, and a band's, an influence's or a person's selection's clear every band name, mark and other label`, seen.unwritten && seen.shown > onRiver.length * 0.9 && seen.clashes.length === 0, seen.clashes.length ? seen.clashes.slice(0, 8) : { shown: seen.shown, selections: tokens.length });
    await lp.close();
  }
  const probe = onRiver.find((w) => w.anchorId !== sot) ?? onRiver[0];
  await rp.evaluate((id) => document.querySelector(`#river-area .pwork[data-id="${id}"] .pwork-mark`).scrollIntoView({ block: "center", inline: "center" }), probe.id);
  const pb = await rp.locator(`#river-area .pwork[data-id="${probe.id}"] .pwork-mark`).first().boundingBox();
  await rp.mouse.move(pb.x + pb.width / 2, pb.y + pb.height / 2);
  await rp.waitForTimeout(150);
  const hotWork = await rp.evaluate((id) => ({ hot: document.querySelector(`#river-area .pwork[data-id="${id}"]`).classList.contains("is-hot"), tip: [...document.querySelectorAll(".work-tip")].find((t) => !t.hidden)?.textContent ?? null }), probe.id);
  check("hovering a work on the river lights it and shows its citation", hotWork.hot && hotWork.tip !== null && hotWork.tip.includes(probe.title), { work: probe.title, ...hotWork });
  await rp.mouse.move(5, 5);
  await openDisplay(rp);
  await rp.uncheck("#optWorks");
  const hiddenWorks = await rp.evaluate(() => [...document.querySelectorAll("#river-area .pwork")].filter((g) => getComputedStyle(g).display !== "none").length);
  check("the works switch hides the river's works", hiddenWorks === 0, hiddenWorks);
  await rp.check("#optWorks");
  await rp.keyboard.press("Escape");
  await rp.evaluate((id) => (location.hash = `#river/p${id}`), sot);
  await rp.waitForTimeout(200);
  // (the pointer off the river, where the closed flyout left it over a band, whose hover lifts its own)
  await rp.mouse.move(5, 5);
  await rp.keyboard.press("Escape");
  // (the hover leaves a band 100 ms after the pointer, so a sweep does not fall back between bands)
  await rp.waitForTimeout(150);
  check("clearing the selection puts its strands back beneath the bands", (await lifted()) === 0 && (await rp.evaluate(() => document.querySelectorAll("#river-area .plift > *").length)) === 0);

  // ctrl+wheel (a trackpad pinch) over the river zooms it about the pointer
  const width = () => rp.evaluate(() => document.querySelector("#river-area svg.priver").getBoundingClientRect().width);
  await rp.evaluate(() => document.getElementById("river-area").scrollIntoView({ block: "end" }));
  const box = await rp.locator("#river-area").boundingBox();
  const w0 = await width();
  await rp.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await rp.keyboard.down("Control");
  await rp.mouse.wheel(0, 300);
  await rp.keyboard.up("Control");
  await rp.waitForTimeout(200);
  check("ctrl+wheel over the river zooms it out", (await width()) < w0, { before: w0, after: await width() });
  const w1 = await width();
  await rp.mouse.wheel(0, 300);
  await rp.waitForTimeout(200);
  check("a plain wheel over the river does not zoom it", (await width()) === w1, { before: w1, after: await width() });
  // Safari's trackpad pinch, as the gesture events it sends (synthetic here: Chromium sends none),
  // zooms the river by the gesture's scale about its point, and each event is cancelled so the page
  // does not zoom
  const gesture = await rp.evaluate(([x, y]) => {
    const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), w = () => svg.getBoundingClientRect().width;
    const send = (type, scale) => { const e = Object.assign(new Event(type, { bubbles: true, cancelable: true }), { scale, clientX: x, clientY: y }); a.dispatchEvent(e); return e.defaultPrevented; };
    const before = w(), cancelled = [send("gesturestart", 1), send("gesturechange", 1.5), send("gesturechange", 2)];
    const during = w();
    cancelled.push(send("gestureend", 2));
    return { before, during, cancelled };
  }, [box.x + box.width / 2, box.y + box.height / 2]);
  check("Safari's gesture events zoom the river by their scale and are cancelled", Math.abs(gesture.during / gesture.before - 2) < 0.02 && gesture.cancelled.every(Boolean), gesture);

  // a wheel over the river at its bottom edge scrolls the page on
  await rp.evaluate(() => { window.scrollTo(0, 0); const a = document.getElementById("river-area"); a.scrollTop = a.scrollHeight; });
  await rp.waitForTimeout(100);
  const sb = await rp.locator("#river-area").boundingBox();
  await rp.mouse.move(sb.x + sb.width / 2, Math.min(sb.y + sb.height / 2, 1000));
  const y0 = await rp.evaluate(() => window.scrollY);
  for (let i = 0; i < 3; i++) { await rp.mouse.wheel(0, 200); await rp.waitForTimeout(150); }
  const y1 = await rp.evaluate(() => window.scrollY);
  check("a wheel over the river at its bottom edge scrolls the page", y1 > y0, { before: y0, after: y1 });

  // room above the river zoomed out to the whole of it
  await zoomOutAll(rp);
  const room = await rp.evaluate(() => {
    const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), top = Math.min(...[...svg.querySelectorAll(".pbar[tabindex] .pbody")].map((b) => b.getBoundingClientRect().top));
    return top - a.getBoundingClientRect().top;
  });
  check("zoomed out to the whole river, it keeps room above its highest band", room >= 40, room);

  // the year axis sits in the sticky header and follows the river's horizontal scroll
  await rp.click("#zoomIn");
  await rp.click("#zoomIn");
  await rp.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await rp.waitForTimeout(200);
  const axis = await rp.evaluate(() => {
    const strip = document.querySelector(".river-axis-strip"), head = document.querySelector(".map-head").getBoundingClientRect();
    if (!strip) return null;
    const r = strip.getBoundingClientRect(), t = [...strip.querySelectorAll("text")].find((x) => x.textContent === "1990");
    const a = document.getElementById("river-area"), x0 = t.getBoundingClientRect().left;
    a.scrollLeft += 200;
    // the scroll event that moves the axis comes after this frame
    return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done({ inHead: r.top >= head.top - 1 && r.bottom <= head.bottom + 1, visible: r.top >= 0 && r.height > 0, moved: Math.round(x0 - t.getBoundingClientRect().left) }))));
  });
  check("the river's year axis stays in the sticky header", axis !== null && axis.inHead && axis.visible, axis);
  check("the year axis moves with the river's horizontal scroll", axis !== null && Math.abs(axis.moved - 200) <= 2, axis);
  // the same axis along the area's foot: right below it, in view, with the same years where the
  // header's are, so it has moved with the scroll too
  const foot = await rp.evaluate(() => {
    const f = document.querySelector(".river-axis-foot"), a = document.getElementById("river-area").getBoundingClientRect();
    if (!f) return null;
    const r = f.getBoundingClientRect(), at = (el) => Object.fromEntries([...el.querySelectorAll("text")].map((t) => [t.textContent, Math.round(t.getBoundingClientRect().left)]));
    const top = at(document.querySelector(".river-axis-strip")), bottom = at(f);
    return { below: Math.round(r.top - a.bottom), visible: r.top >= 0 && r.bottom <= innerHeight && r.height > 0, labels: Object.keys(bottom).length, apart: Math.max(...Object.keys(top).map((y) => Math.abs((bottom[y] ?? Infinity) - top[y]))) };
  });
  check("the river's year axis also runs along the area's foot, in view, with the header's years in line", foot !== null && Math.abs(foot.below) <= 1 && foot.visible && foot.labels === 10 && foot.apart <= 1, foot);

  // Fit holds when the window narrows and widens again: the river stays as wide as its area
  await rp.click("#zoomReset");
  await rp.waitForTimeout(200);
  const fitBefore = await rp.evaluate(fitOf);
  await rp.setViewportSize({ width: 1000, height: 1100 });
  await rp.waitForTimeout(300);
  const narrowed = await rp.evaluate(fitOf);
  await rp.setViewportSize({ width: 1500, height: 1100 });
  await rp.waitForTimeout(300);
  const refit = await rp.evaluate(fitOf);
  check("after Fit the river refits a narrower window and a wider one", fitBefore.wide && narrowed.wide && narrowed.w < fitBefore.w - 2 && refit.wide && Math.abs(refit.w - fitBefore.w) <= 1, { before: fitBefore, narrowed, after: refit });
  await rp.close();

  // a two-finger pinch on the river zooms it in
  const touchCtx = await browser.newContext({ viewport: { width: 1500, height: 1100 }, hasTouch: true });
  const tp = await touchCtx.newPage();
  await tp.goto(`${base}#river`, { waitUntil: "load" });
  await riverReady(tp);
  await tp.evaluate(() => document.getElementById("river-area").scrollIntoView({ block: "end" }));
  const tb = await tp.locator("#river-area").boundingBox(), tx = tb.x + tb.width / 2, ty = tb.y + tb.height / 2;
  const tw0 = await tp.evaluate(() => document.querySelector("#river-area svg.priver").getBoundingClientRect().width);
  const cdp = await touchCtx.newCDPSession(tp);
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: tx - 40, y: ty, id: 1 }, { x: tx + 40, y: ty, id: 2 }] });
  for (let i = 1; i <= 6; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: tx - 40 - i * 25, y: ty, id: 1 }, { x: tx + 40 + i * 25, y: ty, id: 2 }] });
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await tp.waitForTimeout(200);
  const tw1 = await tp.evaluate(() => document.querySelector("#river-area svg.priver").getBoundingClientRect().width);
  check("a pinch on the river zooms it in", tw1 > tw0 * 1.2, { before: tw0, after: tw1 });
  await touchCtx.close();

  // One click or one tap on a band selects it, also at a point that one of the band's own strands
  // covers once the band is lit (its strands are then drawn over the bands): a point on the band
  // at rest, at Fit, found by lighting each band in turn through a synthetic hover
  const tapOnce = async () => {
    const c = await browser.newContext({ viewport: { width: 1500, height: 1100 }, hasTouch: true });
    const pg = await c.newPage();
    pg.on("pageerror", (e) => errors.push(String(e)));
    await pg.goto(`${base}#river`, { waitUntil: "load" });
    await riverReady(pg);
    await pg.click("#zoomReset");
    await pg.mouse.move(2, 2);
    await pg.waitForTimeout(200);
    const spot = await pg.evaluate(async () => {
      const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver");
      a.scrollIntoView({ block: "end" });
      const view = a.getBoundingClientRect(), under = (x, y) => document.elementFromPoint(x, y);
      for (const band of svg.querySelectorAll(".pbar[tabindex]")) {
        const id = band.dataset.id, r = band.querySelector(".pbody").getBoundingClientRect();
        band.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }));
        await new Promise((f) => setTimeout(f, 300));
        // where the band's lifted strands cover it, by geometry (while a band is hovered they let
        // the pointer through)
        const covered = [], inv = svg.getScreenCTM().inverse();
        const lifted = [...svg.querySelectorAll(`.plift .pconn[data-source="${id}"] path, .plift .pconn[data-target="${id}"] path`)];
        for (let x = Math.ceil(Math.max(r.left, view.left)); x < Math.min(r.right, view.right); x += 3)
          for (let y = Math.ceil(Math.max(r.top, view.top)); y < Math.min(r.bottom, view.bottom); y += 2) {
            const u = new DOMPoint(x, y).matrixTransform(inv);
            if (lifted.some((p) => p.isPointInFill(u))) covered.push([x, y]);
          }
        band.dispatchEvent(new PointerEvent("pointerout", { bubbles: true, pointerType: "mouse" }));
        await new Promise((f) => setTimeout(f, 300));
        const at = covered.find(([x, y]) => under(x, y)?.closest(".pbar")?.dataset.id === id);
        if (at) return { id: Number(id), at };
      }
      return null;
    });
    if (!spot) {
      await c.close();
      return { spot };
    }
    await pg.touchscreen.tap(...spot.at);
    await pg.waitForTimeout(300);
    const out = { spot, hash: hash(pg), heading: await pg.textContent("#panel h2"), name: data.paradigms.find((p) => p.id === spot.id).name };
    await c.close();
    return out;
  };
  // a hover stays on its band where the band's own lifted strands cover it (it would pass to the
  // strand and light only that), on every band tested: found by geometry, since lifted strands may
  // not take the pointer
  const hoverStays = async () => {
    const pg = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    await pg.goto(`${base}#river`, { waitUntil: "load" });
    await riverReady(pg);
    await pg.click("#zoomReset");
    await pg.mouse.move(2, 2);
    const tried = [];
    for (const id of [1, 4, 7, 11, 22, 26, 27]) {
      const start = await pg.evaluate((id) => {
        const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), mid = svg.querySelector(`#river-mid-${id}`);
        a.scrollIntoView({ block: "end" });
        if (!mid) return null;
        const q = mid.getPointAtLength(mid.getTotalLength() * 0.5), s = new DOMPoint(q.x, q.y).matrixTransform(svg.getScreenCTM());
        return document.elementFromPoint(s.x, s.y)?.closest(".pbar")?.dataset.id === String(id) ? [s.x, s.y] : null;
      }, id);
      if (!start) continue;
      await pg.mouse.move(...start);
      await pg.waitForTimeout(REST);
      const target = await pg.evaluate((id) => {
        const svg = document.querySelector("#river-area svg.priver"), body = svg.querySelector(`#river-ob-${id}`), inv = svg.getScreenCTM().inverse();
        for (const g of svg.querySelectorAll(`.plift .pconn[data-source="${id}"]:not([mask]), .plift .pconn[data-target="${id}"]:not([mask])`)) {
          const b = g.getBoundingClientRect();
          for (let x = b.left; x < b.right; x += 3) for (let y = b.top; y < b.bottom; y += 2) {
            const u = new DOMPoint(x, y).matrixTransform(inv);
            if ([...g.querySelectorAll("path")].some((p) => p.isPointInFill(u)) && body.isPointInFill(u) && x > 0 && y > 0 && x < innerWidth && y < innerHeight) return [x, y];
          }
        }
        return null;
      }, id);
      if (target) {
        await pg.mouse.move(...target, { steps: 4 });
        await pg.waitForTimeout(REST);
        tried.push({ id, heading: await pg.textContent("#panel h2"), name: data.paradigms.find((p) => p.id === id).name });
      }
      await pg.mouse.move(2, 2);
      await pg.waitForTimeout(60);
    }
    await pg.close();
    return tried;
  };
  const stays = await hoverStays();
  check("a hover stays on its band over the band's own lifted strands", stays.length >= 3 && stays.every((t) => t.heading === t.name), stays.filter((t) => t.heading !== t.name).concat([{ tried: stays.length }]));
  const tapped = await tapOnce();
  check("a single tap on a river band selects it", tapped.spot !== null && tapped.hash === `#p${tapped.spot.id}` && tapped.heading === tapped.name, tapped);
  // The hover rests before it previews: a pass across the bands previews none of them, the band under
  // the pointer outlined at once, and the band the pointer stops on previewed once it rests
  {
    const pg = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
    pg.on("pageerror", (e) => errors.push(String(e)));
    await pg.goto(`${base}#river`, { waitUntil: "load" });
    await riverReady(pg);
    await pg.click("#zoomReset");
    await pg.evaluate(() => document.getElementById("river-area").scrollIntoView({ block: "end" }));
    await pg.mouse.move(2, 2);
    await pg.waitForTimeout(REST);
    const col = await pg.evaluate(() => {
      const a = document.getElementById("river-area").getBoundingClientRect(), x = Math.round(a.left + a.width * 0.6);
      const on = [];
      for (let y = Math.ceil(Math.max(a.top, 0)) + 4; y < Math.min(a.bottom, innerHeight) - 4; y += 2) {
        const e = document.elementFromPoint(x, y);
        if (e?.closest(".pbody")) on.push([y, e.closest(".pbar").dataset.id]);
      }
      return { x, top: on[0], bottom: on.at(-1), bands: new Set(on.map((o) => o[1])).size };
    });
    await pg.evaluate(() => {
      window.__centres = [];
      new MutationObserver(() => {
        const id = document.querySelector("#river-area .pbar.is-centre")?.dataset.id ?? null;
        if (id !== (window.__centres.at(-1) ?? null)) window.__centres.push(id);
      }).observe(document.getElementById("river-area"), { subtree: true, attributes: true, attributeFilter: ["class"] });
    });
    await pg.mouse.move(col.x, col.top[0]);
    await pg.mouse.move(col.x, col.bottom[0], { steps: 30 });
    const passed = await pg.evaluate(() => ({ centres: [...window.__centres], pointed: [...document.querySelectorAll('#river-area .river-pointed > g[data-kind="paradigm"]')].map((g) => g.dataset.id) }));
    await pg.waitForTimeout(REST);
    const rested = await pg.evaluate(() => document.querySelector("#river-area .pbar.is-centre")?.dataset.id ?? null);
    check("a pass across the river's bands previews none of them, outlines the band under the pointer at once, and previews it once the pointer rests", col.bands >= 8 && passed.centres.length === 0 && passed.pointed.join() === col.bottom[1] && rested === col.bottom[1], { bands: col.bands, ...passed, end: col.bottom[1], rested });

    // a thin strand is reached from the background 2 to 3 px beside it, where a press selects it
    await pg.mouse.move(2, 2);
    await pg.waitForTimeout(REST);
    const beside = await pg.evaluate(() => {
      const a = document.getElementById("river-area").getBoundingClientRect(), svg = document.querySelector("#river-area svg.priver"), inv = svg.getScreenCTM().inverse();
      const ribbon = (c) => [...c.querySelectorAll("path")].at(-1);
      const top = (x, y) => document.elementFromPoint(x, y);
      for (let x = Math.ceil(a.left) + 40; x < a.right - 40; x += 11)
        for (let y = Math.ceil(Math.max(a.top, 0)) + 10; y < Math.min(a.bottom, innerHeight) - 10; y++) {
          const c = top(x, y)?.closest(".pconn:not(.pover)");
          if (!c || !ribbon(c)) continue;
          // the strand's own run at this x, at most 3 px thick, with background 2 and 3 px below it
          let h = 1;
          while (top(x, y + h)?.closest(".pconn") === c) h++;
          const off = (d) => { const e = top(x, y + h - 1 + d); return e && (e.matches("svg.priver") || e.matches(".phit use")); };
          const fill = (d) => ribbon(c).isPointInFill(new DOMPoint(x, y + h - 1 + d).matrixTransform(inv));
          if (h <= 3 && off(2) && off(3) && !fill(2) && !fill(3)) return { id: c.dataset.id, at: [x, y + h + 2], thick: h };
          y += h;
        }
      return null;
    });
    if (beside) {
      await pg.mouse.move(beside.at[0] - 12, beside.at[1]);
      await pg.mouse.move(...beside.at, { steps: 3 });
      await pg.waitForTimeout(REST);
      beside.pointed = await pg.evaluate(() => document.querySelector('#river-area .river-pointed > g[data-kind="relationship"]')?.dataset.id ?? null);
      await pg.mouse.click(...beside.at);
      await pg.waitForTimeout(150);
      beside.hash = hash(pg);
    }
    check("a thin strand is reached from 2 to 3 px beside it: outlined, and selected by a press", beside !== null && beside.pointed === beside.id && beside.hash === `#r${beside.id}`, beside);

    // a hovered strand previews in the panel, as its selection would read
    await pg.evaluate(() => (location.hash = ""));
    await pg.mouse.move(2, 2);
    await pg.waitForTimeout(REST);
    const strandAt = await pg.evaluate(() => {
      const a = document.getElementById("river-area").getBoundingClientRect();
      for (let x = Math.ceil(a.left) + 40; x < a.right - 40; x += 7)
        for (let y = Math.ceil(Math.max(a.top, 0)) + 10; y < Math.min(a.bottom, innerHeight) - 10; y += 2) {
          const c = document.elementFromPoint(x, y)?.closest(".pconn:not(.pover)");
          if (!c) continue;
          const body = document.elementsFromPoint(x, y).find((n) => n.closest(".pbody"))?.closest(".pbar")?.dataset.id;
          if (body !== c.dataset.source && body !== c.dataset.target) return { id: c.dataset.id, at: [x, y] };
        }
      return null;
    });
    const rest = await pg.textContent("#panel h2");
    let strandPanel = null;
    if (strandAt) {
      await pg.mouse.move(...strandAt.at, { steps: 3 });
      await pg.waitForTimeout(REST);
      const hovered = await pg.textContent("#panel h2");
      await pg.mouse.click(...strandAt.at);
      await pg.waitForTimeout(150);
      strandPanel = { ...strandAt, rest, hovered, selected: await pg.textContent("#panel h2"), hash: hash(pg) };
    }
    check("a hovered strand previews in the panel as its selection reads", strandPanel !== null && strandPanel.hash === `#r${strandPanel.id}` && strandPanel.hovered === strandPanel.selected && strandPanel.hovered !== strandPanel.rest, strandPanel);

    // with a selection, a hover previews in the panel, and leaving the map gives the selection's panel
    // back, scrolled where it was
    const [sx, sy] = await bandPoint(pg, 7);
    await pg.mouse.click(sx, sy);
    await pg.waitForTimeout(150);
    const scrolled = await pg.evaluate(() => { const p = document.getElementById("panel"); p.scrollTop = 120; return p.scrollTop; });
    const other = data.paradigms.find((p) => p.id === 10);
    await pg.mouse.move(...(await bandPoint(pg, 10)), { steps: 4 });
    await pg.waitForTimeout(REST);
    const over = await pg.textContent("#panel h2");
    await pg.mouse.move(2, 2);
    await pg.waitForTimeout(REST);
    const back = { heading: await pg.textContent("#panel h2"), scroll: await pg.evaluate(() => document.getElementById("panel").scrollTop), hash: hash(pg) };
    const name7 = data.paradigms.find((p) => p.id === 7).name;
    check("with a band selected, a hover previews in the panel, and leaving the river gives back the selection's panel where it was scrolled", over === other.name && back.heading === name7 && back.hash === "#p7" && scrolled > 0 && back.scroll === scrolled, { over, want: other.name, back, scrolled });
    // a press made while another band's preview shows, before the hover rests, opens the pressed band's
    // panel at once, at its top
    await pg.evaluate(() => (document.getElementById("panel").scrollTop = 120));
    await pg.mouse.move(...(await bandPoint(pg, 10)), { steps: 4 });
    await pg.waitForTimeout(REST);
    const [qx, qy] = await bandPoint(pg, 12);
    await pg.mouse.move(qx, qy, { steps: 2 });
    await pg.mouse.click(qx, qy);
    const pressed = { heading: await pg.textContent("#panel h2"), scroll: await pg.evaluate(() => document.getElementById("panel").scrollTop), hash: hash(pg) };
    const name12 = data.paradigms.find((p) => p.id === 12).name;
    check("a press before the hover rests opens the pressed band's panel at once, at its top", pressed.hash === "#p12" && pressed.heading === name12 && pressed.scroll === 0, { ...pressed, want: name12 });
    await pg.close();
  }
  // the mouse lights the band as it arrives, so it presses at a point where the band stays on top
  {
    const c = await browser.newContext({ viewport: { width: 1500, height: 1100 } });
    const pg = await c.newPage();
    await pg.goto(`${base}#river`, { waitUntil: "load" });
    await riverReady(pg);
    await pg.click("#zoomReset");
    await pg.mouse.move(2, 2);
    const id = tapped.spot?.id ?? 10;
    // a point on the band's label line, in the area's view
    const [x, y] = await pg.evaluate((id) => {
      const a = document.getElementById("river-area"), svg = a.querySelector("svg.priver"), el = document.getElementById(`river-mid-${id}`);
      a.scrollIntoView({ block: "end" });
      const p = el.getPointAtLength(el.getTotalLength() * 0.3), at = () => new DOMPoint(p.x, p.y).matrixTransform(svg.getScreenCTM());
      const box = a.getBoundingClientRect();
      a.scrollTop += at().y - box.top - a.clientHeight / 2;
      return [Math.round(at().x), Math.round(at().y)];
    }, id);
    await pg.mouse.click(x, y);
    await pg.waitForTimeout(300);
    const saw = { hash: hash(pg), heading: await pg.textContent("#panel h2") };
    check("a single click on a river band selects it", saw.hash === `#p${id}` && saw.heading === data.paradigms.find((p) => p.id === id).name, saw);
    await c.close();
  }

  // a reading that cannot be fetched leaves the drawn one and its radio
  const lf = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await lf.goto(`${base}#river`, { waitUntil: "load" });
  await lf.evaluate(() => localStorage.removeItem("river-lens"));
  await lf.reload({ waitUntil: "load" });
  await riverReady(lf);
  await lf.route(/\/timeline\/halo\.svg$/, (route) => route.fulfill({ status: 404, body: "gone" }));
  await openDisplay(lf);
  // a click, not check(): the radio may fall back to shade before Playwright reads it
  await lf.click('input[name="riverLens"][value="halo"]');
  await lf.waitForTimeout(500);
  const after = await lf.evaluate(() => ({ lens: document.getElementById("river-area").dataset.lens, radio: document.querySelector('input[name="riverLens"]:checked').value, stored: localStorage.getItem("river-lens"), ready: document.getElementById("river-area").dataset.ready }));
  check("a reading that cannot be fetched leaves the drawn one, its radio and its memory", after.lens === "shade" && after.radio === "shade" && after.stored !== "halo" && after.ready === "true", after);
  await lf.close();

  // a slow reading overtaken by a quicker choice neither draws nor is remembered
  const sl = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await sl.goto(`${base}#river`, { waitUntil: "load" });
  await sl.evaluate(() => localStorage.removeItem("river-lens"));
  await sl.reload({ waitUntil: "load" });
  await riverReady(sl);
  await sl.route(/\/timeline\/halo\.svg$/, async (route) => { await new Promise((r) => setTimeout(r, 1500)); await route.continue(); });
  await openDisplay(sl);
  await sl.check('input[name="riverLens"][value="halo"]');
  await sl.check('input[name="riverLens"][value="shade"]');
  await sl.waitForTimeout(2500);
  const raced = await sl.evaluate(() => ({ lens: document.getElementById("river-area").dataset.lens, radio: document.querySelector('input[name="riverLens"]:checked').value, stored: localStorage.getItem("river-lens") }));
  check("a slow reading overtaken by another is neither drawn nor remembered", raced.lens === "shade" && raced.radio === "shade" && raced.stored === "shade", raced);
  await sl.close();

  // a trip to another tab keeps the river fitted after Fit, and its size and where it was
  // scrolled after a zoom
  const ht = await browser.newPage({ viewport: { width: 1500, height: 650 } });
  await ht.goto(`${base}#river`, { waitUntil: "load" });
  await riverReady(ht);
  const trip = async () => {
    await ht.click("#tab-lifecycles");
    await ht.waitForTimeout(200);
    await ht.click("#tab-river");
    await ht.waitForTimeout(300);
    return ht.evaluate(fitOf);
  };
  await ht.click("#zoomReset");
  await ht.waitForTimeout(200);
  const fitGone = await ht.evaluate(fitOf), fitBack = await trip();
  check("after Fit a trip to another tab keeps the river fitted", fitBack.wide && Math.abs(fitBack.w - fitGone.w) <= 1, { gone: fitGone, back: fitBack });
  // zoomed in until the river is wider than its area, so it scrolls both ways
  for (let i = 0; i < 6 && (await ht.evaluate(() => { const a = document.getElementById("river-area"); return a.scrollWidth <= a.clientWidth; })); i++) {
    await ht.click("#zoomIn");
    await ht.waitForTimeout(150);
  }
  await ht.waitForTimeout(200);
  const scrolled = await ht.evaluate(() => { const a = document.getElementById("river-area"); a.scrollTop = a.scrollHeight; a.scrollLeft = a.scrollWidth / 3; return { top: a.scrollTop, left: a.scrollLeft, w: Math.round(a.querySelector("svg.priver").getBoundingClientRect().width) }; });
  const back = await trip();
  check("after a zoom a trip to another tab keeps the river's size and scroll", scrolled.top > 0 && scrolled.left > 0 && Math.abs(back.w - scrolled.w) <= 1 && Math.abs(back.top - scrolled.top) <= 2 && Math.abs(back.left - scrolled.left) <= 2, { scrolled, back });
  await ht.close();

  // the method page names the browsers the river needs
  const mp = await browser.newPage();
  await mp.goto(`${base}method/`, { waitUntil: "load" });
  const text = await mp.textContent("main");
  // its contents stay in a column left of the text while the page scrolls
  await mp.setViewportSize({ width: 1400, height: 900 });
  await mp.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await mp.waitForTimeout(100);
  const toc = await mp.evaluate(() => { const t = document.querySelector(".method-toc").getBoundingClientRect(), m = document.querySelector("main.method").getBoundingClientRect(); return { top: Math.round(t.top), bottom: Math.round(t.bottom), left: t.right <= m.left }; });
  check("the method page's contents stay in view beside the text", toc.left && toc.top >= 0 && toc.bottom <= 900, toc);
  // the contents mark the section being read
  await mp.evaluate(() => document.getElementById("uptake-and-generativity").scrollIntoView({ block: "start" }));
  await mp.waitForTimeout(200);
  const current = await mp.evaluate(() => [...document.querySelectorAll(".method-toc li.is-current a")].map((a) => a.getAttribute("href")));
  check("the method page's contents mark the section being read", current.length === 1 && current[0] === "#uptake-and-generativity", current);
  // the back link and the heading keep apart
  const gap = await mp.evaluate(() => { const l = document.querySelector(".masthead-link").getBoundingClientRect(), h = document.querySelector(".masthead h1").getBoundingClientRect(); return Math.round(h.top - l.bottom); });
  check("the method page's back link keeps room above the heading", gap >= 12, gap);
  // the river paragraph: the band is uptake in both readings, the shade relative to the own peak,
  // the core the share of new core work; the stale shares within the field are gone
  check("the method page says the river's band is uptake in both readings and its core the share of new core work", /height\s+follows\s+the\s+programme’s\s+uptake\s+year\s+by\s+year/.test(text) && /more intensely the closer the programme is to its own generative\s+peak/.test(text) && /The core’s share of the band is\s+the share of the programme’s literature that is core work among\s+the most cited/.test(text) && !/pale halo shows uptake/.test(text) && !/Shares within the field/.test(text));
  check("the method page names the browser versions the river needs", /Chrome 111/.test(text) && /Safari 16\.2/.test(text) && /Firefox 113/.test(text));
  check("the method page describes the Lifecycles view, its two scales and the fit", (await mp.locator("main.method h2", { hasText: /^Lifecycles$/ }).count()) === 1 && /Relative to\s+peak/.test(text) && /Works per million in its fields\s+draws counts/.test(text) && /how\s+large a programme’s literature is and how much of it is core\s+work of note/.test(text) && /home fields differ in size/.test(text) && /one\s+column per group/.test(text) && !/share of the field/i.test(text));
  check("the method page says the works scale's axis is a square root, labelled at a quarter of its height, and draws no faint stretch", /axis\s+has\s+a\s+square-root\s+scale/.test(text) && /labelled\s+at\s+its\s+top\s+and\s+at\s+a\s+quarter\s+of\s+its\s+height,\s+which\s+is\s+a\s+sixteenth\s+of\s+the\s+top\s+value/.test(text) && !/drawn faint/.test(text));
  // generativity's canon years: their weight, their fixed size but for the one programme named, and
  // what they do to a small programme;
  // none of the claims the generativity check falsified
  check("the method page says generativity's canon years are a fixed-size term that dominates a small programme's", /smaller\s+\(30\s+%\)\s+is\s+the\s+years\s+in\s+which\s+its\s+canon’s\s+works\s+appeared/.test(text) && /the canon years add a similar\s+amount to each\.\s+Ecological Economics has 4/.test(text) && new RegExp(`For\\s+\\d+\\s+of\\s+the\\s+${data.paradigms.filter((p) => p.kind === "programme").length}\\s+programmes,\\s+the\\s+canon\\s+years\\s+give\\s+more\\s+than\\s+half\\s+of\\s+generativity`).test(text) && /shows\s+mainly\s+when\s+their\s+key\s+works\s+appeared/.test(text) && !/smaller part/.test(text) && !/runs\s+above\s+or\s+below/.test(text) && !/one unit they share/.test(text) && !/\bAbsolute\b/.test(text));
  await mp.close();
}

// The river's year axes: pointing at a year rules it across the river and both axes, lights the
// programmes at 60 % or more of their own peak generativity then (the composite's gen_rel, served in
// /data/importance.json) and fades the rest, even in a year that lights none, and lists them in the
// panel strongest first; leaving clears it, a selection keeps its bands and its panel, a hidden
// category's programmes stay hidden and unlisted, and a press keeps the year until Escape
{
  const base = url.replace(/#.*$/, "");
  const ap = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  ap.on("pageerror", (e) => errors.push(String(e)));
  await ap.goto(base, { waitUntil: "load" });
  await ap.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 });
  const imp = await ap.evaluate(async (b) => (await fetch(new URL("data/importance.json", b))).json(), base);
  const byId = new Map(data.paradigms.map((p) => [p.id, p]));
  // the programmes the data puts at 60 % or more in a year, strongest first, then by id
  const expected = (year, shown = () => true) =>
    Object.entries(imp.programmes)
      .map(([id, p]) => ({ id: Number(id), rel: p.genRel[year - imp.years[0]] ?? 0 }))
      .filter((r) => r.rel >= 0.6 && year >= byId.get(r.id).startYear && shown(byId.get(r.id)))
      .sort((a, b) => b.rel - a.rel || a.id - b.id);
  // the screen point of a year on an axis, from the river's own frame
  const pointAt = (year, sel) =>
    ap.evaluate(([year, sel]) => {
      const svg = document.querySelector("#river-area svg.priver"), [, , w] = svg.getAttribute("viewBox").split(" ").map(Number);
      const [y0, y1] = svg.dataset.years.split(" ").map(Number), [ml, mr] = svg.dataset.margins.split(" ").map(Number);
      const strip = document.querySelector(sel), r = strip.getBoundingClientRect(), k = svg.getBoundingClientRect().width / w;
      return { x: strip.querySelector("svg").getBoundingClientRect().left + (ml + ((year - y0) * (w - ml - mr)) / (y1 - y0)) * k, y: r.top + r.height / 2 };
    }, [year, sel]);
  const point = async (year, sel = ".river-axis-strip") => {
    const p = await pointAt(year, sel);
    await ap.mouse.move(p.x, p.y);
    await ap.waitForTimeout(150);
    return p;
  };
  const state = () =>
    ap.evaluate(() => {
      const bars = [...document.querySelectorAll("#river-area .pbar[tabindex]")];
      const rule = document.querySelector("#river-area .pyear-rule");
      const mid = (el) => (el ? (el.getBoundingClientRect().left + el.getBoundingClientRect().right) / 2 : null);
      return {
        lit: bars.filter((b) => b.classList.contains("is-lit")).map((b) => Number(b.dataset.id)).sort((a, b) => a - b),
        focus: bars.filter((b) => b.classList.contains("is-focus")).map((b) => Number(b.dataset.id)),
        centre: bars.filter((b) => b.classList.contains("is-centre")).map((b) => Number(b.dataset.id)),
        pressed: bars.filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => Number(b.dataset.id)),
        hidden: bars.filter((b) => b.classList.contains("is-hidden")).map((b) => Number(b.dataset.id)),
        o: Object.fromEntries(bars.map((b) => [b.dataset.id, Number(b.style.getPropertyValue("--o"))])),
        rule: rule ? Number(rule.dataset.year) : null,
        ruleX: mid(rule),
        headX: mid(document.querySelector(".river-axis-strip .paxis-rule")),
        footX: mid(document.querySelector(".river-axis-foot .paxis-rule")),
        label: document.querySelector(".river-axis-strip .paxis-year")?.textContent ?? null,
        h2: document.querySelector("#panel h2")?.textContent,
        rows: [...document.querySelectorAll("#panel .panel-year button")].map((b) => b.dataset.select),
        clear: !!document.querySelector('#panel button[data-select="year"]'),
        text: document.querySelector("#panel .panel-years")?.textContent ?? "",
      };
    });
  const ids = (rows) => rows.map((r) => r.id).sort((a, b) => a - b);

  const at = 2000, want = expected(at);
  const p = await point(at);
  const s = await state();
  check("pointing at a year on the head axis rules it across the river and both axes, at its place on the axis", s.rule === at && s.label === String(at) && [s.ruleX, s.headX, s.footX].every((x) => x !== null && Math.abs(x - p.x) <= 1.5), { year: s.rule, label: s.label, x: [p.x, s.ruleX, s.headX, s.footX] });
  check("the year lights the programmes at 60 % or more of their own peak generativity then, and no others", want.length > 3 && JSON.stringify(s.lit) === JSON.stringify(ids(want)), { lit: s.lit, want: ids(want) });
  const litO = Math.min(...s.lit.map((id) => s.o[id])), restO = Math.max(...Object.entries(s.o).filter(([id]) => !s.lit.includes(Number(id))).map(([, o]) => o));
  check("the lit bands stand at full strength and the rest step back", litO >= 0.9 && restO <= 0.45, { litO, restO });
  check("the panel names the year and lists its programmes strongest first", s.h2 === String(at) && JSON.stringify(s.rows) === JSON.stringify(want.map((r) => `p${r.id}`)), { h2: s.h2, rows: s.rows, want: want.map((r) => `p${r.id}`) });
  // the foot axis reads the same way, scrolled into view
  await ap.evaluate(() => document.querySelector(".river-axis-foot").scrollIntoView({ block: "center" }));
  const foot = await point(1985, ".river-axis-foot");
  const f = await state();
  check("the axis along the foot reads its year too", f.rule === 1985 && JSON.stringify(f.lit) === JSON.stringify(ids(expected(1985))) && Math.abs(f.ruleX - foot.x) <= 1.5, { rule: f.rule, lit: f.lit, want: ids(expected(1985)) });
  // a year that lights none still steps every band back
  await point(1960);
  const none = await state();
  check("a year that lights no programme fades every band and says so", expected(1960).length === 0 && none.rule === 1960 && none.lit.length === 0 && Math.max(...Object.values(none.o)) <= 0.45 && /^No programme/.test(none.text), { lit: none.lit, max: Math.max(...Object.values(none.o)), text: none.text });
  // leaving the axis for the page around the map clears the year, the rule and the panel
  await point(at);
  await ap.mouse.move(p.x, 40);
  await ap.waitForTimeout(300);
  const left = await state();
  check("leaving the axis clears the year, its rule and its lighting", left.rule === null && left.label === null && left.lit.length === 0 && left.h2 !== String(at), { rule: left.rule, label: left.label, lit: left.lit, h2: left.h2 });
  // a hidden category: its programmes stay hidden and leave the list
  const cat = byId.get(want[0].id).category;
  await ap.click(`.categories button[data-category="${cat}"]`);
  await point(at);
  const hid = await state(), shownWant = expected(at, (q) => q.category !== cat);
  const inCat = want.filter((r) => byId.get(r.id).category === cat).map((r) => r.id);
  check("a hidden category's programmes stay hidden and unlisted while the year lights the rest", inCat.length > 0 && inCat.every((id) => hid.hidden.includes(id) && !hid.lit.includes(id)) && JSON.stringify(hid.rows) === JSON.stringify(shownWant.map((r) => `p${r.id}`)), { inCat, hidden: hid.hidden.filter((id) => inCat.includes(id)), rows: hid.rows });
  await ap.mouse.move(p.x, 40);
  await ap.click(`.categories button[data-category="${cat}"]`);
  await ap.waitForTimeout(300);
  // a selection keeps its bands and its panel; the rule still shows
  await ap.evaluate(() => { location.hash = "#p7"; });
  await ap.waitForTimeout(300);
  const before = await state();
  await point(at);
  const sel = await state();
  check("with a selection the year rules the river but leaves the selection's bands and panel as they were", sel.rule === at && JSON.stringify(sel.lit) === JSON.stringify(before.lit) && JSON.stringify(sel.o) === JSON.stringify(before.o) && sel.h2 === before.h2 && sel.focus.includes(7), { rule: sel.rule, h2: [before.h2, sel.h2], lit: [before.lit.length, sel.lit.length] });
  // a press on the axis with a selection replaces the selection with the kept year, as choosing
  // anything else replaces it (the axis's point read again: the page has scrolled since)
  const ax = await pointAt(at, ".river-axis-strip");
  await ap.mouse.click(ax.x, ax.y);
  await ap.mouse.move(ax.x, 40);
  await ap.waitForTimeout(300);
  const replaced = await state();
  check("a press on the axis with a programme selected replaces the selection with the kept year", replaced.focus.length === 0 && hash(ap) === "" && replaced.rule === at && replaced.h2 === String(at) && replaced.clear && JSON.stringify(replaced.lit) === JSON.stringify(ids(want)), { hash: hash(ap), focus: replaced.focus, rule: replaced.rule, h2: replaced.h2, clear: replaced.clear });
  // the keyboard does the same: a key on the year slider with a selection keeps the year in its place,
  // says that the selection is cleared, and redraws the panel once
  await ap.keyboard.press("Escape");
  await ap.evaluate(() => { location.hash = "#p7"; });
  await ap.waitForTimeout(300);
  await ap.focus(".river-axis-strip");
  await ap.evaluate(() => { window.__panelRedraws = 0; new MutationObserver((rs) => { if (rs.some((r) => r.removedNodes.length)) window.__panelRedraws++; }).observe(document.getElementById("panel"), { childList: true }); });
  await ap.keyboard.press("ArrowRight");
  await ap.waitForTimeout(300);
  const keyed = await ap.evaluate(() => ({ hash: location.hash, focus: [...document.querySelectorAll("#river-area .pbar.is-focus[tabindex]")].length, rule: document.querySelector("#river-area .pyear-rule")?.dataset.year ?? null, said: [...document.querySelectorAll('[aria-live="polite"]')].map((e) => e.textContent).find((t) => /Selection cleared/.test(t ?? "")) ?? null, redraws: window.__panelRedraws }));
  check("a key on the year slider with a selection keeps the year in its place, says so and redraws the panel once", keyed.hash === "" && keyed.focus === 0 && keyed.rule !== null && keyed.said === "Selection cleared" && keyed.redraws === 1, keyed);
  await ap.keyboard.press("Escape");
  await ap.waitForTimeout(200);
  await ap.mouse.move(p.x, 40);
  await ap.keyboard.press("Escape");
  await ap.waitForTimeout(300);
  // a press keeps the year after the pointer leaves, with a way to let go; Escape lets go
  const kept = await pointAt(1995, ".river-axis-strip");
  await ap.mouse.click(kept.x, kept.y);
  await ap.mouse.move(kept.x, 40);
  await ap.waitForTimeout(300);
  const pinned = await state();
  await ap.keyboard.press("Escape");
  await ap.waitForTimeout(200);
  const released = await state();
  check("a press keeps the year once the pointer leaves, and Escape lets it go", pinned.rule === 1995 && pinned.h2 === "1995" && pinned.clear && JSON.stringify(pinned.lit) === JSON.stringify(ids(expected(1995))) && released.rule === null && released.lit.length === 0, { pinned: { rule: pinned.rule, h2: pinned.h2, clear: pinned.clear }, released: { rule: released.rule, lit: released.lit.length } });
  // a second press on the kept year lets go of it, but the rule stays at the year under the pointer
  const again = await pointAt(1995, ".river-axis-strip");
  await ap.mouse.move(again.x, again.y);
  await ap.mouse.click(again.x, again.y);
  await ap.waitForTimeout(150);
  await ap.mouse.click(again.x, again.y);
  await ap.waitForTimeout(150);
  const unkept = await state();
  check("a second press on the kept year lets go of it while the rule stays at the pointer's year", unkept.rule === 1995 && !unkept.clear && JSON.stringify(unkept.lit) === JSON.stringify(ids(expected(1995))), { rule: unkept.rule, clear: unkept.clear, lit: unkept.lit.length });
  // with a year kept and the pointer on another, the panel and its button agree on what they clear
  await ap.mouse.click(again.x, again.y);
  await point(2005);
  const both = await state();
  const clearText = await ap.evaluate(() => document.querySelector('#panel button[data-select="year"]')?.textContent ?? null);
  check("with a year kept and another pointed at, the button names the kept year it clears", both.rule === 2005 && clearText !== null && clearText.includes("1995"), { rule: both.rule, h2: both.h2, clearText });
  await ap.mouse.move(again.x, 40);
  await ap.waitForTimeout(300);
  // a click on the river's background lets go of a kept year, as it clears a selection
  const keptBefore = await state();
  // (a point in the river's SVG below the sticky map head and its axis, on no band, strand or work)
  const blank = await ap.evaluate(() => { const r = document.querySelector("#river-area svg.priver").getBoundingClientRect(), a = document.getElementById("river-area").getBoundingClientRect(), head = document.querySelector(".map-head").getBoundingClientRect(); return { x: (Math.max(r.left, a.left) + Math.min(r.right, a.right)) / 2, y: Math.max(r.top, a.top, head.bottom) + 8 }; });
  const onBand = await ap.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !e?.closest("svg.priver") || !!e.closest(".pbar, .pconn, .pwork"); }, [blank.x, blank.y]);
  await ap.mouse.click(blank.x, blank.y);
  await ap.waitForTimeout(300);
  const cleared = await state();
  check("a click on the river's background lets go of a kept year", keptBefore.rule === 1995 && keptBefore.clear && !onBand && cleared.rule === null && !cleared.clear && cleared.lit.length === 0 && cleared.focus.length === 0, { before: { rule: keptBefore.rule, clear: keptBefore.clear }, onBand, after: { rule: cleared.rule, clear: cleared.clear, lit: cleared.lit.length } });
  // a hover previews the selection it would be: every band at the opacity the selection gives it,
  // by influence distance, the hovered band the centre as the selected one is, and none pressed
  await ap.evaluate(() => { location.hash = "#p7"; });
  await ap.waitForTimeout(300);
  const chosen = await state();
  await ap.keyboard.press("Escape");
  await ap.waitForTimeout(200);
  await ap.focus('#river-area .pbar[data-id="7"][tabindex]');
  await ap.waitForTimeout(250);
  const previewed = await state();
  const differ = Object.keys(chosen.o).filter((id) => Math.abs(chosen.o[id] - previewed.o[id]) > 1e-6);
  const levels = [...new Set(Object.values(previewed.o).map((o) => +o.toFixed(2)))].sort();
  check("a hover fades the river by influence distance exactly as selecting the band does, centred on it, none pressed", differ.length === 0 && levels.length >= 3 && chosen.centre.join() === "7" && previewed.centre.join() === "7" && chosen.pressed.join() === "7" && previewed.pressed.length === 0, { differ: differ.slice(0, 5), levels, centre: [chosen.centre, previewed.centre], pressed: [chosen.pressed, previewed.pressed] });
  // the centre stands out from its group: drawn opaque and richer than a neighbour at full opacity
  const look = await ap.evaluate(() => { const b = (id) => getComputedStyle(document.querySelector(`#river-area .pbar[data-id="${id}"][tabindex] > .pbody`)); return { centre: [b(7).opacity, b(7).filter] }; });
  check("the hovered or selected band is drawn opaque and more saturated", look.centre[0] === "1" && /saturate/.test(look.centre[1]), look);
  // with the halo the centred band keeps its pale halo, richer, around its core as it was
  {
    const hc = await browser.newContext({ viewport: { width: 1500, height: 1000 } }), hp2 = await hc.newPage();
    await hp2.addInitScript(() => localStorage.setItem("river-lens", "halo"));
    await hp2.goto(`${url.replace(/#.*$/, "")}#p7`, { waitUntil: "load" });
    await hp2.waitForSelector('#river-area[data-lens="halo"][data-ready="true"]', { timeout: 40000 }).catch(() => {});
    await hp2.waitForTimeout(300);
    const halo = await hp2.evaluate(() => {
      const body = document.querySelector('#river-area .pbar[data-id="7"][tabindex]'), core = document.querySelector('#river-area .pbar[data-id="7"]:not([tabindex]) > .pcore');
      return { centre: body.classList.contains("is-centre") && core?.parentElement.classList.contains("is-centre"), body: Number(getComputedStyle(body.querySelector(".pbody")).opacity), core: Number(getComputedStyle(core).fillOpacity), bodyFilter: getComputedStyle(body.querySelector(".pbody")).filter, coreFilter: getComputedStyle(core).filter };
    });
    check("with the halo the centred band keeps a paler halo, richer, around its core as it was", halo.centre && halo.body <= 0.5 && halo.core >= 0.85 && /saturate/.test(halo.bodyFilter) && halo.coreFilter === "none", halo);
    await hc.close();
  }
  await ap.evaluate(() => document.activeElement?.blur());
  await ap.keyboard.press("Escape");
  await ap.waitForTimeout(200);
  // the keyboard: the head axis is one focusable slider named "Year", its instructions in its
  // description; the arrow keys step and keep a year (Shift ten), Home and End go to the measured
  // ends, Escape lets go; its value follows the year shown however it came (pointed at, kept, keyed),
  // with the count of its programmes in its text, and is cleared with it; its cursor suggests no
  // resizing
  const aria = () =>
    ap.evaluate(() => {
      const s = document.querySelector(".river-axis-strip"), help = document.getElementById(s.getAttribute("aria-describedby") ?? "");
      return { now: s.getAttribute("aria-valuenow"), text: s.getAttribute("aria-valuetext"), min: s.getAttribute("aria-valuemin"), max: s.getAttribute("aria-valuemax"), label: s.getAttribute("aria-label"), help: help?.textContent ?? "" };
    });
  const [m0, m1] = data.measured;
  const rest = await aria();
  await point(1960);
  const pointedAria = await aria();
  await ap.mouse.move(again.x, 40);
  await ap.waitForTimeout(200);
  const kb = await ap.evaluate(() => {
    const s = document.querySelector(".river-axis-strip");
    s?.focus();
    return { focused: document.activeElement === s, role: s?.getAttribute("role") ?? null, cursor: getComputedStyle(s).cursor };
  });
  await ap.keyboard.press("End");
  await ap.waitForTimeout(150);
  const end = await state(), endAria = await aria();
  await ap.keyboard.press("ArrowLeft");
  await ap.waitForTimeout(150);
  const left1 = await state();
  await ap.keyboard.press("Shift+ArrowLeft");
  await ap.waitForTimeout(150);
  const left10 = await state();
  await ap.keyboard.press("Home");
  await ap.waitForTimeout(150);
  const home = await state();
  await ap.keyboard.press("Escape");
  await ap.waitForTimeout(150);
  const esc = await state(), escAria = await aria();
  check("the head axis takes the keyboard focus as one slider named Year, its instructions in its description, with a cursor that suggests no resizing", kb.focused && kb.role === "slider" && !/resize/.test(kb.cursor) && rest.label === "Year" && /arrow keys/.test(rest.help) && rest.min === String(m0) && rest.max === String(m1), { ...kb, label: rest.label, help: rest.help.slice(0, 40), min: rest.min, max: rest.max });
  check("End, the arrow keys (Shift for ten) and Home step the year and light its programmes", end.rule === m1 && JSON.stringify(end.lit) === JSON.stringify(ids(expected(m1))) && left1.rule === m1 - 1 && left10.rule === m1 - 11 && home.rule === m0, { end: end.rule, left1: left1.rule, left10: left10.rule, home: home.rule });
  check("the slider's value is the year shown with its count, pointed at or keyed, and none at rest or after Escape", rest.now === null && pointedAria.now === "1960" && pointedAria.text?.startsWith("1960, ") && pointedAria.text.includes(String(expected(1960).length)) && endAria.now === String(m1) && endAria.text?.includes(String(expected(m1).length)) && escAria.now === null && escAria.text === null, { rest: rest.now, pointed: pointedAria.text, end: endAria.text, esc: [escAria.now, escAria.text] });
  check("Escape on the axis clears the year", esc.rule === null && esc.lit.length === 0, { rule: esc.rule });
  // a year keyed stays when the focus moves on, so the keyboard reaches its list in the panel
  await ap.focus(".river-axis-strip");
  await ap.keyboard.press("End");
  await ap.waitForTimeout(150);
  let tabs = 0, inList = false;
  while (tabs < 200 && !inList) {
    await ap.keyboard.press("Tab");
    tabs++;
    inList = await ap.evaluate(() => !!document.activeElement?.closest("#panel .panel-year"));
  }
  const tabbed = await state();
  check("a year keyed stays as the focus moves on, and Tab reaches its programmes in the panel", tabbed.rule === m1 && inList && tabbed.h2 === String(m1), { rule: tabbed.rule, inList, tabs, h2: tabbed.h2 });
  await ap.keyboard.press("Escape");
  // the arrow keys start from the year kept, not from the middle of the view
  const keptAt = await pointAt(1942, ".river-axis-strip");
  await ap.mouse.click(keptAt.x, keptAt.y);
  await ap.mouse.move(again.x, 40);
  await ap.waitForTimeout(200);
  await ap.focus(".river-axis-strip");
  await ap.keyboard.press("ArrowRight");
  await ap.waitForTimeout(150);
  const fromKept = await state();
  check("the arrow keys step from the year kept", fromKept.rule === 1943, { rule: fromKept.rule });
  await ap.keyboard.press("Escape");
  await ap.evaluate(() => document.activeElement?.blur());
  // a touch moving over the axis (a scroll that starts on it) shows no year
  await ap.evaluate(() => {
    const s = document.querySelector(".river-axis-strip"), r = s.getBoundingClientRect();
    for (const dx of [0, 30, 60]) s.dispatchEvent(new PointerEvent("pointermove", { bubbles: true, pointerType: "touch", clientX: r.left + r.width / 2 + dx, clientY: r.top + r.height / 2 }));
  });
  await ap.waitForTimeout(150);
  const touched = await state();
  check("a touch moving over the axis shows no year", touched.rule === null && touched.lit.length === 0, { rule: touched.rule });
  await ap.close();

  // a tap on the axis keeps a year on a touch screen, and the year lights from what the river SVG
  // carries, with the Lifecycles view's file refused
  const tctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, hasTouch: true });
  const tp = await tctx.newPage();
  tp.on("pageerror", (e) => errors.push(String(e)));
  await tp.route("**/data/lifecycles.json", (r) => r.abort());
  await tp.goto(base, { waitUntil: "load" });
  await tp.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 });
  const tapAt = await tp.evaluate((year) => {
    const svg = document.querySelector("#river-area svg.priver"), [, , w] = svg.getAttribute("viewBox").split(" ").map(Number);
    const [y0, y1] = svg.dataset.years.split(" ").map(Number), [ml, mr] = svg.dataset.margins.split(" ").map(Number);
    const strip = document.querySelector(".river-axis-strip"), r = strip.getBoundingClientRect(), k = svg.getBoundingClientRect().width / w;
    return { x: strip.querySelector("svg").getBoundingClientRect().left + (ml + ((year - y0) * (w - ml - mr)) / (y1 - y0)) * k, y: r.top + r.height / 2 };
  }, 2000);
  await tp.touchscreen.tap(tapAt.x, tapAt.y);
  await tp.waitForTimeout(400);
  const tapped = await tp.evaluate(() => ({
    rule: Number(document.querySelector("#river-area .pyear-rule")?.dataset.year ?? NaN),
    lit: [...document.querySelectorAll("#river-area .pbar[tabindex]")].filter((b) => b.classList.contains("is-lit")).map((b) => Number(b.dataset.id)).sort((a, b) => a - b),
    rows: [...document.querySelectorAll("#panel .panel-year button")].map((b) => b.dataset.select),
  }));
  check("a tap keeps a year on a touch screen, lit from the river's own data with the Lifecycles file refused", tapped.rule === 2000 && JSON.stringify(tapped.lit) === JSON.stringify(ids(want)) && JSON.stringify(tapped.rows) === JSON.stringify(want.map((r) => `p${r.id}`)), { rule: tapped.rule, lit: tapped.lit.length, rows: tapped.rows.length, want: want.length });
  await tctx.close();
}

// The Lifecycles view: its tab and hash, a panel per programme with measured indices, the default
// order (by category in one column each, by first year within; in lines at 400 px) and a stored choice winning over it,
// then, ungrouped by that choice, its label, the controls only it shows, the rule at the
// pointer's year in every panel and the hovered one's readout against the data, the rule kept
// through a resize, a panel previewed (again after a tab switch from the keyboard), selected by a
// press and by Enter (in place at its size, outlined as on hover, its works marked below its
// baseline and their reference on hover) and cleared by Escape, a second press and a press off the
// panels but not on the tools or the reading panel, the arrow keys reading a year, the works switch, the tab
// order against the displayed order, the scale (its readout following a change at once), grouping
// and sorting and their memory, a hidden category, the search fading as the river fades, a
// selection carried from the river on the first visit and on a return (a discipline's opening
// nothing), a deep link, its ids, both themes' line colours against every ground they are drawn on,
// and a failed fetch. Each check runs its own steps, so one that throws fails by its name.
{
  const base = url.replace(/#.*$/, "");
  const step = async (name, fn) => {
    try {
      const [ok, saw] = await fn();
      check(name, ok, saw);
    } catch (e) {
      check(name, false, String(e).split("\n")[0]);
    }
  };
  const ready = (pg) => pg.waitForSelector('#lifecycles-area[data-ready="true"]', { timeout: 20000 }).then(() => true, () => false);
  const programmes = data.paradigms.filter((p) => p.kind === "programme");
  const discipline = data.paradigms.find((p) => p.kind === "discipline");
  const nameOf = (id) => data.paradigms.find((p) => p.id === id).name;
  const ctx = await browser.newContext({ viewport: { width: 1500, height: 1100 } });
  const lp = await ctx.newPage();
  lp.setDefaultTimeout(5000);
  lp.on("pageerror", (e) => errors.push(String(e)));
  lp.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await lp.goto(base, { waitUntil: "load" });
  const panelIds = () => lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((e) => Number(e.dataset.id)));
  // a point on a panel's plot, `at` of the way along it, with the panel scrolled into the middle
  const plotPoint = (id, at) =>
    lp.evaluate(([id, at]) => {
      const panel = document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"]`);
      panel.scrollIntoView({ block: "center" });
      const b = panel.querySelector(".lc-plot").getBoundingClientRect();
      return [b.left + b.width * at, b.top + b.height / 2];
    }, [id, at]);
  let ids = [];
  // the measured indices in full, and what the view's readout says of one programme in one year
  const imp = await (await fetch(new URL("data/importance.json", base))).json();
  const [firstYear] = imp.years;
  const measured = (s) => s.slice(0, imp.last - firstYear + 1);
  const maxOf = (s) => Math.max(0, ...measured(s).filter((v) => v !== null));
  const pctOf = (v) => (v == null ? "–" : `${Math.round(v * 100)}%`);
  // a count of works per million: whole from 10 (thousands separated), one decimal from 1, two
  // significant figures below
  const countOf = (v) => (v == null ? "–" : v >= 9.95 ? Math.round(v).toLocaleString("en-GB") : v >= 1 ? v.toFixed(1) : v > 0 ? v.toPrecision(2) : "0");
  const readoutOf = (id, year, scale) => {
    const ix = imp.programmes[String(id)], i = year - firstYear;
    if (scale === "works") return `${year} works ${countOf(ix.U[i])} core top works ${countOf(ix.T[i])}`;
    return `${year} uptake ${pctOf(ix.I[i] == null ? null : ix.I[i] / maxOf(ix.I))} generativity ${pctOf(ix.G[i] == null ? null : ix.G[i] / maxOf(ix.G))}`;
  };
  // the point on a panel's plot at a year, by its own gridlines at 1950 and 2000, with the panel
  // scrolled to `block`
  const yearPoint = (id, year, block = "center") =>
    lp.evaluate(([id, year, block]) => {
      const panel = document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"]`);
      panel.scrollIntoView({ block });
      const svg = panel.querySelector(".lc-plot"), b = svg.getBoundingClientRect();
      const xs = [...svg.querySelectorAll(".lc-year")].map((l) => Number(l.getAttribute("x1")));
      return [b.left + xs[0] + ((year - 1950) / 50) * (xs.at(-1) - xs[0]), b.top + b.height / 2];
    }, [id, year, block]);
  // every panel's rule, with where its own gridlines put `year`
  const rulesAt = (year) =>
    lp.evaluate((year) => [...document.querySelectorAll("#lifecycles-area .lc-panel")].filter((p) => p.checkVisibility()).map((p) => {
      const svg = p.querySelector(".lc-plot"), rule = svg.querySelector(".lc-rule");
      const xs = [...svg.querySelectorAll(".lc-year")].map((l) => Number(l.getAttribute("x1")));
      return { visible: rule.getAttribute("visibility") === "visible", off: Math.abs(Number(rule.getAttribute("x1")) - (xs[0] + ((year - 1950) / 50) * (xs.at(-1) - xs[0]))) };
    }), year);
  const readoutText = (id) => lp.evaluate((id) => { const r = document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"] .lc-readout`); return r.hidden ? null : r.textContent; }, id);
  // every panel's box and plot height by id, and how many panels there are; the panels whose box
  // differs between two such
  const boxesOf = (pg) =>
    pg.evaluate(() => {
      const all = [...document.querySelectorAll("#lifecycles-area .lc-panel")];
      return { n: all.length, at: Object.fromEntries(all.map((p) => { const r = p.getBoundingClientRect(); return [p.dataset.id, [r.left, r.top + scrollY, r.width, r.height, p.querySelector(".lc-plot").getBoundingClientRect().height].map((v) => Math.round(v * 10) / 10)]; })) };
    });
  const moved = (a, b) => Object.keys(a.at).filter((id) => !b.at[id] || a.at[id].some((v, k) => Math.abs(v - b.at[id][k]) > 0.5));
  // the selected panels (class and aria-pressed together)
  const selectedIds = (pg) => pg.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel.is-selected")].filter((p) => p.getAttribute("aria-pressed") === "true").map((p) => Number(p.dataset.id)));
  // a panel's shown works (their starts, from their pointer targets, in drawing order) and every
  // glyph they draw (a multi-year event's end tick too), against its plot's baseline, size and
  // year labels
  const MARK_R = 3.2; // src/lib/view/lifecycles.ts
  const worksOf = (pg, id) =>
    pg.evaluate((id) => {
      const svg = document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"] .lc-plot`), b = svg.getBoundingClientRect();
      const shown = [...svg.querySelectorAll(".pwork")].filter((w) => getComputedStyle(w).display !== "none");
      const marks = shown.map((w) => { const hit = w.querySelector(".lc-hit"); return { id: Number(w.dataset.id), x: Number(hit.getAttribute("cx")), y: Number(hit.getAttribute("cy")) }; });
      const glyphs = shown.flatMap((w) => [...w.querySelectorAll(".pwork-mark")].map((g) => (g.tagName === "rect" ? { x: Number(g.getAttribute("x")) + Number(g.getAttribute("width")) / 2, y: Number(g.getAttribute("y")) + Number(g.getAttribute("height")) / 2 } : g.tagName === "line" ? { x: Number(g.getAttribute("x1")), y: (Number(g.getAttribute("y1")) + Number(g.getAttribute("y2"))) / 2 } : { x: Number(g.getAttribute("cx")), y: Number(g.getAttribute("cy")) })));
      return { base: Number(svg.querySelector(".lc-base").getAttribute("y1")), h: b.height, w: b.width, labels: svg.querySelectorAll(".lc-label").length, marks, glyphs };
    }, id);
  // all n works in the row below the baseline, inside the plot, in year order, every glyph at least
  // a mark's width from the next, and no year labels
  const worksFit = (k, n) => {
    const xs = k.glyphs.map((g) => g.x).sort((a, b) => a - b);
    return k.marks.length === n && k.glyphs.length >= n && k.labels === 0 && k.glyphs.every((m) => m.y - MARK_R >= k.base + 1 && m.y + MARK_R <= k.h && m.x - MARK_R >= 0 && m.x + MARK_R <= k.w) && k.marks.every((m, i) => i === 0 || m.x >= k.marks[i - 1].x) && xs.every((x, i) => i === 0 || x - xs[i - 1] >= 2 * MARK_R);
  };

  await step("hash is #lifecycles after switching, and the tab is announced", async () => {
    await lp.click('.view-switch [data-view="lifecycles"]');
    return [hash(lp) === "#lifecycles" && (await lp.textContent("[aria-live]")) === "Lifecycles view", { hash: hash(lp), said: await lp.textContent("[aria-live]") }];
  });
  await step("the Lifecycles view reports ready", async () => [await ready(lp)]);
  await step("the Lifecycles view draws a panel per programme and none for a discipline", async () => {
    ids = await panelIds();
    return [ids.length === programmes.length && programmes.every((p) => ids.includes(p.id)), { panels: ids.length, programmes: programmes.length }];
  });
  const byStartYear = (a, b) => a.startYear - b.startYear || a.name.localeCompare(b.name, "en");
  const orderState = () => lp.evaluate(() => ({ group: document.getElementById("lifecyclesGroup").value, fit: document.getElementById("lifecyclesFit").value, columns: document.getElementById("lifecycles-area").classList.contains("in-columns"), sort: document.getElementById("lifecyclesSort").value, scale: document.getElementById("lifecycles-area").dataset.scale, headings: document.querySelectorAll("#lifecycles-area .lc-heading").length, groups: document.querySelectorAll("#lifecycles-area .lc-group").length }));
  await step("with nothing stored, the panels start by category in one column each, sorted by first year within, ties by name, each line relative to its own peak", async () => {
    const at = await orderState();
    const want = data.categories.flatMap((c) => programmes.filter((p) => p.category === c).toSorted(byStartYear).map((p) => p.id));
    const order = await panelIds();
    return [at.group === "category" && at.fit === "columns" && at.columns && at.sort === "start" && at.scale === "peak" && at.groups === data.categories.length && order.join() === want.join(), { ...at, first: order.slice(0, 4).map(nameOf) }];
  });
  await step("on a 400 px screen with nothing stored, the panels wrap in lines by category, none past the area's width, and a stored “One column each” wins across a reload", async () => {
    const nc = await browser.newContext({ viewport: { width: 400, height: 800 } });
    const np = await nc.newPage();
    try {
      const at = async () => {
        await np.waitForSelector('#lifecycles-area[data-ready="true"]', { timeout: 20000 });
        return np.evaluate(() => {
          const a = document.getElementById("lifecycles-area");
          const right = Math.max(...[...a.querySelectorAll(".lc-panel")].map((p) => p.getBoundingClientRect().right));
          return { group: document.getElementById("lifecyclesGroup").value, fit: document.getElementById("lifecyclesFit").value, columns: a.classList.contains("in-columns"), overflow: a.scrollWidth - a.clientWidth, right: Math.round(right), area: Math.round(a.getBoundingClientRect().right) };
        });
      };
      await np.goto(`${base}#lifecycles`, { waitUntil: "load" });
      const narrow = await at();
      await np.selectOption("#lifecyclesFit", "columns");
      await np.reload({ waitUntil: "load" });
      const kept = await at();
      const ok = narrow.group === "category" && narrow.fit === "lines" && !narrow.columns && narrow.overflow <= 1 && narrow.right <= narrow.area + 1 && kept.fit === "columns" && kept.columns;
      return [ok, { narrow, kept }];
    } finally {
      await nc.close();
    }
  });
  // the checks below read the panels ungrouped and wrapped in lines, a choice the view stores
  await step("a stored choice wins over the default: ungrouped and in lines, the panels run in one order by first year, and stay so across a reload", async () => {
    await lp.selectOption("#lifecyclesFit", "lines");
    await lp.selectOption("#lifecyclesGroup", "none");
    await lp.reload({ waitUntil: "load" });
    await ready(lp);
    const at = await orderState();
    const want = programmes.toSorted(byStartYear).map((p) => p.id);
    const order = await panelIds();
    ids = order;
    return [at.group === "none" && at.fit === "lines" && !at.columns && at.headings === 0 && at.groups === 1 && order.join() === want.join(), { ...at, first: order.slice(0, 4).map(nameOf) }];
  });
  await step("every panel draws both lines", async () => {
    const n = { i: await lp.locator('#lifecycles-area path.lc-i[d^="M"]').count(), g: await lp.locator('#lifecycles-area path.lc-g[d^="M"]').count() };
    return [n.i === programmes.length && n.g === programmes.length, n];
  });
  // every panel's lines as points by year (from its own gridlines at 1950 and 2000), how many paths
  // each line is drawn as, with their stroke opacity, and the plot's top and baseline
  const linesOf = () =>
    lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => {
      const svg = p.querySelector(".lc-plot"), year = svg.querySelector(".lc-year");
      const xs = [...svg.querySelectorAll(".lc-year")].map((l) => Number(l.getAttribute("x1")));
      const pts = (path) => (path ? [...path.getAttribute("d").matchAll(/[ML]([\d.-]+),([\d.-]+)/g)].map((m) => ({ x: Number(m[1]), y: Number(m[2]), year: 1950 + ((Number(m[1]) - xs[0]) / (xs.at(-1) - xs[0])) * 50 })) : null);
      const line = (cls) => {
        const paths = [...svg.querySelectorAll(`path.${cls}`)];
        return { main: pts(paths[0]), paths: paths.length, opacities: paths.map((e) => Number(getComputedStyle(e).strokeOpacity)) };
      };
      return { id: Number(p.dataset.id), top: Number(year.getAttribute("y1")), base: Number(year.getAttribute("y2")), x1950: xs[0], x2000: xs.at(-1), i: line("lc-i"), g: line("lc-g") };
    }));
  // the largest distance, in pixels, of any point of either line from where `height` puts its value
  const worstOff = (plots, height) => {
    let worst = 0, at = null;
    for (const q of plots) {
      const ix = imp.programmes[String(q.id)];
      for (const [key, s] of [["i", q.scale === "works" ? ix.U : ix.I], ["g", q.scale === "works" ? ix.T : ix.G]])
        for (const pt of q[key].main) {
          const v = s[Math.round(pt.year) - firstYear];
          const off = Math.abs(q.base - pt.y - height(q, key, v) * (q.base - q.top));
          if (off > worst) [worst, at] = [off, { id: q.id, line: key, year: Math.round(pt.year) }];
        }
    }
    return { worst: +worst.toFixed(2), at };
  };
  await step("relative to peak both lines stay linear: every point at its value over its line's own maximum, within a pixel", async () => {
    const plots = (await linesOf()).map((q) => ({ ...q, scale: "peak" }));
    const off = worstOff(plots, (q, key, v) => v / maxOf(imp.programmes[String(q.id)][key === "i" ? "I" : "G"]));
    const ticks = await lp.locator("#lifecycles-area .lc-tickline, #lifecycles-area .lc-tickvalue").count();
    return [plots.length === programmes.length && off.worst <= 1 && ticks === 0, { ...off, ticks }];
  });
  // each line drawn uniformly: one path at the line's full opacity, with no fainter stretch
  const uniform = async () => {
    const plots = await linesOf();
    const wrong = plots.flatMap((q) => ["i", "g"].filter((key) => q[key].paths !== 1 || q[key].opacities.some((o) => o !== 1)).map((key) => ({ id: q.id, key, paths: q[key].paths, opacities: q[key].opacities })));
    return [plots.length === programmes.length && wrong.length === 0 && (await lp.locator("#lifecycles-area .lc-before").count()) === 0, { wrong: wrong.slice(0, 3) }];
  };
  await step("relative to peak each line is one path at full opacity, with no faint stretch", uniform);
  await step("the zoom buttons hide in the Lifecycles view", async () => [(await lp.locator(".zoom").count()) === 1 && (await lp.isHidden(".zoom"))]);
  await step("the Lifecycles empty panel says how to read it, in plain words with the dataset's years and counts", async () => {
    const text = (await lp.textContent("#panel")) ?? "";
    const want = [
      `Each panel shows one research programme from ${firstYear} to ${imp.last}.`,
      `The ${countWord(data.paradigms.length - programmes.length)} disciplines are not measured and have no panel.`,
      "Uptake: how much the wider literature uses the programme – its name, its founding works and books about it. On the works scale: all works on it.",
      "Generativity: how much new work of note the programme produces – its own work among the most cited in its field – and when its key works appeared. On the works scale: its core top works.",
      "The programme’s peak years, shaded. Ticks below the line mark its first and last year.",
      "In a selected panel: a paper or book (circle), event (ring, a line to a tick at its last year when it ran for years) or software (square) in the year it appeared. Hover it for the reference.",
      "Hover a panel to see that year in every panel and to read about the programme here. Click a panel to keep it selected and show its works and events; click it again, or anywhere off the panels, to clear it. From the keyboard, Tab to a panel: Enter selects it and the arrow keys read a year (Shift by ten, Home and End the first and last). Under “Show”, choose each line relative to its own peak, or all works and core top works per million in the programme’s fields, on a square-root axis.",
    ];
    const missing = want.filter((w) => !text.includes(w));
    return [missing.length === 0 && !/share of the field|In rows|enlarge|faint|Or start/.test(text), missing];
  });
  await step("the scale switch and the group, fit and sort selects show in the Lifecycles view and in no other", async () => {
    const shown = async () => {
      await openDisplay(lp);
      const scale = await lp.isVisible('input[name="lifecyclesScale"][value="works"]');
      await lp.click("#displayButton");
      return { scale, group: await lp.isVisible("#lifecyclesGroup"), fit: await lp.isVisible("#lifecyclesFit"), sort: await lp.isVisible("#lifecyclesSort") };
    };
    const here = await shown();
    const elsewhere = {};
    for (const view of ["network", "river"]) {
      await lp.click(`.view-switch [data-view="${view}"]`);
      elsewhere[view] = await shown();
    }
    await lp.click('.view-switch [data-view="lifecycles"]');
    await ready(lp);
    const none = Object.values(elsewhere).every((v) => !v.scale && !v.group && !v.fit && !v.sort);
    return [here.scale && here.group && here.fit && here.sort && none && hash(lp) === "#lifecycles", { here, elsewhere }];
  });
  await step("each panel's label names its years, its uptake and generative peaks and the uptake it keeps", async () => {
    const labels = await lp.evaluate(() => Object.fromEntries([...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => [p.dataset.id, p.getAttribute("aria-label")])));
    const peak = (s) => firstYear + measured(s).indexOf(maxOf(s));
    const want = (p) => {
      const ix = imp.programmes[String(p.id)];
      return `${p.name}, ${p.startYear}–${p.ongoing ? "ongoing" : p.endYear}: uptake peaked in ${peak(ix.I)} and generativity in ${peak(ix.G)}; ${Math.round((measured(ix.I).at(-1) / maxOf(ix.I)) * 100)}% of its peak uptake kept in ${imp.last}`;
    };
    const wrong = programmes.filter((p) => labels[p.id] !== want(p));
    return [Object.keys(labels).length === programmes.length && wrong.length === 0, wrong.slice(0, 2).map((p) => ({ is: labels[p.id], want: want(p) }))];
  });

  // the pointer over one plot rules its year in every panel; the hovered panel reads it
  const firstId = () => ids[1];
  const RULE_YEAR = 1987;
  await step("the pointer over a plot draws the rule at its year in every panel, and the hovered panel reads that year's values from the data", async () => {
    await lp.mouse.move(...(await yearPoint(firstId(), RULE_YEAR)));
    await lp.waitForTimeout(100);
    const rules = await rulesAt(RULE_YEAR);
    const text = await readoutText(firstId());
    const others = await lp.evaluate((id) => [...document.querySelectorAll("#lifecycles-area .lc-panel")].filter((p) => p.dataset.id !== String(id) && !p.querySelector(".lc-readout").hidden).length, firstId());
    const want = readoutOf(firstId(), RULE_YEAR, "peak");
    return [rules.length === programmes.length && rules.every((r) => r.visible && r.off < 0.6) && text === want && others === 0, { text, want, worst: Math.max(...rules.map((r) => r.off)), others }];
  });
  await step("the rule stays at its year when the panels are drawn again at a new size", async () => {
    await lp.setViewportSize({ width: 1380, height: 1100 });
    await lp.waitForTimeout(300);
    const rules = await rulesAt(RULE_YEAR);
    const text = await readoutText(firstId());
    await lp.setViewportSize({ width: 1500, height: 1100 });
    await lp.waitForTimeout(300);
    return [rules.length === programmes.length && rules.every((r) => r.visible && r.off < 0.6) && text === readoutOf(firstId(), RULE_YEAR, "peak"), { visible: rules.filter((r) => r.visible).length, text }];
  });
  await step("hovering a panel previews it", async () => [(await lp.textContent("#panel h2")) === nameOf(firstId()), await lp.textContent("#panel h2")]);
  await step("the rule goes when the pointer leaves", async () => {
    await lp.mouse.move(2, 2);
    await lp.waitForTimeout(100);
    const n = await lp.locator('#lifecycles-area .lc-rule[visibility="visible"]').count();
    return [(await lp.locator("#lifecycles-area .lc-rule").count()) > 0 && n === 0, n];
  });

  // a press selects: the panel keeps its place and size, is outlined as on hover and marks its works
  const withWorks = programmes.find((p) => data.works.filter((w) => w.anchorId === p.id).length >= 3).id;
  const anchored = data.works.filter((w) => w.anchorId === withWorks).sort((a, b) => a.year - b.year);
  await step("pressing a panel selects its programme in place: no panel moves or changes size, none is added, and the panel is outlined as a hovered one is", async () => {
    const before = await boxesOf(lp);
    await lp.mouse.click(...(await plotPoint(withWorks, 0.5)));
    await lp.waitForTimeout(150);
    // the pointer on another panel, to compare its hover outline with the selected one's
    const other = ids.find((id) => id !== withWorks), rest = ids.find((id) => id !== withWorks && id !== other);
    await lp.mouse.move(...(await plotPoint(other, 0.5)));
    await lp.waitForTimeout(100);
    const after = await boxesOf(lp);
    const borders = await lp.evaluate((ids) => ids.map((id) => getComputedStyle(document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"]`)).borderTopColor), [withWorks, other, rest]);
    await lp.mouse.move(2, 2);
    // the hover's preview in the reading panel gives way to the selection's
    await lp.waitForTimeout(REST);
    const sel = await selectedIds(lp);
    const changed = moved(before, after);
    return [hash(lp) === `#lifecycles/p${withWorks}` && (await lp.textContent("#panel h2")) === nameOf(withWorks) && after.n === before.n && changed.length === 0 && sel.join() === String(withWorks) && borders[0] === borders[1] && borders[0] !== borders[2], { hash: hash(lp), panels: [before.n, after.n], changed: changed.slice(0, 3).map((id) => [before.at[id], after.at[id]]), sel, borders }];
  });
  await step("the selected panel keeps the pointer cursor, since a press on it clears it", async () => {
    const cursor = await lp.evaluate((id) => getComputedStyle(document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"]`)).cursor, withWorks);
    return [cursor === "pointer", cursor];
  });
  await step("the selected panel marks its works and events below its baseline at its own height, in place of the year labels, apart and in year order; no other panel marks any", async () => {
    const k = await worksOf(lp, withWorks);
    const plain = await worksOf(lp, ids.find((id) => id !== withWorks));
    const all = await lp.locator("#lifecycles-area .pwork").count();
    return [worksFit(k, anchored.length) && Math.abs(k.h - plain.h) < 0.5 && plain.labels === 3 && all === anchored.length, { k, plain: { h: plain.h, labels: plain.labels }, all, works: anchored.length }];
  });
  await step("hovering a work's mark shows its reference, and pressing it keeps the selection", async () => {
    const at = await lp.evaluate((id) => { const b = document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"] .pwork .pwork-mark`).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, withWorks);
    await lp.mouse.move(...at);
    await lp.waitForTimeout(100);
    const tip = { shown: await lp.isVisible(".work-tip"), text: await lp.textContent(".work-tip") };
    await lp.mouse.click(...at);
    return [tip.shown && tip.text.includes(`(${anchored[0].year}`) && hash(lp) === `#lifecycles/p${withWorks}`, { ...tip, hash: hash(lp) }];
  });
  await step("the works switch hides the marks", async () => {
    await openDisplay(lp);
    await lp.uncheck("#optWorks");
    const off = await lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .pwork")].filter((w) => getComputedStyle(w).display !== "none").length);
    await lp.check("#optWorks");
    const on = await lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .pwork")].filter((w) => getComputedStyle(w).display !== "none").length);
    await lp.click("#displayButton");
    return [off === 0 && on === anchored.length, { off, on }];
  });
  await step("Escape clears in the Lifecycles view", async () => {
    await lp.keyboard.press("Escape");
    return [hash(lp) === "#lifecycles" && (await selectedIds(lp)).length === 0 && (await lp.locator("#lifecycles-area .pwork").count()) === 0, hash(lp)];
  });
  await step("pressing the selected panel again clears it", async () => {
    await lp.mouse.click(...(await plotPoint(withWorks, 0.5)));
    await lp.waitForTimeout(100);
    const first = hash(lp);
    await lp.mouse.click(...(await plotPoint(withWorks, 0.5)));
    return [first === `#lifecycles/p${withWorks}` && hash(lp) === "#lifecycles", { first, then: hash(lp) }];
  });
  // a point in the area on no panel: the ground below the panels, the gap between two panels one
  // above the other, or a group's heading; each with what the page reports under it
  const offPanel = (where) =>
    lp.evaluate((where) => {
      const area = document.getElementById("lifecycles-area");
      const panels = [...area.querySelectorAll(".lc-panel")].filter((p) => p.checkVisibility());
      let el;
      if (where === "ground") el = panels.at(-1);
      else if (where === "heading") el = area.querySelector(".lc-heading");
      else el = panels.find((p) => panels.some((q) => Math.abs(q.getBoundingClientRect().left - p.getBoundingClientRect().left) < 1 && q.getBoundingClientRect().top > p.getBoundingClientRect().bottom));
      el.scrollIntoView({ block: "center" });
      const r = el.getBoundingClientRect();
      const below = panels.find((q) => Math.abs(q.getBoundingClientRect().left - r.left) < 1 && q.getBoundingClientRect().top > r.bottom);
      const [x, y] = where === "ground" ? [r.left + r.width / 2, r.bottom + 20] : where === "heading" ? [r.left + 30, r.top + r.height / 2] : [r.left + r.width / 2, (r.bottom + below.getBoundingClientRect().top) / 2];
      const hit = document.elementFromPoint(x, y);
      return { x, y, inArea: area.contains(hit), onPanel: hit?.closest(".lc-panel") !== null, hit: hit?.className };
    }, where);
  const pressOff = async (where) => {
    await lp.mouse.click(...(await plotPoint(withWorks, 0.5)));
    await lp.waitForTimeout(100);
    const before = hash(lp);
    const at = await offPanel(where);
    await lp.mouse.click(at.x, at.y);
    await lp.waitForTimeout(100);
    return { where, before, after: hash(lp), selected: (await selectedIds(lp)).length, premise: at.inArea && !at.onPanel, hit: at.hit };
  };
  await step("a press in the area on no panel clears the selection: on the ground below the panels, in the gap between two, on a heading", async () => {
    const seen = [await pressOff("ground"), await pressOff("gap")];
    await lp.selectOption("#lifecyclesGroup", "category");
    seen.push(await pressOff("heading"));
    await lp.selectOption("#lifecyclesGroup", "none");
    return [seen.every((s) => s.premise && s.before === `#lifecycles/p${withWorks}` && s.after === "#lifecycles" && s.selected === 0), seen];
  });
  await step("a press on the tools above the map or on the reading panel keeps the selection", async () => {
    await lp.mouse.click(...(await plotPoint(withWorks, 0.5)));
    await lp.waitForTimeout(100);
    const want = `#lifecycles/p${withWorks}`;
    const seen = { before: hash(lp) };
    await lp.click("#lifecyclesSort");
    await lp.click("#lifecyclesSort");
    seen.select = hash(lp);
    await lp.click("#displayButton");
    seen.show = hash(lp);
    await lp.click('input[name="lifecyclesScale"][value="peak"]');
    seen.flyout = hash(lp);
    await lp.click("#displayButton");
    await lp.click("#panel h2");
    seen.panel = hash(lp);
    const kept = (await selectedIds(lp)).join();
    await lp.keyboard.press("Escape");
    return [Object.values(seen).every((h) => h === want) && kept === String(withWorks), { ...seen, kept }];
  });
  await step("Enter on a focused panel selects it", async () => {
    await lp.focus(`#lifecycles-area .lc-panel[data-id="${firstId()}"]`);
    await lp.keyboard.press("Enter");
    const h = hash(lp);
    await lp.keyboard.press("Escape");
    return [h === `#lifecycles/p${firstId()}`, h];
  });
  await step("the arrow keys on a focused panel move the rule from its first year, a year at a time and ten with Shift, End to the last year, and say the values", async () => {
    const id = firstId(), p = programmes.find((x) => x.id === id);
    const start = Math.max(firstYear, Math.min(imp.last, p.startYear));
    await lp.mouse.move(2, 2);
    await lp.focus(`#lifecycles-area .lc-panel[data-id="${id}"]`);
    const seen = [];
    for (const key of ["ArrowRight", "ArrowRight", "Shift+ArrowRight", "ArrowLeft", "End"]) {
      await lp.keyboard.press(key);
      seen.push(await readoutText(id));
    }
    const said = await lp.evaluate(() => [...document.querySelectorAll("[aria-live]")].map((r) => r.textContent));
    const rules = await rulesAt(imp.last);
    await lp.evaluate(() => document.activeElement.blur());
    const gone = (await rulesAt(imp.last)).filter((r) => r.visible).length;
    const want = [start, start + 1, start + 11, start + 10, imp.last].map((y) => readoutOf(id, Math.min(y, imp.last), "peak"));
    const sayLast = `${imp.last}: uptake ${readoutOf(id, imp.last, "peak").split(" uptake ")[1].replace(" generativity", ", generativity")}`;
    return [seen.join("|") === want.join("|") && said.includes(sayLast) && rules.every((r) => r.visible && r.off < 0.6) && gone === 0, { seen, said, gone }];
  });
  await step("after a tab switch from the keyboard, the panel under a resting pointer previews again, at the latest when the pointer moves", async () => {
    const id = firstId();
    const [x, y] = await yearPoint(id, 1960);
    await lp.mouse.move(x, y);
    await lp.waitForTimeout(100);
    const before = await lp.textContent("#panel h2");
    await lp.focus('.view-switch [data-view="lifecycles"]');
    await lp.keyboard.press("ArrowLeft");
    await lp.waitForTimeout(200);
    await lp.keyboard.press("ArrowRight");
    await lp.waitForTimeout(200);
    const cleared = await lp.textContent("#panel h2");
    await lp.mouse.move(x + 3, y);
    await lp.waitForTimeout(100);
    const after = await lp.textContent("#panel h2");
    return [before === nameOf(id) && after === nameOf(id) && hash(lp) === "#lifecycles", { before, cleared, after }];
  });

  // the scale, grouping and order, and their memory
  await step("the scale offers “Relative to peak” and “Works per million in its fields”, nothing else", async () => {
    const options = await lp.evaluate(() => [...document.querySelectorAll('input[name="lifecyclesScale"]')].map((r) => [r.value, r.closest("label").textContent.trim()]));
    return [JSON.stringify(options) === JSON.stringify([["peak", "Relative to peak"], ["works", "Works per million in its fields"]]), options];
  });
  await step("works per million redraws the lines, and the readout under a resting pointer turns at once to that year's works and core top works as counts", async () => {
    // the pointer rests on a plot low in the window, clear of the Show flyout, which the keyboard works
    const id = (await panelIds()).at(-1);
    const dOf = () => lp.getAttribute(`#lifecycles-area .lc-panel[data-id="${id}"] path.lc-i`, "d");
    const peak = await dOf();
    await lp.mouse.move(...(await yearPoint(id, 2010, "end")));
    await lp.waitForTimeout(100);
    const before = await readoutText(id);
    await lp.focus("#displayButton");
    await lp.keyboard.press("Enter");
    await lp.focus('input[name="lifecyclesScale"][value="peak"]');
    await lp.keyboard.press("ArrowDown");
    await lp.waitForTimeout(100);
    const text = await readoutText(id);
    await lp.keyboard.press("Escape");
    const counted = await dOf();
    const want = readoutOf(id, 2010, "works");
    return [(await lp.getAttribute("#lifecycles-area", "data-scale")) === "works" && counted !== peak && before === readoutOf(id, 2010, "peak") && text === want && /^2010 works [\d,.]+ core top works [\d,.]+$/.test(text), { before, text, want }];
  });
  // each panel's top: all works' maximum up to the last measured year, never below top works'
  const topOf = (id) => Math.max(maxOf(imp.programmes[String(id)].U), maxOf(imp.programmes[String(id)].T));
  await step("in works per million both lines of every panel share one square-root axis: all works reach the top, and every point of either line sits at the square root of its count over the top, so a sixteenth of the top is at a quarter of the height, within a pixel", async () => {
    const plots = (await linesOf()).map((q) => ({ ...q, scale: "works" }));
    const off = worstOff(plots, (q, _key, v) => Math.sqrt(v / topOf(q.id)));
    // all works' highest point at the plot's top
    const atTop = plots.filter((q) => Math.abs(Math.min(...q.i.main.map((pt) => pt.y)) - q.top) <= 1).length;
    // top works stay below all works' top in every panel
    const low = programmes.filter((p) => maxOf(imp.programmes[String(p.id)].T) < topOf(p.id)).length;
    return [plots.length === programmes.length && off.worst <= 1 && atTop === programmes.length && low === programmes.length, { ...off, atTop, low }];
  });
  await step("in works per million every panel draws a dotted tick at a quarter of its plot's height, labelled with a sixteenth of its top as a count, clear of the top value", async () => {
    const ticks = await lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => {
      const svg = p.querySelector(".lc-plot"), year = svg.querySelector(".lc-year"), line = svg.querySelector(".lc-tickline"), label = svg.querySelector(".lc-tickvalue"), top = svg.querySelector(".lc-top");
      if (!line || !label || !top) return { id: Number(p.dataset.id), missing: true };
      const b = label.getBoundingClientRect(), t = top.getBoundingClientRect(), s = svg.getBoundingClientRect();
      const apart = b.left >= t.right || b.top >= t.bottom;
      return { id: Number(p.dataset.id), y: Number(line.getAttribute("y1")), top: Number(year.getAttribute("y1")), base: Number(year.getAttribute("y2")), dash: getComputedStyle(line).strokeDasharray, text: label.textContent, aboveBy: s.top + Number(line.getAttribute("y1")) - b.bottom, visible: label.checkVisibility(), apart };
    }));
    const wrong = ticks.filter((k) => k.missing || Math.abs(k.base - k.y - 0.25 * (k.base - k.top)) > 0.5 || k.dash === "none" || k.text !== countOf(topOf(k.id) / 16) || !k.visible || !k.apart || k.aboveBy < -1 || k.aboveBy > 6);
    return [ticks.length === programmes.length && wrong.length === 0, wrong.length ? wrong.slice(0, 3) : ticks.slice(0, 3).map((k) => k.text)];
  });
  await step("in works per million each line is one path at full opacity, with no faint stretch", uniform);
  await step("the readout still reports a year before the programme's first year, its counts as the data give them", async () => {
    // the latest-starting programme with works counted ten years before its first year
    const p = programmes.filter((q) => (imp.programmes[String(q.id)].U[q.startYear - 10 - firstYear] ?? 0) > 0).sort((a, b) => b.startYear - a.startYear)[0];
    const year = p.startYear - 10;
    await lp.mouse.move(...(await yearPoint(p.id, year)));
    await lp.waitForTimeout(100);
    const text = await readoutText(p.id);
    const want = readoutOf(p.id, year, "works");
    return [text === want && !text.includes("–"), { name: p.name, text, want }];
  });
  await step("in works per million every panel prints its axis's top value, all works' maximum as a count, at the top left of its plot", async () => {
    const tops = await lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => {
      const svg = p.querySelector(".lc-plot"), t = svg.querySelector(".lc-top"), year = svg.querySelector(".lc-year");
      if (!t) return { id: Number(p.dataset.id), text: null };
      const b = t.getBoundingClientRect(), s = svg.getBoundingClientRect();
      return { id: Number(p.dataset.id), text: t.textContent, left: b.left - s.left, below: b.top - (s.top + Number(year.getAttribute("y1"))), width: s.width, visible: t.checkVisibility() };
    }));
    const wrong = tops.filter((t) => t.text !== countOf(maxOf(imp.programmes[String(t.id)].U)) || !t.visible || t.left > 0.1 * t.width || t.below < -2 || t.below > 6);
    return [tops.length === programmes.length && wrong.length === 0, wrong.length ? wrong.slice(0, 3) : tops.slice(0, 3).map((t) => t.text)];
  });
  await step("group by none and sort by name lists the panels by name without headings", async () => {
    await lp.selectOption("#lifecyclesGroup", "none");
    await lp.selectOption("#lifecyclesSort", "name");
    const named = await lp.evaluate(() => ({ headings: document.querySelectorAll("#lifecycles-area .lc-heading").length, names: [...document.querySelectorAll("#lifecycles-area .lc-name")].map((e) => e.textContent) }));
    return [named.names.length === programmes.length && named.headings === 0 && named.names.join("|") === named.names.toSorted((a, b) => a.localeCompare(b, "en")).join("|"), named.names.slice(0, 4)];
  });
  await step("group by decade heads each decade, earliest first", async () => {
    await lp.selectOption("#lifecyclesGroup", "decade");
    await lp.selectOption("#lifecyclesSort", "kept");
    const decades = await lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-heading")].map((h) => h.textContent));
    return [decades.length > 3 && decades.every((d) => /^\d{3}0s$/.test(d)) && decades.join() === decades.toSorted().join(), decades];
  });
  await step("the scale, grouping and order survive a reload", async () => {
    await lp.reload({ waitUntil: "load" });
    await ready(lp);
    const kept = await lp.evaluate(() => ({ scale: document.getElementById("lifecycles-area").dataset.scale, radio: document.querySelector('input[name="lifecyclesScale"]:checked').value, group: document.getElementById("lifecyclesGroup").value, sort: document.getElementById("lifecyclesSort").value, tops: document.querySelectorAll("#lifecycles-area .lc-top").length }));
    await openDisplay(lp);
    await lp.check('input[name="lifecyclesScale"][value="peak"]');
    await lp.click("#displayButton");
    await lp.selectOption("#lifecyclesGroup", "none");
    await lp.selectOption("#lifecyclesSort", "start");
    return [kept.scale === "works" && kept.radio === "works" && kept.tops === programmes.length && kept.group === "decade" && kept.sort === "kept", kept];
  });
  await step("an older page's stored “absolute” scale reads as relative to peak, with no top values", async () => {
    await lp.evaluate(() => localStorage.setItem("lifecycles-scale", "absolute"));
    await lp.reload({ waitUntil: "load" });
    await ready(lp);
    const old = await lp.evaluate(() => ({ scale: document.getElementById("lifecycles-area").dataset.scale, radio: document.querySelector('input[name="lifecyclesScale"]:checked')?.value, tops: document.querySelectorAll("#lifecycles-area .lc-top").length }));
    await lp.evaluate(() => localStorage.removeItem("lifecycles-scale"));
    return [old.scale === "peak" && old.radio === "peak" && old.tops === 0, old];
  });

  await step("Tab walks the panels in the order they are displayed, after a sort change", async () => {
    await lp.selectOption("#lifecyclesSort", "uptake");
    // the reading order: row by row, left to right
    const shown = await lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => { const r = p.getBoundingClientRect(); return { id: Number(p.dataset.id), top: Math.round(r.top + scrollY), left: Math.round(r.left) }; }).sort((a, b) => a.top - b.top || a.left - b.left).map((p) => p.id));
    await lp.focus(`#lifecycles-area .lc-panel[data-id="${shown[0]}"]`);
    const walked = [shown[0]];
    for (let i = 1; i < shown.length; i++) {
      await lp.keyboard.press("Tab");
      walked.push(await lp.evaluate(() => Number(document.activeElement?.dataset.id)));
    }
    await lp.evaluate(() => document.activeElement.blur());
    await lp.selectOption("#lifecyclesSort", "start");
    const at = walked.findIndex((id, i) => id !== shown[i]);
    return [shown.length === programmes.length && at === -1, at === -1 ? walked.length : { at, walked: walked[at], shown: shown[at] }];
  });

  // a hidden category hides its panels and its heading; the search fades
  await step("a hidden category hides its panels and, grouped by category, its heading", async () => {
    const cat = data.categories[0];
    await lp.selectOption("#lifecyclesGroup", "category");
    await lp.click(`.categories button[data-category="${cat}"]`);
    const hid = await lp.evaluate((cat) => {
      const data = JSON.parse(document.getElementById("viz-data").textContent);
      const ofCat = new Set(data.paradigms.filter((p) => p.category === cat).map((p) => String(p.id)));
      const panels = [...document.querySelectorAll("#lifecycles-area .lc-panel")];
      return { panels: panels.length, hidden: panels.filter((p) => ofCat.has(p.dataset.id)).every((p) => !p.checkVisibility()), others: panels.filter((p) => !ofCat.has(p.dataset.id)).every((p) => p.checkVisibility()), headings: [...document.querySelectorAll("#lifecycles-area .lc-heading")].filter((h) => h.checkVisibility()).map((h) => h.textContent) };
    }, cat);
    await lp.click(`.categories button[data-category="${cat}"]`);
    await lp.selectOption("#lifecyclesGroup", "none");
    return [hid.panels > 0 && hid.hidden && hid.others && !hid.headings.includes(cat) && hid.headings.length === data.categories.length - 1, hid];
  });
  await step("the search fades the panels that do not match as the river fades their bands, and hides none", async () => {
    // the river, made the first time its tab opens, is kept current while hidden
    await lp.click("#tab-river");
    await lp.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 }).catch(() => {});
    await lp.click("#tab-lifecycles");
    await lp.fill("#search", "Gaia");
    await lp.waitForTimeout(400);
    const faded = await lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => {
      const bar = document.querySelector(`#river-area .pbar[data-id="${p.dataset.id}"][tabindex]`);
      return { name: p.querySelector(".lc-name").textContent, o: Number(getComputedStyle(p).opacity), bar: Number(bar?.style.getPropertyValue("--o")), shown: p.checkVisibility() };
    }));
    await lp.fill("#search", "");
    const out = faded.filter((f) => f.o < 1);
    return [faded.length > 1 && faded.every((f) => f.shown) && faded.filter((f) => f.o === 1).map((f) => f.name).join() === "Gaia Theory" && out.length === faded.length - 1 && out.every((f) => Math.abs(f.o - f.bar) < 1e-6), out.slice(0, 2)];
  });
  await ctx.close();

  // Fitted: the select (its label, only in this view, its three options, disabled ungrouped,
  // keeping its value). In rows: one row per group, one width for every panel fitted to the fullest
  // row, a year's rule at one x down each column, the keyboard along the rows, a selection by decade
  // leaving every panel in place with its works apart in the narrow plot, the choice across a
  // reload, a hidden fullest category taking its row away and widening the rest, and below the
  // minimum width the rows scrolling sideways together. In columns: one column per group in group
  // order, each at one left with its panels top-down in sort order, no headings by category and
  // headings by decade, one width from the number of columns, the keyboard down each column, a
  // selection leaving every panel in place, a hidden category taking its column away and widening
  // the rest, and the choice across a reload. The lines' widths, and the old checkbox's stored choice
  const ROW_MIN = 80, ROW_GAP = 12; // FIT_MIN and FIT_GAP in src/lib/lifecycles.ts
  const rc = await browser.newContext({ viewport: { width: 1500, height: 1100 } });
  const rp = await rc.newPage();
  rp.setDefaultTimeout(5000);
  rp.on("pageerror", (e) => errors.push(String(e)));
  rp.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  // the shown groups' shown panels in a row (their tops, their plots' left, right and height, and
  // the width of their column, the panel less the 9 px it reaches past it on each side), the
  // area's content box and its sideways scroll
  const rowsOf = (pg) =>
    pg.evaluate(() => {
      const area = document.getElementById("lifecycles-area"), cs = getComputedStyle(area), a = area.getBoundingClientRect();
      const padL = parseFloat(cs.paddingLeft);
      return {
        inRows: area.classList.contains("in-rows"),
        left0: a.left + padL,
        avail: area.clientWidth - padL - parseFloat(cs.paddingRight),
        scroll: [area.scrollWidth, area.clientWidth],
        groups: [...document.querySelectorAll("#lifecycles-area .lc-group")].filter((g) => g.checkVisibility()).map((g) => ({
          heading: g.querySelector(".lc-heading")?.textContent ?? null,
          headingLeft: g.querySelector(".lc-heading")?.getBoundingClientRect().left,
          panels: [...g.querySelectorAll(".lc-grid .lc-panel")].filter((p) => p.checkVisibility()).map((p) => {
            const r = p.getBoundingClientRect(), s = p.querySelector(".lc-plot").getBoundingClientRect();
            return { id: Number(p.dataset.id), top: Math.round(r.top + scrollY), bottom: r.bottom + scrollY, left: s.left, right: s.right, w: r.width - 18, h: s.height };
          }),
        })),
      };
    });
  const oneRowEach = (r) => r.groups.every((g) => new Set(g.panels.map((p) => p.top)).size === 1);
  const fullest = (r) => Math.max(...r.groups.map((g) => g.panels.length));
  const fitted = (r) => Math.max(ROW_MIN, Math.floor((r.avail - (fullest(r) - 1) * ROW_GAP) / fullest(r)));
  await rp.goto(`${base}#lifecycles`, { waitUntil: "load" });
  await ready(rp);
  await step("Fit into shows in the Lifecycles view and in no other, offers One column each, Lines and One row each, starts on One column each by category and is disabled while ungrouped", async () => {
    const fitState = () => rp.evaluate(() => {
      const select = document.getElementById("lifecyclesFit");
      return { label: select?.closest("label")?.firstChild?.textContent.trim(), options: [...(select?.options ?? [])].map((o) => [o.value, o.textContent]), value: select?.value, disabled: select?.disabled, group: document.getElementById("lifecyclesGroup").value };
    });
    const here = await fitState();
    const shown = await rp.isVisible("#lifecyclesFit");
    await rp.click('.view-switch [data-view="river"]');
    const elsewhere = await rp.isVisible("#lifecyclesFit");
    await rp.click('.view-switch [data-view="lifecycles"]');
    await rp.selectOption("#lifecyclesGroup", "none");
    const none = await fitState();
    const options = JSON.stringify([["columns", "One column each"], ["lines", "Lines"], ["rows", "One row each"]]);
    return [shown && here.label === "Fit into" && JSON.stringify(here.options) === options && here.value === "columns" && !here.disabled && here.group === "category" && none.disabled && none.value === "columns" && !elsewhere && (await rp.locator("#lifecyclesRows").count()) === 0, { here, none, elsewhere }];
  });
  await step("grouped, One row each sets each group in one row, every panel of a group at one top; ungrouped again the select is disabled, keeps its choice and wraps", async () => {
    await rp.selectOption("#lifecyclesGroup", "category");
    const enabled = !(await rp.isDisabled("#lifecyclesFit"));
    await rp.selectOption("#lifecyclesFit", "rows");
    const on = await rowsOf(rp);
    await rp.selectOption("#lifecyclesGroup", "none");
    const none = { disabled: await rp.isDisabled("#lifecyclesFit"), checked: (await rp.inputValue("#lifecyclesFit")) === "rows", rows: await rowsOf(rp) };
    await rp.selectOption("#lifecyclesGroup", "category");
    const tops = on.groups.map((g) => [g.heading, [...new Set(g.panels.map((p) => p.top))].length]);
    const wrapped = new Set(none.rows.groups[0].panels.map((p) => p.top)).size;
    return [enabled && on.inRows && on.groups.length === data.categories.length && on.groups.flatMap((g) => g.panels).length === programmes.length && oneRowEach(on) && none.disabled && none.checked && !none.rows.inRows && wrapped > 1 && (await rp.isEnabled("#lifecyclesFit")), { enabled, tops, none: { disabled: none.disabled, checked: none.checked, inRows: none.rows.inRows, wrapped } }];
  });
  await step("in rows every panel has one width, the fullest row filling the area's width and none spilling past it", async () => {
    // wide enough for the fullest row to fit at 20 px above the minimum width: the viewport less
    // the area's width is the page's chrome around it
    const before = await rowsOf(rp);
    const n = fullest(before);
    await rp.setViewportSize({ width: Math.ceil(1500 - before.avail + n * (ROW_MIN + 20) + (n - 1) * ROW_GAP), height: 1100 });
    await rp.waitForTimeout(200);
    const r = await rowsOf(rp);
    await rp.setViewportSize({ width: 1500, height: 1100 });
    await rp.waitForTimeout(200);
    const ws = r.groups.flatMap((g) => g.panels.map((p) => p.w));
    const right = Math.max(...r.groups.flatMap((g) => g.panels.map((p) => p.right)));
    return [Math.max(...ws) - Math.min(...ws) < 0.5 && Math.abs(ws[0] - fitted(r)) < 0.5 && fitted(r) > ROW_MIN && right <= r.left0 + r.avail + 0.5, { widths: [Math.min(...ws), Math.max(...ws)], want: fitted(r), right, edge: r.left0 + r.avail }];
  });
  await step("in rows a year's rule falls at one x down each column, and on that year in every panel", async () => {
    const r = await rowsOf(rp);
    const over = r.groups[1].panels[1].id;
    // the second row's second plot at its own 1975 gridline
    const at = await rp.evaluate((id) => {
      const svg = document.querySelector(`#lifecycles-area .lc-grid .lc-panel[data-id="${id}"] .lc-plot`);
      svg.scrollIntoView({ block: "center" });
      const b = svg.getBoundingClientRect();
      return [b.left + Number(svg.querySelectorAll(".lc-year")[1].getAttribute("x1")), b.top + b.height / 2];
    }, over);
    await rp.mouse.move(at[0], at[1]);
    const rules = await rp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-group")].filter((g) => g.checkVisibility()).map((g) => [...g.querySelectorAll(".lc-grid .lc-panel")].filter((p) => p.checkVisibility()).map((p) => {
      const svg = p.querySelector(".lc-plot"), rule = svg.querySelector(".lc-rule"), x1 = Number(rule.getAttribute("x1"));
      return { visible: rule.getAttribute("visibility") === "visible", x: svg.getBoundingClientRect().left + x1, off: Math.abs(x1 - Number(svg.querySelectorAll(".lc-year")[1].getAttribute("x1"))) };
    })));
    await rp.mouse.move(5, 5);
    const columns = Math.max(...rules.map((row) => row.length));
    const spread = Array.from({ length: columns }, (_, k) => { const xs = rules.map((row) => row[k]?.x).filter((x) => x !== undefined); return Math.max(...xs) - Math.min(...xs); });
    const all = rules.flat();
    return [r.inRows && oneRowEach(r) && rules.length > 1 && all.every((q) => q.visible && q.off < 0.6) && spread.every((s) => s < 0.6) && rules.filter((row) => row.length > 1).length > 1, { inRows: r.inRows, rows: rules.length, spread: spread.map((s) => +s.toFixed(2)), worst: Math.max(...all.map((q) => q.off)) }];
  });
  await step("in rows Tab runs along each row, left to right, then on to the next", async () => {
    const r = await rowsOf(rp);
    const want = r.groups.flatMap((g) => g.panels.toSorted((a, b) => a.left - b.left).map((p) => p.id)).slice(0, r.groups[0].panels.length + 3);
    await rp.focus(`#lifecycles-area .lc-grid .lc-panel[data-id="${want[0]}"]`);
    const seen = [await rp.evaluate(() => Number(document.activeElement.dataset.id))];
    for (let i = 1; i < want.length; i++) {
      await rp.keyboard.press("Tab");
      seen.push(await rp.evaluate(() => Number(document.activeElement.dataset.id)));
    }
    await rp.evaluate(() => document.activeElement.blur());
    return [seen.join() === want.join(), { seen, want }];
  });
  await step("in rows by decade a selected programme stays in its row at its size, no panel moving and none added, outlined, its works below its baseline apart in the narrow plot and their reference on hover; Escape clears it", async () => {
    await rp.selectOption("#lifecyclesGroup", "decade");
    // the programme with the most works of its own
    const count = (id) => data.works.filter((w) => w.anchorId === id).length;
    const id = programmes.map((p) => p.id).sort((a, b) => count(b) - count(a))[0];
    const before = await boxesOf(rp);
    await rp.click(`#lifecycles-area .lc-grid .lc-panel[data-id="${id}"] .lc-name`);
    await rp.waitForTimeout(150);
    const after = await boxesOf(rp);
    const changed = moved(before, after);
    const k = await worksOf(rp, id);
    const sel = await selectedIds(rp);
    // the mark brought into the viewport first: the panel may lie in a row below it
    const at = await rp.evaluate((id) => { const m = document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"] .pwork .pwork-mark`); m?.scrollIntoView({ block: "center", inline: "center" }); const b = m?.getBoundingClientRect(); return b ? [b.left + b.width / 2, b.top + b.height / 2] : [5, 5]; }, id);
    await rp.mouse.move(...at);
    await rp.waitForTimeout(100);
    const tip = { shown: await rp.isVisible(".work-tip"), text: await rp.textContent(".work-tip") };
    const first = data.works.filter((w) => w.anchorId === id).sort((a, b) => a.year - b.year)[0];
    await rp.mouse.move(5, 5);
    const selHash = hash(rp), name = await rp.textContent("#panel h2");
    await rp.keyboard.press("Escape");
    const cleared = { sel: (await selectedIds(rp)).length, works: await rp.locator("#lifecycles-area .pwork").count(), hash: hash(rp) };
    await rp.selectOption("#lifecyclesGroup", "category");
    return [count(id) >= 5 && k.w < 140 && after.n === before.n && changed.length === 0 && sel.join() === String(id) && worksFit(k, count(id)) && tip.shown && tip.text.includes(`(${first.year}`) && selHash === `#lifecycles/p${id}` && name === nameOf(id) && cleared.sel === 0 && cleared.works === 0 && cleared.hash === "#lifecycles", { id, panels: [before.n, after.n], changed: changed.slice(0, 3), sel, k, tip, selHash, cleared }];
  });
  await step("One row each and the grouping survive a reload", async () => {
    await rp.reload({ waitUntil: "load" });
    await ready(rp);
    const r = await rowsOf(rp);
    const kept = { fit: await rp.inputValue("#lifecyclesFit"), group: await rp.inputValue("#lifecyclesGroup"), stored: await rp.evaluate(() => localStorage.getItem("lifecycles-fit")) };
    return [kept.fit === "rows" && kept.stored === "rows" && kept.group === "category" && r.inRows && oneRowEach(r) && r.groups.length === data.categories.length, { ...kept, inRows: r.inRows }];
  });
  await step("in rows a hidden category takes its row away, and with the fullest gone every other panel widens to fit the new fullest", async () => {
    const before = await rowsOf(rp);
    const most = fullest(before);
    const gone = before.groups.filter((g) => g.panels.length === most).map((g) => g.heading);
    for (const cat of gone) await rp.click(`.categories button[data-category="${cat}"]`);
    const after = await rowsOf(rp);
    for (const cat of gone) await rp.click(`.categories button[data-category="${cat}"]`);
    const restored = await rowsOf(rp);
    const w = (r) => r.groups[0].panels[0].w;
    return [gone.length > 0 && after.groups.length === before.groups.length - gone.length && after.groups.every((g) => !gone.includes(g.heading)) && oneRowEach(after) && fullest(after) < most && w(after) > w(before) && Math.abs(w(after) - fitted(after)) < 0.5 && Math.abs(w(restored) - w(before)) < 0.5, { gone, before: w(before), after: w(after), want: fitted(after), restored: w(restored) }];
  });
  await step("below the minimum width the rows keep it and scroll sideways together, each column aligned and the headings in place", async () => {
    await rp.setViewportSize({ width: 900, height: 1100 });
    await rp.waitForTimeout(200);
    const r = await rowsOf(rp);
    await rp.evaluate(() => { document.getElementById("lifecycles-area").scrollLeft = 40; });
    await rp.waitForTimeout(100);
    const s = await rowsOf(rp);
    await rp.evaluate(() => { document.getElementById("lifecycles-area").scrollLeft = 0; });
    await rp.setViewportSize({ width: 1500, height: 1100 });
    const ws = r.groups.flatMap((g) => g.panels.map((p) => p.w));
    const columns = fullest(s);
    const spread = Array.from({ length: columns }, (_, k) => { const xs = s.groups.map((g) => g.panels[k]?.left).filter((x) => x !== undefined); return Math.max(...xs) - Math.min(...xs); });
    const moved = r.groups[0].panels[0].left - s.groups[0].panels[0].left;
    return [ws.every((w) => Math.abs(w - ROW_MIN) < 0.5) && r.scroll[0] > r.scroll[1] && Math.abs(moved - 40) < 0.5 && spread.every((x) => x < 0.5) && s.groups.every((g, i) => Math.abs(g.headingLeft - r.groups[i].headingLeft) < 0.5), { widths: [Math.min(...ws), Math.max(...ws)], scroll: r.scroll, moved, spread: Math.max(...spread) }];
  });

  // In columns: the shown groups' shown panels, each group's heading (its name, whether it is
  // drawn, and its box when it is), and the area's content box
  const columnsOf = (pg) =>
    pg.evaluate(() => {
      const area = document.getElementById("lifecycles-area"), cs = getComputedStyle(area), a = area.getBoundingClientRect();
      const padL = parseFloat(cs.paddingLeft);
      const box = (el) => { const r = el.getBoundingClientRect(); return { top: r.top + scrollY, bottom: r.bottom + scrollY, left: r.left, right: r.right, w: r.width }; };
      return {
        fit: area.dataset.fit,
        inColumns: area.classList.contains("in-columns"),
        left0: a.left + padL,
        avail: area.clientWidth - padL - parseFloat(cs.paddingRight),
        groups: [...area.querySelectorAll(".lc-group")].filter((g) => g.checkVisibility()).map((g) => {
          const h = g.querySelector(".lc-heading");
          return {
            heading: h?.textContent ?? null,
            label: g.getAttribute("aria-labelledby") ? document.getElementById(g.getAttribute("aria-labelledby"))?.textContent : null,
            drawn: h?.checkVisibility() ?? false,
            head: h?.checkVisibility() ? box(h) : null,
            panels: [...g.querySelectorAll(".lc-grid .lc-panel")].filter((p) => p.checkVisibility()).map((p) => {
              const r = p.getBoundingClientRect(), s = p.querySelector(".lc-plot").getBoundingClientRect();
              return { id: Number(p.dataset.id), top: r.top + scrollY, bottom: r.bottom + scrollY, left: s.left, right: s.right, w: r.width - 18, h: s.height };
            }),
          };
        }),
      };
    });
  const byStart = (a, b) => a.startYear - b.startYear || a.name.localeCompare(b.name, "en");
  const wantColumns = (cats) => cats.map((c) => programmes.filter((p) => p.category === c).toSorted(byStart).map((p) => p.id));
  const columnWidth = (c) => Math.max(ROW_MIN, Math.min(300, Math.floor((c.avail - (c.groups.length - 1) * ROW_GAP) / c.groups.length)));
  const lefts = (c) => c.groups.map((g) => g.panels.map((p) => p.left));
  await step("One column each sets each group in one column, left to right in group order, its panels down it in sort order from one top, every panel of a column at one left", async () => {
    await rp.selectOption("#lifecyclesFit", "columns");
    const c = await columnsOf(rp);
    const ids = c.groups.map((g) => g.panels.map((p) => p.id));
    const ls = lefts(c);
    const oneLeft = ls.every((x) => Math.max(...x) - Math.min(...x) < 0.5);
    const leftToRight = ls.every((x, i) => i === 0 || x[0] > ls[i - 1][0] + ROW_MIN);
    const topDown = c.groups.every((g) => g.panels.every((p, i) => i === 0 || p.top >= g.panels[i - 1].bottom - 1));
    const oneTop = Math.max(...c.groups.map((g) => g.panels[0].top)) - Math.min(...c.groups.map((g) => g.panels[0].top)) < 0.5;
    return [c.inColumns && c.fit === "columns" && c.groups.map((g) => g.heading).join("|") === data.categories.join("|") && JSON.stringify(ids) === JSON.stringify(wantColumns(data.categories)) && oneLeft && leftToRight && topDown && oneTop, { inColumns: c.inColumns, headings: c.groups.map((g) => g.heading), oneLeft, leftToRight, topDown, oneTop, first: ids[0] }];
  });
  await step("in columns by category no heading is drawn, each column still labelled by its category; by decade every column has its heading above its panels, in one row; in rows and lines by category the headings stay", async () => {
    const byCat = await columnsOf(rp);
    await rp.selectOption("#lifecyclesGroup", "decade");
    const byDecade = await columnsOf(rp);
    await rp.selectOption("#lifecyclesFit", "rows");
    await rp.selectOption("#lifecyclesGroup", "category");
    const rows = await columnsOf(rp);
    await rp.selectOption("#lifecyclesFit", "lines");
    const lines = await columnsOf(rp);
    await rp.selectOption("#lifecyclesFit", "columns");
    const drawn = (c) => c.groups.filter((g) => g.drawn).length;
    const decadeHeads = byDecade.groups.every((g) => g.head && g.panels[0].top >= g.head.bottom - 1) && Math.max(...byDecade.groups.map((g) => g.head?.top ?? 0)) - Math.min(...byDecade.groups.map((g) => g.head?.top ?? 0)) < 0.5;
    const saw = (c) => ({ groups: c.groups.length, drawn: drawn(c), labels: c.groups.map((g) => g.label).slice(0, 3) });
    return [byCat.groups.length === data.categories.length && drawn(byCat) === 0 && byCat.groups.map((g) => g.label).join("|") === data.categories.join("|") && byDecade.inColumns && byDecade.groups.length > 3 && drawn(byDecade) === byDecade.groups.length && decadeHeads && drawn(rows) === data.categories.length && drawn(lines) === data.categories.length, { byCat: saw(byCat), byDecade: saw(byDecade), decadeHeads, rows: saw(rows), lines: saw(lines) }];
  });
  await step("in columns every panel has one width, set by the number of columns, the columns side by side filling the area's width", async () => {
    const c = await columnsOf(rp);
    const ws = c.groups.flatMap((g) => g.panels.map((p) => p.w));
    const right = Math.max(...c.groups.flatMap((g) => g.panels.map((p) => p.right)));
    const edge = c.left0 + c.avail;
    return [ws.length === programmes.length && Math.max(...ws) - Math.min(...ws) < 0.5 && Math.abs(ws[0] - columnWidth(c)) < 0.5 && columnWidth(c) > ROW_MIN && right <= edge + 0.5 && right >= edge - c.groups.length - 2, { widths: [Math.min(...ws), Math.max(...ws)], want: columnWidth(c), right, edge }];
  });
  await step("in columns Tab runs down each column, top to bottom, then on to the next", async () => {
    const c = await columnsOf(rp);
    const want = [...c.groups[0].panels.map((p) => p.id), ...c.groups[1].panels.slice(0, 3).map((p) => p.id)];
    await rp.focus(`#lifecycles-area .lc-grid .lc-panel[data-id="${want[0]}"]`);
    const seen = [await rp.evaluate(() => Number(document.activeElement.dataset.id))];
    for (let i = 1; i < want.length; i++) {
      await rp.keyboard.press("Tab");
      seen.push(await rp.evaluate(() => Number(document.activeElement.dataset.id)));
    }
    await rp.evaluate(() => document.activeElement.blur());
    return [seen.join() === want.join(), { seen, want }];
  });
  await step("in columns a selected programme stays in its column at its size, no panel moving and none added, its panel marked and its works drawn; Escape clears it", async () => {
    // the lowest panel with works of its own in a column after the first, pressed with the page scrolled to it
    const c = await columnsOf(rp);
    const id = c.groups.slice(1).flatMap((g) => g.panels).filter((p) => data.works.some((w) => w.anchorId === p.id)).sort((a, b) => b.top - a.top)[0].id;
    const before = await boxesOf(rp);
    await rp.click(`#lifecycles-area .lc-grid .lc-panel[data-id="${id}"] .lc-name`);
    await rp.waitForTimeout(300);
    const after = await boxesOf(rp);
    const changed = moved(before, after);
    const k = await worksOf(rp, id);
    const sel = await selectedIds(rp);
    const selHash = hash(rp);
    await rp.keyboard.press("Escape");
    const cleared = { sel: (await selectedIds(rp)).length, works: await rp.locator("#lifecycles-area .pwork").count(), hash: hash(rp) };
    const works = data.works.filter((w) => w.anchorId === id).length;
    return [after.n === before.n && changed.length === 0 && sel.join() === String(id) && worksFit(k, works) && selHash === `#lifecycles/p${id}` && cleared.sel === 0 && cleared.works === 0 && cleared.hash === "#lifecycles", { id, panels: [before.n, after.n], changed: changed.slice(0, 3), sel, k, selHash, cleared }];
  });
  await step("the lines are 1.5 px in a wrapped panel and 1.25 px in a fitted one, a selected panel's too, the dash kept", async () => {
    const widthsOf = () => rp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].filter((p) => p.checkVisibility()).map((p) => {
      const i = getComputedStyle(p.querySelector(".lc-i")), g = getComputedStyle(p.querySelector(".lc-g"));
      return { selected: p.getAttribute("aria-pressed") === "true", widths: `${i.strokeWidth} ${g.strokeWidth}`, dash: g.strokeDasharray };
    }));
    const id = programmes[0].id;
    await rp.click(`#lifecycles-area .lc-grid .lc-panel[data-id="${id}"] .lc-name`);
    const fitted = await widthsOf();
    await rp.keyboard.press("Escape");
    await rp.selectOption("#lifecyclesGroup", "none");
    await rp.click(`#lifecycles-area .lc-panel[data-id="${id}"] .lc-name`);
    const lines = await widthsOf();
    await rp.keyboard.press("Escape");
    await rp.selectOption("#lifecyclesGroup", "category");
    const kinds = (ws) => ({ widths: [...new Set(ws.map((w) => w.widths))], selected: ws.filter((w) => w.selected).length, dash: [...new Set(ws.map((w) => w.dash))] });
    const f = kinds(fitted), l = kinds(lines);
    return [f.widths.join() === "1.25px 1.25px" && f.selected === 1 && l.widths.join() === "1.5px 1.5px" && l.selected === 1 && [...f.dash, ...l.dash].every((x) => x === "4px, 3px"), { fitted: f, lines: l }];
  });
  await step("in columns a hidden category takes its column away and every other panel widens to fit the columns left", async () => {
    const before = await columnsOf(rp);
    const cat = data.categories[0];
    await rp.click(`.categories button[data-category="${cat}"]`);
    const after = await columnsOf(rp);
    await rp.click(`.categories button[data-category="${cat}"]`);
    const restored = await columnsOf(rp);
    const w = (c) => c.groups[0].panels[0].w;
    const one = (c) => { const ws = c.groups.flatMap((g) => g.panels.map((p) => p.w)); return Math.max(...ws) - Math.min(...ws) < 0.5; };
    return [after.groups.length === before.groups.length - 1 && !after.groups.some((g) => g.heading === cat) && w(after) > w(before) && Math.abs(w(after) - columnWidth(after)) < 0.5 && one(after) && Math.abs(w(restored) - w(before)) < 0.5 && restored.groups.length === before.groups.length, { before: w(before), after: w(after), want: columnWidth(after), restored: w(restored), groups: after.groups.length }];
  });
  await step("One column each survives a reload", async () => {
    await rp.reload({ waitUntil: "load" });
    await ready(rp);
    const c = await columnsOf(rp);
    const kept = { fit: await rp.inputValue("#lifecyclesFit"), stored: await rp.evaluate(() => localStorage.getItem("lifecycles-fit")) };
    return [kept.fit === "columns" && kept.stored === "columns" && c.inColumns && c.groups.length === data.categories.length, { ...kept, inColumns: c.inColumns }];
  });
  await step("fitted, hovering bands in the river leaves the hidden panels' size alone", async () => {
    const width = () => rp.evaluate(() => document.getElementById("lifecycles-area").style.getPropertyValue("--lc-w"));
    const before = await width();
    await rp.click("#tab-river");
    await rp.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 });
    await rp.evaluate(() => document.getElementById("river-area").scrollIntoView({ block: "center" }));
    const box = await rp.locator("#river-area").boundingBox();
    const named = [];
    for (let i = 1; i < 8; i++) {
      await rp.mouse.move(box.x + box.width * 0.6, box.y + (box.height * i) / 8);
      await rp.waitForTimeout(REST);
      named.push(await rp.textContent("#panel h2"));
    }
    const hidden = await width();
    await rp.mouse.move(2, 2);
    await rp.click("#tab-lifecycles");
    await rp.waitForTimeout(200);
    const hovered = new Set(named.filter((n) => names.has(n))).size;
    return [before !== "" && hovered > 0 && hidden === before && (await width()) === before, { before, hidden, after: await width(), hovered }];
  });
  await step("an older page's stored In rows reads as One row each once and is then removed, a stored fit winning over it; an older stored scale reads as the default", async () => {
    const mc = await browser.newContext({ viewport: { width: 1500, height: 1100 } });
    const mg = await mc.newPage();
    mg.setDefaultTimeout(5000);
    await mg.goto(`${base}#lifecycles`, { waitUntil: "load" });
    await ready(mg);
    const state = () => mg.evaluate(() => ({ fit: document.getElementById("lifecyclesFit")?.value, inRows: document.getElementById("lifecycles-area").classList.contains("in-rows"), old: localStorage.getItem("lifecycles-rows"), stored: localStorage.getItem("lifecycles-fit"), scale: document.getElementById("lifecycles-area").dataset.scale, radio: document.querySelector('input[name="lifecyclesScale"]:checked').value }));
    await mg.evaluate(() => { localStorage.clear(); localStorage.setItem("lifecycles-rows", "true"); localStorage.setItem("lifecycles-group", "decade"); localStorage.setItem("lifecycles-scale", "field"); });
    await mg.reload({ waitUntil: "load" });
    await ready(mg);
    const first = await state();
    await mg.evaluate(() => { localStorage.setItem("lifecycles-fit", "columns"); localStorage.setItem("lifecycles-rows", "true"); });
    await mg.reload({ waitUntil: "load" });
    await ready(mg);
    const second = await state();
    await mc.close();
    return [first.fit === "rows" && first.inRows && first.old === null && first.stored === "rows" && first.scale === "peak" && first.radio === "peak" && second.fit === "columns" && second.old === null && second.stored === "columns", { first, second }];
  });
  await rc.close();

  // a selection carried from the river; a discipline's selects no panel and stays selected
  const tc = await browser.newContext({ viewport: { width: 1500, height: 1100 } });
  const tp = await tc.newPage();
  tp.setDefaultTimeout(5000);
  tp.on("pageerror", (e) => errors.push(String(e)));
  const inView = (pg, id) => pg.evaluate((id) => { const r = document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"]`).getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; }, id);
  const far = programmes.at(-1).id;
  await step("a programme selected on the river arrives selected in the Lifecycles view, in sight", async () => {
    await tp.goto(`${base}#p${far}`, { waitUntil: "load" });
    await tp.click('.view-switch [data-view="lifecycles"]');
    await ready(tp);
    await tp.waitForTimeout(150);
    return [hash(tp) === `#lifecycles/p${far}` && (await tp.locator(`#lifecycles-area .lc-panel.is-selected[data-id="${far}"]`).count()) === 1 && (await inView(tp, far)), hash(tp)];
  });
  await step("returning to the Lifecycles view brings a programme selected on the river into sight", async () => {
    // the panel lowest on the page, selected on the river with the page at its top
    const low = await tp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => ({ id: Number(p.dataset.id), top: p.getBoundingClientRect().top + scrollY })).sort((a, b) => b.top - a.top)[0].id);
    await tp.evaluate((id) => (location.hash = `#p${id}`), low);
    await tp.waitForTimeout(150);
    await tp.evaluate(() => scrollTo(0, 0));
    await tp.click('.view-switch [data-view="lifecycles"]');
    await tp.waitForTimeout(150);
    return [hash(tp) === `#lifecycles/p${low}` && (await tp.locator(`#lifecycles-area .lc-panel.is-selected[data-id="${low}"]`).count()) === 1 && (await inView(tp, low)), { hash: hash(tp), scrollY: await tp.evaluate(() => scrollY) }];
  });
  await step("a discipline selected elsewhere selects no panel and stays selected", async () => {
    await tp.evaluate((id) => (location.hash = `#p${id}`), discipline.id);
    await tp.click('.view-switch [data-view="lifecycles"]');
    await tp.waitForTimeout(150);
    return [hash(tp) === `#lifecycles/p${discipline.id}` && (await tp.locator("#lifecycles-area .lc-panel").count()) > 0 && (await tp.locator("#lifecycles-area .lc-panel.is-selected").count()) === 0 && (await tp.textContent("#panel h2")) === discipline.name, hash(tp)];
  });
  const linked = programmes[3].id;
  await step("a deep link to the Lifecycles view selects its programme's panel, in sight", async () => {
    await tp.goto(`${base}#lifecycles/p${linked}`, { waitUntil: "load" });
    await tp.reload({ waitUntil: "load" });
    await ready(tp);
    await tp.waitForTimeout(150);
    return [(await tp.locator(`#lifecycles-area .lc-panel.is-selected[data-id="${linked}"]`).count()) === 1 && (await inView(tp, linked)), hash(tp)];
  });
  await step("every id in the Lifecycles view, grouped so its headings carry ids, starts with lifecycles-, and no id on the page is a hash token", async () => {
    await tp.selectOption("#lifecyclesGroup", "category");
    const inside = await tp.evaluate(() => [...document.querySelectorAll("#view-lifecycles [id]")].map((e) => e.id));
    const tokens = await tp.evaluate(() => [...document.querySelectorAll("[id]")].map((e) => e.id).filter((id) => /^(p\d+|q-[a-z0-9-]+|w\d+|r\d+|timeline|network|river|lifecycles|3d|graph)$/.test(id)));
    await tp.selectOption("#lifecyclesGroup", "none");
    const headings = inside.filter((id) => id.startsWith("lifecycles-group-")).length;
    return [headings === data.categories.length && inside.every((id) => id.startsWith("lifecycles-")) && tokens.length === 0, { headings, inside: inside.slice(0, 5), tokens: tokens.slice(0, 5) }];
  });
  await step("the Lifecycles view tells the keyboard's controls: in the panel's text and as the area's description", async () => {
    await tp.evaluate(() => (location.hash = "#lifecycles"));
    await tp.waitForTimeout(150);
    const how = await tp.textContent("#panel");
    const described = await tp.evaluate(() => { const a = document.getElementById("lifecycles-area"), ids = (a.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean); return ids.map((id) => document.getElementById(id)?.textContent ?? "").join(" "); });
    const told = (t) => /Tab/.test(t) && /Enter/.test(t) && /arrow keys/.test(t);
    return [told(how) && told(described), { panel: told(how), described }];
  });
  await tc.close();

  // both themes: uptake in the theme's palette, both lines at 3:1 or more against every ground they
  // are drawn on (the surface, the selected panel, and the peak band over each; hover only outlines), and
  // generativity in its category's hue, apart from uptake. Colours are read as a canvas paints them,
  // so color-mix and oklab come back as sRGB, and each ground is composited from the page down.
  const COLOUR_TOOLS = () => {
    const c2 = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
    const paintOver = (layers) => { c2.clearRect(0, 0, 1, 1); for (const l of layers) { c2.fillStyle = l; c2.fillRect(0, 0, 1, 1); } return [...c2.getImageData(0, 0, 1, 1).data.slice(0, 3)]; };
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const lum = (rgb) => rgb.map(lin).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
    const oklch = (rgb) => {
      const [r, g, b] = rgb.map(lin);
      const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
      const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
      return { L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, C: Math.hypot(A, B), h: Math.atan2(B, A) };
    };
    // the ground under a panel's plot: the page's surface and every background from the root down
    const groundOf = (panel) => {
      const layers = [getComputedStyle(document.documentElement).getPropertyValue("--bg").trim()];
      const chain = [];
      for (let e = panel; e; e = e.parentElement) chain.unshift(getComputedStyle(e).backgroundColor);
      const band = getComputedStyle(document.querySelector("#lifecycles-area .lc-peak")).fill;
      return { plain: paintOver([...layers, ...chain]), band: paintOver([...layers, ...chain, band]) };
    };
    return { paintOver, contrast, oklch, groundOf };
  };
  for (const scheme of ["light", "dark"]) {
    const cc = await browser.newContext({ viewport: { width: 1500, height: 1100 }, colorScheme: scheme });
    const pg = await cc.newPage();
    pg.setDefaultTimeout(5000);
    pg.on("pageerror", (e) => errors.push(String(e)));
    await pg.goto(`${base}#lifecycles`, { waitUntil: "load" });
    await ready(pg);
    const inksOf = () => pg.evaluate((tools) => {
      const { paintOver, oklch } = new Function(`return (${tools})()`)();
      const data = JSON.parse(document.getElementById("viz-data").textContent);
      return [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => {
        const cat = data.paradigms.find((x) => x.id === Number(p.dataset.id)).category;
        const i = paintOver([getComputedStyle(p.querySelector(".lc-i")).stroke]), g = paintOver([getComputedStyle(p.querySelector(".lc-g")).stroke]);
        return { id: p.dataset.id, cat, i, g, ih: oklch(i), gh: oklch(g) };
      });
    }, COLOUR_TOOLS.toString());
    const groundOf = (id) => pg.evaluate(([tools, id]) => new Function(`return (${tools})()`)().groundOf(document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"]`)), [COLOUR_TOOLS.toString(), id]);
    let inks = [];
    await step(`in the ${scheme} theme uptake takes the ${scheme} palette`, async () => {
      inks = await inksOf();
      const hex = (rgb) => "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
      const want = (cat) => data.colors[scheme][cat];
      const wrong = inks.filter((k) => hex(k.i) !== want(k.cat));
      return [inks.length === programmes.length && wrong.length === 0, wrong.slice(0, 3).map((k) => ({ cat: k.cat, i: hex(k.i), want: want(k.cat) }))];
    });
    await step(`in the ${scheme} theme both lines keep 3:1 against every ground they are drawn on: the surface, the selected panel and the peak band over each`, async () => {
      const ids = await pg.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].map((p) => p.dataset.id));
      const grounds = { rest: await groundOf(ids[0]) };
      const centre = (id) => pg.evaluate((id) => { const p = document.querySelector(`#lifecycles-area .lc-panel[data-id="${id}"]`); p.scrollIntoView({ block: "center" }); const r = p.querySelector(".lc-name").getBoundingClientRect(); return [r.left + 20, r.top + r.height / 2]; }, id);
      await pg.mouse.click(...(await centre(ids[2])));
      await pg.mouse.move(2, 2);
      await pg.waitForTimeout(250);
      grounds.selected = await groundOf(ids[2]);
      const selected = await pg.locator(`#lifecycles-area .lc-panel.is-selected[data-id="${ids[2]}"]`).count();
      inks = await inksOf();
      const worst = await pg.evaluate(([tools, inks, grounds]) => {
        const { contrast } = new Function(`return (${tools})()`)();
        let min = { v: Infinity };
        for (const k of inks) for (const [state, gr] of Object.entries(grounds)) for (const [on, rgb] of Object.entries(gr)) for (const line of ["i", "g"]) {
          const v = contrast(k[line], rgb);
          if (v < min.v) min = { v: Math.round(v * 100) / 100, cat: k.cat, line: line === "i" ? "uptake" : "generativity", state, on };
        }
        return min;
      }, [COLOUR_TOOLS.toString(), inks, grounds]);
      return [selected === 1 && inks.length === programmes.length && worst.v >= 3, worst];
    });
    await step(`in the ${scheme} theme the dashed generativity line keeps its category's hue and stands apart from uptake`, async () => {
      const off = await pg.evaluate(([tools, inks]) => {
        const { contrast } = new Function(`return (${tools})()`)();
        return inks.map((k) => {
          const d = k.gh.h - k.ih.h;
          return { cat: k.cat, hue: Math.round((Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * 180) / Math.PI * 10) / 10, chroma: Math.round((k.gh.C / k.ih.C) * 100) / 100, apart: Math.round(contrast(k.g, k.i) * 100) / 100 };
        });
      }, [COLOUR_TOOLS.toString(), inks]);
      const bad = off.filter((k) => k.hue > 3 || k.chroma < 0.65 || k.apart < 1.45);
      return [off.length === programmes.length && bad.length === 0, bad.length ? bad.slice(0, 3) : { minChroma: Math.min(...off.map((k) => k.chroma)), minApart: Math.min(...off.map((k) => k.apart)), maxHue: Math.max(...off.map((k) => k.hue)) }];
    });
    await cc.close();
  }

  // a fetch that fails offers a reload
  const nf = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  nf.setDefaultTimeout(5000);
  await step("a Lifecycles view that cannot be fetched offers a reload", async () => {
    await nf.route(/\/data\/lifecycles\.json$/, (route) => route.fulfill({ status: 404, body: "gone" }));
    await nf.goto(`${base}#lifecycles`, { waitUntil: "load" });
    await nf.waitForSelector("#view-lifecycles .view-note button", { timeout: 10000 }).catch(() => {});
    const note = await nf.textContent("#view-lifecycles .view-note", { timeout: 1000 }).catch(() => null);
    return [note?.startsWith("The lifecycles could not be loaded") === true, note];
  });
  await nf.close();
}

// The disciplines' counter-river: a link to a discipline opens the river fitted with its wedges and its name; a
// programme shows its discipline influences only with its own switch on, which a discipline link leaves off;
// nothing at rest or under a hover; a hovered wedge glows alone and shows the influence in the site's tooltip; a
// press and the keyboard select the influence, leaving its one wedge; the lit bands are cut out; a hidden category
// drops its wedge; another reading redraws it; another theme recolours it
{
  const base = url.replace(/#.*$/, "");
  const cr = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  cr.setDefaultTimeout(15000);
  const wedges = () => cr.locator("#river-area .pcounter .pwedge").count();
  const waitWedges = (n) => cr.waitForFunction((k) => document.querySelectorAll("#river-area .pcounter .pwedge").length === k, n, { timeout: 15000 }).then(() => true, () => false);
  const inflowsOf = (pick) => data.relationships.filter((r) => data.paradigms.find((p) => p.id === r.sourceId)?.kind === "discipline" && data.paradigms.find((p) => p.id === r.targetId)?.kind === "programme" && pick(r));
  const fromStat = inflowsOf((r) => r.sourceId === 21 && r.year >= 1930).length, into17 = inflowsOf((r) => r.targetId === 17).length;
  const linker = data.paradigms.find((p) => p.kind === "programme" && p.description.includes("[[p21|")) ?? data.paradigms.find((p) => p.description.includes("[[p21|"));
  await cr.goto(`${base}#p${linker.id}`, { waitUntil: "load" });
  await cr.waitForSelector("#river-area svg.priver");
  await cr.waitForSelector('#panel a.link[data-select="p21"]');
  await cr.click('#panel a.link[data-select="p21"]');
  const linked = await waitWedges(fromStat);
  await cr.waitForTimeout(300);
  const fitted = await cr.evaluate(fitOf);
  const named = await cr.evaluate(() => [...document.querySelectorAll("#river-area .pcounter-name")].map((n) => n.textContent));
  check("a link to a discipline opens the river fitted with its counter-river: a wedge for each influence into a programme and its name", linked && fitted.whole && named.includes("Statistical Mechanics"), { wedges: await wedges(), want: fromStat, fitted, named });
  check("a link to a discipline leaves the river's Discipline influences switch off", !(await cr.isChecked("#optDisciplineInfluences")));
  // while it shows, the bands it lights (every programme fed, a skipped entry's too) stand at 1 and the rest at
  // 0.1, also after a hover has come and gone
  const fades = () => cr.evaluate(() => { const o = {}; for (const b of document.querySelectorAll("#river-area .pbar[data-id]")) { const v = b.style.getPropertyValue("--o"); (o[b.dataset.id] ??= new Set()).add(v); } return Object.fromEntries(Object.entries(o).map(([k, s]) => [k, [...s].join("|")])); });
  const litWant = new Set(inflowsOf((r) => r.sourceId === 21).map((r) => String(r.targetId)));
  const fadeOk = (f) => Object.entries(f).every(([id, v]) => v === (litWant.has(id) ? "1" : "0.1"));
  const fadedFirst = await fades();
  await cr.hover('#river-area .pbar[data-id="1"] .pbody', { force: true });
  await cr.waitForTimeout(300);
  await cr.mouse.move(5, 5);
  await cr.waitForTimeout(400);
  const fadedAfter = await fades();
  check("while a counter-river shows, every programme it fed stands at 1 and the rest at 0.1, also after a hover", fadeOk(fadedFirst) && fadeOk(fadedAfter) && fadedFirst["22"] === "1", { first: Object.entries(fadedFirst).filter(([id, v]) => v !== (litWant.has(id) ? "1" : "0.1")).slice(0, 4), after: Object.entries(fadedAfter).filter(([id, v]) => v !== (litWant.has(id) ? "1" : "0.1")).slice(0, 4) });
  const cut = await cr.evaluate(() => [...document.querySelectorAll("#river-counter-mask use")].map((u) => u.getAttribute("href")));
  check("the counter-river cuts out the bands it lights", cut.includes("#river-ob-17") && cut.includes("#river-ob-63"), cut.slice(0, 6));

  // hover: the tooltip and the glow on that wedge alone
  const first = cr.locator("#river-area .pwedge").first();
  const box = await first.locator(".pwedge-area").boundingBox();
  const fid = Number(await first.getAttribute("data-id"));
  // a point inside the wedge: on its middle field line, where the wedge is on top
  const tubeEnd = await cr.evaluate((id) => { const ls = document.querySelectorAll(`#river-area .pwedge[data-id="${id}"] .pwedge-lines path`), p = ls[Math.floor(ls.length / 2)]; const l = p.getTotalLength(); const svg = p.ownerSVGElement, m = p.getScreenCTM(); let best = null; for (let s = l * 0.8; s < l; s += 3) { const q = p.getPointAtLength(s); const pt = svg.createSVGPoint(); pt.x = q.x; pt.y = q.y; const sc = pt.matrixTransform(m); const top = document.elementFromPoint(sc.x, sc.y); if (top?.closest(`.pwedge[data-id="${id}"]`)) { best = { x: sc.x, y: sc.y }; break; } } return best; }, fid);
  if (tubeEnd) await cr.mouse.move(tubeEnd.x, tubeEnd.y);
  await cr.waitForTimeout(250);
  const tip = await cr.evaluate(() => { const t = document.querySelector(".work-tip"); return t && !t.hidden ? t.textContent : null; });
  const hot = await cr.evaluate(() => [...document.querySelectorAll("#river-area .pwedge.is-hot")].map((w) => Number(w.dataset.id)));
  const moved = await cr.evaluate((id) => { const w = document.querySelector(`#river-area .pwedge[data-id="${id}"]`); return w?.dataset.moved === "true"; }, fid);
  check("a hovered wedge shows its influence in the site's tooltip, saying it enters where its band begins only when its wedge does, and glows alone", !!box && tip?.includes("fed into") === true && tip.includes("Strength") && tip.includes("Enters where the band begins") === moved && hot.length === 1 && hot[0] === fid, { tip, hot, fid, moved });
  check("hovering a wedge keeps the counter-river", (await wedges()) === fromStat, await wedges());

  // a hidden category drops the wedge into its programme
  await cr.mouse.move(5, 5);
  const eco = cr.locator('.categories button[data-category="Ecology & Earth Systems"]');
  await eco.click();
  const dropped = await waitWedges(fromStat - 1);
  await eco.click();
  check("hiding a category drops the wedges into its programmes", dropped && (await waitWedges(fromStat)), await wedges());

  // another reading redraws the counter-river; another theme recolours it
  const shapeOf = () => cr.evaluate(() => document.querySelector("#river-area .pwedge .pwedge-area")?.getAttribute("d"));
  const colourOf = () => cr.evaluate(() => getComputedStyle(document.querySelector("#river-area .pcounter linearGradient stop:last-child")).stopColor);
  const before = await shapeOf(), colour = await colourOf();
  await openDisplay(cr);
  await cr.check('input[name="riverLens"][value="halo"]');
  await cr.waitForFunction(() => document.getElementById("river-area").dataset.lens === "halo");
  const redrawn = await waitWedges(fromStat);
  const after = await shapeOf();
  check("another reading redraws the counter-river", redrawn && !!after && after !== before, { redrawn, same: after === before });
  await cr.check('input[name="riverLens"][value="shade"]');
  await cr.waitForFunction(() => document.getElementById("river-area").dataset.lens === "shade");
  await waitWedges(fromStat);
  await cr.keyboard.press("Escape");
  await cr.click('[data-theme-choice="dark"]');
  await cr.waitForTimeout(300);
  const dark = await colourOf();
  check("another theme recolours the counter-river", !!dark && dark !== colour, { colour, dark });
  await cr.click('[data-theme-choice="auto"]');

  // a press on a wedge selects its influence, leaving its one wedge; Enter on a focused wedge does the same
  await cr.goto(`${base}#p21`, { waitUntil: "load" });
  await waitWedges(fromStat);
  const press = await cr.evaluate(() => { const w = document.querySelector("#river-area .pwedge:last-of-type"), id = w.dataset.id, p = w.querySelector(".pwedge-area"), l = p.getTotalLength(), svg = p.ownerSVGElement, m = p.getScreenCTM(); for (let s = l * 0.45; s < l; s += 3) { const q = p.getPointAtLength(s); const pt = svg.createSVGPoint(); pt.x = q.x; pt.y = q.y; const sc = pt.matrixTransform(m); if (document.elementFromPoint(sc.x, sc.y)?.closest(`.pwedge[data-id="${id}"]`)) return { id, x: sc.x, y: sc.y }; } return { id }; });
  if (press.x !== undefined) await cr.mouse.click(press.x, press.y);
  const one = await waitWedges(1);
  check("pressing a wedge selects its influence and leaves its one wedge", hash(cr) === `#r${press.id}` && one, { hash: hash(cr), want: `#r${press.id}`, wedges: await wedges() });
  await cr.goto(`${base}#p21`, { waitUntil: "load" });
  await waitWedges(fromStat);
  const kid = await cr.locator("#river-area .pwedge").first().getAttribute("data-id");
  await cr.locator("#river-area .pwedge").first().focus();
  const focusable = await cr.evaluate(() => document.activeElement?.classList.contains("pwedge") && document.activeElement.getAttribute("tabindex") === "0");
  await cr.keyboard.press("Enter");
  const selectedOne = await waitWedges(1);
  const kept = await cr.evaluate(() => document.activeElement?.closest?.(".pwedge")?.dataset.id ?? document.activeElement?.tagName);
  check("a wedge takes the keyboard's focus and Enter selects its influence, the focus staying on it", focusable && hash(cr) === `#r${kid}` && selectedOne && kept === kid, { focusable, hash: hash(cr), kept });
  // a critique is announced as one
  await cr.goto(`${base}#r85`, { waitUntil: "load" });
  await waitWedges(1);
  const critique = await cr.locator("#river-area .pwedge").first().getAttribute("aria-label");
  check("a critique's wedge is announced as a critique", critique?.includes("was critiqued by") === true, critique);

  // a programme: no counter-river with the switch off, its discipline influences with it on; nothing at rest or under a hover
  await cr.goto(`${base}#p17`, { waitUntil: "load" });
  await cr.waitForSelector("#river-area svg.priver");
  await cr.waitForTimeout(800);
  const off = await wedges();
  await openDisplay(cr);
  await cr.check("#optDisciplineInfluences");
  const on = await waitWedges(into17);
  check("a programme shows its discipline influences only with the switch on", off === 0 && on, { off, on: await wedges(), want: into17 });
  await cr.uncheck("#optDisciplineInfluences");
  await cr.keyboard.press("Escape");
  await cr.goto(`${base}#river`, { waitUntil: "load" });
  await cr.waitForSelector("#river-area svg.priver");
  await cr.waitForTimeout(600);
  const rest = await wedges();
  await cr.hover('#river-area .pbar[data-id="17"] .pbody', { force: true });
  await cr.waitForTimeout(400);
  check("no counter-river shows at rest or under a hover", rest === 0 && (await wedges()) === 0, { rest, hovered: await wedges() });
  await cr.close();
}

// A person's path in the reading panel, from the entries read from the repository at run time
{
  const base = url.replace(/#.*$/, "");
  const entries = JSON.parse(readFileSync(new URL("../src/data/entries.json", import.meta.url), "utf8"));
  const byId = new Map(data.paradigms.map((p) => [p.id, p]));
  const slugOf = new Map(data.people.map((q) => [q.name, q.slug]));
  const mp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  const open = async (hashToken, ready) => {
    await mp.goto(`${base}#${hashToken}`, { waitUntil: "load" });
    await mp.waitForFunction(ready, null, { timeout: 15000 }).catch(() => {});
  };

  // a person's paradigms in entry order, each with its year
  const pathReady = () => document.querySelector("#panel .panel-links .panel-since");
  const personPath = () => mp.evaluate(() => [...document.querySelectorAll("#panel ul.panel-links > li")].map((li) => ({ name: li.querySelector(".paradigm-name")?.textContent, since: li.querySelector(".panel-since")?.textContent, title: li.querySelector(".panel-since")?.getAttribute("title") })));
  const wiener = entries.filter((e) => e.person === "Norbert Wiener").sort((a, b) => a.year - b.year || byId.get(a.paradigm_id).startYear - byId.get(b.paradigm_id).startYear || a.paradigm_id - b.paradigm_id);
  await open("q-norbert-wiener", pathReady);
  const got = await personPath();
  const want = wiener.map((e) => ({ name: byId.get(e.paradigm_id).name, since: `since ${e.year}` }));
  check("a person's paradigms in entry order with their years", want.length > 1 && JSON.stringify(got.map(({ name, since }) => ({ name, since }))) === JSON.stringify(want) && got.every((g, i) => i === 0 || Number(g.since.slice(6)) >= Number(got[i - 1].since.slice(6))), { got, want });

  // a note-dated entry says so
  const noted = entries.find((e) => e.source === "note" && byId.get(e.paradigm_id)?.kind === "discipline") ?? entries.find((e) => e.source === "note");
  await open(`q-${slugOf.get(noted.person)}`, pathReady);
  const items = await personPath();
  const mine = items.find((i) => i.name === byId.get(noted.paradigm_id).name);
  const others = entries.filter((e) => e.person === noted.person && e.source === "measured").map((e) => byId.get(e.paradigm_id).name);
  check("a note-dated entry says so", mine?.title === "dated by its note" && mine.since === `since ${noted.year}` && items.filter((i) => others.includes(i.name)).every((i) => !i.title), { noted, items });

  await mp.close();
}

// A person's entries in the Lifecycles view: a tick on the baseline in each programme's panel at the entry year (the
// person with the most programme entries, read at run time), none at rest or once cleared, kept through a resize and a
// scale switch
{
  const base = url.replace(/#.*$/, "");
  const entries = JSON.parse(readFileSync(new URL("../src/data/entries.json", import.meta.url), "utf8"));
  const slugOf = new Map(data.people.map((q) => [q.name, q.slug]));
  const programme = new Set(data.paradigms.filter((p) => p.kind === "programme").map((p) => p.id));
  const byPerson = new Map();
  for (const e of entries) if (programme.has(e.paradigm_id)) byPerson.set(e.person, [...(byPerson.get(e.person) ?? []), e]);
  const [name, own] = [...byPerson].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]))[0];
  const lp = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  await lp.goto(base, { waitUntil: "load" });
  const span = await lp.evaluate(async (u) => { const j = await (await fetch(u)).json(); return [j.years[0], j.last]; }, `${base}data/lifecycles.json`);
  const ticks = () => lp.evaluate(() => [...document.querySelectorAll("#lifecycles-area .lc-panel")].flatMap((panel) => {
    const t = panel.querySelectorAll(".lc-entry"), b = panel.querySelector(".lc-base");
    if (!t.length) return [];
    const x1 = Number(b.getAttribute("x1")), x2 = Number(b.getAttribute("x2")), y = Number(b.getAttribute("y1"));
    return [...t].map((e) => ({ id: Number(panel.dataset.id), n: t.length, year: Number(e.dataset.year), x: Number(e.getAttribute("x1")), x1, x2, y1: Number(e.getAttribute("y1")), y2: Number(e.getAttribute("y2")), base: y, scale: document.getElementById("lifecycles-area").dataset.scale, top: !!panel.querySelector(".lc-top") }));
  }));
  const want = new Map(own.map((e) => [e.paradigm_id, Math.max(span[0], Math.min(span[1], e.year))]));
  const right = (got) => got.length === want.size && got.every((g) => g.n === 1 && want.get(g.id) === g.year && Math.abs(g.x - (g.x1 + ((g.year - span[0]) / (span[1] - span[0])) * (g.x2 - g.x1))) <= 1 && g.y2 === g.base && g.base - g.y1 === 8);
  const waitTicks = (n) => lp.waitForFunction((k) => document.querySelectorAll("#lifecycles-area .lc-entry").length === k, n, { timeout: 15000 }).then(() => true, () => false);
  await lp.goto(`${base}#lifecycles`, { waitUntil: "load" });
  await lp.waitForFunction(() => document.getElementById("lifecycles-area")?.dataset.ready === "true", null, { timeout: 15000 });
  await lp.waitForTimeout(600);
  const atRest = (await ticks()).length;
  await lp.evaluate((h) => { location.hash = h; }, `#lifecycles/q-${slugOf.get(name)}`);
  const drawn = await waitTicks(want.size);
  check("a selected person's entry ticked in each of their programmes' panels, at the year, on the baseline", atRest === 0 && drawn && right(await ticks()), { name, atRest, want: [...want], got: await ticks() });
  await lp.setViewportSize({ width: 900, height: 1000 });
  await lp.waitForTimeout(500);
  const resized = await waitTicks(want.size);
  check("the ticks survive a resize", resized && right(await ticks()), { got: await ticks() });
  await lp.click("#displayButton");
  await lp.click('input[name="lifecyclesScale"][value="works"]');
  await lp.click("#displayButton");
  await lp.waitForTimeout(400);
  const scaled = await waitTicks(want.size);
  const inWorks = await ticks();
  check("the ticks survive a scale switch, drawn in the new scale", scaled && right(inWorks) && inWorks.every((g) => g.scale === "works" && g.top), { got: inWorks });
  await lp.evaluate(() => { location.hash = "#lifecycles"; });
  check("no ticks once the person is cleared", await waitTicks(0), { left: (await ticks()).length });
  // a person's name in a selected programme's reading panel ticks their panels while hovered
  await lp.goto(`${base}#lifecycles`, { waitUntil: "load" });
  await lp.waitForFunction(() => document.getElementById("lifecycles-area")?.dataset.ready === "true", null, { timeout: 15000 });
  const nameSel = `#panel button[data-select="q-${slugOf.get(name)}"]`;
  let via = null;
  for (const e of own) {
    await lp.evaluate((h) => { location.hash = h; }, `#lifecycles/p${e.paradigm_id}`);
    if (await lp.waitForSelector(nameSel, { timeout: 4000 }).then(() => true, () => false)) { via = e.paradigm_id; break; }
  }
  if (via === null) check("a programme's panel lists the person (to hover their name)", false, { name, tried: own.map((e) => e.paradigm_id) });
  else {
    const before = (await ticks()).length;
    await lp.hover(nameSel);
    const on = await waitTicks(want.size);
    const got = await ticks();
    await lp.mouse.move(5, 5);
    const off = await waitTicks(0);
    check("hovering a person's name in a selected programme's panel ticks their panels, and leaving clears them", before === 0 && on && right(got) && off, { name, via, before, on, got, off });
  }
  await lp.close();
}

// People's moves on the river: nothing at rest or under a band's hover; a selected person's path (the person with
// the most programme entries, read at run time) as a dot per programme entry on its band's centre and a line between
// consecutive dots; a programme's directed pairs under the People's moves switch, their far ends at 1 and every other
// band as the selection fades it; with the counter-river, the union of both at 1 and the rest at 0.1; a hidden category; a reading switch; a hovered mark's tooltip and its person's marks hot, a
// press selecting the person; a person's link waiting for the people; no pointer while hidden; the ink in both themes
{
  const base = url.replace(/#.*$/, "");
  const entries = JSON.parse(readFileSync(new URL("../src/data/entries.json", import.meta.url), "utf8"));
  const byId = new Map(data.paradigms.map((p) => [p.id, p]));
  const isProgramme = (id) => byId.get(id)?.kind === "programme";
  const slugOf = new Map(data.people.map((q) => [q.name, q.slug]));
  const order = (a, b) => a.year - b.year || byId.get(a.paradigm_id).startYear - byId.get(b.paradigm_id).startYear || a.paradigm_id - b.paradigm_id;
  const byPerson = new Map();
  for (const e of entries) byPerson.set(e.person, [...(byPerson.get(e.person) ?? []), e]);
  // each person's programme entries, the length of the path the river draws for them
  const pathLength = new Map([...byPerson].map(([name, es]) => [name, es.filter((e) => isProgramme(e.paradigm_id)).length]));
  const walker = [...byPerson].map(([name, es]) => ({ name, path: es.filter((e) => isProgramme(e.paradigm_id)).sort(order) })).sort((a, b) => b.path.length - a.path.length || a.name.localeCompare(b.name))[0];
  // a programme's directed pairs (three years or more apart) with a programme at the far end
  const pairsOf = (id, shown = () => true) => {
    const out = [];
    for (const [name, es] of byPerson) {
      const own = es.find((e) => e.paradigm_id === id);
      if (!own) continue;
      for (const e of es) if (e !== own && isProgramme(e.paradigm_id) && shown(e.paradigm_id) && Math.abs(e.year - own.year) >= 3) out.push({ name, other: e.paradigm_id });
    }
    return out;
  };
  const decode = (o) => ({ step: o.s, bands: new Map(o.b.map(([id, , , k0, , c]) => { let v = 0; return [id, { k0, centre: c.map((d) => (v += d) / 4) }]; })) });
  const fieldOf = async (pg, file) => decode(await pg.evaluate(async (u) => (await fetch(u)).json(), `${base}timeline/field/${file}.json`));
  // each dot on its band's centreline at its year (the band's nearest column where the year is off it), within 1 px
  const dotsOnField = async (pg, file) => {
    const f = await fieldOf(pg, file);
    const { dots, frame } = await pg.evaluate(() => {
      const svg = document.querySelector("#river-area svg.priver"), [, , w] = svg.getAttribute("viewBox").split(" ").map(Number), [y0, y1] = svg.dataset.years.split(" ").map(Number), [ml, mr] = svg.dataset.margins.split(" ").map(Number);
      return { frame: { ml, per: (w - ml - mr) / (y1 - y0), y0 }, dots: [...document.querySelectorAll("#river-area .pmove-dot")].map((d) => ({ id: Number(d.dataset.paradigm), year: Number(d.dataset.year), x: Number(d.getAttribute("cx")), y: Number(d.getAttribute("cy")) })) };
    });
    const off = dots.filter((d) => {
      const b = f.bands.get(d.id);
      if (!b) return true;
      const lo = b.k0 * f.step, hi = (b.k0 + b.centre.length - 1) * f.step, x = Math.min(hi, Math.max(lo, frame.ml + (d.year - frame.y0) * frame.per));
      const t = x / f.step - b.k0, i = Math.min(Math.floor(t), b.centre.length - 2), y = b.centre[i] + (b.centre[i + 1] - b.centre[i]) * (t - i);
      return Math.abs(d.x - x) > 1 || Math.abs(d.y - y) > 1;
    });
    return { n: dots.length, off };
  };
  // the lines drawn, once the count is a number (it reads "pending" while a field loads)
  const moves = (pg) => pg.waitForFunction(() => /^\d+$/.test(document.getElementById("river-area")?.dataset.moves ?? ""), null, { timeout: 15000 }).then(() => pg.evaluate(() => document.getElementById("river-area").dataset.moves), () => pg.evaluate(() => document.getElementById("river-area")?.dataset.moves));
  const waitMoves = (pg, n) => pg.waitForFunction((k) => document.getElementById("river-area")?.dataset.moves === String(k), n, { timeout: 15000 }).then(() => true, () => false);
  // (a switch that is missing fails the checks after it, not the run)
  const movesSwitch = (pg, on) => (on ? pg.check("#optPeopleMoves", { timeout: 3000 }) : pg.uncheck("#optPeopleMoves", { timeout: 3000 })).catch(() => {});
  const mv = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  mv.setDefaultTimeout(15000);

  // nothing at rest, nothing for a hovered band
  await mv.goto(base, { waitUntil: "load" });
  await riverReady(mv);
  await mv.waitForTimeout(600);
  const rest = await moves(mv);
  const [bx, by] = await bandPoint(mv, 17);
  await mv.mouse.move(bx, by);
  await mv.waitForTimeout(400);
  const landed = (await mv.locator('#river-area .pbar[data-id="17"].is-centre').count()) > 0;
  check("no moves at rest or for a hovered band (the hover landed)", landed && rest === "0" && (await moves(mv)) === "0" && (await mv.locator("#river-area .pmove, #river-area .pmove-dot").count()) === 0, { landed, rest, hovered: await moves(mv) });

  // a selected person's path
  const want = walker.path.length;
  await mv.goto(`${base}#q-${slugOf.get(walker.name)}`, { waitUntil: "load" });
  const drawnPath = await waitMoves(mv, want - 1);
  const onField = await dotsOnField(mv, "shade");
  const order1 = await mv.evaluate(() => [...document.querySelectorAll("#river-area .pmove-dot")].map((d) => Number(d.dataset.paradigm)));
  check("a selected person's path: a dot per programme entry on its band's centre at its year, and a line between consecutive dots", drawnPath && onField.n === want && onField.off.length === 0 && JSON.stringify(order1) === JSON.stringify(walker.path.map((e) => e.paradigm_id)), { person: walker.name, moves: await moves(mv), dots: onField.n, want, off: onField.off.slice(0, 3), order1 });

  // a programme's moves under the switch
  const want1 = pairsOf(1);
  await mv.goto(`${base}#p1`, { waitUntil: "load" });
  await riverReady(mv);
  await mv.waitForTimeout(800);
  const offCount = await moves(mv);
  // (the hover leaves 100 ms after the pointer)
  await mv.mouse.move(5, 5);
  await mv.waitForTimeout(400);
  const fades = () => mv.evaluate(() => { const o = {}; for (const b of document.querySelectorAll("#river-area .pbar[data-id]")) (o[b.dataset.id] ??= new Set()).add(b.style.getPropertyValue("--o")); return Object.fromEntries(Object.entries(o).map(([k, s]) => [k, [...s].join("|")])); });
  // the selection's own fading, without the switch
  const f0 = await fades();
  await openDisplay(mv);
  const hiddenBefore = await mv.textContent("#displayHidden");
  await movesSwitch(mv, true);
  const progOn = await waitMoves(mv, want1.length);
  const hiddenAfter = await mv.textContent("#displayHidden");
  await movesSwitch(mv, false);
  const hiddenOff = await mv.textContent("#displayHidden");
  await movesSwitch(mv, true);
  await waitMoves(mv, want1.length);
  const far = new Set(want1.map((m) => String(m.other)));
  const f1 = await fades();
  const lit = new Set([...far, "1"]);
  // the far ends at 1, every other band as the selection fades it without the switch (some of them below 1)
  const wrong = Object.entries(f1).filter(([id, v]) => v !== (far.has(id) ? "1" : f0[id]));
  const kept = Object.keys(f1).filter((id) => !far.has(id) && f0[id] !== "1" && f0[id] !== "0.1");
  check("a programme's moves show only under People's moves: its directed pairs with a programme at the far end, those far ends at 1, every other band as the selection fades it, and Show not counting the switch", offCount === "0" && progOn && wrong.length === 0 && kept.length > 0 && f0["1"] === "1" && hiddenBefore === hiddenAfter && hiddenAfter === hiddenOff && (await mv.locator("#optPeopleMoves[data-adds]").count()) === 1, { offCount, moves: await moves(mv), want: want1.length, wrong: wrong.slice(0, 4).map(([id, v]) => [id, v, f0[id]]), kept: kept.length, hiddenBefore, hiddenAfter, hiddenOff });

  const movesLabel = await mv.evaluate(() => document.getElementById("optPeopleMoves")?.closest("label")?.textContent.trim() ?? null);
  check("the People’s moves switch is labelled with a curly apostrophe", movesLabel === "People’s moves", { movesLabel });

  // with the counter-river too, every band either lights stands at 1
  await mv.check("#optDisciplineInfluences");
  await mv.waitForFunction(() => Number(document.getElementById("river-area").dataset.counter) > 0).catch(() => {});
  await mv.waitForTimeout(300);
  const f2 = await fades();
  const counterLit = new Set(["1", ...data.relationships.filter((r) => r.sourceId === 1 || r.targetId === 1).map((r) => String(r.sourceId === 1 ? r.targetId : r.sourceId))]);
  const both = new Set([...lit, ...counterLit]);
  const wrong2 = Object.entries(f2).filter(([id, v]) => v !== (both.has(id) ? "1" : "0.1"));
  check("with Discipline influences on too, every band the moves or the counter-river light stands at 1 and the rest at 0.1", wrong2.length === 0 && [...far].every((id) => f2[id] === "1"), { wrong: wrong2.slice(0, 4), counter: await mv.evaluate(() => document.getElementById("river-area").dataset.counter) });
  await mv.uncheck("#optDisciplineInfluences");
  await mv.keyboard.press("Escape").catch(() => {});

  // a hidden category drops the moves with an end in it
  const hideCat = [...new Set(want1.map((m) => byId.get(m.other).category))].find((c) => c !== byId.get(1).category);
  const keep = pairsOf(1, (id) => byId.get(id).category !== hideCat).length;
  await mv.click(`.categories button[data-category="${hideCat}"]`);
  const dropped = await waitMoves(mv, keep);
  const leftover = await mv.evaluate((c) => [...document.querySelectorAll("#river-area .pmove-dot")].map((d) => Number(d.dataset.paradigm)), hideCat);
  await mv.click(`.categories button[data-category="${hideCat}"]`);
  check("a hidden category drops the moves with an end in it", dropped && keep < want1.length && leftover.every((id) => byId.get(id).category !== hideCat) && (await waitMoves(mv, want1.length)), { hideCat, moves: await moves(mv), keep });

  // a hovered line shows the person and both years, and makes their marks hot; a hovered dot says since when; a press selects the person
  const topmost = (sel) => mv.evaluate((sel) => {
    for (const el of document.querySelectorAll(sel)) {
      const svg = el.ownerSVGElement, m = el.getScreenCTM();
      const pts = el.tagName === "circle" ? [[Number(el.getAttribute("cx")), Number(el.getAttribute("cy"))]] : [0.5, 0.4, 0.6, 0.3, 0.7].map((f) => { const q = el.getPointAtLength(el.getTotalLength() * f); return [q.x, q.y]; });
      for (const [x, y] of pts) {
        const sc = new DOMPoint(x, y).matrixTransform(m);
        const a = document.getElementById("river-area").getBoundingClientRect();
        if (sc.x < a.left || sc.x > a.right || sc.y < a.top || sc.y > a.bottom) continue;
        const top = document.elementFromPoint(sc.x, sc.y);
        if (top?.closest(".pmove, .pmove-hit, .pmove-dot")?.dataset.person === el.dataset.person) return { x: sc.x, y: sc.y, person: Number(el.dataset.person), from: el.dataset.from, to: el.dataset.to, paradigm: el.dataset.paradigm, year: el.dataset.year };
      }
    }
    return null;
  }, sel);
  await mv.evaluate(() => document.querySelector(".pmove")?.scrollIntoView({ block: "center", inline: "center" }));
  const line = await topmost("#river-area .pmove");
  if (line) await mv.mouse.move(line.x, line.y);
  await mv.waitForTimeout(300);
  const tipText = () => mv.evaluate(() => { const t = document.querySelector(".work-tip"); return t && !t.hidden ? t.textContent : null; });
  const hotState = (person) => mv.evaluate((p) => { const all = [...document.querySelectorAll("#river-area .pmove, #river-area .pmove-dot")]; return { mine: all.filter((e) => e.dataset.person === String(p)).every((e) => e.classList.contains("is-hot")), others: all.filter((e) => e.dataset.person !== String(p) && e.classList.contains("is-hot")).length }; }, person);
  const lineTip = await tipText(), lineHot = line ? await hotState(line.person) : null;
  const pname = line ? data.people.find((q) => q.id === line.person)?.name : null;
  const years = line ? [line.from, line.to].map((id) => entries.find((e) => e.person === pname && e.paradigm_id === Number(id))?.year) : [];
  check("a hovered line names the person and both years with an arrow, and makes that person's marks, and theirs alone, hot", !!line && !!lineTip && lineTip.includes(pname) && years.every((y) => y && lineTip.includes(String(y))) && lineTip.includes("→") && lineHot.mine && lineHot.others === 0, { line, lineTip, years, lineHot });
  await mv.mouse.move(5, 5);
  await mv.waitForTimeout(300);
  const dot = await topmost("#river-area .pmove-dot");
  if (dot) await mv.mouse.move(dot.x, dot.y);
  await mv.waitForTimeout(300);
  const dotTip = await tipText(), dotHot = dot ? await hotState(dot.person) : null;
  const dname = dot ? data.people.find((q) => q.id === dot.person)?.name : null;
  check("a hovered dot names the person and since when, and makes their other marks hot", !!dot && !!dotTip && dotTip.includes(dname) && dotTip.includes(`${byId.get(Number(dot.paradigm)).name} since ${dot.year}`) && dotHot.mine && dotHot.others === 0, { dot, dotTip, dotHot });
  if (dot) await mv.mouse.click(dot.x, dot.y);
  await mv.waitForTimeout(300);
  const dslug = dname ? slugOf.get(dname) : null;
  check("a press on a move's dot selects its person", !!dslug && hash(mv).endsWith(`q-${dslug}`), { hash: hash(mv), want: dslug });
  // a second press on that person's mark keeps the selection
  await waitMoves(mv, Math.max(0, (pathLength.get(dname) ?? 1) - 1));
  const again = await topmost("#river-area .pmove-dot");
  if (again) await mv.mouse.click(again.x, again.y);
  await mv.waitForTimeout(300);
  check("a press on a mark of the person selected keeps the selection", !!again && hash(mv).endsWith(`q-${dslug}`), { again, hash: hash(mv) });

  // moves take no pointer while hidden: a search that leaves out a far end fades its moves and lets the pointer through
  await mv.goto(`${base}#p1`, { waitUntil: "load" });
  await riverReady(mv);
  await openDisplay(mv);
  await movesSwitch(mv, true);
  await waitMoves(mv, want1.length);
  await mv.keyboard.press("Escape").catch(() => {});

  // every dot is on top where it is drawn: over the lifted strands (a dot of another move at the same place counts)
  const covered = await mv.evaluate(() => {
    const a = document.getElementById("river-area"), out = [];
    for (const d of document.querySelectorAll("#river-area .pmove-dot")) {
      const r0 = d.getBoundingClientRect(), box = a.getBoundingClientRect();
      a.scrollLeft += r0.left + r0.width / 2 - box.left - a.clientWidth / 2;
      a.scrollTop += r0.top + r0.height / 2 - box.top - a.clientHeight / 2;
      const r = d.getBoundingClientRect(), top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      // (the labels and the works lie over the moves by design; a lifted strand or anything else does not)
      const same = top === d || (top?.matches(".pmove-dot") && top.getAttribute("cx") === d.getAttribute("cx") && top.getAttribute("cy") === d.getAttribute("cy")) || (top?.matches(".pmove-hit, .pmove") && top.dataset.person === d.dataset.person) || !!top?.closest(".plabels, .plabel, .pwork, .pwork-links");
      if (!same) out.push({ person: d.dataset.person, paradigm: d.dataset.paradigm, top: top ? `${top.tagName}.${top.getAttribute("class")}` : null });
    }
    return out;
  });
  check("every move's dot is on top where it is drawn, over the lifted strands (under only the labels and the works)", covered.length === 0 && (await mv.locator("#river-area .pmove-dot").count()) > 0, covered.slice(0, 4));

  // hovering a dot of a person with three or more programme entries draws their whole path over the selection's moves
  const walkerDot = await mv.evaluate((names) => {
    const a = document.getElementById("river-area");
    for (const d of document.querySelectorAll("#river-area .pmove-dot")) {
      if (!names.includes(Number(d.dataset.person))) continue;
      d.scrollIntoView({ block: "center", inline: "center" });
      const r = d.getBoundingClientRect(), b = a.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      if (x < b.left || x > b.right || y < b.top || y > b.bottom) continue;
      if (document.elementFromPoint(x, y)?.closest(".pmove-dot, .pmove-hit")?.dataset.person === d.dataset.person) return { x, y, person: Number(d.dataset.person) };
    }
    return null;
  }, data.people.filter((q) => (pathLength.get(q.name) ?? 0) >= 3).map((q) => q.id));
  const walkerName = walkerDot ? data.people.find((q) => q.id === walkerDot.person).name : null;
  let hoveredCount = null, restored = null, hoverHot = null;
  if (walkerDot) {
    await mv.mouse.move(walkerDot.x, walkerDot.y);
    await waitMoves(mv, want1.length + pathLength.get(walkerName) - 1);
    hoveredCount = await moves(mv);
    hoverHot = await mv.evaluate((p) => document.querySelectorAll(`#river-area .pmove-dot.is-hot[data-person="${p}"]`).length, walkerDot.person);
    await mv.mouse.move(5, 5);
    await waitMoves(mv, want1.length);
    restored = await moves(mv);
  }
  check("hovering a move's dot draws the person's whole path, hot, over the programme's moves, and leaving restores them", !!walkerDot && hoveredCount === String(want1.length + pathLength.get(walkerName) - 1) && hoverHot >= pathLength.get(walkerName) && restored === String(want1.length), { walkerName, hoveredCount, want: walkerDot ? want1.length + pathLength.get(walkerName) - 1 : null, hoverHot, restored });

  // hovering a person's name in the panel draws their path too, and leaving it takes it away
  const named = await mv.evaluate(() => [...document.querySelectorAll('#panel [data-select^="q-"]')].filter((b) => b.offsetParent !== null).map((b) => b.dataset.select));
  const bySlug = new Map(data.people.map((q) => [`q-${q.slug}`, q]));
  const token = named.find((t) => (pathLength.get(bySlug.get(t)?.name) ?? 0) >= 3);
  let panelCount = null, panelBack = null;
  if (token) {
    await mv.hover(`#panel [data-select="${token}"]`);
    await waitMoves(mv, want1.length + pathLength.get(bySlug.get(token).name) - 1);
    panelCount = await moves(mv);
    await mv.mouse.move(5, 5);
    await waitMoves(mv, want1.length);
    panelBack = await moves(mv);
  }
  check("hovering a person's name in the panel draws their path over the selection's moves, and leaving takes it away", !!token && panelCount === String(want1.length + pathLength.get(bySlug.get(token).name) - 1) && panelBack === String(want1.length), { token, panelCount, panelBack });

  // moving from a person's name straight onto an influence row previews that influence, as reaching the row from
  // outside the panel does (on a page tall enough to show the nearest name and row together)
  const tall = await browser.newPage({ viewport: { width: 1500, height: 3200 } });
  await tall.goto(`${base}#p1`, { waitUntil: "load" });
  await riverReady(tall);
  await tall.waitForTimeout(600);
  const [nameAt, rowAt] = await tall.evaluate(() => {
    const p = document.getElementById("panel"), all = (sel) => [...p.querySelectorAll(sel)].filter((e) => e.checkVisibility());
    let best = null;
    for (const n of all('button[data-select^="q-"]')) for (const r of all("button[data-rel]")) { const d = Math.abs(n.getBoundingClientRect().top - r.getBoundingClientRect().top); if (!best || d < best.d) best = { n, r, d }; }
    if (!best) return [null, null];
    const box = p.getBoundingClientRect();
    p.scrollTop += (best.n.getBoundingClientRect().top + best.r.getBoundingClientRect().top) / 2 - (box.top + p.clientHeight / 2);
    const mid = (e) => { const r = e.getBoundingClientRect(), at = [r.left + r.width / 2, r.top + r.height / 2]; return document.elementFromPoint(...at)?.closest("[data-select], button[data-rel]") === e ? at : null; };
    return [mid(best.n), mid(best.r)];
  });
  const panelFades = () => tall.evaluate(() => [...document.querySelectorAll("#river-area .pbar[data-id]")].map((b) => b.style.getPropertyValue("--o")).join(","));
  let direct = null, viaName = null, atRest = null;
  if (rowAt && nameAt) {
    await tall.mouse.move(5, 5);
    await tall.waitForTimeout(300);
    atRest = await panelFades();
    await tall.mouse.move(...rowAt);
    await tall.waitForTimeout(300);
    direct = await panelFades();
    await tall.mouse.move(5, 5);
    await tall.waitForTimeout(300);
    await tall.mouse.move(...nameAt);
    await tall.waitForTimeout(300);
    await tall.mouse.move(...rowAt);
    await tall.waitForTimeout(300);
    viaName = await panelFades();
  }
  await tall.close();
  check("moving from a person's name straight onto an influence row previews the influence", !!direct && direct !== atRest && viaName === direct, { found: !!rowAt && !!nameAt, previewed: direct !== atRest, same: viaName === direct });

  await mv.fill("#search", byId.get(1).name);
  await mv.waitForTimeout(300);
  const hiddenMarks = await mv.evaluate(() => { const all = [...document.querySelectorAll("#river-area .pmove, #river-area .pmove-hit, #river-area .pmove-dot")], hid = all.filter((e) => e.classList.contains("is-hidden")); return { all: all.length, hidden: hid.length, pointer: [...new Set(hid.map((e) => getComputedStyle(e).pointerEvents))] }; });
  await mv.fill("#search", "");
  check("moves whose far end a search leaves out take no pointer", hiddenMarks.hidden > 0 && JSON.stringify(hiddenMarks.pointer) === '["none"]', hiddenMarks);

  // the ink: a line's stroke is the theme's --fg-2, in both themes
  const ink = () => mv.evaluate(() => { const probe = document.createElement("span"); probe.style.color = "var(--fg-2)"; document.body.append(probe); const want = getComputedStyle(probe).color; probe.remove(); const l = document.querySelector("#river-area .pmove"), d = document.querySelector("#river-area .pmove-dot"); return { stroke: l ? getComputedStyle(l).stroke : null, fill: d ? getComputedStyle(d).fill : null, dotStroke: d ? getComputedStyle(d).stroke : null, want }; });
  const light = await ink();
  await mv.click('.theme-switch [data-theme-choice="dark"]');
  await mv.waitForTimeout(200);
  const dark = await ink();
  await mv.click('.theme-switch [data-theme-choice="auto"]');
  check("a move's line and its rings are the theme's --fg-2 in both themes, the rings unfilled", [light, dark].every((t) => t.stroke === t.want && t.fill === "none" && t.dotStroke === t.want) && light.want !== dark.want, { light, dark });

  // another reading redraws the moves on its own field
  await mv.goto(`${base}#q-${slugOf.get(walker.name)}`, { waitUntil: "load" });
  await waitMoves(mv, want - 1);
  await openDisplay(mv);
  await mv.check('input[name="riverLens"][value="halo"]');
  await mv.waitForFunction(() => document.getElementById("river-area").dataset.lens === "halo");
  await mv.waitForTimeout(500);
  const haloField = await dotsOnField(mv, "halo");
  check("moves follow a reading switch: the same count, the dots on the new reading's field", (await moves(mv)) === String(want - 1) && haloField.n === want && haloField.off.length === 0, { moves: await moves(mv), dots: haloField.n, off: haloField.off.slice(0, 3) });
  await mv.check('input[name="riverLens"][value="shade"]');
  await mv.waitForFunction(() => document.getElementById("river-area").dataset.lens === "shade");
  await mv.close();

  // a person's link draws their moves once the people arrive, a second late
  const late = await browser.newPage({ viewport: { width: 1500, height: 1100 } });
  let arrived = 0;
  await late.route("**/data/details.json", async (route) => {
    await new Promise((r) => setTimeout(r, 1000));
    const res = await route.fetch();
    arrived = Date.now();
    await route.fulfill({ response: res });
  });
  await late.goto(`${base}#q-${slugOf.get(walker.name)}`, { waitUntil: "load" });
  const ok = await waitMoves(late, want - 1);
  const drawnAt = Date.now();
  check("a person's link draws their moves once the people arrive", ok && arrived > 0 && drawnAt >= arrived, { ok, moves: await moves(late) });
  await late.close();
}

await browser.close();
for (const e of errors) check(`console: ${e}`, false);
console.log(failures.length ? `\n${failures.length} failed` : "\nall checks passed");
process.exit(failures.length ? 1 : 0);
