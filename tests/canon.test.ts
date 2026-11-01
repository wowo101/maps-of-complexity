import { spawn } from "node:child_process";
import { beforeAll, expect, test } from "vitest";

// The measured canon is its own list (WORK/importance/biblio/canon_research/), never the works the site shows
// (src/data/works.json). canon_check.py runs the canon's resolver inputs, canon.py and the composite in full
// under an audit hook of every file opened, writing nothing, and reports whether works.json was among them
// and whether canon.json and index.json are what their inputs make. `--control` opens works.json inside the
// hook, so that run must fail.
const SCRIPT = "WORK/importance/biblio/scripts/canon_check.py";
type Run = { status: number | null; report: Record<string, any> | null; stderr: string };
const run = (...args: string[]) =>
  new Promise<Run>((resolve) => {
    const p = spawn("python3", ["-I", SCRIPT, ...args]);
    let out = "";
    let err = "";
    p.stdout.on("data", (d) => (out += d));
    p.stderr.on("data", (d) => (err += d));
    p.on("close", (status) => resolve({ status, report: out ? JSON.parse(out) : null, stderr: err }));
  });

let plain: Run;
let control: Run;
beforeAll(async () => {
  [plain, control] = await Promise.all([run(), run("--control")]);
}, 120_000);

test("the measurement reads no works.json: the canon's inputs, canon.json and the composite in full", () => {
  expect(plain.stderr).toBe("");
  const r = plain.report!;
  expect(r.opened_files).toBeGreaterThan(10);
  expect(r.opened_works_json).toBe(false);
  expect(r.scripts_reading_works_json).toEqual([]);
  expect(r.ok).toBe(true);
  expect(plain.status).toBe(0);
});

test("the canon's lists are the inputs canon.json was resolved from, and canon.json and index.json follow from them", () => {
  const r = plain.report!;
  expect(r.inputs.programmes).toBeGreaterThan(40);
  expect(r.inputs.mismatch).toEqual([]);
  expect(r.inputs.listed_but_unresolved).toEqual([]);
  expect(r.canon_json_reproduced).toBe(true);
  expect(r.composite_exit).toBeNull();
  expect(r.index_json_written).toBe(true);
  expect(r.index_json_reproduced).toBe(true);
});

test("the check fails when works.json is read under it", () => {
  expect(control.report!.opened_works_json).toBe(true);
  expect(control.report!.ok).toBe(false);
  expect(control.status).toBe(1);
});
