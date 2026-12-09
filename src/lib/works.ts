// How works are named and spread, for every view that draws them, without the DOM: on the map
// by the authors' surnames and year (an event by its host and name, software by its name), in
// full as authors (year) followed by the title, a paper's in quotation marks and a book's in
// italics; marks along a line pushed apart so none overlap.

import type { WorkType } from "./model";

// What naming a work reads; the model's works and the page's both have it
export interface Citable {
  type: WorkType;
  title: string;
  short: string;
  authors: string[];
  year: number;
  endYear?: number;
}

const PARTICLES = new Set(["von", "van", "de", "der", "den", "di", "da", "du", "la", "le"]);
const SUFFIXES = new Set(["Jr.", "Jr", "Sr.", "II", "III", "IV"]);

// "John von Neumann" -> "von Neumann"; "William W. Behrens III" -> "Behrens"
export function surname(name: string): string {
  const words = name.split(" ").filter((w) => !SUFFIXES.has(w));
  const particle = words.findIndex((w, i) => i > 0 && PARTICLES.has(w));
  return particle > 0 ? words.slice(particle).join(" ") : words[words.length - 1]!;
}

// "Wiener", "Maturana & Varela", "Rosenblueth et al."; `upTo` names that many in full
function authorNames(authors: string[], upTo: number): string {
  const names = authors.map(surname);
  if (names.length > upTo) return `${names[0]} et al.`;
  return names.length > 1 ? `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}` : (names[0] ?? "");
}

const years = (w: Citable) => (w.endYear !== undefined && w.endYear !== w.year ? `${w.year}–${w.endYear}` : String(w.year));

export function workLabel(w: Citable): string {
  if (w.type === "event" || w.type === "software") return w.short;
  return `${authorNames(w.authors, 2)} ${w.year}`;
}

export function citation(w: Citable): { lead: string; title: string; italic: boolean } {
  if (w.type === "event") return { lead: `${w.short} (${years(w)})`, title: w.title, italic: false };
  return { lead: `${authorNames(w.authors, 3)} (${years(w)})`, title: w.type === "paper" ? `“${w.title}”` : w.title, italic: w.type === "book" };
}

// Pushes sorted centres apart by `gap`, centres each pushed run on where its marks were,
// and keeps the whole row between `lo` and `hi` where it fits
export function spreadMarks(xs: number[], gap: number, lo: number, hi: number): number[] {
  const out: number[] = [];
  let run: number[] = [];
  const flush = () => {
    if (!run.length) return;
    const start = out.length;
    const pushed = run.map((_, i) => run[0]! + i * gap);
    const shift = run.reduce((a, x) => a + x, 0) / run.length - pushed.reduce((a, x) => a + x, 0) / pushed.length;
    out.push(...pushed.map((x) => x + shift));
    // A run may now reach back into the one before it
    for (let i = Math.max(start, 1); i < out.length; i++) out[i] = Math.max(out[i]!, out[i - 1]! + gap);
    run = [];
  };
  for (const x of xs) {
    if (run.length && x - run[run.length - 1]! >= gap) flush();
    run.push(x);
  }
  flush();
  const under = lo - out[0]!;
  const over = out[out.length - 1]! - hi;
  if (under > 0) return out.map((x) => x + Math.min(under, Math.max(0, -over)));
  if (over > 0) return out.map((x) => x - Math.min(over, Math.max(0, out[0]! - lo)));
  return out;
}

// A work's glyph as SVG markup, centred on (x, y) with radius r, as every view draws it: software
// a square, anything else a circle (the stylesheet draws an event's as a ring), and a second circle
// at `end` for one that runs on to a later year; `num` writes the coordinates
export function workGlyph(type: string, x: number, y: number, r: number, end?: readonly [number, number], num: (v: number) => string = (v) => String(+v.toFixed(1))): string {
  const mark = type === "software" ? `<rect class="pwork-mark" x="${num(x - r)}" y="${num(y - r)}" width="${num(2 * r)}" height="${num(2 * r)}"/>` : `<circle class="pwork-mark" cx="${num(x)}" cy="${num(y)}" r="${num(r)}"/>`;
  return end ? `${mark}<line class="pwork-mark pwork-stop" x1="${num(end[0])}" x2="${num(end[0])}" y1="${num(end[1] - r)}" y2="${num(end[1] + r)}"/>` : mark;
}
