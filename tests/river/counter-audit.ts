// The counter-river's checks (WORK/river/counter-river/README.md): each tube moves on smoothly and one way
// to its entry and lands there along the flow; detached wedges never overlap; the band at the left edge is
// one body; no two neighbouring tubes part and touch again. One line per fault found
import type { CounterRiver, CounterTube } from "../../src/lib/river/counter";

const centre = (t: CounterTube, i: number) => (t.upper[i]![1] + t.lower[i]![1]) / 2;

function tubeFaults(t: CounterTube): string[] {
  const out: string[] = [], n = t.upper.length, name = `${t.source}->${t.target} (${t.year})`;
  for (let i = 0; i < n; i++) {
    if (t.upper[i]![1] > t.lower[i]![1] + 0.05) { out.push(`twist ${name} at x=${t.upper[i]![0].toFixed(0)}`); break; }
    if (i && t.upper[i]![0] < t.upper[i - 1]![0]) { out.push(`x back ${name}`); break; }
    if (i && i < n - 1 && (Math.abs(t.upper[i]![1] - t.upper[i - 1]![1]) > 6 || Math.abs(t.lower[i]![1] - t.lower[i - 1]![1]) > 6)) { out.push(`jump ${name} at x=${t.upper[i]![0].toFixed(0)}`); break; }
  }
  for (const edge of [t.upper, t.lower]) {
    let worst = 0, at = 0;
    for (let i = 2; i < n - 2; i++) { const d2 = Math.abs(edge[i]![1] - 2 * edge[i - 1]![1] + edge[i - 2]![1]); if (d2 > worst) { worst = d2; at = edge[i]![0]; } }
    if (worst > 1.2) { out.push(`kink ${name} of ${worst.toFixed(1)} at x=${at.toFixed(0)}`); break; }
  }
  // before its funnel: no squeeze below 60 % of its width, no reversal of more than 4
  const stop = t.entry.x - t.funnel;
  let minR = Infinity;
  for (let i = 0; i < n && t.upper[i]![0] <= stop - 1; i++) minR = Math.min(minR, (t.lower[i]![1] - t.upper[i]![1]) / t.width);
  if (minR < 0.6) out.push(`squeezed ${name} to ${(minR * 100).toFixed(0)} %`);
  let dir = 0, ext = centre(t, 0), rev = 0;
  for (let i = 1; i < n && t.upper[i]![0] < stop; i++) {
    const c = centre(t, i);
    if (dir >= 0 && c > ext) ext = c;
    if (dir <= 0 && c < ext) ext = c;
    if (dir === 0 && Math.abs(c - centre(t, 0)) > 4) { dir = Math.sign(c - centre(t, 0)); ext = c; }
    else if (dir !== 0 && (ext - c) * dir > 4) { rev++; dir = -dir; ext = c; }
  }
  if (rev) out.push(`bend ${name}: ${rev} reversal(s)`);
  if (n > 1 && (Math.abs(t.upper[n - 1]![1] - t.upper[n - 2]![1]) > 6 || Math.abs(t.lower[n - 1]![1] - t.lower[n - 2]![1]) > 6)) out.push(`tip ${name} off its last column`);
  // over the 9 units before its entry the centre runs within 0.12 of the flow's slope
  const i0 = t.upper.findIndex(([x]) => x >= t.entry.x - 9);
  if (i0 >= 0 && i0 < n - 1) {
    const slope = (centre(t, n - 1) - centre(t, i0)) / (t.upper[n - 1]![0] - t.upper[i0]![0]);
    if (Math.abs(slope - t.flow) > 0.12) out.push(`entry angle ${name}: ${slope.toFixed(2)} against the flow's ${t.flow.toFixed(2)}`);
  }
  return out;
}

export function auditCounter(c: CounterRiver): string[] {
  const out = c.tubes.flatMap(tubeFaults);
  // the tubes at each x (to a tenth), every tube, and only the detached ones
  const all = new Map<number, [number, number, number][]>(), detached = new Map<number, [number, number, number][]>();
  c.tubes.forEach((t, j) => t.upper.forEach(([x, top], i) => {
    const k = Math.round(x * 10), row: [number, number, number] = [top, t.lower[i]![1], j];
    (all.get(k) ?? all.set(k, []).get(k)!).push(row);
    if ((t.detached[i] ?? 1) >= 0.99) (detached.get(k) ?? detached.set(k, []).get(k)!).push(row);
  }));
  let worst = 0, where = 0;
  detached.forEach((list, k) => { list.sort((a, b) => a[0] - b[0]); for (let i = 1; i < list.length; i++) { const o = list[i - 1]![1] - list[i]![0]; if (o > worst) { worst = o; where = k / 10; } } });
  if (worst > 0.5) out.push(`overlap ${worst.toFixed(1)} at x=${where}`);
  const first = c.tubes.map((t) => [t.upper[0]![1], t.lower[0]![1]] as const).sort((a, b) => a[0] - b[0]);
  let gap = 0;
  for (let i = 1; i < first.length; i++) gap = Math.max(gap, first[i]![0] - first[i - 1]![1]);
  if (gap > 0.5) out.push(`detached at the left edge by ${gap.toFixed(1)}`);
  // two tubes neighbouring throughout that part (over 3) and touch again (under 0.5)
  const open = new Map<string, boolean>();
  let rejoins = 0;
  for (const k of [...all.keys()].sort((a, b) => a - b)) {
    const list = all.get(k)!.sort((a, b) => a[0] - b[0]), now = new Set<string>();
    for (let i = 1; i < list.length; i++) {
      const key = `${list[i - 1]![2]}-${list[i]![2]}`, g = list[i]![0] - list[i - 1]![1];
      now.add(key);
      if (g > 3) open.set(key, true);
      else if (g < 0.5 && open.get(key)) { rejoins++; open.set(key, false); }
    }
    for (const key of [...open.keys()]) if (!now.has(key)) open.delete(key);
  }
  if (rejoins) out.push(`split and rejoin: ${rejoins}`);
  return out;
}
