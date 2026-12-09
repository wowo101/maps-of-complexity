// Wires pointer, focus and keyboard events on a drawn map to two callbacks: what is
// under the pointer or focus, and what was activated. Enter and Space activate the
// focused band or strand the same way a click does. A work's mark or line is its own
// hover target; activating it selects the paradigm it sits on, and never clears that selection. A person's
// move on the river, its line or a dot, is its person, and a press on one never clears that person.

import type { NearPeak } from "../generative";
import type { Selected } from "./selection";

// What the pointer can rest on: anything selectable, or a work
export type Target = Selected | { kind: "work"; id: number };

export interface MapHandlers {
  // `how`: reported once the pointer has come to rest on it (`rest`, the river) or by the keyboard's
  // focus (`key`); nothing, as the pointer passes
  onHover: (target: Target, how?: "rest" | "key") => void;
  // `keep`: a selection that is already made stays (a press on one of its works)
  onActivate: (target: Selected, keep?: boolean) => void;
  // the river's year axis: the year pointed at (null on leaving) with the programmes near their peak
  // then, and what to do with it (`YearReport`; nothing for a pointer's hover)
  onYear?: (year: number | null, near: readonly NearPeak[], how?: YearReport) => void;
}

// What a year reported does: `keep` keeps it (`set`), or keeps it unless it is the year kept, which it
// lets go (`toggle`, a press or a tap); `hover: false` shows it only as kept, with no year under a
// pointer (a tap, the keyboard)
export interface YearReport {
  keep?: "set" | "toggle";
  hover?: boolean;
}

// the band whose body lies at a point, beneath whatever is over it
const bodyAt = (at: { clientX: number; clientY: number }) => document.elementsFromPoint(at.clientX, at.clientY).find((n) => n.closest(".pbody"))?.closest<SVGGElement>(".pbar");

// A strand hands a point that lies on one of its own bands to that band, lifted over the bands (the
// river's `plift`) or at rest, where it joins them, so a press or hover meant for a band reaches it
// whether or not the band's hover has lifted its strands yet; elsewhere it is the strand
function ownBand(conn: SVGElement, at?: { clientX: number; clientY: number }): number | null {
  if (!at) return null;
  const bar = bodyAt(at);
  return bar && (bar.dataset.id === conn.dataset.source || bar.dataset.id === conn.dataset.target) ? Number(bar.dataset.id) : null;
}

// A work's line (`.pwork-hit`, wide for the pointer) crossing a band hands a point on the band to it:
// a press or hover there means the band beneath, the line keeping the gaps between bands
function bandUnderLine(e: Element, at?: { clientX: number; clientY: number }): number | null {
  if (!at || !e.matches(".pwork-hit")) return null;
  const bar = bodyAt(at);
  return bar ? Number(bar.dataset.id) : null;
}

// A point on a map's background within SNAP px above or below a band goes to the nearest band (above first on a
// tie), so a press or hover in the gap between thin bands, or a pixel off one, reaches it; farther off it is the
// background. In the fitted river a quarter of the area between its outer bands is gap and a tenth of the bands
// are 4 px or less, measured on 2026-10-23 (WORK/river/interaction-audit.md)
const SNAP = 6;
// an element at a point a band's reach looks at: a band's mark (its id), a strand or a work, which a band
// can lie beneath ("under"), or anything else, which ends the look (null)
function reach(el: Element): number | "under" | null {
  const bar = el.closest<SVGGElement>(".pbar:not(.pworks)");
  if (bar) return Number(bar.dataset.id);
  return el.closest(".pconn, .pwork, .pwork-links, .pworks") ? "under" : null;
}
function nearBand(e: Element, at?: { clientX: number; clientY: number }): number | null {
  if (!at || !(e instanceof SVGSVGElement)) return null;
  for (let d = 1; d <= SNAP; d++)
    for (const y of [at.clientY - d, at.clientY + d]) {
      // any of a band's marks counts (its body, its thread, a halo's core), never its works' group, also
      // beneath a strand or a work's line over it (as bandUnderLine gives a point on one to the band);
      // anything else on top, the background or the page's own head, ends the look. The topmost
      // element alone settles most points, and costs a fraction of the whole stack's hit test
      const top = document.elementFromPoint(at.clientX, y), first = top && reach(top);
      if (typeof first === "number") return first;
      if (first !== "under") continue;
      for (const el of document.elementsFromPoint(at.clientX, y)) {
        const r = reach(el);
        if (typeof r === "number") return r;
        if (r !== "under") break;
      }
    }
  return null;
}

