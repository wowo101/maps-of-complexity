import { expect, test } from "vitest";
import { countWord } from "../src/lib/count-words.mjs";

test("a count is written in words below a hundred and in digits from there", () => {
  expect([0, 1, 15, 17, 20, 21, 40, 99, 100, 144].map(countWord)).toEqual(["no", "one", "fifteen", "seventeen", "twenty", "twenty-one", "forty", "ninety-nine", "100", "144"]);
});
