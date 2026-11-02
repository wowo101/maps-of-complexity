import { existsSync, readFileSync, rmSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { cachedRiverSvg, RIVER_SOURCES, riverCacheFile } from "../../src/lib/river/cache";

// Every module the river's drawing loads, from the river's own modules on: relative imports that
// are not type-only, followed through each file they reach
function riverModules(): string[] {
  const dir = resolve("src/lib/river");
  const seen = new Set<string>();
  const queue = RIVER_SOURCES.filter((f) => f.startsWith("./")).map((f) => resolve(dir, f));
  while (queue.length) {
    const file = queue.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    for (const [, spec] of readFileSync(file, "utf8").matchAll(/^import (?!type )[^;]*? from "(\.{1,2}\/[^"]+)";/gms))
      if (!spec!.endsWith(".json")) queue.push(resolve(dirname(file), `${spec}.ts`));
  }
  return [...seen];
}

describe("the river cache", () => {
  const model = loadModel();
  test("writes the SVG once and reads it back unchanged", { timeout: 120000 }, () => {
    const file = riverCacheFile("shade", model);
    rmSync(file, { force: true });
    const first = cachedRiverSvg("shade", model);
    expect(existsSync(file)).toBe(true);
    expect(cachedRiverSvg("shade", model)).toBe(first);
  });
  test("keys each reading apart, and an influence's strength", () => {
    expect(riverCacheFile("shade", model)).not.toBe(riverCacheFile("halo", model));
    expect(riverCacheFile("shade", model)).not.toBe(riverCacheFile("shade", model, { heights: "scale" }));
    const stronger = { ...model, relationships: model.relationships.map((r, i) => (i === 0 ? { ...r, strength: r.strength === 10 ? 9 : r.strength + 1 } : r)) };
    expect(riverCacheFile("shade", stronger)).not.toBe(riverCacheFile("shade", model));
  });
  test("keys a work's year and its removal", () => {
    const moved = { ...model, works: model.works.map((w, i) => (i === 0 ? { ...w, year: w.year + 5 } : w)) };
    expect(riverCacheFile("shade", moved)).not.toBe(riverCacheFile("shade", model));
    const fewer = { ...model, works: model.works.slice(1) };
    expect(riverCacheFile("shade", fewer)).not.toBe(riverCacheFile("shade", model));
  });
  test("hashes the source of every module the drawing loads", () => {
    const hashed = new Set(RIVER_SOURCES.map((f) => resolve("src/lib/river", f)));
    expect(riverModules().filter((f) => !hashed.has(f)).map((f) => relative(".", f))).toEqual([]);
  });
  test("refuses data the pin does not cover", () => {
    const later = { ...model, relationships: model.relationships.map((r) => (r.strength >= 7 && r.year !== undefined && r.source.kind === "programme" && r.target.kind === "programme" ? { ...r, year: r.year + 1 } : r)) };
    expect(() => cachedRiverSvg("shade", later)).toThrow(/pnpm river-pin/);
  });
});
