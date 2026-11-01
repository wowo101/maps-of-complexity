// A person's standing from their number of paradigms: 0 for one, 1 for the most anyone has.
// The layout sizes people by it and the network view shades them by it.

import type { ViewPerson } from "./types";

export function influenceScale(people: ViewPerson[]): (n: number) => number {
  const most = Math.max(2, ...people.map((p) => p.affiliations.length));
  return (n) => (Math.min(n, most) - 1) / (most - 1);
}
