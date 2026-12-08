// A person's entries and the paradigms' places, as src/lib/people.ts reads them, from the page's data
import type { Entry, Placed } from "../people";
import type { ViewParadigm, ViewPerson } from "./types";

export const placedOf = (paradigms: Iterable<ViewParadigm>): Map<number, Placed> =>
  new Map([...paradigms].map((p) => [p.id, { id: p.id, startYear: p.startYear, kind: p.kind }]));

// the affiliations with an entry year; one without drops out of moves
export const entriesOf = (q: ViewPerson): Entry[] => q.affiliations.flatMap((a) => (a.entry ? [{ paradigmId: a.paradigmId, ...a.entry }] : []));
