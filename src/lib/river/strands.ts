// The river's strands: influences of strength 6 and up between programmes, each leaving its
// source some years before its year and merging into its target after it; a founder (an
// influence within three years of its target's start) forms the target's front.
import * as d3 from "d3";
import { widthWeight } from "../influence-width";
import type { Model, Paradigm, Relationship } from "../model";
import { RIVER, smooth, YEARS } from "./config";

// split: the year it leaves the source; merge: the year it enters the target (a founder's, the
// target's start); w: its share of the source's peak height
export interface Strand { r: Relationship; split: number; year: number; merge: number; w: number; founding: boolean }
export interface Built { strands: Strand[]; founders(p: Paradigm): Strand[]; founded: Set<number> }
type HeightOf = (p: Paradigm, t: number) => number;

// the river's programmes (disciplines are not drawn) and the dated influences between them
export function riverData(model: Model): { programmes: Paradigm[]; relationships: Relationship[] } {
  const programmes = model.paradigms.filter((p) => p.kind === "programme");
  const isProg = new Set(programmes.map((p) => p.id));
  return { programmes, relationships: model.relationships.filter((r) => isProg.has(r.source.id) && isProg.has(r.target.id) && r.year !== undefined) };
}

// the years a strand flies before it merges, by default; the solve's first order lengthens a
// founder's with its distance from its target (scripts/river/solve.ts)
const defaultFlight = (_r: Relationship, founding: boolean) => (founding ? RIVER.founderFlight : RIVER.before + RIVER.after);

// `band`: the heights the strands' shares are taken from; `endOf`: each band's last year. Which
// influences become strands does not depend on `flight`, only their first split does (the pin
// replaces it)
export function buildStrands(programmes: Paradigm[], relationships: Relationship[], band: HeightOf, endOf: (p: Paradigm) => number, flightOf = defaultFlight): Built {
  const strands: Strand[] = [];
  for (const r of relationships) {
    if (r.strength < RIVER.threshold) continue;
    const founding = r.year! <= r.target.startYear + RIVER.after;
    const year = founding ? r.target.startYear : r.year!;
    const merge = founding ? r.target.startYear : Math.min(endOf(r.target) - 1, year + RIVER.after);
    const flight = flightOf(r, founding);
    let split = Math.max(r.source.startYear + RIVER.dwell, Math.min(merge - flight, endOf(r.source) - 1));
    if (split > merge - 2) split = merge - 2;
    if (split <= r.source.startYear) continue;
    const peak = d3.max(YEARS, (t) => band(r.source, t))!;
    strands.push({ r, split, year, merge, w: RIVER.share * (0.2 + 0.8 * widthWeight(r.strength)) * peak, founding });
  }
  const into = new Map(programmes.map((p) => [p.id, strands.filter((s) => s.r.target.id === p.id)]));
  const founders = (p: Paradigm) => into.get(p.id)!.filter((s) => s.founding);
  return { strands, founders, founded: new Set(strands.filter((s) => s.founding).map((s) => s.r.target.id)) };
}

// a strand's drawn width: its share of the source's peak, boosted (a base plus a factor), never
// wider than its source band where it leaves (by the heights `h`); an application is thinner
function strandPxRaw(s: Strand, k: number, h: HeightOf): number {
  const f = s.r.type === "Application" ? 0.6 : 1;
  return Math.max(1.2, Math.min((RIVER.swBase + RIVER.swMul * k * s.w) * f, k * h(s.r.source, s.split)));
}

// founders of one programme together are never wider than the programme over its first eight
// years: their widths shrink in proportion where they would be (memoised per built set, heights
// and scale)
const founderScale = new WeakMap<Built, WeakMap<HeightOf, Map<string, number>>>();
export function strandPx(s: Strand, k: number, h: HeightOf, built: Built): number {
  const w = strandPxRaw(s, k, h);
  if (!s.founding) return w;
  const byH = founderScale.get(built) ?? founderScale.set(built, new WeakMap()).get(built)!;
  const memo = byH.get(h) ?? byH.set(h, new Map()).get(h)!;
  const key = `${s.r.target.id}@${k.toFixed(6)}`;
  if (!memo.has(key)) {
    const tot = d3.sum(built.founders(s.r.target), (f) => strandPxRaw(f, k, h));
    const room = k * d3.max(d3.range(s.r.target.startYear, s.r.target.startYear + 8), (t) => h(s.r.target, t))!;
    memo.set(key, tot > room ? room / tot : 1);
  }
  return Math.max(1.2, w * memo.get(key)!);
}

// a band at least half its founders' stack wide over its first years: opening over 1.5 years,
// holding to three and easing off over four more (a founded band takes foundedWidth instead)
export const founderRamp = (p: Paradigm, t: number) => (t < p.startYear ? 0 : t <= p.startYear + 1.5 ? Math.sqrt(Math.max(0, ((t - p.startYear) / 1.5) * (2 - (t - p.startYear) / 1.5))) : t <= p.startYear + 3 ? 1 : t < p.startYear + 7 ? 1 - smooth((t - p.startYear - 3) / 4) : 0);
// a founded band starts as wide as its founders' stack and widens to its own height over six years
const FBLEND = 6;
export const foundedWidth = (p: Paradigm, t: number, own: number, stack: number) => (t < p.startYear ? 0 : stack + (own - stack) * smooth((t - p.startYear) / FBLEND));
