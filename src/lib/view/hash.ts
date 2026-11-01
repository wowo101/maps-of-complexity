// The view and the selection live in the URL hash so a view can be shared: "#p12" or "#r3" on
// the Timeline (the river in code), the home view, which is written with no name ("#timeline/p12",
// "#timeline" and "#river/p12" open it too); "#network", "#network/p12" or "#network/r3" on the
// network view; "#lifecycles" or "#lifecycles/p12" on the Lifecycles view; a person is "q-" and
// their name, as in "#network/q-reka-albert". The views and their aliases ("timeline" for the river;
// "3d" and "graph", names the network view has carried) come from the registry.

import { HOME, viewNamed, type ViewKind } from "./registry";
import { parseSelection, selectionToken, type Selected } from "./selection";
import type { ViewContext } from "./types";

interface HashState {
  view: ViewKind;
  selected: Selected;
}

export function parseHash(ctx: ViewContext, hash: string): HashState {
  const body = hash.replace(/^#/, "");
  const slash = body.indexOf("/");
  const head = slash < 0 ? body : body.slice(0, slash);
  const rest = slash < 0 ? "" : body.slice(slash + 1);
  const view = viewNamed(head);
  if (view) return { view, selected: parseSelection(ctx, rest) };
  return { view: HOME, selected: slash < 0 ? parseSelection(ctx, body) : null };
}

export function formatHash(ctx: ViewContext, view: ViewKind, s: Selected): string {
  const token = s ? selectionToken(ctx, s) : "";
  if (view !== HOME) return token ? `#${view}/${token}` : `#${view}`;
  return token ? `#${token}` : "";
}

export function readHash(ctx: ViewContext): HashState {
  return parseHash(ctx, location.hash);
}

export function writeHash(ctx: ViewContext, view: ViewKind, s: Selected): void {
  const hash = formatHash(ctx, view, s);
  if (location.hash !== hash) history.replaceState(null, "", hash || location.pathname + location.search);
}
