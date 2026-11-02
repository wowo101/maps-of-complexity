import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { lineY } from "../../src/lib/river/geometry";
import { RIVER, yearAt } from "../../src/lib/river/config";
import { renderRiver } from "../../src/lib/river/render";
import { HEIGHTS, RIVER_FILES } from "../../src/lib/river/lens";

const model = loadModel();
const programmes = new Set(model.paradigms.filter((p) => p.kind === "programme").map((p) => p.id));

describe.each(RIVER_FILES)("works on the $file river", { timeout: 30000 }, ({ lens, heights }) => {
  const g = renderRiver(lens, model, { heights });
  const marks = g.bands.flatMap((b) => b.works.map((w) => ({ ...w, band: b })));
  test("every work on a programme is drawn once, on its own band", () => {
    const want = model.works.filter((w) => programmes.has(w.anchor.id)).map((w) => w.id).sort((a, b) => a - b);
    expect(marks.map((m) => m.id).sort((a, b) => a - b)).toEqual(want);
    for (const m of marks) expect(m.anchor).toBe(m.band.id);
  });
  test("every mark lies inside its band, on its edge, or touching it from outside", () => {
    for (const m of marks) {
      const { line, half } = g.debug.bandAt(m.band.id);
      expect(Math.abs(m.y - lineY(line, m.x))).toBeLessThanOrEqual(half(yearAt(m.x)) + 4 + 1e-6);
    }
  });
  test("no mark touches any band's label", () => {
    const all = g.bands.flatMap((b) => g.debug.labelsAt(b.id));
    const close = marks.filter((m) => all.some((l) => l.pts.some(([a, b]) => Math.hypot(m.x - a, m.y - b) < 0.4 * l.size + 3)));
    expect(close.map((m) => `${m.band.name}: ${m.label}`)).toEqual([]);
  });
  // a label's box at 9 px type: 4.9 px a character, 10 px tall, to the left of its start when
  // anchored at its end
  const box = (w: (typeof marks)[number]) => { const len = w.label.length * 4.9, x0 = w.end ? w.lx - len : w.lx; return [x0, w.ly - 5, x0 + len, w.ly + 5] as const; };
  test("the work labels a selection shows clear every band's label, every mark and the canvas's edges", () => {
    const spans = g.bands.flatMap((b) => g.debug.labelsAt(b.id));
    const hits = marks.filter((w) => !w.drop).flatMap((w) => {
      const [x0, y0, x1, y1] = box(w);
      const near = (x: number, y: number, r: number) => x > x0 - r && x < x1 + r && y > y0 - r && y < y1 + r;
      const label = spans.find((l) => l.pts.some(([x, y]) => near(x, y, 0.55 * l.size)));
      const mark = marks.find((m) => m !== w && near(m.x, m.y, 3.5));
      const out = x0 < 0 || x1 > g.width - RIVER.margin.right;
      return label || mark || out ? [`${w.band.name}: ${w.label} (${label ? "label" : mark ? `mark ${mark.label}` : "edge"})`] : [];
    });
    expect(hits).toEqual([]);
  });
  // (at 50 programmes and 186 works, where the bands lie packed with no room beside them: up to 28,
  // a label kept within three lines of its mark)
  test("few work labels are left to show on hover alone", () => {
    expect(marks.filter((w) => w.drop).length).toBeLessThan(0.16 * marks.length);
  });
  test("no two work labels a selection may show overlap, on one band or two, nor lie on an event's line", () => {
    const shown = marks.filter((w) => !w.drop), boxes = shown.map(box), lines = marks.flatMap((m) => m.span ?? []);
    for (let i = 0; i < boxes.length; i++) {
      const [x0, y0, x1, y1] = boxes[i]!;
      for (let j = i + 1; j < boxes.length; j++) {
        const c = boxes[j]!;
        if (x0 < c[2] && x1 > c[0] && y0 < c[3] && y1 > c[1]) expect(`${shown[i]!.label} / ${shown[j]!.label}`).toBe("clear");
      }
      if (lines.some(([x, y]) => x > x0 && x < x1 && y > y0 && y < y1)) expect(`${shown[i]!.label} on a line`).toBe("clear");
    }
  });

  test("each link line ends on the centreline of a programme the work shaped", () => {
    const shaped = new Map(model.works.map((w) => [w.id, new Set(w.touches.map((t) => t.id))]));
    for (const m of marks)
      for (const l of m.links) {
        expect(shaped.get(m.id)!.has(l.to)).toBe(true);
        expect(Math.abs(l.y - lineY(g.debug.bandAt(l.to).line, l.x))).toBeLessThan(0.01);
      }
    expect(marks.some((m) => m.links.length)).toBe(true);
  });
  test("no two marks on a band overlap", () => {
    for (const b of g.bands)
      for (let i = 0; i < b.works.length; i++)
        for (let j = i + 1; j < b.works.length; j++) expect(Math.hypot(b.works[i]!.x - b.works[j]!.x, b.works[i]!.y - b.works[j]!.y)).toBeGreaterThanOrEqual(6);
  });
});

