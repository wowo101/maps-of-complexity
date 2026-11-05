import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, expect, test } from "vitest";
import { methodText } from "../src/lib/method";

// The composite's common scales are pinned in scale.json on a reference set of
// programmes (docs/data-review.md, section 1). `composite.py --check` recomputes them over the
// programmes now in the set and exits 1 when one departs from the pin by more than 10 %.
const SCRIPT = "WORK/importance/composite/composite.py";
const PIN = "WORK/importance/composite/scale.json";
const read = (path: string) => JSON.parse(readFileSync(path, "utf8"));
const check = (...args: string[]) => {
  const r = spawnSync("python3", ["-I", SCRIPT, "--check", ...args], { encoding: "utf8" });
  return { status: r.status, report: r.stdout ? JSON.parse(r.stdout) : null, stderr: r.stderr };
};
const scratch = mkdtempSync(join(tmpdir(), "composite-scale-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

test("the live scale constants lie within 10 % of the pin; past that, re-pin deliberately (composite.py --pin)", () => {
  const { status, report, stderr } = check();
  expect(stderr).toBe("");
  const over = Object.entries(report.departures as Record<string, number>).filter(([, v]) => Math.abs(v) > report.threshold);
  expect(over).toEqual([]);
  expect(report.threshold).toBe(0.1);
  expect(status).toBe(0);
});

test("the check fails on a pin the live constants depart from", () => {
  const pin = read(PIN);
  pin.scale.Gc *= 1.3; // far beyond the live set's own drift from the pin
  const bad = join(scratch, "scale.json");
  writeFileSync(bad, JSON.stringify(pin));
  const { status, report } = check(`--scale=${bad}`);
  expect(status).toBe(1);
  expect(report.ok).toBe(false);
  expect(report.departures.Gc).toBeLessThan(-0.1);
  expect(report.departures["Gt/Gc"]).toBeGreaterThan(0.1);
});

test("the index was computed on the pinned scales", () => {
  expect(read("WORK/importance/composite/index.json").scale).toEqual(read(PIN).scale);
});

test("the method page names the pin's reference set", async () => {
  const pin = read(PIN);
  const date = new Date(pin.fixed).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const method = await methodText();
  expect(method).toContain(`the ${pin.programmes.length} programmes the map held on ${date}`);
  expect(method).toContain(`set by a reference set of ${pin.programmes.length} programmes`);
});
