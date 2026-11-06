// Each drawing's field, the counter-river's input: every band's centre and half-height per 3-px column,
// matching the drawn edges, its thread before its body, the halo's core, small enough to fetch
import { gzipSync } from "node:zlib";
import { describe, expect, test } from "vitest";
import { renderRiver } from "../../src/lib/river/render";
import { RIVER_FILES } from "../../src/lib/river/lens";
import { decodeField, encodeField, FIELD_STEP } from "../../src/lib/river/field";

describe.each(RIVER_FILES)("the $file field", ({ lens, heights }) => {
  const g = renderRiver(lens, undefined, { heights }), f = g.field;
  test("matches the drawn edges", () => {
    const off: string[] = [];
    for (const b of f.bands) {
      const d = g.debug.bandAt(b.id);
      for (let i = b.body - b.k0; i < b.centre.length; i += 10) {
        const x = (b.k0 + i) * FIELD_STEP;
        if (x > d.line[d.line.length - 1]![0]) break;
        const top = b.centre[i]! - b.half[i]!, bot = b.centre[i]! + b.half[i]!;
        if (Math.abs(top - d.edge(-1, x)) > 0.5 || Math.abs(bot - d.edge(1, x)) > 0.5) off.push(`${b.id} at x=${x}`);
      }
    }
    expect(off).toEqual([]);
  });
  test("carries the thread", () => {
    const chaos = f.bands.find((b) => b.id === 8)!;
    expect(chaos.body).toBeGreaterThan(chaos.k0);
    const t = g.debug.threadAt(8)!;
    for (let k = chaos.k0; k < chaos.body; k += 5) {
      const x = k * FIELD_STEP;
      if (x < t.x0) continue;
      expect(Math.abs(chaos.half[k - chaos.k0]! - t.half(x))).toBeLessThan(0.25);
    }
  });
  test("has cores only with the halo", () => {
    expect(f.bands.every((b) => (b.core !== null) === (lens === "halo"))).toBe(true);
  });
  test("round-trips", () => {
    const back = decodeField(encodeField(f));
    for (const [i, b] of f.bands.entries()) {
      const c = back.bands[i]!;
      expect([c.id, c.x0, c.k0, c.body, c.cat]).toEqual([b.id, b.x0, b.k0, b.body, b.cat]);
      for (const key of ["centre", "half"] as const) for (let j = 0; j < b[key].length; j++) expect(Math.abs(c[key][j]! - b[key][j]!)).toBeLessThanOrEqual(0.125 + 1e-9);
    }
  });
  test("stays small", () => {
    expect(gzipSync(encodeField(f)).length).toBeLessThan(80 * 1024);
  });
});
