// The river's lane order without the QP: scores the pinned band order (or `--perm=file`, a JSON
// list of programme ids) on the solve's lane-order objective, term by term, and with `--search`
// runs the lane search fresh from the braid's start, one line per seed with its cost and CPU time.
// `--from=file` starts it from that order instead; `--seeds=3,4`, `--steps=N`, `--blocks=share`, `--ramp=from,until` or `--no-ramp` override the
// solve's search (`--legacy`: one band at a time, no ramp); `--out=file` writes the best order with
// its cost. The braid's start is cached by the solve's inputs and the pinned band order it is seeded
// from (`lanesKey`) under node_modules/.cache.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadModel } from "../src/lib/model";
import { PINNED_RIVER } from "../src/lib/river/pinned";
import { riverData } from "../src/lib/river/strands";
import { annealLanes, laneCost, laneTerms, type LaneSearch } from "./river/lanes";
import { LANE_SEARCH, lanesKey, riverLanes } from "./river/solve";

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const flag = (name: string) => process.argv.includes(`--${name}`);
const model = loadModel();
const names = new Map(riverData(model).programmes.map((p) => [p.id, p.name]));

const CACHE = join(process.cwd(), "node_modules/.cache/complexity-paradigms/river");
const cacheFile = join(CACHE, "lane-problem.json");
const key = lanesKey(model);
let cached = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, "utf8")) : null;
if (cached?.key !== key) {
  const t0 = process.cpuUsage();
  cached = { key, ...riverLanes(model) };
  mkdirSync(CACHE, { recursive: true });
  writeFileSync(cacheFile, JSON.stringify(cached));
  console.log(`braid: ${(cpu(t0) / 1000).toFixed(1)} CPU-s`);
}
const { lanes, start: braidStart } = cached as ReturnType<typeof riverLanes>;
const readPerm = (file: string) => { const j = JSON.parse(readFileSync(file, "utf8")); return (j.perm ?? j) as number[]; };
const start = arg("from") ? readPerm(arg("from")!) : braidStart;

function cpu(t0: NodeJS.CpuUsage) { const d = process.cpuUsage(t0); return (d.user + d.system) / 1000; }
const show = (label: string, perm: number[]) => {
  const t = laneTerms(lanes, perm);
  console.log(`${label}: ${laneCost(lanes, perm).toFixed(0)} (strand ${t.strand.toFixed(0)}, hub ${t.hub.toFixed(0)}, region ${t.region.toFixed(0)}, kin ${t.kin.toFixed(0)}, Evolution ${t.evo.toFixed(0)})`);
};

const given = arg("perm");
show(given ?? "pinned", given ? readPerm(given) : PINNED_RIVER.perm);
show(arg("from") ? `start (${arg("from")})` : "braid start", start);

if (flag("search")) {
  const ramp = arg("ramp")?.split(",").map(Number);
  const s: LaneSearch = flag("legacy")
    ? { steps: LANE_SEARCH.steps, seeds: LANE_SEARCH.seeds, blockMoves: 0 }
    : { ...LANE_SEARCH, ...(ramp ? { ramp: { from: ramp[0], until: ramp[1] } } : {}), ...(flag("no-ramp") ? { ramp: undefined } : {}) };
  if (arg("seeds")) s.seeds = arg("seeds")!.split(",").map(Number);
  if (arg("steps")) s.steps = Number(arg("steps"));
  if (arg("blocks")) s.blockMoves = Number(arg("blocks"));
  console.log(`search: ${s.steps} steps, block moves ${s.blockMoves}, ramp ${s.ramp ? `${s.ramp.from} to 1 by ${s.ramp.until}` : "none"}`);
  let best: { perm: number[]; cost: number; seed: number } | null = null, total = 0;
  for (const seed of s.seeds) {
    const t0 = process.cpuUsage();
    const r = annealLanes(lanes, start, s.steps, seed, s.blockMoves, s.ramp);
    const ms = cpu(t0); total += ms;
    console.log(`  seed ${seed}: best ${r.cost.toFixed(0)}, final ${r.final.toFixed(0)}, ${(ms / 1000).toFixed(1)} CPU-s`);
    if (!best || r.cost < best.cost) best = { ...r, seed };
  }
  console.log(`best: seed ${best!.seed}, ${best!.cost.toFixed(0)}; ${(total / 1000).toFixed(1)} CPU-s for ${s.seeds.length} seeds`);
  show("best", best!.perm);
  console.log(best!.perm.map((id) => names.get(id)).join(" | "));
  const out = arg("out");
  if (out) writeFileSync(out, JSON.stringify({ cost: Math.round(best!.cost), seed: best!.seed, search: s, perm: best!.perm, names: best!.perm.map((id) => names.get(id)) }, null, 1) + "\n");
}
