// People's paths: entry years become moves between paradigms and ties shared by several people.

export const GAP = 3;

export interface Entry { paradigmId: number; year: number; source: "measured" | "note" }
export interface Placed { id: number; startYear: number; kind: "programme" | "discipline" }
export interface Pair { a: number; b: number; fromYear: number; toYear: number; directed: boolean } // a entered first
export interface Arrival { person: number; other: number; year: number; otherYear: number }
export interface Tie { a: number; b: number; people: number[]; toward: number | null } // a < b
type Walker = { id: number; entries: Entry[] };

// Entries by year, then the paradigm's start year, then its id.
export function pathOf(entries: Entry[], paradigms: Map<number, Placed>): Entry[] {
  const start = (e: Entry) => paradigms.get(e.paradigmId)?.startYear ?? 0;
  return [...entries].sort((x, y) => x.year - y.year || start(x) - start(y) || x.paradigmId - y.paradigmId);
}

// Every pair of a person's paradigms, the earlier entry first; directed from GAP years apart.
export function pairsOf(entries: Entry[], paradigms: Map<number, Placed>): Pair[] {
  const path = pathOf(entries, paradigms);
  const pairs: Pair[] = [];
  for (let i = 0; i < path.length; i++) {
    for (let j = i + 1; j < path.length; j++) {
      pairs.push({ a: path[i].paradigmId, b: path[j].paradigmId, fromYear: path[i].year, toYear: path[j].year, directed: path[j].year - path[i].year >= GAP });
    }
  }
  return pairs;
}

export function riverPath(entries: Entry[], paradigms: Map<number, Placed>): Entry[] {
  return pathOf(entries, paradigms).filter((e) => paradigms.get(e.paradigmId)?.kind === "programme");
}

function moves(id: number, people: Walker[], paradigms: Map<number, Placed>, into: boolean): Arrival[] {
  const out: Arrival[] = [];
  for (const p of people) {
    for (const pr of pairsOf(p.entries, paradigms)) {
      if (!pr.directed || (into ? pr.b : pr.a) !== id) continue;
      out.push(into
        ? { person: p.id, other: pr.a, year: pr.toYear, otherYear: pr.fromYear }
        : { person: p.id, other: pr.b, year: pr.fromYear, otherYear: pr.toYear });
    }
  }
  return out;
}

// Directed pairs into a paradigm: who came from where.
export function arrivalsOf(id: number, people: Walker[], paradigms: Map<number, Placed>): Arrival[] {
  return moves(id, people, paradigms, true);
}

// Directed pairs out of a paradigm: who went on to where.
export function departuresOf(id: number, people: Walker[], paradigms: Map<number, Placed>): Arrival[] {
  return moves(id, people, paradigms, false);
}

// One tie per pair of paradigms a person is affiliated with, dated or not; toward is the later paradigm where every
// person on the pair has both ends dated and moved that way, GAP years or more apart.
export function sharedTies(people: (Walker & { paradigms: number[] })[]): Tie[] {
  const ties = new Map<string, { a: number; b: number; people: number[]; heads: Set<number | null> }>();
  for (const p of people) {
    const year = new Map(p.entries.map((e) => [e.paradigmId, e.year]));
    const ids = [...new Set(p.paradigms)].sort((x, y) => x - y);
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const [a, b] = [ids[i], ids[j]], ya = year.get(a), yb = year.get(b);
        const key = `${a}-${b}`;
        const tie = ties.get(key) ?? { a, b, people: [], heads: new Set() };
        tie.people.push(p.id);
        tie.heads.add(ya !== undefined && yb !== undefined && Math.abs(yb - ya) >= GAP ? (yb > ya ? b : a) : null);
        ties.set(key, tie);
      }
    }
  }
  return [...ties.values()].map((t) => {
    const [head] = t.heads;
    return { a: t.a, b: t.b, people: t.people, toward: t.heads.size === 1 && head !== null ? head : null };
  });
}

// A thin floor of a quarter of the strength-6 width, the rest by the square root of the people beyond one.
export function tieWidth(n: number, max: number, strength6Width: number): number {
  const floor = 0.25 * strength6Width;
  const t = max > 1 ? Math.min(1, Math.max(0, (n - 1) / (max - 1))) : 1;
  return floor + (strength6Width - floor) * Math.sqrt(t);
}
