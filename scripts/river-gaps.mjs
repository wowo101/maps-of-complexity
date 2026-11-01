// Finds stretches of the river's strands that are not visible: for each strand, points along its
// centreline are compared in two screenshots, one as drawn and one with the strand's own groups and
// its source and target bands hidden (so its bases, drawn by those bands' bodies, count as the
// strand). A point is invisible where no channel changes by more than --threshold (0-255); a run of
// invisible points longer than --min-run px is a gap. Points inside the source's or target's own
// outline are skipped (the strand runs inside its own band there). Checked at rest and with every
// band selected (#river/pN), for the strands that selection lights and for the faded others whose
// bases still stand out (a change of --base or more): those count as invisible where they change
// less than --base-ratio of their base. A run counts as a gap at rest and when lit where --min-run px
// of it lie in the open (beneath another band a strand is faint by design), and for a faded strand
// where it begins within --fade px of a base (the strand drops off; fading out is the design).
// In each reading.
// Usage: node scripts/river-gaps.mjs [base-url] [--lens=shade|halo] [--out=file.json]
//   [--threshold=N] [--min-run=PX] [--base=N] [--base-ratio=F] [--fade=PX] [--only=id,id] [--select=all|none|N,N] [--shots=dir] [--trace]
// It reads the ids of the river as built (river-c-N, river-ob-N) and before their prefix (c-N, ob-N).
// Exit 1 when any gap is found, 2 when the check could not run.
import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const argv = process.argv.slice(2);
const opt = (name, dflt) => { const a = argv.find((x) => x.startsWith(`--${name}=`)); return a ? a.slice(name.length + 3) : dflt; };
const base = (argv.find((a) => !a.startsWith("--")) ?? "http://localhost:4321/").replace(/\/?$/, "/");
const lenses = opt("lens") ? [opt("lens")] : ["shade", "halo"];
const THRESHOLD = Number(opt("threshold", 4));
// a base that stands out: a faded strand whose base, drawn by a lit band's body, changes this much
const BASE = Number(opt("base", 20));
const BASE_RATIO = Number(opt("base-ratio", 0.25));
const MIN_RUN = Number(opt("min-run", 12));
// how far from its base a faded strand must stay visible: it fades out, never drops off
const FADE = Number(opt("fade", 16));
const only = opt("only") ? new Set(opt("only").split(",").map(Number)) : null;
const selectArg = opt("select", "all");
const shots = opt("shots");
const outFile = opt("out");
if (shots) mkdirSync(shots, { recursive: true });

