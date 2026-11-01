import { describe, expect, it } from "vitest";
import type { ViewContext } from "../../src/lib/view/types";
import { formatHash, parseHash } from "../../src/lib/view/hash";
import { HOME, VIEW_SPECS, type ViewSpec } from "../../src/lib/view/registry";

const ctx = { paradigms: new Map([[12, {}]]), relationships: new Map([[3, {}]]), people: new Map([[7, { id: 7, slug: "john-von-neumann" }]]) } as unknown as ViewContext;

describe("hash grammar", () => {
  it("opens the river, the home view, for a bare URL and a bare selection", () => {
    expect(HOME).toBe("river");
    expect(parseHash(ctx, "")).toEqual({ view: "river", selected: null });
    expect(parseHash(ctx, "#p12")).toEqual({ view: "river", selected: { kind: "paradigm", id: 12 } });
    expect(parseHash(ctx, "#r3")).toEqual({ view: "river", selected: { kind: "relationship", id: 3 } });
  });
  it("opens the river for a link naming the timeline, which the page does not draw", () => {
    expect(parseHash(ctx, "#timeline")).toEqual({ view: "river", selected: null });
    expect(parseHash(ctx, "#timeline/p12")).toEqual({ view: "river", selected: { kind: "paradigm", id: 12 } });
    expect(formatHash(ctx, "river", parseHash(ctx, "#timeline/r3").selected)).toBe("#r3");
  });
  it("opens the network view for links to the former 3D and graph views", () => {
    for (const head of ["3d", "graph"]) {
      expect(parseHash(ctx, `#${head}`)).toEqual({ view: "network", selected: null });
      expect(parseHash(ctx, `#${head}/p12`)).toEqual({ view: "network", selected: { kind: "paradigm", id: 12 } });
    }
    expect(formatHash(ctx, "network", parseHash(ctx, "#3d/r3").selected)).toBe("#network/r3");
  });
  it("drops what it cannot use", () => {
    expect(parseHash(ctx, "#network/p999")).toEqual({ view: "network", selected: null });
    expect(parseHash(ctx, "#p999")).toEqual({ view: "river", selected: null });
    expect(parseHash(ctx, "#atlas/p12")).toEqual({ view: "river", selected: null });
    expect(parseHash(ctx, "#nonsense")).toEqual({ view: "river", selected: null });
  });
  it("reads and formats the network forms", () => {
    expect(parseHash(ctx, "#network")).toEqual({ view: "network", selected: null });
    expect(parseHash(ctx, "#network/p12")).toEqual({ view: "network", selected: { kind: "paradigm", id: 12 } });
    expect(parseHash(ctx, "#network/r3")).toEqual({ view: "network", selected: { kind: "relationship", id: 3 } });
  });
  it("formats every state back to the same hash", () => {
    for (const h of ["", "#p12", "#r3", "#network", "#network/p12", "#network/r3"]) {
      const s = parseHash(ctx, h);
      expect(formatHash(ctx, s.view, s.selected)).toBe(h);
    }
  });
  it("reads the river's named forms and writes them without the name", () => {
    expect(parseHash(ctx, "#river")).toEqual({ view: "river", selected: null });
    expect(parseHash(ctx, "#river/p12")).toEqual({ view: "river", selected: { kind: "paradigm", id: 12 } });
    expect(parseHash(ctx, "#river/q-john-von-neumann")).toEqual({ view: "river", selected: { kind: "person", id: 7 } });
    for (const [h, written] of [["#river", ""], ["#river/p12", "#p12"], ["#river/r3", "#r3"]]) {
      const s = parseHash(ctx, h!);
      expect(formatHash(ctx, s.view, s.selected)).toBe(written);
    }
  });
  it("reads and formats the Lifecycles forms", () => {
    expect(parseHash(ctx, "#lifecycles")).toEqual({ view: "lifecycles", selected: null });
    for (const h of ["#lifecycles", "#lifecycles/p12"]) {
      const s = parseHash(ctx, h);
      expect(formatHash(ctx, s.view, s.selected)).toBe(h);
    }
  });
  it("opens every view in the registry by its name, and the home view by none", () => {
    for (const v of VIEW_SPECS) {
      const h = v.kind === HOME ? "#p12" : `#${v.kind}/p12`;
      expect(parseHash(ctx, h)).toEqual({ view: v.kind, selected: { kind: "paradigm", id: 12 } });
      expect(formatHash(ctx, v.kind, { kind: "paradigm", id: 12 })).toBe(h);
    }
    expect(parseHash(ctx, `#${HOME}`)).toEqual({ view: HOME, selected: null });
    expect(parseHash(ctx, `#${HOME}/p12`)).toEqual({ view: HOME, selected: { kind: "paradigm", id: 12 } });
  });
  it("keeps view names and aliases unique and apart from selection tokens", () => {
    const names = VIEW_SPECS.flatMap((v) => [v.kind, ...((v as ViewSpec).aliases ?? [])]);
    expect(new Set(names).size).toBe(names.length);
    for (const n of names) expect(n).not.toMatch(/^(p\d+|r\d+|q-.*)$/);
    // a hash naming an element's id would scroll the page to it
    for (const v of VIEW_SPECS) expect(names).not.toContain(v.surface.id);
  });
  it("round-trips a person, and drops an unknown one", () => {
    expect(parseHash(ctx, "#network/q-john-von-neumann")).toEqual({ view: "network", selected: { kind: "person", id: 7 } });
    expect(formatHash(ctx, "network", { kind: "person", id: 7 })).toBe("#network/q-john-von-neumann");
    expect(parseHash(ctx, "#network/q-nobody").selected).toBeNull();
    expect(parseHash(ctx, "#network/q7").selected).toBeNull();
  });
});
