import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, describe, expect, test } from "vitest";
import importance from "../src/data/importance.json";

// The river's ancestors: canon works older than the start, and the few judged precursors the programme
// cites (WORK/importance/biblio/scripts/ancestors.py; WORK/small-multiples/precursors.md)
const SCRIPT = "WORK/importance/biblio/scripts/ancestors.py";
const read = (path: string) => JSON.parse(readFileSync(path, "utf8"));
const scratch = mkdtempSync(join(tmpdir(), "ancestors-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));
const run = (...args: string[]) => {
  const r = spawnSync("python3", ["-I", SCRIPT, ...args], { encoding: "utf8" });
  if (r.status !== 0) throw new Error(r.stderr);
  return r.stdout;
};
const select = (input: object) => {
  const file = join(scratch, "select.json");
  writeFileSync(file, JSON.stringify(input));
  return JSON.parse(run("--select", file)) as { drawn: string[]; fate: Record<string, string> };
};
type Ancestor = { year: number; title: string; source: "canon" | "precursor"; top10?: boolean; cited_by?: string[] };
const compiled = read("WORK/importance/biblio/ancestors.json") as { cap: number; min_cited: number; programmes: Record<string, { ancestors: Ancestor[] }> };

describe("the selection rule", () => {
  const canon = (id: string, year: number) => ({ id, ids: [id], year, title: `Canon ${id}` });
  const prec = (id: string, year: number, cited: number, top10: boolean, title = `Precursor ${id}`) =>
    ({ id, year, title, top10, cited_by: Array.from({ length: cited }, (_, i) => `citer ${i}`) });

  test("draws a cited precursor of the top decile, or one cited twice, and nothing uncited", () => {
    const r = select({ canon: [], precursors: [prec("a", 1980, 1, true), prec("b", 1981, 2, false), prec("c", 1982, 1, false), prec("d", 1983, 0, true)] });
    expect(r.drawn.sort()).toEqual(["a", "b"]);
    expect(r.fate.c).toMatch(/outside the top decile/);
    expect(r.fate.d).toBe("not cited by the programme");
  });

  test("fills the cap after the canon, most cited first, then the top decile, then the older", () => {
    const r = select({
      canon: [canon("k1", 1950), canon("k2", 1960)],
      precursors: [prec("a", 1970, 2, false), prec("b", 1971, 5, false), prec("c", 1969, 2, true), prec("d", 1965, 2, false)],
    });
    expect(r.drawn).toEqual(["k1", "k2", "c", "b"]);
    expect(r.fate.a).toBe("over the cap");
    expect(r.fate.d).toBe("over the cap");
  });

  test("never cuts the canon, and draws no second record of a work", () => {
    const five = [1, 2, 3, 4, 5].map((i) => canon(`k${i}`, 1950 + i));
    expect(select({ canon: five, precursors: [prec("a", 1970, 9, true)] }).drawn).toHaveLength(5);
    const r = select({ canon: [canon("k1", 1950)], precursors: [prec("k1", 1950, 3, true), prec("a", 1960, 3, true, "A work"), prec("b", 1960, 2, true, "A work: second record")] });
    expect(r.drawn).toEqual(["k1", "a"]);
    expect(r.fate.k1).toBe("in the canon");
    expect(r.fate.b).toBe("same work as a drawn ancestor");
  });
});

// the raw OpenAlex responses the script compiles from; the published repository leaves them out
const CACHE = "WORK/importance/biblio/cache/openalex";

describe("the compiled ancestors", () => {
  // reads the whole cache in a Python process, which runs past five seconds on a loaded machine; skipped
  // where the cache is absent, since the script reads the references from it alone
  test.skipIf(!existsSync(CACHE))("are what the script compiles from the cache", { timeout: 20_000 }, () => {
    const out = join(scratch, "ancestors.json");
    run(`--out=${out}`);
    expect(readFileSync(out, "utf8")).toBe(readFileSync("WORK/importance/biblio/ancestors.json", "utf8"));
  });

  test("hold at most the cap per programme beyond the canon, each drawn precursor qualifying", () => {
    expect(compiled.cap).toBe(4);
    for (const [pid, p] of Object.entries(compiled.programmes)) {
      const canonCount = p.ancestors.filter((a) => a.source === "canon").length;
      expect(p.ancestors.length, pid).toBeLessThanOrEqual(Math.max(compiled.cap, canonCount));
      for (const a of p.ancestors.filter((x) => x.source === "precursor")) {
        expect(a.cited_by!.length, `${pid} ${a.title}`).toBeGreaterThanOrEqual(1);
        expect(a.top10 || a.cited_by!.length >= compiled.min_cited, `${pid} ${a.title}`).toBe(true);
      }
    }
  });

  test("are the ancestors the composite and the river's data carry", () => {
    const index = read("WORK/importance/composite/index.json").programmes as Record<string, { ancestors: { year: number; title: string }[] }>;
    for (const [pid, p] of Object.entries(importance.programmes)) {
      const want = compiled.programmes[pid]!.ancestors.map((a) => ({ year: a.year, title: a.title }));
      expect(index[pid]!.ancestors.map((a) => ({ year: a.year, title: a.title })), pid).toEqual(want);
      expect(p.ancestors.map((a) => ({ year: a.year, title: a.title })), pid).toEqual(want);
    }
  });
});