// --- a path as compactPath writes it ("M x y l dx dy dx dy ... z") to absolute rings
function rings(d) {
  const out = [];
  for (const part of d.split(/(?=[Mm])/)) {
    const nums = part.slice(1).replace(/[lLzZ]/g, " ").trim().split(/[\s,]+/).filter(Boolean).map(Number);
    const rel = /l/.test(part);
    const pts = [[nums[0], nums[1]]];
    for (let i = 2; i + 1 < nums.length; i += 2) { const [px, py] = pts[pts.length - 1]; pts.push(rel ? [px + nums[i], py + nums[i + 1]] : [nums[i], nums[i + 1]]); }
    out.push(pts);
  }
  return out;
}
// a ribbon ring is its upper edge left to right, then its lower edge right to left
function centreline(d, step = 2) {
  const ring = rings(d).sort((a, b) => b.length - a.length)[0];
  let im = 0;
  for (let i = 1; i < ring.length; i++) if (ring[i][0] > ring[im][0]) im = i;
  const up = ring.slice(0, im + 1), lo = ring.slice(im).reverse();
  const at = (chain, x) => {
    for (let i = 1; i < chain.length; i++) {
      const [x0, y0] = chain[i - 1], [x1, y1] = chain[i];
      if (x >= Math.min(x0, x1) && x <= Math.max(x0, x1)) return x1 === x0 ? (y0 + y1) / 2 : y0 + ((x - x0) * (y1 - y0)) / (x1 - x0);
    }
    return null;
  };
  const xa = Math.max(up[0][0], lo[0][0]), xb = Math.min(up[up.length - 1][0], lo[lo.length - 1][0]);
  const pts = [];
  for (let x = xa + 0.5; x <= xb - 0.5; x += step) {
    const yu = at(up, x), yl = at(lo, x);
    if (yu == null || yl == null) continue;
    pts.push({ x, y: (yu + yl) / 2, h: Math.abs(yl - yu) / 2 });
  }
  return pts;
}

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 3200, height: 2200 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
// a blank page decodes the screenshots and compares pixels
const pix = await context.newPage();
pix.on("crash", () => { console.error("river-gaps: the comparison page crashed"); process.exit(2); });
await pix.setContent("<canvas></canvas>");
await pix.evaluate(() => {
  window.decode = async (b64) => {
    const bmp = await createImageBitmap(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: "image/png" }));
    const c = new OffscreenCanvas(bmp.width, bmp.height), g = c.getContext("2d");
    g.drawImage(bmp, 0, 0);
    bmp.close();
    return g.getImageData(0, 0, c.width, c.height);
  };
  window.setA = async (b64, ox, oy) => { window.A = { img: await window.decode(b64), ox, oy }; };
  // the largest channel difference at each point (screen px), between A and B (clipped at bx, by)
  window.diffB = async (b64, bx, by, points) => {
    const B = await window.decode(b64), A = window.A;
    return points.map((ps) => {
      let m = -1;
      for (const [sx, sy] of ps) {
        const ax = sx - A.ox, ay = sy - A.oy, qx = sx - bx, qy = sy - by;
        if (ax < 0 || ay < 0 || ax >= A.img.width || ay >= A.img.height || qx < 0 || qy < 0 || qx >= B.width || qy >= B.height) continue;
        const ia = 4 * (ay * A.img.width + ax), ib = 4 * (qy * B.width + qx);
        for (let c = 0; c < 3; c++) m = Math.max(m, Math.abs(A.img.data[ia + c] - B.data[ib + c]));
      }
      return m;
    });
  };
});

const errors = [];
const fail = (msg) => { console.error(`river-gaps: ${msg}`); process.exit(2); };

