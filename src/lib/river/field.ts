// A drawing's field, what the disciplines' counter-river is computed from in the browser: every band's
// centre and vertical half-height per column FIELD_STEP px apart, from its ancestral thread (where one is
// drawn) through its body, and with the halo its core's half; served per drawing as
// /timeline/field/<file>.json, values rounded to a quarter pixel and delta-coded
import type { Pt } from "./geometry";
import { lineY } from "./geometry";

export const FIELD_STEP = 3;

export interface FieldBand {
  id: number;
  cat: number;
  // its exact first x (the thread's or the body's), the first column, and the first column of the body (the
  // columns before it are the thread)
  x0: number;
  k0: number;
  body: number;
  // per column from k0
  centre: number[];
  half: number[];
  // the halo's core half per column (the thread's half before the body); null in shape and shade
  core: number[] | null;
}

export interface RiverField {
  step: number;
  width: number;
  height: number;
  bands: FieldBand[];
}

// what the field is sampled from: a band's body centreline and its drawn top and bottom edges, its core's
// half, its thread's
export interface FieldSource {
  id: number;
  cat: number;
  body: Pt[];
  edge: (side: -1 | 1, x: number) => number;
  core: ((x: number) => number) | null;
  thread: { line: Pt[]; x0: number; half: (x: number) => number } | null;
}

export function buildField(width: number, height: number, sources: FieldSource[]): RiverField {
  const bands = sources.map((s) => {
    const x0 = s.body[0]![0], x1 = s.body[s.body.length - 1]![0];
    const body = Math.ceil(x0 / FIELD_STEP), k0 = s.thread ? Math.min(body, Math.ceil(s.thread.x0 / FIELD_STEP)) : body, k1 = Math.floor(x1 / FIELD_STEP);
    const centre: number[] = [], half: number[] = [], core: number[] | null = s.core ? [] : null;
    for (let k = k0; k <= k1; k++) {
      const x = k * FIELD_STEP, onThread = k < body;
      const top = onThread ? 0 : s.edge(-1, x), bot = onThread ? 0 : s.edge(1, x);
      const c = onThread ? lineY(s.thread!.line, x) : (top + bot) / 2, h = onThread ? s.thread!.half(x) : (bot - top) / 2;
      centre.push(c);
      half.push(h);
      core?.push(onThread || !s.core ? h : s.core(x));
    }
    return { id: s.id, cat: s.cat, x0: Math.floor((s.thread ? Math.min(s.thread.x0, x0) : x0) * 100) / 100, k0, body, centre, half, core };
  });
  return { step: FIELD_STEP, width, height, bands };
}

const Q = 4;
const pack = (a: number[]) => a.map((v, i) => Math.round(v * Q) - (i ? Math.round(a[i - 1]! * Q) : 0));
const unpack = (a: number[]) => { let v = 0; return a.map((d) => (v += d) / Q); };

export function encodeField(f: RiverField): string {
  return JSON.stringify({ s: f.step, w: f.width, h: f.height, b: f.bands.map((b) => [b.id, b.cat, b.x0, b.k0, b.body, pack(b.centre), pack(b.half), b.core ? pack(b.core) : 0]) });
}

export function decodeField(text: string): RiverField {
  const o = JSON.parse(text) as { s: number; w: number; h: number; b: [number, number, number, number, number, number[], number[], number[] | 0][] };
  return { step: o.s, width: o.w, height: o.h, bands: o.b.map(([id, cat, x0, k0, body, c, h, core]) => ({ id, cat, x0, k0, body, centre: unpack(c), half: unpack(h), core: core ? unpack(core) : null })) };
}
