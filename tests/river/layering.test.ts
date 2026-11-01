// What crosses what (src/lib/river/layering.ts, drawn by svg.ts): in shape and shade a strand is
// over or beneath each band it crosses, for the whole crossing; with the halo it keeps its order
import { describe, expect, test } from "vitest";
import { crossingSide, gradientAt, intensity, OVER_MARGIN } from "../../src/lib/river/layering";
import { RIVER } from "../../src/lib/river/config";
import { renderRiver } from "../../src/lib/river/render";
import { riverSvg } from "../../src/lib/river/svg";

test("intensity rises with a colour's share and opacity, and the surface has none", () => {
  expect(intensity({ cat: -1, f: 1 }, 1)).toBe(0);
  expect(intensity({ cat: 0, f: 0.15 }, 0.92)).toBeLessThan(intensity({ cat: 0, f: 0.6 }, 0.92));
  expect(intensity({ cat: 0, f: 1 }, 0.4)).toBeLessThan(intensity({ cat: 0, f: 1 }, 0.92));
});

test("a crossing goes over when the strand is the more intense over most of the overlap's area", () => {
  const s = (i: number, j: number, area: number) => ({ i, j, area });
  // stronger over two thirds of the area: over
  expect(crossingSide([s(0.6, 0.2, 2), s(0.6, 0.2, 2), s(0.3, 0.8, 2)]).over).toBe(true);
  // stronger over a third of the area, however much stronger there: beneath
  expect(crossingSide([s(1, 0, 4), s(0.3, 0.8, 4), s(0.3, 0.8, 4)]).over).toBe(false);
  // within the margin counts as not stronger
  expect(crossingSide([s(0.5, 0.5 - OVER_MARGIN / 2, 1)]).over).toBe(false);
  expect(crossingSide([]).over).toBe(false);
});

