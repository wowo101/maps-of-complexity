// The Lifecycles view's indices, fetched once and shared: the page asks for them, and for the view's chunk, once its
// first view is drawn and the details are in (`warmLifecycles`), so the tab opens without a round trip; the view
// reads the same promise. A failed fetch is forgotten, so the next request tries again.

import type { Indices } from "../lifecycles";

let pending: Promise<Indices> | null = null;

export function lifecyclesData(base: string): Promise<Indices> {
  pending ??= fetch(`${base}/data/lifecycles.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`lifecycles.json: ${res.status}`);
      return res.json() as Promise<Indices>;
    })
    .catch((e: unknown) => {
      pending = null;
      throw e;
    });
  return pending;
}