function targetOf(t: EventTarget | null, at?: { clientX: number; clientY: number }): Target {
  const e = t as Element | null;
  const under = e ? bandUnderLine(e, at) : null;
  if (under !== null) return { kind: "paradigm", id: under };
  const work = e?.closest<SVGGElement>(".pwork, .pwork-links");
  if (work) return { kind: "work", id: Number(work.dataset.id) };
  // a wedge of the disciplines' counter-river, or its year, is its influence
  const wedge = e?.closest<SVGElement>(".pwedge, .pwedge-year");
  if (wedge) return { kind: "relationship", id: Number(wedge.dataset.id) };
  // a person's move on the river, its line or a dot, is the person
  const move = e?.closest<SVGElement>(".pmove-hit, .pmove, .pmove-dot");
  if (move) return { kind: "person", id: Number(move.dataset.person) };
  // a strand's hit area beside it (the river's `phit`) is the strand
  if (e?.matches(".phit use")) return { kind: "relationship", id: Number((e as SVGElement).dataset.id) };
  const bar = e?.closest<SVGGElement>(".pbar");
  if (bar) return { kind: "paradigm", id: Number(bar.dataset.id) };
  const conn = e?.closest<SVGGElement>(".pconn");
  if (!conn) {
    const near = e ? nearBand(e, at) : null;
    return near !== null ? { kind: "paradigm", id: near } : null;
  }
  const band = ownBand(conn, at);
  return band !== null ? { kind: "paradigm", id: band } : { kind: "relationship", id: Number(conn.dataset.id) };
}

// a press that keeps a selection already made: on a work (its band) or on a person's move (its person)
const keeps = (t: EventTarget | null, target: Target) => target?.kind === "work" || !!(t as Element | null)?.closest?.(".pmove-hit, .pmove, .pmove-dot");

const sameTarget = (a: Target, b: Target) => a?.kind === b?.kind && a?.id === b?.id;

// A work activates the paradigm it sits on
function selectionOf(t: EventTarget | null, at?: { clientX: number; clientY: number }, target: Target = targetOf(t, at)): Selected {
  if (target?.kind !== "work") return target;
  const anchor = (t as Element).closest<SVGElement>("[data-anchor]")!.dataset.anchor;
  return { kind: "paradigm", id: Number(anchor) };
}

