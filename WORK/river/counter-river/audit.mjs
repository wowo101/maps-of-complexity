import { chromium } from "@playwright/test";
const [url] = process.argv.slice(2);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1500, height: 1100 } });
const errs = []; p.on("pageerror", (e) => errs.push(String(e))); p.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errs.push(m.text()));
await p.goto(url); await p.waitForSelector("#wrap svg"); await p.waitForFunction(() => document.getElementById("busy").textContent === "");
const opts = await p.$$eval("#sel option", (o) => o.map((x) => x.value));
const bad = [];
for (const v of opts) {
  await p.selectOption("#sel", v); await p.waitForTimeout(60); await p.waitForFunction(() => document.getElementById("busy").textContent === "");
  const r = await p.evaluate(() => {
    const S = window.__S, out = [];
    if (!S) return out;
    for (const en of S.ents) {
      for (let i = 0; i < en.upper.length; i++) {
        if (en.upper[i][1] > en.lower[i][1] + 0.05) { out.push(`twist ${en.d}->${en.f.tgt} at x=${en.upper[i][0].toFixed(0)}: ${(en.upper[i][1] - en.lower[i][1]).toFixed(2)}`); break; }
        if (i && en.upper[i][0] < en.upper[i - 1][0]) { out.push(`x back ${en.d}->${en.f.tgt}`); break; }
        // no jump along the way: an edge moves at most 6 units between neighbouring columns (3 units apart)
        if (i && i < en.upper.length - 1 && (Math.abs(en.upper[i][1] - en.upper[i - 1][1]) > 6 || Math.abs(en.lower[i][1] - en.lower[i - 1][1]) > 6)) { out.push(`jump ${en.d}->${en.f.tgt} at x=${en.upper[i][0].toFixed(0)}: ${(en.upper[i][1] - en.upper[i - 1][1]).toFixed(1)}`); break; }
      }
      // no kink: the slope of an edge changes by at most 1.2 units per column between neighbouring columns,
      // away from the entry's last column
      for (const edge of [en.upper, en.lower]) {
        let worstK = 0, kx = 0;
        for (let i = 2; i < edge.length - 2; i++) { const d2 = Math.abs(edge[i][1] - 2 * edge[i - 1][1] + edge[i - 2][1]); if (d2 > worstK) { worstK = d2; kx = edge[i][0]; } }
        if (worstK > 1.2) { out.push(`kink ${en.d}->${en.f.tgt} of ${worstK.toFixed(1)} at x=${kx.toFixed(0)}`); break; }
      }
      // no needless bend: before its funnel a tube's centre moves one way only; a reversal is a swing of more than
      // 4 units back against the way it had been going
      {
        const c = en.upper.map((u, i) => (u[1] + en.lower[i][1]) / 2), xs = en.upper.map((u) => u[0]);
        const stop = en.e.x - (en.Lc ?? 300);
        let dir = 0, ext = c[0], rev = 0, revAt = null;
        for (let i = 1; i < c.length && xs[i] < stop; i++) {
          if (dir >= 0 && c[i] > ext) ext = c[i];
          if (dir <= 0 && c[i] < ext) ext = c[i];
          if (dir === 0 && Math.abs(c[i] - c[0]) > 4) { dir = Math.sign(c[i] - c[0]); ext = c[i]; }
          else if (dir !== 0 && (ext - c[i]) * dir > 4) { rev++; revAt ??= xs[i]; dir = -dir; ext = c[i]; }
        }
        if (rev) out.push(`bend ${en.d}->${en.f.tgt} (${en.f.year}): ${rev} reversal(s), first at ${(1925 + (revAt - 30) / ((2340 - 30) / 102)).toFixed(0)}`);
      }
      // enters at the river's flow: over the 9 units before its entry the tube's centre runs within 0.12 of the flow's slope
      if (en.flow !== undefined) {
        const n = en.upper.length, i0 = en.upper.findIndex((u) => u[0] >= en.e.x - 9);
        if (i0 >= 0 && i0 < n - 1) {
          const c = (i) => (en.upper[i][1] + en.lower[i][1]) / 2, sl = (c(n - 1) - c(i0)) / (en.upper[n - 1][0] - en.upper[i0][0]);
          if (Math.abs(sl - en.flow) > 0.12) out.push(`entry angle ${en.d}->${en.f.tgt} (${en.f.year}): ${sl.toFixed(2)} against the flow's ${en.flow.toFixed(2)}`);
        }
      }
      // no squeeze: before its last stretch a tube keeps at least 60 % of its width
      let minR = Infinity, minX = 0;
      for (let i = 0; i < en.upper.length; i++) { const x = en.upper[i][0]; if (x > en.e.x - (en.Lc ?? 300) - 1) break; const r = (en.lower[i][1] - en.upper[i][1]) / en.width; if (r < minR) { minR = r; minX = x; } }
      if (minR < 0.6) out.push(`squeezed ${en.d}->${en.f.tgt} to ${(minR * 100).toFixed(0)} % at x=${minX.toFixed(0)}`);
      const lu = en.upper.at(-1), ll = en.lower.at(-1), pu = en.upper.at(-2), pl = en.lower.at(-2);
      if (pu && (Math.abs(lu[1] - pu[1]) > 6 || Math.abs(ll[1] - pl[1]) > 6)) out.push(`tip jump ${en.d}->${en.f.tgt}: ${(lu[1] - pu[1]).toFixed(1)} / ${(ll[1] - pl[1]).toFixed(1)}`);
      if (Math.abs(lu[0] - en.e.x) > 0.01) out.push(`tip x off ${en.d}->${en.f.tgt}`);
    }
    // crossing between tubes at shared columns
    const col = new Map();
    // only detached wedges may not overlap: a tube still in the band (detachment under 0.99) may be passed over
    S.ents.forEach((en, j) => en.upper.forEach(([x, t], i) => { if (en.det && i < en.det.length && en.det[i] < 0.99) return; const k = Math.round(x * 10); if (!col.has(k)) col.set(k, []); col.get(k).push([t, en.lower[i][1], j]); }));
    let worst = 0, where = "";
    col.forEach((list, k) => { list.sort((a, b) => a[0] - b[0]); for (let i = 1; i < list.length; i++) { const o = list[i - 1][1] - list[i][0]; if (o > worst) { worst = o; where = `x=${k / 10}`; } } });
    if (worst > 0.5) out.push(`overlap ${worst.toFixed(1)} at ${where}`);
    // the stack at the left edge is one body: consecutive tubes touch
    const first = S.ents.map((en) => [en.upper[0][1], en.lower[0][1]]).sort((a, b) => a[0] - b[0]);
    let gap0 = 0; for (let i = 1; i < first.length; i++) gap0 = Math.max(gap0, first[i][0] - first[i - 1][1]);
    if (gap0 > 0.5) out.push(`detached at the left edge by ${gap0.toFixed(1)}`);
    // no split and rejoin: two tubes consecutive throughout that drift apart (> 3) and then touch again (< 0.5)
    const byX = new Map();
    S.ents.forEach((en, j) => en.upper.forEach(([x, t], i) => { const k = Math.round(x * 10); if (!byX.has(k)) byX.set(k, []); byX.get(k).push([t, en.lower[i][1], j]); }));
    const keys = [...byX.keys()].sort((a, b) => a - b);
    const state = new Map(); let eyes = 0, eyeAt = "";
    for (const k of keys) {
      const list = byX.get(k).sort((a, b) => a[0] - b[0]);
      const now = new Set();
      for (let i = 1; i < list.length; i++) {
        const key = list[i - 1][2] + "-" + list[i][2], g = list[i][0] - list[i - 1][1];
        now.add(key);
        const st = state.get(key) ?? { open: false };
        if (g > 3 && !st.open) { st.open = true; st.from = k / 10; }
        else if (g < 0.5 && st.open) { eyes++; const [a, b2] = key.split("-").map(Number); eyeAt ||= `x=${k / 10} between ${S.ents[a].f.tgt}@${S.ents[a].f.year} and ${S.ents[b2].f.tgt}@${S.ents[b2].f.year}, opened at x=${st.from}`; st.open = false; }
        state.set(key, st);
      }
      for (const key of [...state.keys()]) if (!now.has(key)) state.delete(key);
    }
    if (eyes) out.push(`${eyes} split and rejoin, first at ${eyeAt}`);
    return out;
  });
  if (r.length) bad.push([v, r]);
}
console.log(JSON.stringify({ checked: opts.length, bad, errs }, null, 1)); await b.close();
