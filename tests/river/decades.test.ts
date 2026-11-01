import { describe, expect, test } from "vitest";
import { decadeTicks } from "../../src/lib/river/decades";

describe("decade ticks", () => {
  test("run from the first decade at or after the start to the last at or before the end", () => {
    expect(decadeTicks(1925, 2027)).toEqual([1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]);
    expect(decadeTicks(1930, 2030)).toEqual([1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020, 2030]);
    expect(decadeTicks(1931, 1939)).toEqual([]);
  });
});