// `root` holds the SVGs a view draws; a press outside them activates nothing
export function wireMap(root: HTMLElement, h: MapHandlers): void {
  // The preview of what the pointer is on (`pointed`), reported through onHover (`shown`), redraws the
  // whole river, so it follows only once the pointer rests: REST ms after it last moved SETTLE px or more, or after what lies under it changed.
  // A pass across bands on the way to another previews none of them, and the preview never runs behind
  // the pointer. The keyboard's focus previews at once
  const REST = 100;
  const SETTLE = 4;
  let pointed: Target = null;
  let shown: Target = null;
  // A touch has no hover, and a focus a press gave (no focus ring) previews nothing: between a
  // tap's mousedown and mouseup, a hover would light the mark, lift its strands over the point
  // pressed in the river and send the click to their common ancestor, selecting nothing
  const previews = (e: Event) => (e.type.startsWith("focus") ? (e.target as Element).matches(":focus-visible") : (e as PointerEvent).pointerType !== "touch");
  let resting = 0;
  // reports a hover, never a repeat of the one shown
  const report = (t: Target, how: "rest" | "key" = "rest") => {
    clearTimeout(resting);
    if (sameTarget(t, shown)) return;
    shown = t;
    h.onHover(t, how);
  };
  // (a map hidden since, by a switch of view, reports nothing; during a press nothing is reported, and
  // the release starts the rest again, below)
  let pressing = false;
  const settle = () => {
    clearTimeout(resting);
    resting = window.setTimeout(() => {
      if (!pressing && root.getClientRects().length) report(pointed);
    }, REST);
  };
  const point = (t: Target) => {
    if (sameTarget(t, pointed)) return;
    pointed = t;
    settle();
  };
  root.addEventListener("pointerover", (e) => {
    if (previews(e)) point(targetOf(e.target, e));
  });
  // leaving the map for anything outside it leaves nothing pointed at; within it, the pointerover
  // that follows says what is
  root.addEventListener("pointerout", (e) => {
    if (!previews(e) || root.contains(e.relatedTarget as Node | null)) return;
    cancelAnimationFrame(frame);
    frame = 0;
    latest = null;
    point(null);
  });
  root.addEventListener("focusin", (e) => {
    if (previews(e)) report(targetOf(e.target), "key");
  });
  // a mark's focus given up for anything that is not a mark hands the hover back to the pointer; a
  // press moves the focus, and the hover it hands back waits for the release, since a preview drawn
  // between the press and the release moves the marks under the pointer (a lifted strand drops back
  // beneath the bands, a strand pressed is lifted) and Chromium then sends no click
  root.addEventListener("focusout", (e) => {
    if (targetOf(e.target) && !targetOf(e.relatedTarget)) {
      if (pressing) settle();
      else report(pointed);
    }
  });
  const released = () => {
    if (!pressing) return;
    pressing = false;
    settle();
  };
  window.addEventListener("pointerup", released);
  window.addEventListener("pointercancel", released);
  // Each move SETTLE px or more from where the pointer last settled starts the rest again. Along a
  // strand the pointer passes on and off its own bands without leaving the element, and over the
  // background it passes in and out of a band's reach, so what it is on is read again there, once a
  // frame, at the latest move, and follows what a press would select
  let anchor: [number, number] | null = null;
  let frame = 0;
  let latest: PointerEvent | null = null;
  root.addEventListener("pointermove", (e) => {
    if (!previews(e)) return;
    if (!anchor || Math.hypot(e.clientX - anchor[0], e.clientY - anchor[1]) >= SETTLE) {
      anchor = [e.clientX, e.clientY];
      settle();
    }
    const el = e.target as Element;
    if (!(el.closest(".pconn") || el instanceof SVGSVGElement)) return;
    latest = e;
    frame ||= requestAnimationFrame(() => {
      frame = 0;
      if (latest) point(targetOf(latest.target, latest));
    });
  });
  // A press activates what it went down on: the click's own target is where the button came up,
  // which a hand moving a pixel off a thin band, or a line the hover drew under the still pointer,
  // can change (the click then goes to the background and would clear the selection). A press that
  // travels CLICK_SLACK px or more activates nothing; a second click of a double one repeats the
  // first's target and is ignored
  const CLICK_SLACK = 5;
  let down: { at: [number, number]; target: Selected; inSvg: boolean; keep: boolean } | null = null;
  let last: Selected | undefined;
  root.addEventListener("pointerdown", (e) => {
    pressing = e.button === 0;
    const target = e.button === 0 ? targetOf(e.target, e) : null;
    down = e.button === 0 ? { at: [e.clientX, e.clientY], target: selectionOf(e.target, e, target), inSvg: !!(e.target as Element).closest("svg"), keep: keeps(e.target, target) } : null;
  });
  root.addEventListener("click", (e: MouseEvent) => {
    // (a click no press went before, as a script sends, activates its own target)
    const d = down ?? { at: [e.clientX, e.clientY] as [number, number], target: selectionOf(e.target, e), inSvg: !!(e.target as Element).closest("svg"), keep: keeps(e.target, targetOf(e.target, e)) };
    down = null;
    if (!d.inSvg || Math.hypot(e.clientX - d.at[0], e.clientY - d.at[1]) >= CLICK_SLACK) return;
    if (e.detail > 1 && last !== undefined && sameTarget(d.target, last)) return;
    last = d.target;
    // a press on a work selects its band, and one on a move its person, and never clears it
    h.onActivate(d.target, d.keep);
  });
  root.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const t = selectionOf(e.target);
    if (!t) return;
    e.preventDefault();
    h.onActivate(t);
  });
}

// Clicks on `button[data-select]` inside `root`, and on `a[data-select]`, a link in the prose, which
// selects in place unless a modifier asks the browser to open it elsewhere; hover on `button[data-rel]`, and on a
// person's name (`[data-select^="q-"]`), reported by its token
export function wireDetailButtons(root: HTMLElement, onSelect: (token: string) => void, onHoverEdge: (id: number | null) => void, onHoverPerson?: (token: string | null) => void): void {
  root.addEventListener("click", (e) => {
    const b = (e.target as Element).closest<HTMLElement>("button[data-select], a[data-select]");
    if (!b) return;
    if (b instanceof HTMLAnchorElement) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
    }
    onSelect(b.dataset.select!);
  });
  let last: number | null = null;
  const set = (id: number | null) => {
    if (id === last) return;
    last = id;
    onHoverEdge(id);
  };
  let person: string | null = null;
  const setPerson = (token: string | null) => {
    if (token === person) return;
    person = token;
    onHoverPerson?.(token);
  };
  root.addEventListener("pointerover", (e) => {
    // the person first, so leaving a name for an influence row clears the person before the row's influence is set
    setPerson((e.target as Element).closest<HTMLElement>('[data-select^="q-"]')?.dataset.select ?? null);
    const b = (e.target as Element).closest<HTMLButtonElement>("button[data-rel]");
    set(b ? Number(b.dataset.rel) : null);
  });
  root.addEventListener("pointerleave", () => {
    set(null);
    setPerson(null);
  });
}

// A polite live region for announcing selection changes to assistive technology
export function announcer(): (text: string) => void {
  const region = document.createElement("div");
  region.setAttribute("aria-live", "polite");
  region.className = "sr-only";
  document.body.append(region);
  return (text) => {
    region.textContent = text;
  };
}
