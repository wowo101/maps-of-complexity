// Solves the river's layout and pins it in src/lib/river/pinned.json: run it when the build refuses
// the pin, after a programme is added, removed or redated, a dated influence between programmes of
// any strength changes, or the measured indices do (checkPinned in src/lib/river/pinned.ts). It
// keeps the pinned band order while the programmes are the same; `--reorder`, or a programme
// added or removed, searches the order afresh with the lane search (block moves, a ramped
// Evolution charge, the best of four seeds; scripts/river/lanes.ts), from a braid seeded by the
// pinned order. `--perm=file` (a JSON list of programme ids, or an object with `perm`) solves the
// positions for that order instead, and `--out=file` writes the solve there rather than to the
// page's pin. The splits come from a braid annealed from the order drawn (planRiver). Needs Python 3 with numpy and scipy; takes about five minutes, two more with a
// fresh order.
import { readFileSync, writeFileSync } from "node:fs";
import { loadModel } from "../src/lib/model";
import { solveRiver } from "./river/solve";

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const permFile = arg("perm"), out = arg("out") ?? "src/lib/river/pinned.json";
const perm = permFile ? (((j) => j.perm ?? j)(JSON.parse(readFileSync(permFile, "utf8"))) as number[]) : undefined;
const pinned = solveRiver(loadModel(), { reorder: process.argv.includes("--reorder"), perm });
writeFileSync(out, JSON.stringify(pinned));
console.log(`pinned ${pinned.perm.length} bands and ${pinned.splits.length} strands in ${out}`);
