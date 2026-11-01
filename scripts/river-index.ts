// Derives src/data/importance.json, what the river reads, from the composite index in
// WORK/importance/composite/index.json (deriveImportance in src/lib/river/importance.ts), and
// refuses a composite the schema does not accept.
import { readFileSync, writeFileSync } from "node:fs";
import { deriveImportance } from "../src/lib/river/importance";

const imp = deriveImportance(JSON.parse(readFileSync("WORK/importance/composite/index.json", "utf8")));
writeFileSync("src/data/importance.json", JSON.stringify(imp) + "\n");
console.log(`${Object.keys(imp.programmes).length} programmes written to src/data/importance.json`);
