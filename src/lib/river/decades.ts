// The decades from `from` to `to`, each end included where it falls on one: the years the river's
// lines and its axis strip mark
export function decadeTicks(from: number, to: number): number[] {
  const out: number[] = [];
  for (let t = Math.ceil(from / 10) * 10; t <= to; t += 10) out.push(t);
  return out;
}
