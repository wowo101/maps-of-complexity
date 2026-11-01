import { describe, expect, it, vi } from "vitest";

// The registry is read at build time (index.astro, hash.ts), so importing it must evaluate no
// view's module: each is imported only when its view is mounted in the browser
const evaluated = vi.hoisted(() => new Set<string>());
vi.mock("../../src/lib/view/space", () => (evaluated.add("network"), { mountSpace: () => null }));
vi.mock("../../src/lib/view/river", () => (evaluated.add("river"), { mountRiver: () => null }));
vi.mock("../../src/lib/view/lifecycles", () => (evaluated.add("lifecycles"), { mountLifecycles: () => null }));

describe("view registry", () => {
  it("is metadata only: importing it evaluates no view module", async () => {
    const { VIEW_SPECS } = await import("../../src/lib/view/registry");
    expect(VIEW_SPECS.map((v) => v.kind)).toEqual(["river", "network", "lifecycles"]);
    expect([...evaluated]).toEqual([]);
  });

  it("gives every view a loading and a failure note", async () => {
    const { VIEW_SPECS } = await import("../../src/lib/view/registry");
    for (const v of VIEW_SPECS) expect(v.note.loading && v.note.failed, v.kind).toBeTruthy();
  });
});
