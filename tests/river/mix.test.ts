import { describe, expect, test } from "vitest";
import { flat, mixCss, mixHex, SURFACE } from "../../src/lib/river/mix";

describe("colour mixes", () => {
  test("a blend of two mixes of one colour is one mix of it", () => {
    const m = flat({ of: [{ cat: 2, f: 0.2 }, { cat: 2, f: 0.6 }], f: 0.5 }) as { cat: number; f: number };
    expect(m.cat).toBe(2);
    expect(m.f).toBeCloseTo(0.4, 12);
    expect(mixHex({ of: [{ cat: 2, f: 0.2 }, { cat: 2, f: 0.6 }], f: 0.5 }, "light")).toBe(mixHex({ cat: 2, f: 0.4 }, "light"));
  });
  test("two colours stay a blend", () => {
    expect(mixCss({ of: [{ cat: 1, f: 1 }, { cat: 3, f: 1 }], f: 0.25 })).toBe("color-mix(in srgb, var(--cat-1) 75.0%, var(--cat-3))");
  });
  test("the surface and a full colour are their properties", () => {
    expect(mixCss(SURFACE)).toBe("var(--bg)");
    expect(mixCss({ cat: 4, f: 1 })).toBe("var(--cat-4)");
    expect(mixCss({ cat: 4, f: 0.5 })).toBe("color-mix(in srgb, var(--cat-4) 50.0%, var(--bg))");
  });
});
