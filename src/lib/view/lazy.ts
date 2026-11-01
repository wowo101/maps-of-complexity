// Opening a view: its drawing is made the first time the view is shown (by the URL or its tab),
// and once made, or while being made, is not made again. The view's note in its tabpanel says
// it is loading and hides when the drawing arrives. A view that could not be made writes its
// failure into the note. A view's chunk gone since the page loaded (a deploy renamed it) reloads
// the page once, keeping the hash; after that the note offers a reload and the view is not tried
// again in this page, since the browser keeps a failed dynamic import for the page's life
// (Chromium 153 asks the server once). A `ViewFailure` (no WebGL) is final too; any other
// failure, such as the river's fetch, is tried again the next time the tab opens.

import type { Drawing } from "./types";

// A failure whose note says what went wrong, offering no reload
export class ViewFailure extends Error {
  constructor(readonly note: string, options?: ErrorOptions) {
    super(note, options);
  }
}

// A view's code that could not be fetched
class ChunkMissing extends Error {}
export const chunk = <T>(load: () => Promise<T>): Promise<T> => load().catch((e: unknown) => Promise.reject(new ChunkMissing("chunk missing", { cause: e })));

interface Opening {
  // the view's name, which keys its reload guard in session storage
  kind: string;
  // the element the view draws into, its note (`.view-note`) with the note's two texts
  surface: HTMLElement;
  note: { el: HTMLElement; loading: string; failed: string };
  mount: () => Promise<Drawing>;
}

// views made, being made, or failed for good
const opened = new Set<string>();
// a chunk has failed in this page already: another failure shows the note, never reloads again
let chunkFailed = false;

export function openView(o: Opening, arrive: (d: Drawing) => void): void {
  if (opened.has(o.kind)) return;
  opened.add(o.kind);
  o.note.el.replaceChildren(o.note.loading);
  o.note.el.hidden = false;
  let made: Promise<Drawing>;
  try {
    made = o.mount();
  } catch (e) {
    made = Promise.reject(e);
  }
  made.then(
    (d) => {
      clearGuard(o.kind);
      o.note.el.hidden = true;
      arrive(d);
    },
    (e: unknown) => failed(o, e),
  );
}

const guardKey = (kind: string) => `${kind}-reload`;
function clearGuard(kind: string): void {
  try {
    sessionStorage.removeItem(guardKey(kind));
  } catch {
    // Blocked storage: nothing to clear
  }
}

function failed(o: Opening, e: unknown): void {
  console.error(e);
  o.surface.replaceChildren();
  if (e instanceof ChunkMissing) {
    const first = !chunkFailed;
    chunkFailed = true;
    try {
      if (first && sessionStorage.getItem(guardKey(o.kind)) === null) {
        sessionStorage.setItem(guardKey(o.kind), "1");
        location.reload();
        return;
      }
      sessionStorage.removeItem(guardKey(o.kind));
    } catch {
      // Blocked storage: no guard against a loop, so no automatic reload
    }
  } else {
    clearGuard(o.kind);
    if (!(e instanceof ViewFailure)) opened.delete(o.kind);
  }
  if (e instanceof ViewFailure) return o.note.el.replaceChildren(e.note);
  const again = document.createElement("button");
  again.type = "button";
  again.className = "view-reload";
  again.textContent = "Reload the page";
  again.addEventListener("click", () => location.reload());
  o.note.el.replaceChildren(`${o.note.failed} `, again);
}
