// The programmes near their own peak of generativity in each measured year, which the river's year
// axis lights: those at NEAR_PEAK or more of it (the composite's `gen_rel`, which the river shades
// by), from their start year to the last measured one, strongest first (then by id). Found at build
// time and carried by the river SVG as `data-near` (`encodeNear`), which the page reads back.

import type { Importance } from "./river/importance";

export const NEAR_PEAK = 0.6;

export interface NearPeak {
  id: number;
  // generativity over its own peak, in whole percent
  pct: number;
}

// the measured years from `from`, each year's programmes near their peak
export interface NearYears {
  from: number;
  years: NearPeak[][];
}

export function nearPeakYears(imp: Importance, programmes: readonly { id: number; startYear: number }[]): NearYears {
  const from = imp.years[0], years: NearPeak[][] = [];
  for (let y = from; y <= imp.last; y++) {
    const rows = programmes
      .map((p) => ({ id: p.id, rel: y >= p.startYear ? (imp.programmes[String(p.id)]?.genRel[y - from] ?? 0) : 0 }))
      .filter((r) => r.rel >= NEAR_PEAK)
      .sort((a, b) => b.rel - a.rel || a.id - b.id);
    years.push(rows.map((r) => ({ id: r.id, pct: Math.round(r.rel * 100) })));
  }
  return { from, years };
}

// "1925|50:99,11:98;…": the first year, then each year's programmes and shares, years apart by `;`
export const encodeNear = (n: NearYears): string => `${n.from}|${n.years.map((rows) => rows.map((r) => `${r.id}:${r.pct}`).join(",")).join(";")}`;

export function decodeNear(text: string): NearYears {
  const [from, rest = ""] = text.split("|");
  return { from: Number(from), years: rest.split(";").map((year) => (year ? year.split(",").map((r) => { const [id, pct] = r.split(":"); return { id: Number(id), pct: Number(pct) }; }) : [])) };
}

// the programmes near their peak in `year`, none outside the measured years
export const nearIn = (n: NearYears, year: number): NearPeak[] => n.years[year - n.from] ?? [];
