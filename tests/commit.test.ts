import { execFileSync } from "node:child_process";
import { describe, expect, test } from "vitest";
import { builtCommit, formatDay } from "../src/lib/commit";

// The method page's “Last modified” line names the commit the site is built from
const git = (...args: string[]) => execFileSync("git", args, { encoding: "utf8" }).trim();

describe("the commit the site is built from", () => {
  test("is HEAD, dated by its commit day and linked on GitHub", () => {
    const head = git("rev-parse", "HEAD");
    const commit = builtCommit();
    expect(commit.hash).toBe(head);
    expect(commit.short).toBe(head.slice(0, 7));
    expect(commit.date).toBe(formatDay(git("show", "-s", "--format=%cs", "HEAD")));
    expect(commit.url).toBe(`https://github.com/wowo101/maps-of-complexity/commit/${head}`);
  });
  test("writes a day the British way, whatever the time zone", () => {
    expect(formatDay("2026-11-10")).toBe("10 November 2026");
    expect(formatDay("2027-01-01")).toBe("1 January 2027");
    expect(() => formatDay("10.11.2026")).toThrow("10.11.2026");
  });
});
