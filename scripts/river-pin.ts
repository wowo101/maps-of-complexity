// Pins the river in src/lib/river/pinned.json: run it when the build refuses the pin, after a
// programme is added, removed or redated, a dated influence between programmes of any strength
// changes, the measured indices do, or the bands' heights (checkPinned in src/lib/river/pinned.ts).
// It keeps the pinned band order while the programmes are the same; `--reorder`, or a programme
// added or removed, searches the order afresh with the lane search (block moves, a ramped Evolution
// charge, the best of four seeds; scripts/river/lanes.ts), from a braid seeded by the pinned order.
// `--perm=file` (a JSON list of programme ids, or an object with `perm`) pins that order instead,
// and `--out=file` writes the pin there rather than to the page's. The splits come from a braid
// annealed from the order drawn (planRiver); the scale and the middle line follow from their rules
// (pinRiver). Takes about a minute, two more with a fresh order.
import { readFileSync, writeFileSync } from "node:fs";
import { loadModel } from "../src/lib/model";
import { pinRiver } from "./river/solve";

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const permFile = arg("perm"), out = arg("out") ?? "src/lib/river/pinned.json";
const perm = permFile ? (((j) => j.perm ?? j)(JSON.parse(readFileSync(permFile, "utf8"))) as number[]) : undefined;
const pinned = pinRiver(loadModel(), { reorder: process.argv.includes("--reorder"), perm });
writeFileSync(out, JSON.stringify(pinned) + "\n");
console.log(`pinned ${pinned.perm.length} bands, ${pinned.splits.length} strands, a scale of ${pinned.k.toFixed(4)} px a unit and the middle line in ${out}`);