const results = [];
for (const lens of lenses) {
  // a page per reading: the reading is chosen from localStorage when the page loads
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("crash", () => fail(`the page crashed (${lens})`));
  await page.addInitScript((l) => localStorage.setItem("river-lens", l), lens);
  await page.goto(`${base}#river`, { waitUntil: "load" });
  await page.waitForSelector('#river-area[data-ready="true"]', { timeout: 40000 }).catch(() => fail(`the river did not report ready at ${base}#river`));
  const drawnLens = await page.getAttribute("#river-area", "data-lens");
  if (drawnLens !== lens) fail(`asked for the ${lens} reading, the page drew ${drawnLens}`);
  await page.addStyleTag({ content: "*, *::before, *::after { transition: none !important; animation: none !important; }" });

  const data = await page.evaluate(async (b) => {
    const [ps, rs] = await Promise.all(["paradigms", "relationships"].map((f) => fetch(`${b}data/${f}.json`).then((r) => r.json())));
    const svg = document.querySelector("#river-area svg.priver");
    // weak lines (`pweak`) are not strands: they show only while lit
    const ids = [...new Set([...svg.querySelectorAll(".pconn[data-id]:not(.pweak)")].map((e) => Number(e.dataset.id)))];
    const strands = ids.map((id) => {
      // a founder's casing and fill are in two groups, so the fill is looked for in every group
      const masked = svg.querySelector(`.pconn[data-id="${id}"][mask]`);
      const fill = svg.querySelector(`.pconn[data-id="${id}"]:not([mask]) path[fill$="c-${id})"]`);
      return { id, type: svg.querySelector(`.pconn[data-id="${id}"]`).dataset.type, ribbon: fill?.getAttribute("d") ?? null, hidden: masked ? masked.querySelector("path:last-child").getAttribute("d") : null };
    });
    const [y0, y1] = svg.dataset.years.split(" ").map(Number), [ml, mr] = svg.dataset.margins.split(" ").map(Number), W = svg.viewBox.baseVal.width;
    return { paradigms: ps.map((p) => [p.id, p.name]), rels: rs.map((r) => [r.id, r.source_id, r.target_id, r.strength]), strands, frame: { y0, y1, ml, mr, W } };
  }, base);
  if (!data.strands.length) fail("no strands (.pconn[data-id]) in the river");
  const names = new Map(data.paradigms), rels = new Map(data.rels.map(([id, s, t, k]) => [id, { s, t, k }]));
  const pxYear = (data.frame.W - data.frame.ml - data.frame.mr) / (data.frame.y1 - data.frame.y0);
  const yearOf = (x) => data.frame.y0 + (x - data.frame.ml) / pxYear;
  // the strand's centreline: its full length from its copy beneath other bands where it has one,
  // else the ribbon between its bases
  const lines = new Map(), ribbonX = new Map(), whereOf = new Map();
  for (const s of data.strands) {
    const d = s.hidden ?? s.ribbon;
    if (!d) continue;
    const pts = centreline(d);
    if (pts.length) lines.set(s.id, pts);
    // the ribbon's own x range: beyond it, the strand is its bases in its bands' bodies
    if (s.ribbon) { const r = rings(s.ribbon).flat().map((q) => q[0]); ribbonX.set(s.id, [Math.min(...r), Math.max(...r)]); }
  }
  if (lines.size !== data.strands.length) fail(`centrelines for ${lines.size} of ${data.strands.length} strands`);

  const programmes = data.paradigms.map(([id]) => id).filter((id) => data.strands.some((s) => rels.get(s.id)?.s === id || rels.get(s.id)?.t === id));
  const selections = selectArg === "none" ? [null] : selectArg === "all" ? [null, ...programmes] : [null, ...selectArg.split(",").map(Number)];

  for (const sel of selections) {
    await page.evaluate((h) => { location.hash = h; }, sel == null ? "#river" : `#river/p${sel}`);
    await page.waitForFunction((s) => {
      const svg = document.querySelector("#river-area svg.priver");
      return s == null ? !svg.querySelector(".pbar.is-focus") : svg.querySelector(`.pbar.is-focus[data-id="${s}"]`);
    }, sel, { timeout: 10000 }).catch(() => fail(`selecting ${sel} did not focus its band`));
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const state = await page.evaluate(() => {
      const svg = document.querySelector("#river-area svg.priver"), r = svg.getBoundingClientRect(), a = document.getElementById("river-area").getBoundingClientRect();
      // each band's and strand's highlight opacity (--o; a strand's nominal one is 0.72)
      const o = (sel, dflt) => Object.fromEntries([...svg.querySelectorAll(sel)].map((e) => [e.dataset.id, Number(e.style.getPropertyValue("--o") || dflt)]));
      return { x: r.x, y: r.y, w: r.width, h: r.height, area: [a.x, a.y, a.width, a.height], lit: [...new Set([...svg.querySelectorAll(".pconn.is-lit")].map((e) => Number(e.dataset.id)))], scale: svg.getScreenCTM().a, bandO: o(".pbar[data-id]", 1), connO: o(".pconn[data-id]", 0.72) };
    });
    if (Math.abs(state.scale - 1) > 1e-6) fail(`the river is drawn at scale ${state.scale}, not 1`);
    if (state.x < state.area[0] || state.y < state.area[1] || state.x + state.w > state.area[0] + state.area[2] + 0.5 || state.y + state.h > state.area[1] + state.area[3] + 0.5) fail(`the river (${state.w}x${state.h}) does not fit its area ${state.area}`);
    const ox = Math.floor(state.x), oy = Math.floor(state.y);
    const shotA = await page.screenshot({ clip: { x: ox, y: oy, width: Math.ceil(state.w) + 1, height: Math.ceil(state.h) + 1 } });
    await pix.evaluate(([b64, x, y]) => window.setA(b64, x, y), [shotA.toString("base64"), ox, oy]);
    const lit = new Set(state.lit);
    if (sel != null && !lit.size) fail(`selecting ${sel} lit no strand`);
    // at rest every strand; on a selection, the strands it lights, and the others whose source or
    // target band is drawn at twice the strand's opacity or more (a base that may stand out)
    const tocheck = data.strands.map((s) => s.id).filter((id) => !only || only.has(id)).filter((id) => {
      if (sel == null || lit.has(id)) return true;
      const r = rels.get(id);
      return Math.max(state.bandO[r.s] ?? 1, state.bandO[r.t] ?? 1) >= 2 * (state.connO[id] ?? 0.72);
    });

    for (const id of tocheck) {
      const rel = rels.get(id), pts = lines.get(id);
      // where each point lies: inside the source's or target's outline, and which other band
      // outlines cover it
      if (!whereOf.has(id)) whereOf.set(id, await page.evaluate(([pts, src, tgt]) => {
        const svg = document.querySelector("#river-area svg.priver");
        const ob = (n) => (svg.querySelector(`#river-ob-${n}`) ?? svg.querySelector(`#ob-${n}`));
        const os = ob(src), ot = ob(tgt);
        // the other bands' outlines and the pieces of their bodies beyond them (their stubs)
        const others = [...svg.querySelectorAll("[id^='river-ob-'], [id^='ob-']")].filter((e) => e !== os && e !== ot)
          .concat([...svg.querySelectorAll(".pbar[data-id] .pbody path")].filter((e) => ![String(src), String(tgt)].includes(e.closest(".pbar").dataset.id)));
        // the pieces of the source's and target's bodies beyond their outlines: their stubs, the bases
        const pieces = (n) => [...svg.querySelectorAll(`.pbar[data-id="${n}"] .pbody path`)];
        const ps = pieces(src), pt = pieces(tgt);
        // per point: 1 inside the strand's own bands, 2 beneath another band (where it is faint by
        // design), else 0; and whether it lies in the source's or the target's body pieces
        return pts.map(({ x, y }) => {
          const p = new DOMPoint(x, y), at = (e) => e.isPointInFill(p);
          const code = (os && at(os)) || (ot && at(ot)) ? 1 : others.some(at) ? 2 : 0;
          return [code, ps.some(at) ? 1 : 0, pt.some(at) ? 1 : 0];
        });
      }, [pts, rel.s, rel.t]));
      const where = whereOf.get(id).map((w) => w[0]), inBody = { source: whereOf.get(id).map((w) => w[1]), target: whereOf.get(id).map((w) => w[2]) };
      const pad = 4;
      const xs = pts.map((p) => p.x), ys = pts.flatMap((p) => [p.y - p.h, p.y + p.h]);
      const bx = Math.max(ox, Math.floor(state.x + Math.min(...xs) - pad)), by = Math.max(oy, Math.floor(state.y + Math.min(...ys) - pad));
      const bw = Math.ceil(state.x + Math.max(...xs) + pad) - bx, bh = Math.ceil(state.y + Math.max(...ys) + pad) - by;
      // hide the strand's groups and its own bands, screenshot, show them again
      const toggle = (hide) => page.evaluate(([id, s, t, hide]) => {
        const svg = document.querySelector("#river-area svg.priver");
        const els = [...svg.querySelectorAll(`.pconn[data-id="${id}"], .pbar[data-id="${s}"], .pbar[data-id="${t}"]`)];
        for (const e of els) hide ? e.style.setProperty("visibility", "hidden") : e.style.removeProperty("visibility");
        return els.length;
      }, [id, rel.s, rel.t, hide]);
      const n = await toggle(true);
      if (n < 3) fail(`strand ${id}: found ${n} elements to hide`);
      await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
      const shotB = await page.screenshot({ clip: { x: bx, y: by, width: bw, height: bh } });
      await toggle(false);
      // three points across the strand, so a label's stroke or a crossing strand's edge cannot
      // hide one
      const probe = pts.map((p) => [...new Set([-0.5, 0, 0.5].map((f) => `${Math.floor(state.x + p.x)},${Math.floor(state.y + p.y + f * p.h)}`))].map((k) => k.split(",").map(Number)));
      const diffs = await pix.evaluate(([b64, x, y, pr]) => window.diffB(b64, x, y, pr), [shotB.toString("base64"), bx, by, probe]);
      const isLit = lit.has(id);
      // the strongest change where the strand is its bases in its bands' bodies
      const [rx0, rx1] = ribbonX.get(id) ?? [-Infinity, Infinity];
      const baseMax = Math.max(-1, ...diffs.filter((_, i) => !where[i] && (pts[i].x < rx0 || pts[i].x > rx1)));
      // a strand the selection does not light is faded by design: it counts only where a base stands
      // out (--base or more), and is invisible where it changes less than --base-ratio of that base
      const kind = sel == null ? "rest" : isLit ? "lit" : "base";
      const thr = kind === "base" ? Math.max(THRESHOLD, BASE_RATIO * baseMax) : THRESHOLD;
      // runs of invisible points outside the strand's own bands, by arc length
      const runs = [];
      let cur = null;
      for (let i = 0; i < pts.length; i++) {
        const invisible = where[i] !== 1 && diffs[i] >= 0 && diffs[i] < thr;
        if (invisible) {
          if (!cur) cur = { i0: i, i1: i, len: 0 };
          else { cur.len += Math.hypot(pts[i].x - pts[cur.i1].x, pts[i].y - pts[cur.i1].y); cur.i1 = i; }
        } else if (cur) { runs.push(cur); cur = null; }
      }
      if (cur) runs.push(cur);
      const outside = pts.filter((_, i) => !where[i]).length;
      const visible = pts.filter((_, i) => !where[i] && diffs[i] >= thr).length;
      const longest = runs.reduce((m, r) => (r.len > m.len ? r : m), { len: 0 });
      // at rest and when lit, a run counts where --min-run px of it lie in the open (beneath another band
      // a strand is faint by design); a faded strand counts where it drops off next to a base that
      // stands out, within --fade px of the base
      const openLen = (r) => { let n = 0; for (let i = r.i0 + 1; i <= r.i1; i++) if (where[i] === 0 && where[i - 1] === 0) n += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); return n; };
      // a faded strand, from each end whose base stands out: walking in from the base, it must stay
      // above --base-ratio of that base for --fade px (beneath another band it cannot be judged)
      const drops = [];
      if (kind === "base") for (const [side, inBase, order] of [["source", (x) => x < rx0, 1], ["target", (x) => x > rx1, -1]]) {
        // the base: the strand's stretch beyond its ribbon drawn by that end's own band
        const own = diffs.filter((_, i) => where[i] !== 1 && inBase(pts[i].x) && inBody[side][i]);
        const baseEnd = Math.max(-1, ...own);
        if (baseEnd < BASE) continue;
        const thrEnd = Math.max(THRESHOLD, BASE_RATIO * baseEnd);
        // the distance counts through the strand's own bands too, where it cannot be judged
        const idx = pts.map((_, i) => i).filter((i) => !inBase(pts[i].x)).sort((i, j) => order * (pts[i].x - pts[j].x));
        let walked = 0;
        for (let k = 0; k < idx.length && walked < FADE; k++) {
          const i = idx[k];
          if (k) walked += Math.hypot(pts[i].x - pts[idx[k - 1]].x, pts[i].y - pts[idx[k - 1]].y);
          if (where[i] === 1) continue;
          if (where[i] === 2) break;
          // the ribbon starts 2 px inside the stub and fades in there (render.ts), so the first
          // 3 px past the base are not judged
          if (walked < 3) continue;
          if (diffs[i] >= 0 && diffs[i] < thrEnd) { drops.push({ len: walked, i0: i, i1: i, side, base: baseEnd }); break; }
        }
      }
      const gaps = kind === "base" ? drops : runs.filter((r) => openLen(r) >= MIN_RUN);
      const entry = {
        lens, selected: sel, id, kind, lit: isLit, threshold: +thr.toFixed(1), opacity: { strand: state.connO[id], source: state.bandO[rel.s], target: state.bandO[rel.t] }, source: rel.s, target: rel.t, strength: rel.k, type: data.strands.find((s) => s.id === id).type,
        name: `${names.get(rel.s)} -> ${names.get(rel.t)}`,
        samples: pts.length, outside, visible, baseMax,
        trace: argv.includes("--trace") ? pts.map((p, i) => [Math.round(p.x), Math.round(p.y), where[i] === 1 ? "own" : where[i] === 2 ? `under ${diffs[i]}` : diffs[i]]) : undefined, maxDiff: Math.max(...diffs.filter((_, i) => !where[i]), -1),
        longest: longest.len ? { px: Math.round(longest.len), years: +(Math.abs(pts[longest.i1].x - pts[longest.i0].x) / pxYear).toFixed(1), x: [Math.round(pts[longest.i0].x), Math.round(pts[longest.i1].x)] } : null,
        gaps: gaps.map((r) => ({ px: Math.round(r.len), years: [+yearOf(pts[r.i0].x).toFixed(1), +yearOf(pts[r.i1].x).toFixed(1)], x: [Math.round(pts[r.i0].x), Math.round(pts[r.i1].x)], y: [Math.round(pts[r.i0].y), Math.round(pts[r.i1].y)], mid: pts[Math.round((r.i0 + r.i1) / 2)] })),
      };
      // what covers the middle of each gap, read from the DOM
      for (const g of entry.gaps) {
        g.at = await page.evaluate(([id, s, t, { x, y }]) => {
          const svg = document.querySelector("#river-area svg.priver"), p = new DOMPoint(x, y);
          // an id as built (river-…) or before its prefix
          const byId = (k) => svg.querySelector(`#river-${k}`) ?? svg.querySelector(`#${k}`);
          const groups = [...svg.querySelectorAll(`.pconn[data-id="${id}"]`)];
          const order = (e) => [...svg.querySelectorAll(".pconn, .pbar")].indexOf(e);
          const inPaths = (g) => [...g.querySelectorAll("path")].some((q) => q.isPointInFill(p));
          const gradAt = (gid) => {
            const gr = byId(gid);
            if (!gr) return null;
            const x1 = Number(gr.getAttribute("x1")), x2 = Number(gr.getAttribute("x2")), u = Math.max(0, Math.min(1, (x - x1) / (x2 - x1)));
            const st = [...gr.querySelectorAll("stop")].map((e) => [Number(e.getAttribute("offset")), Number(e.getAttribute("stop-opacity") ?? 1)]);
            for (let i = 1; i < st.length; i++) if (u <= st[i][0]) return +(st[i - 1][1] + ((u - st[i - 1][0]) / Math.max(1e-9, st[i][0] - st[i - 1][0])) * (st[i][1] - st[i - 1][1])).toFixed(3);
            return st[st.length - 1][1];
          };
          const own = groups.map((gp) => {
            const masked = gp.hasAttribute("mask"), m = masked ? svg.querySelector(gp.getAttribute("mask").replace(/^url\((.*)\)$/, "$1")) : null;
            // what each fill's url(#...) resolves to in the page: a paint server inside the river,
            // or an element elsewhere in the document that holds the same id
            const paint = [...gp.querySelectorAll("path")].map((q) => /url\(#(.*)\)/.exec(q.getAttribute("fill"))?.[1]).filter(Boolean).map((ref) => { const e = document.getElementById(ref); return `${ref}=${e ? `${e.tagName}${svg.contains(e) ? "" : " outside the river"}` : "missing"}`; });
            return { masked, lifted: !!gp.closest(".plift"), opacity: getComputedStyle(gp).opacity, covers: inPaths(gp), paint, maskShows: m ? [...m.querySelectorAll("use")].map((u) => u.getAttribute("href")).filter((h) => /ob-\d+$/.test(h)).map((h) => Number(h.replace(/^#(river-)?ob-/, ""))).filter((b) => byId(`ob-${b}`).isPointInFill(p)) : null, gradient: gradAt(masked ? `o-${id}` : `c-${id}`), order: order(gp) };
          });
          const bands = [...svg.querySelectorAll(".pbar[data-id]")].filter((b) => Number(b.dataset.id) !== s && Number(b.dataset.id) !== t && b.querySelector(".pbody") && ((svg.querySelector(`#river-ob-${b.dataset.id}`) ?? svg.querySelector(`#ob-${b.dataset.id}`)).isPointInFill(p) || [...b.querySelectorAll(".pbody path")].some((q) => q.isPointInFill(p))))
            .map((b) => ({ id: Number(b.dataset.id), opacity: getComputedStyle(b).opacity, core: !!b.querySelector(".pcore")?.isPointInFill(p), order: order(b) }));
          const strandsOver = [...svg.querySelectorAll(".pconn")].filter((e) => Number(e.dataset.id) !== id && inPaths(e)).map((e) => ({ id: Number(e.dataset.id), masked: e.hasAttribute("mask"), lifted: !!e.closest(".plift"), order: order(e) }));
          return { own, bands, strandsOver };
        }, [id, rel.s, rel.t, g.mid]);
        g.at.bands = g.at.bands.map((b) => ({ ...b, name: names.get(b.id) }));
      }
      results.push(entry);
      if (gaps.length && shots) {
        const g = gaps.reduce((m, r) => (r.len > m.len ? r : m));
        const cx = state.x + pts[Math.round((g.i0 + g.i1) / 2)].x, cy = state.y + pts[Math.round((g.i0 + g.i1) / 2)].y;
        await page.screenshot({ path: join(shots, `${lens}-${sel == null ? "rest" : `p${sel}`}-r${id}.png`), clip: { x: Math.max(ox, cx - 200), y: Math.max(oy, cy - 120), width: 400, height: 240 } });
      }
    }
    const here = results.filter((r) => r.lens === lens && r.selected === sel);
    process.stderr.write(`${lens} ${sel == null ? "at rest" : `p${sel}`}: ${here.length} strands, ${here.filter((r) => r.gaps.length).length} with gaps\n`);
  }
  await page.close();
}
await browser.close();

if (errors.length) { for (const e of errors) console.error(`page error: ${e}`); process.exit(2); }
const bad = results.filter((r) => r.gaps.length);
const describe = (r) => {
  const g = r.gaps.reduce((m, x) => (x.px > m.px ? x : m));
  const under = g.at.bands.map((b) => `${b.name} (${b.id}${b.core ? ", its core" : ""}, opacity ${b.opacity})`).join(", ") || "no other band";
  const broken = g.at.own.flatMap((o) => o.paint.filter((x) => x.includes("outside") || x.includes("missing")));
  const own = (broken.length ? `PAINT ${[...new Set(broken)].join(" ")}; ` : "") + g.at.own.map((o) => `${o.masked ? "copy" : "ribbon"}${o.lifted ? " lifted" : ""}: ${o.covers ? `covers, gradient ${o.gradient}` : "absent"}${o.masked ? `, mask shows ${JSON.stringify(o.maskShows)}` : ""}, opacity ${o.opacity}`).join("; ");
  return `  ${r.lens.padEnd(5)} ${r.selected == null ? "rest " : `p${String(r.selected).padEnd(3)} `}${r.kind.padEnd(4)} r${String(r.id).padEnd(4)}${r.name}: ${g.px} px${r.kind === "base" ? ` below ${r.threshold} (base ${r.baseMax}; strand --o ${r.opacity.strand}, bands ${r.opacity.source}/${r.opacity.target})` : ""}, ${g.years[0]}-${g.years[1]} (x ${g.x[0]}-${g.x[1]}, y ${g.y[0]}-${g.y[1]}); under ${under}; ${own}`;
};
console.log(`river-gaps: ${results.length} strand checks in ${lenses.join(", ")}; threshold ${THRESHOLD}/255 per channel, gaps of ${MIN_RUN} px or more`);
for (const r of bad) console.log(describe(r));
console.log(`${bad.length} strand checks with gaps (${new Set(bad.map((r) => r.id)).size} strands)`);
if (outFile) writeFileSync(outFile, JSON.stringify({ threshold: THRESHOLD, minRun: MIN_RUN, base, results }, null, 1));
process.exit(bad.length ? 1 : 0);
