// Lists English Wikipedia candidates for every person and concept not yet in
// src/data/wikipedia.json: an exact title or redirect first, then up to three search hits,
// each with its short description and the paradigm it appears on, for review.
// Usage: node scripts/wikipedia-candidates.mjs > candidates.json
import { readFileSync, existsSync } from "node:fs";

const API = "https://en.wikipedia.org/w/api.php";
const HEADERS = { "User-Agent": "MapsOfComplexity/1.0 (https://maps-of-complexity.pages.dev/)" };
const paradigms = JSON.parse(readFileSync("src/data/paradigms.json", "utf8"));
const people = JSON.parse(readFileSync("src/data/people.json", "utf8"));
const known = existsSync("src/data/wikipedia.json") ? JSON.parse(readFileSync("src/data/wikipedia.json", "utf8")) : {};

const paradigmNames = new Map(paradigms.map((p) => [p.id, p.name]));
const items = new Map();
for (const person of people)
  if (!(person.name in known)) items.set(person.name, { name: person.name, kind: "person", paradigms: person.affiliations.map((a) => paradigmNames.get(a.paradigm_id)) });
for (const p of paradigms)
  for (const name of p.key_concepts) if (!(name in known)) items.set(name, { name, kind: "concept", paradigms: [...(items.get(name)?.paradigms ?? []), p.name] });

const pause = (ms) => new Promise((res) => setTimeout(res, ms));
// One request at a time with a pause between, backing off when the API asks
const get = async (params) => {
  const url = `${API}?${new URLSearchParams({ format: "json", formatversion: "2", ...params })}`;
  let status = 0;
  for (let i = 0; i < 5; i++) {
    await pause(250);
    const r = await fetch(url, { headers: HEADERS });
    if (r.ok) return r.json();
    status = r.status;
    await pause(Number(r.headers.get("retry-after") ?? 0) * 1000 || 2000 * 2 ** i);
  }
  throw new Error(`Wikipedia API failed with ${status}: ${url}`);
};

// Exact titles, following redirects, in batches of 50
const names = [...items.keys()];
for (let i = 0; i < names.length; i += 50) {
  const batch = names.slice(i, i + 50);
  const res = await get({ action: "query", titles: batch.join("|"), redirects: "1", prop: "description|pageprops", ppprop: "disambiguation" });
  const redirect = new Map([...(res.query.normalized ?? []), ...(res.query.redirects ?? [])].map((r) => [r.from, r.to]));
  const pages = new Map((res.query.pages ?? []).map((p) => [p.title, p]));
  for (const name of batch) {
    let t = name;
    for (let hop = 0; hop < 3 && redirect.has(t); hop++) t = redirect.get(t);
    const page = pages.get(t);
    if (page && !page.missing && !page.pageprops?.disambiguation) items.get(name).exact = { title: page.title, description: page.description ?? "" };
  }
}
// Search for the rest
for (const item of items.values()) {
  if (item.exact) continue;
  const res = await get({ action: "query", list: "search", srsearch: item.name, srlimit: "3", srprop: "snippet" });
  const titles = res.query.search.map((s) => s.title);
  if (!titles.length) continue;
  const desc = await get({ action: "query", titles: titles.join("|"), prop: "description" });
  const d = new Map((desc.query.pages ?? []).map((p) => [p.title, p.description ?? ""]));
  item.search = titles.map((title) => ({ title, description: d.get(title) ?? "" }));
}
process.stdout.write(JSON.stringify([...items.values()], null, 1) + "\n");
