import { gzipSync } from "node:zlib";
import { describe, expect, test } from "vitest";
import { loadModel } from "../../src/lib/model";
import { renderRiver } from "../../src/lib/river/render";
import { compactPath, riverSvg } from "../../src/lib/river/svg";
import { RIVER_FILES } from "../../src/lib/river/lens";

describe.each(RIVER_FILES)("the $file SVG", ({ lens, heights }) => {
  const g = renderRiver(lens, undefined, { heights });
  const svg = riverSvg(g);
  // what travels is the gzipped file (Cloudflare Pages serves SVG compressed); what the browser's parse
  // costs is held by the time to ready that `pnpm verify` measures at a 4x CPU throttle
  test("is under 100 KB gzipped", () => {
    expect(gzipSync(svg).byteLength).toBeLessThan(100 * 1024);
  });
  // a tripwire for a runaway, offline (shape and shade has 6 391 elements at 50 programmes)
  test("has fewer than 8 000 elements", () => {
    expect(svg.match(/<[a-zA-Z]/g)!.length).toBeLessThan(8000);
  });
  test("names no colour, only the theme's properties", () => {
    expect(svg).not.toMatch(/#[0-9a-fA-F]{3,6}\b(?![\w-])/);
    expect(svg).not.toMatch(/rgb\(/);
    expect(svg).toMatch(/var\(--cat-\d\)/);
  });
  test("draws every programme as a band, focusable once", () => {
    const programmes = loadModel().paradigms.filter((p) => p.kind === "programme");
    const bands = new Set([...svg.matchAll(/class="pbar" data-id="(\d+)"/g)].map((m) => Number(m[1])));
    expect(bands.size).toBe(programmes.length);
    expect([...svg.matchAll(/class="pbar" data-id="\d+" tabindex="0"/g)].length).toBe(programmes.length);
  });
  test("draws every strand of the geometry, with its type", () => {
    const ids = new Set([...svg.matchAll(/class="pconn" data-id="(\d+)" data-type="\w+"/g)].map((m) => Number(m[1])));
    expect([...ids].sort((a, b) => a - b)).toEqual(g.strands.map((s) => s.id).sort((a, b) => a - b));
  });
  test("keeps its ids to itself: every id is prefixed and every reference finds one", () => {
    // the page holds other views, whose ids would otherwise answer the river's url(#...)
    const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]!);
    expect(ids.filter((id) => !id.startsWith("river-"))).toEqual([]);
    const refs = [...svg.matchAll(/(?:url\(#|href="#)([^)"]+)/g)].map((m) => m[1]!);
    expect(refs.filter((r) => !ids.includes(r))).toEqual([]);
  });
  test("labels every band it places a label on", () => {
    expect([...svg.matchAll(/<textPath href="#river-mid-\d+"/g)].length).toBe(g.bands.reduce((n, b) => n + b.labels.length, 0));
  });
  test("masks each hidden strand only over its own extent", () => {
    const masks = [...svg.matchAll(/<mask id="river-m-\d+"[^>]* width="([\d.]+)" height="([\d.]+)"/g)].map((m) => [Number(m[1]), Number(m[2])]);
    expect(masks.length).toBeGreaterThan(0);
    for (const [w, h] of masks) expect(w * h).toBeLessThan(0.25 * g.width * g.height);
  });
  test("lifts lit strands over the bands and under every label", () => {
    const lift = svg.indexOf('<g class="plift">');
    expect(lift).toBeGreaterThan(svg.lastIndexOf('<g class="pbody"'));
    expect(lift).toBeLessThan(svg.indexOf('class="plabel'));
  });
  test("has a zoom layer first and its own size", () => {
    expect(svg).toMatch(new RegExp(`^<svg[^>]*class="priver"[^>]*viewBox="0 0 2340 ${g.height}"[^>]*><g class="pzoom">`));
  });
});

describe("compactPath", () => {
  test("keeps a ring whose last point repeats its first", () => {
    const ring = "M0,0L10,0L10,10L0,10L0,0Z";
    const out = compactPath(ring);
    expect(out).toMatch(/^M0 0l10 0 0 10 -10 0/);
  });
  test("writes relative steps from points rounded to 0.1 px", () => {
    expect(compactPath("M0.04,0L5.06,0L5.06,3.03Z", 0)).toBe("M0 0l5.1 0 0 3z");
  });
});

// draws the whole river with the halo, which runs past five seconds on a loaded machine
test("with the halo, strands lie over the halos and under the cores and labels", { timeout: 20_000 }, () => {
  const svg = riverSvg(renderRiver("halo"));
  const firstStrand = svg.search(/<g class="pconn" [^>]*data-target="\d+"><g mask/), lastBody = svg.lastIndexOf('<g class="pbody"'), firstCore = svg.indexOf('class="pcore"'), firstLabel = svg.indexOf('class="plabel');
  expect(lastBody).toBeLessThan(firstStrand);
  expect(firstCore).toBeGreaterThan(firstStrand);
  expect(firstLabel).toBeGreaterThan(firstStrand);
});