test.each(HEIGHTS)("with the halo (heights %s) a mark sits on its band's centreline unless something is in the way", { timeout: 30000 }, (heights) => {
  const g = renderRiver("halo", model, { heights });
  const marks = g.bands.flatMap((b) => b.works.map((w) => ({ w, line: g.debug.bandAt(b.id).line })));
  const onLine = marks.filter(({ w, line }) => Math.abs(w.y - lineY(line, w.x)) < 0.5).length;
  expect(onLine / marks.length).toBeGreaterThan(0.5);
});

test.each(HEIGHTS)("in shape and shade (heights %s) a work that shaped other programmes leans towards them", { timeout: 30000 }, (heights) => {
  const g = renderRiver("shade", model, { heights });
  const bandOf = new Map(g.bands.map((b) => [b.id, b]));
  let towards = 0, away = 0;
  for (const w of model.works) {
    const b = bandOf.get(w.anchor.id), m = b?.works.find((x) => x.id === w.id);
    const others = w.touches.filter((t) => bandOf.has(t.id));
    if (!b || !m || !others.length) continue;
    const c = lineY(g.debug.bandAt(b.id).line, m.x);
    const dir = Math.sign(others.reduce((s, t) => s + Math.sign(lineY(g.debug.bandAt(t.id).line, m.x) - c), 0));
    if (!dir || Math.abs(m.y - c) < 0.5) continue;
    if (Math.sign(m.y - c) === dir) towards++;
    else away++;
  }
  expect(towards).toBeGreaterThan(2 * away);
});

describe.each(RIVER_FILES)("weak influences on the $file river", { timeout: 30000 }, ({ lens, heights }) => {
  const g = renderRiver(lens, model, { heights });
  test("every influence between programmes that is not a strand is a weak line, from its source's border to its target's, each on the side facing the other", () => {
    const strands = new Set(g.strands.map((s) => s.id));
    const want = model.relationships.filter((r) => programmes.has(r.source.id) && programmes.has(r.target.id) && !strands.has(r.id)).map((r) => r.id).sort((a, b) => a - b);
    expect(g.weak.map((w) => w.id).sort((a, b) => a - b)).toEqual(want);
    for (const w of g.weak) {
      const [x0, y0] = w.from, [x1, y1] = w.to, src = g.debug.bandAt(w.source), tgt = g.debug.bandAt(w.target);
      // the side is read where the line arrives, as a strand's is
      const xc = Math.min(x1, src.line.at(-1)![0]), side = lineY(tgt.line, xc) >= lineY(src.line, xc) ? 1 : -1;
      expect(Math.abs(y0 - src.edge(side, x0))).toBeLessThan(0.01);
      expect(Math.abs(y1 - tgt.edge(-side, x1))).toBeLessThan(0.01);
      expect(x1).toBeGreaterThan(x0);
    }
  });
  test("no weak line runs more than half a pixel inside either of its bands", () => {
    const deep: string[] = [];
    for (const w of g.weak) {
      const n = w.d.match(/-?[\d.]+/g)!.map(Number), P = [[n[0], n[1]], [n[2], n[3]], [n[4], n[5]], [n[6], n[7]]] as [number, number][];
      for (let i = 1; i < 50; i++) {
        const u = i / 50, a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u * u, d = u ** 3;
        const x = a * P[0]![0] + b * P[1]![0] + c * P[2]![0] + d * P[3]![0], y = a * P[0]![1] + b * P[1]![1] + c * P[2]![1] + d * P[3]![1];
        for (const id of [w.source, w.target]) {
          const band = g.debug.bandAt(id);
          if (x < band.line[0]![0] || x > band.line.at(-1)![0]) continue;
          const depth = Math.min(y - band.edge(-1, x), band.edge(1, x) - y);
          if (depth > 0.5) { deep.push(`${w.id} in ${id} by ${depth.toFixed(1)} px`); break; }
        }
      }
    }
    expect([...new Set(deep.map((s) => s.split(" by ")[0]))]).toEqual([]);
  });
});

test.each(HEIGHTS)("in core and halo (heights %s) a strand is drawn solid, its colours mixed into the surface, so overlaps do not darken", { timeout: 30000 }, (heights) => {
  const g = renderRiver("halo", model, { heights });
  for (const s of g.strands) {
    expect(s.opacity).toBe(1);
    for (const st of s.fill.stops) expect([0, 1]).toContain(st.opacity);
  }
});