describe("shape and shade", { timeout: 30_000 }, () => {
  const g = renderRiver("shade");
  const svg = riverSvg(g);
  const crossing = g.strands.filter((s) => s.hidden);

  test("some strands cross over a band and some beneath one", () => {
    const all = crossing.flatMap((s) => s.hidden!.crossings);
    expect(all.filter((c) => c.over).length).toBeGreaterThan(0);
    expect(all.filter((c) => !c.over).length).toBeGreaterThan(0);
  });

  // a strand changes side within a crossing only if what shows it over the band covers part of the
  // band: here its copy over the bands is its full length, and the copy's mask is the whole of each
  // band it crosses over (outline and windows, solid white) and nothing else
  test("no strand changes side within a crossing", () => {
    for (const s of crossing) {
      const over = s.hidden!.crossings.filter((c) => c.over).map((c) => c.band);
      const copy = svg.match(new RegExp(`<g class="pconn pover" data-id="${s.id}"[^>]*mask="url\\(#river-v-${s.id}\\)"><g mask="url\\(#river-f-${s.id}\\)"><path d="([^"]+)" fill="var\\(--bg\\)"[^>]*/><path d="([^"]+)" fill="url\\(#river-o-${s.id}\\)"`));
      const mask = svg.match(new RegExp(`<mask id="river-v-${s.id}"[^>]*>(.*?)</mask>`));
      if (!over.length) {
        expect(copy, `strand ${s.id} has no crossing over and no copy`).toBeNull();
        continue;
      }
      expect(copy, `strand ${s.id}'s copy over the bands`).not.toBeNull();
      // the copy is the strand's whole length, the same ribbon and casing as its copy beneath
      const beneath = svg.match(new RegExp(`<g class="pconn" data-id="${s.id}"[^>]*mask="url\\(#river-m-${s.id}\\)"><g mask="url\\(#river-f-${s.id}\\)"><path d="([^"]+)" fill="var\\(--bg\\)"[^>]*/><path d="([^"]+)"`))!;
      expect([copy![1], copy![2]]).toEqual([beneath[1], beneath[2]]);
      const uses = [...mask![1]!.matchAll(/<use href="#river-o([bw])-(\d+)" fill="white"\/>/g)];
      expect(uses.map((u) => u[0]).join(""), `strand ${s.id}'s mask holds only whole bands`).toBe(mask![1]);
      expect([...new Set(uses.map((u) => Number(u[2])))].sort()).toEqual([...over].sort());
      for (const band of over) {
        const windows = svg.includes(`<g id="river-ow-${band}"`);
        expect(uses.some((u) => u[1] === "w" && Number(u[2]) === band), `band ${band}'s windows in strand ${s.id}'s mask`).toBe(windows);
      }
    }
  });

  test("draws the bodies, then the copies over them, then the lit strands, then the labels", () => {
    const lastBody = svg.lastIndexOf('<g class="pbody"'), firstCopy = svg.indexOf('class="pconn pover"'), lastCopy = svg.lastIndexOf('class="pconn pover"');
    const firstLabel = svg.indexOf('class="pbar plabels"'), lift = svg.indexOf('<g class="plift">');
    expect(lastBody).toBeLessThan(firstCopy);
    expect(lastCopy).toBeLessThan(lift);
    expect(lift).toBeLessThan(firstLabel);
    // every label is in a labels group of its own
    expect(svg.match(/<g class="pbar" data-id="\d+" tabindex[^]*?<\/g><\/g>/g)!.join("")).not.toContain("plabel");
  });

  // (one band's founders are drawn together, at the strength of their strongest)
  test("draws crossing strands weakest first", () => {
    const strength = new Map(g.strands.map((s) => [s.id, s.strength]));
    const groupKey = new Map(g.strandOrder.flatMap((grp) => grp.map((id) => [id, Math.max(...grp.map((i) => strength.get(i)!))] as const)));
    const drawn = [...new Set([...svg.matchAll(/<g class="pconn" data-id="(\d+)" [^>]*data-target="\d+"><g mask/g)].map((m) => Number(m[1])))];
    const keys = drawn.map((id) => groupKey.get(id)!);
    expect(new Set(keys).size).toBeGreaterThan(1);
    expect(keys).toEqual([...keys].sort((a, b) => a - b));
  });

  // a thread eases from its own colour into the band's at its start, over its whole length up to
  // where the body takes it over, and is drawn only up to there
  test("every thread runs into its band without a step", () => {
    const threaded = g.bands.filter((b) => b.thread);
    expect(threaded.length).toBeGreaterThan(0);
    for (const b of threaded) {
      // (its colour: it fades out inside the body over its last 1.5 px)
      const f = b.thread!.fill, xs = f.x2, at = (x: number) => intensity(gradientAt(f, x).color, RIVER.opacity);
      const band = intensity(gradientAt(b.shade!, xs).color, b.bodyOpacity);
      expect(Math.abs(at(xs) - band), `${b.name}: the thread's end against the band's start`).toBeLessThan(0.01);
      // where the colour has reached the band's: the last point it still changes
      const xsA = Array.from({ length: Math.ceil(xs - f.x1) + 1 }, (_, i) => f.x1 + i);
      const reached = xsA.find((x) => Math.abs(at(x) - at(xs)) < 1e-3)!;
      const change = Math.abs(at(f.x1) - at(xs)), mean = change / Math.max(1, reached - f.x1);
      // (over 8 px: intensity is measured on 8-bit colours, which step unevenly from px to px)
      const steepest = Math.max(...xsA.slice(8).map((x) => Math.abs(at(x) - at(x - 8)) / 8));
      expect(steepest, `${b.name}: its steepest change per px against its mean`).toBeLessThanOrEqual(1.6 * mean + 1e-3);
      // drawn up to where it has the band's colour, so the body does not show it through after that
      // (its outline reaches a little past the cut where the thread slopes)
      const xmax = b.thread!.d ? Math.max(...[...b.thread!.d.matchAll(/(-?[\d.]+),/g)].map((m) => Number(m[1]))) : null;
      if (xmax !== null) expect(Math.abs(at(xmax - 1) - at(xs)), `${b.name}: the thread's colour where it ends`).toBeLessThan(0.01);
      if (xmax !== null) expect(svg).toContain(`fill="url(#river-t-${b.id})"`);
    }
  });
});

test("with the halo, no strand is copied over the bands, and its strands keep their order", { timeout: 30_000 }, () => {
  const g = renderRiver("halo");
  const svg = riverSvg(g);
  expect(svg).not.toContain("pover");
  expect(g.strands.flatMap((s) => s.hidden?.crossings ?? []).some((c) => c.over)).toBe(false);
  const drawn = [...svg.matchAll(/<g class="pconn" data-id="(\d+)" [^>]*data-target="\d+"><g mask/g)].map((m) => Number(m[1]));
  const singles = new Set(g.strandOrder.filter((grp) => grp.length === 1).map((grp) => grp[0]!));
  expect(drawn.filter((id) => singles.has(id))).toEqual(g.strandOrder.flat().filter((id) => singles.has(id)));
});
