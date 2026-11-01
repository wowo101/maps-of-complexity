import { describe, expect, test } from "vitest";
import { widthWeight } from "../src/lib/influence-width";

describe("an influence's width weight", () => {
  test("runs from 0 at strength 3 to 1 at strength 10, clamped beyond", () => {
    expect(widthWeight(3)).toBe(0);
    expect(widthWeight(10)).toBe(1);
    expect(widthWeight(1)).toBe(0);
    expect(widthWeight(12)).toBe(1);
  });
  test("rises with strength, faster towards the top", () => {
    const w = [4, 5, 6, 7, 8, 9, 10].map(widthWeight);
    for (let i = 1; i < w.length; i++) expect(w[i]! - w[i - 1]!).toBeGreaterThan(i > 1 ? w[i - 1]! - w[i - 2]! : 0);
  });
});
