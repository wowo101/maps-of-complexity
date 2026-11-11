// The commit the site is built from (HEAD), which the method page names as its last modification,
// linked on GitHub; a build without git or outside the repository stops here.

import { execFileSync } from "node:child_process";
import pkg from "../../package.json";

const REPOSITORY = pkg.repository.url.replace(/\.git$/, "");

export interface Commit {
  hash: string;
  short: string;
  date: string;
  url: string;
}

// A commit day (YYYY-MM-DD) as “10 November 2026”
export function formatDay(day: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Error(`not a commit day: ${day}`);
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
}

export function builtCommit(): Commit {
  const out = execFileSync("git", ["log", "-1", "--format=%H %cs", "HEAD"], { encoding: "utf8" }).trim();
  const [hash = "", day = ""] = out.split(" ");
  if (!/^[0-9a-f]{40}$/.test(hash)) throw new Error(`git named no commit: ${out}`);
  return { hash, short: hash.slice(0, 7), date: formatDay(day), url: `${REPOSITORY}/commit/${hash}` };
}
