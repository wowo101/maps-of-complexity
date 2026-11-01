// The people, works and Wikipedia titles, fetched from `/data/details.json` once the page's first
// view is drawn, or sooner when something needs them (a person's link, the Lifecycles view, the
// network), and written into the page's data in place, so every reader of its works, people and
// titles sees them; `ready` settles when they are in. A failed fetch is tried again on the next
// request.

import type { DetailsLoader, ViewData, ViewDetails } from "./types";

export function laterDetails(data: ViewData, base: string): DetailsLoader & { loaded(): boolean } {
  let done = false;
  let pending: Promise<void> | null = null;
  let arrived!: () => void;
  const ready = new Promise<void>((r) => (arrived = r));
  const load = (): Promise<void> => {
    if (done) return Promise.resolve();
    pending ??= fetch(`${base}/data/details.json`)
      .then((res) => {
        if (!res.ok) throw new Error(`details.json: ${res.status}`);
        return res.json() as Promise<ViewDetails>;
      })
      .then(
        (d) => {
          data.works.push(...d.works);
          data.people.push(...d.people);
          Object.assign(data.wikipedia, d.wikipedia);
          done = true;
          arrived();
        },
        (e: unknown) => {
          pending = null;
          throw e;
        },
      );
    return pending;
  };
  return { ready, load, loaded: () => done };
}
