// The river's SVGs take seconds to draw, on every build and dev reload, so each is stored under
// node_modules/.cache keyed by the programmes, influences and works it draws, the measured indices,
// the pinned solve and the source of every module the drawing loads (tests/river/cache.test.ts
// follows the imports). Data the pin does not cover is refused, with the command that fixes it.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadModel, type Model } from "../model";
import importance from "../../data/importance.json";
import type { Lens } from "./config";
import { checkPinned, PINNED_RIVER } from "./pinned";
import { renderRiver } from "./render";
import { riverSvg } from "./svg";

const sources = import.meta.glob(["./*.ts", "../palette.ts", "../config.ts", "../model.ts", "../influence-width.ts", "../works.ts"], { query: "?raw", import: "default", eager: true }) as Record<string, string>;
// the hashed sources, relative to this directory
export const RIVER_SOURCES = Object.keys(sources).sort();
const cacheDir = join(process.cwd(), "node_modules/.cache/complexity-paradigms");

export function riverCacheFile(lens: Lens, model: Model = loadModel()): string {
  const hash = createHash("sha1").update(
    JSON.stringify({
      lens,
      paradigms: model.paradigms,
      relationships: model.relationships.map((r) => [r.id, r.source.id, r.target.id, r.strength, r.year ?? null, r.type]),
      works: model.works.map((w) => ({ ...w, anchor: w.anchor.id, touches: w.touches.map((t) => t.id) })),
      importance,
      pinned: PINNED_RIVER,
    }),
  );
  for (const f of RIVER_SOURCES) hash.update(sources[f]!);
  return join(cacheDir, `river-${lens}-${hash.digest("hex")}.svg`);
}

export function cachedRiverSvg(lens: Lens, model: Model = loadModel()): string {
  const problems = checkPinned(model);
  if (problems.length) throw new Error(`The pinned river does not cover the data; run what a line names, then pnpm river-solve.\n${problems.join("\n")}`);
  const file = riverCacheFile(lens, model);
  if (existsSync(file)) return readFileSync(file, "utf8");
  const svg = riverSvg(renderRiver(lens, model));
  try {
    mkdirSync(cacheDir, { recursive: true });
    writeFileSync(file, svg);
  } catch {
    // a read-only tree: no cache
  }
  return svg;
}
