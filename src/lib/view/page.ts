// The page: select a paradigm to light its lineage and read about it in the panel; select an
// influence to read about it. A hover on the map previews in the panel, over a selection too. The views in
// the registry share the state; each is made the first time it is shown, by the URL or its tab.
// Categories hide, search fades non-matches, each view zooms, and the hash deep-links the view
// and the selection.

import { el, emptyPanel, paradigmDetails, personDetails, relationshipDetails, selectButton, yearDetails } from "./details";
import { NARROW, wireFlyout, wireInfluenceSwitches, wireStoredRadios, wireToggle } from "./display";
import { Filters, wireCategoryButtons, wireSearch } from "./filters";
import { Graph } from "./graph";
import { readHash, writeHash } from "./hash";
import { laterDetails } from "./later";
import { lifecyclesData } from "./prefetch";
import type { NearPeak } from "../generative";
import { computeHighlight } from "./highlight";
import { parseSelection, sameSelection, type Selected } from "./selection";
import type { DisplayState, Drawing, ViewContext, ViewData, ZoomControl } from "./types";
import { announcer, wireDetailButtons, type MapHandlers, type Target } from "./interact";
import { openView } from "./lazy";
import { wireTheme } from "./theme";
import { VIEWS, viewSpec, type ViewKind } from "./registry";
import { SCALES } from "../lifecycles";
import { wireViewSwitch } from "./views";

const data = JSON.parse(document.getElementById("viz-data")!.textContent!) as ViewData;
const panel = document.getElementById("panel")!;
const search = document.getElementById("search") as HTMLInputElement;
// on a phone the field is narrow, and its placeholder the short one the markup carries
const placeholders = { wide: search.placeholder, narrow: search.dataset.short ?? search.placeholder };
const narrow = matchMedia(NARROW);
const fitPlaceholder = () => { search.placeholder = narrow.matches ? placeholders.narrow : placeholders.wide; };
fitPlaceholder();
narrow.addEventListener("change", fitPlaceholder);

const base = import.meta.env.BASE_URL.replace(/\/$/, "");
// the people, works and Wikipedia titles, fetched once the first view is drawn (`later.ts`)
const details = laterDetails(data, base);

const paradigms = new Map(data.paradigms.map((p) => [p.id, p]));
const relationships = new Map(data.relationships.map((r) => [r.id, r]));
const people = new Map(data.people.map((p) => [p.id, p]));
const graph = new Graph(data.relationships);
const ctx: ViewContext = { data, graph, paradigms, relationships, people };
const drawings: Partial<Record<ViewKind, Drawing>> = {};
const present = (): Drawing[] => VIEWS.flatMap((v) => drawings[v] ?? []);
// What the Show switches set, pushed to every present drawing on each change and to a view on
// arrival; wireToggle and wireStoredRadios (below) set it from the switches at once, so these
// starting values only stand until then
const display: DisplayState = { types: new Set(data.relationships.map((r) => r.type)), works: true, people: false, disciplines: false, disciplineInfluences: false, peopleMoves: false, sharedPeople: false, scale: SCALES[0]! };
const filters = new Filters(data.categories);
const announce = announcer();

let selected: Selected = null;
let hovered: number | null = null;
let hoveredInfluence: number | null = null;
let hoveredPerson: number | null = null;
let hoveredWork: number | null = null;
// What the map reported as hovered, which the panel previews (a hover from the panel's own buttons
// lights the map and leaves the panel as it is)
let mapHover: Target = null;
// The panel previews a hover at once with nothing selected, or once the view says the pointer rests
// on it; over a selection, a hover a view reports as the pointer passes waits PANEL_REST ms, so the
// selection's panel does not flicker while the pointer crosses the map on its way to the panel
const PANEL_REST = 120;
let panelTimer = 0;
// Over a selection the panel previews only a hover the pointer moved into, on the view's own surface: a
// page scrolled to bring a selection into sight, or a view drawn, slides marks under a still pointer,
// which is no reader's choice
let pointerMoved = -Infinity;
addEventListener("pointermove", (e) => {
  if (document.getElementById(viewSpec(views.current).surface.id)?.contains(e.target as Node)) pointerMoved = performance.now();
}, { passive: true });
// The year pointed at on the river's axis, and the one a press keeps, each with the programmes near
// their peak then (which the river SVG carries); the pointed one wins
let hoveredYear: number | null = null;
let hoveredRows: readonly NearPeak[] = [];
let pinnedYear: number | null = null;
let pinnedRows: readonly NearPeak[] = [];
const yearOn = (): number | null => hoveredYear ?? pinnedYear;
// the programmes near their peak in the year shown that the filters show, strongest first
function yearRows(): NearPeak[] | null {
  if (yearOn() === null) return null;
  return (hoveredYear !== null ? hoveredRows : pinnedRows).filter((r) => filters.matches(paradigms.get(r.id)!));
}
const hoveringMark = () => hovered !== null || hoveredInfluence !== null || hoveredPerson !== null || hoveredWork !== null;

// Every drawing is kept current, so a hidden view is right when it appears. The year pointed at
// lights its programmes only with nothing selected or hovered; its rule shows regardless
function apply(): void {
  const rows = selected || hoveringMark() ? null : yearRows();
  const yearLit = rows ? new Set(rows.map((r) => r.id)) : null;
  const h = computeHighlight(ctx, { selected, hovered, hoveredInfluence, hoveredPerson, hoveredWork, year: yearOn(), yearLit, matches: filters.matches, shown: filters.shown });
  for (const d of present()) d.apply(h);
}

// -- views ------------------------------------------------------------------------

const fit = document.getElementById("zoomReset")!;
const views = wireViewSwitch(
  document.querySelector<HTMLElement>(".view-switch")!,
  (view) => {
    hovered = null;
    hoveredInfluence = null;
    hoveredPerson = null;
    hoveredWork = null;
    mapHover = null;
    clearTimeout(panelTimer);
    hoveredYear = null;
    hoveredRows = [];
    pinnedYear = null;
    pinnedRows = [];
    writeHash(ctx, view, selected);
    open(view);
    fit.setAttribute("aria-label", viewSpec(view).fitLabel);
    showZoom();
    // (a selection's panel comes back from a preview the switch ended)
    renderPanel(selected ? "hover" : "select");
    showHiddenCount();
    apply();
    // a view already made brings the selection into sight; one made now does on arrival
    drawings[view]?.reveal?.(selected);
    announce(viewSpec(view).announce);
  },
);

const zoomOf = (): ZoomControl | undefined => drawings[views.current]?.zoom;
document.getElementById("zoomIn")!.addEventListener("click", () => zoomOf()?.zoomBy(1.4));
document.getElementById("zoomOut")!.addEventListener("click", () => zoomOf()?.zoomBy(1 / 1.4));
fit.addEventListener("click", () => zoomOf()?.reset());
// The zoom buttons hide in a view drawn without a zoom; a view still loading keeps them
const zoomGroup = document.querySelector<HTMLElement>(".zoom")!;
function showZoom(): void {
  const d = drawings[views.current];
  zoomGroup.hidden = d !== undefined && !d.zoom;
}

// A view is made the first time it is shown, by the URL or its tab; on arrival it takes the
// display state and the highlight, and a current view brings the selection into sight. The first
// view drawn asks for the page's details
function open(kind: ViewKind): void {
  const spec = viewSpec(kind);
  const surface = document.getElementById(spec.surface.id)!;
  const note = { el: document.querySelector<HTMLElement>(`#view-${kind} .view-note`)!, ...spec.note };
  const strip = document.querySelector<HTMLElement>(`.map-head [data-strip="${kind}"]`) ?? undefined;
  openView(
    { kind, surface, note, mount: () => spec.mount({ data, details, handlers, base, surface, strip }) },
    (d) => {
      drawings[kind] = d;
      loadDetails();
      warmLifecycles();
      d.setDisplay?.(display);
      showZoom();
      apply();
      if (views.current === kind) d.reveal?.(selected);
    },
  );
}

// -- panel ------------------------------------------------------------------------

function clearAction(): HTMLElement {
  const actions = el("div", "panel-actions");
  actions.append(selectButton("Clear selection", "none"));
  return actions;
}

// Rebuilds the panel: a map's hover previewed, else the selection, else the year shown, else the
// view's own text. A hover preview leaves the panel alone while the keyboard is in it; a selection
// made from inside the panel moves focus to the new heading. The selection's panel, when a preview
// replaces it, comes back scrolled where it was
let showing: string | null = null;
let selectionScroll = 0;
function renderPanel(reason: "hover" | "select"): void {
  const focusInside = panel.contains(document.activeElement);
  // (only a keyboard's focus holds the panel: a press on its buttons leaves a focus too)
  if (reason === "hover" && focusInside && document.activeElement?.matches(":focus-visible")) return;
  const selectionKey = selected ? `${selected.kind}:${selected.id}` : null;
  // a hover of the selection itself shows the selection's panel
  const preview = mapHover && !(selected && mapHover.kind === selected.kind && mapHover.id === selected.id) ? mapHover : null;
  const next = preview ? `hover:${preview.kind}:${preview.id}` : selectionKey;
  if (reason === "hover" && next !== null && next === showing) return;
  if (selectionKey !== null && showing === selectionKey && next !== selectionKey) selectionScroll = panel.scrollTop;
  const restore = reason === "hover" && selectionKey !== null && next === selectionKey && showing !== selectionKey;
  showing = next;
  panel.replaceChildren();
  if (preview?.kind === "paradigm") panel.append(paradigmDetails(ctx, paradigms.get(preview.id)!));
  else if (preview?.kind === "relationship") panel.append(relationshipDetails(ctx, relationships.get(preview.id)!));
  else if (preview?.kind === "person") panel.append(personDetails(ctx, people.get(preview.id)!));
  else if (preview?.kind === "work") panel.append(paradigmDetails(ctx, paradigms.get(data.works.find((w) => w.id === preview!.id)!.anchorId)!));
  else if (selected?.kind === "paradigm") panel.append(paradigmDetails(ctx, paradigms.get(selected.id)!), clearAction());
  else if (selected?.kind === "relationship") panel.append(relationshipDetails(ctx, relationships.get(selected.id)!), clearAction());
  else if (selected?.kind === "person") panel.append(personDetails(ctx, people.get(selected.id)!), clearAction());
  else if (yearOn() !== null) {
    panel.append(yearDetails(ctx, yearOn()!, yearRows()!));
    if (pinnedYear !== null) {
      const actions = el("div", "panel-actions");
      actions.append(selectButton(`Clear ${pinnedYear}`, "year"));
      panel.append(actions);
    }
  } else panel.append(emptyPanel(ctx, views.current));
  // a preview opens at its top
  if (restore) panel.scrollTop = selectionScroll;
  else if (preview) panel.scrollTop = 0;
  if (reason === "select" && focusInside) {
    const heading = panel.querySelector<HTMLElement>("h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    }
  }
}

// -- state ------------------------------------------------------------------------

// `write: false` leaves the hash to the caller, which writes it once the view is set too;
// `reveal: false` leaves the river where it is (a press on the map is already in view)
function select(next: Selected, opts: { announce?: boolean; write?: boolean; reveal?: boolean } = {}): void {
  if (sameSelection(next, selected)) return;
  selected = next;
  // a preview of something else, or one still to come, gives way to the new selection's panel, which opens at its top
  clearTimeout(panelTimer);
  if (!(mapHover && next && mapHover.kind === next.kind && mapHover.id === next.id)) mapHover = null;
  selectionScroll = 0;
  // a selection lets go of a kept year
  if (next) {
    pinnedYear = null;
    pinnedRows = [];
  }
  if (opts.write !== false) writeHash(ctx, views.current, next);
  renderPanel("select");
  panel.scrollTop = 0;
  apply();
  if (opts.reveal !== false) drawings[views.current]?.reveal?.(next);
  if (opts.announce === false) return;
  if (next?.kind === "paradigm") announce(`${paradigms.get(next.id)!.name} selected`);
  else if (next?.kind === "relationship") {
    const r = relationships.get(next.id)!;
    announce(`Influence of ${paradigms.get(r.sourceId)!.name} on ${paradigms.get(r.targetId)!.name} selected`);
  } else if (next?.kind === "person") announce(`${people.get(next.id)!.name} selected`);
  else announce("Selection cleared");
}

function toggle(t: Selected, keep = false): void {
  if (keep && sameSelection(t, selected)) return;
  select(sameSelection(t, selected) ? null : t, { reveal: false });
}

function onFilter(): void {
  if (hovered !== null && !filters.matches(paradigms.get(hovered)!)) hovered = null;
  if (hoveredInfluence !== null) {
    const r = relationships.get(hoveredInfluence)!;
    if (!filters.matches(paradigms.get(r.sourceId)!) || !filters.matches(paradigms.get(r.targetId)!)) hoveredInfluence = null;
  }
  // a preview the filter leaves out goes
  const r = mapHover?.kind === "relationship" ? relationships.get(mapHover.id)! : null;
  const dropped = (mapHover?.kind === "paradigm" && !filters.matches(paradigms.get(mapHover.id)!)) || (r !== null && (!filters.matches(paradigms.get(r.sourceId)!) || !filters.matches(paradigms.get(r.targetId)!)));
  if (dropped) mapHover = null;
  if (!selected || dropped) renderPanel("hover");
  apply();
}

// what is hovered, on the map or in the panel
function setHover(t: Target): void {
  hovered = t?.kind === "paradigm" ? t.id : null;
  hoveredInfluence = t?.kind === "relationship" ? t.id : null;
  hoveredPerson = t?.kind === "person" ? t.id : null;
  hoveredWork = t?.kind === "work" ? t.id : null;
}
const handlers: MapHandlers = {
  onHover: (t, how) => {
    setHover(t);
    clearTimeout(panelTimer);
    const shown = selected && t !== null && how !== "key" && performance.now() - pointerMoved > 500 ? null : t;
    const preview = () => {
      mapHover = shown;
      renderPanel("hover");
    };
    if (how || !selected || shown === null) preview();
    else panelTimer = window.setTimeout(preview, PANEL_REST);
    apply();
  },
  // a press anywhere on the map lets go of a kept year: on a band or a strand by selecting it, on the
  // background by clearing it
  onActivate: (t, keep) => {
    if (t === null) unpinYear();
    toggle(t, keep);
  },
  onYear: (year, near, how = {}) => {
    // only the measured years read; a year kept stays when the pointer leaves, one pointed at goes
    const measured = year !== null && year >= data.measured[0] && year <= data.measured[1] ? year : null;
    if (how.keep) {
      const keep = measured !== null && (how.keep === "set" || measured !== pinnedYear);
      pinnedYear = keep ? measured : null;
      pinnedRows = keep ? near : [];
      // a year kept replaces a selection, as choosing anything else does (the selection lets go of it
      // in turn); the panel and the highlight are drawn once, below
      if (keep && selected) {
        selected = null;
        writeHash(ctx, views.current, null);
        announce("Selection cleared");
      }
    }
    const pointed = how.hover !== false;
    hoveredYear = pointed ? measured : null;
    hoveredRows = pointed ? near : [];
    if (!selected) renderPanel("hover");
    apply();
  },
};
function unpinYear(): void {
  if (pinnedYear === null) return;
  pinnedYear = null;
  pinnedRows = [];
  if (!selected) renderPanel("select");
  apply();
}
wireDetailButtons(
  panel,
  (token) => (token === "year" ? unpinYear() : select(token === "none" ? null : parseSelection(ctx, token))),
  (id) => {
    hoveredInfluence = id;
    apply();
  },
  // a person's name in a selection's panel, while the river or the Lifecycles view is shown, is a hover of that person (the
  // river draws their path, the Lifecycles view ticks their panels), which lights the map and leaves the panel as it is
  (token) => {
    const person = token === null ? null : parseSelection(ctx, token);
    if (person && (!selected || views.current !== "river" && views.current !== "lifecycles")) return;
    if (!person && hoveredPerson === null) return;
    setHover(person);
    apply();
  },
);
wireCategoryButtons(document.querySelectorAll<HTMLButtonElement>(".categories button"), filters, onFilter);
wireSearch(search, document.getElementById("searchClear") as HTMLButtonElement, filters, onFilter, () => {
  if (!filters.query) return;
  const first = data.paradigms.find(filters.matches);
  if (first) select({ kind: "paradigm", id: first.id });
});
// The Show button counts the switches that are off among those the current view shows, as each
// declares in `data-views` (one declaring none shows, and counts, in every view); a group's own
// switch (Influences) counts through its members; a switch that only adds to a selection (`data-adds`,
// Discipline influences, People's moves) hides nothing when off and is not counted
const typeBoxes = [...document.querySelectorAll<HTMLInputElement>("#displayPanel input[data-type]")];
const counted = [...document.querySelectorAll<HTMLInputElement>('#displayPanel input[type="checkbox"]:not([data-group]):not([data-adds])')].map((box) => ({
  box,
  views: box.closest<HTMLElement>("[data-views]")?.dataset.views?.split(" ") ?? VIEWS,
}));
// a view named in the markup that the registry lacks would hide its control everywhere; say so
for (const el of document.querySelectorAll<HTMLElement>("[data-views]"))
  for (const v of el.dataset.views!.split(" ")) if (!(VIEWS as readonly string[]).includes(v)) console.error(`data-views names no view: ${v}`);
const hiddenCount = document.getElementById("displayHidden")!;
function showHiddenCount(): void {
  const n = counted.filter(({ box, views: shownIn }) => !box.checked && shownIn.includes(views.current)).length;
  hiddenCount.textContent = n ? ` · ${n} hidden` : "";
}
wireFlyout(document.querySelector<HTMLElement>(".display")!);
// A switch changes the display state, which goes to every present drawing
function setDisplay(change: Partial<DisplayState>): void {
  Object.assign(display, change);
  for (const d of present()) d.setDisplay?.(display);
  showHiddenCount();
}
wireInfluenceSwitches(document.getElementById("optConnections") as HTMLInputElement, typeBoxes, (types) => setDisplay({ types }));
wireToggle("optWorks", (works) => setDisplay({ works }));
wireToggle("optPeople", (on) => {
  setDisplay({ people: on });
  if (!on) hoveredPerson = null;
  if (!on && selected?.kind === "person") select(null);
  else apply();
});
wireToggle("optDisciplines", (disciplines) => setDisplay({ disciplines }));
wireToggle("optDisciplineInfluences", (disciplineInfluences) => setDisplay({ disciplineInfluences }));
wireToggle("optPeopleMoves", (peopleMoves) => setDisplay({ peopleMoves }));
wireToggle("optSharedPeople", (sharedPeople) => setDisplay({ sharedPeople }));
wireStoredRadios("lifecyclesScale", "lifecycles-scale", SCALES, (scale) => setDisplay({ scale }));
// The category bar and the map tools stick to the top; the tools and the panel sit below
// the bar at its current height, which changes as the chips wrap
const categoryBar = document.querySelector<HTMLElement>(".categories")!;
new ResizeObserver(() => document.documentElement.style.setProperty("--sticky-top", `${categoryBar.offsetHeight}px`)).observe(categoryBar);
// The SVG views and the panel follow the theme's custom properties; the network recolours
wireTheme(document.querySelector<HTMLElement>(".theme-switch")!, () => {
  for (const d of present()) d.setTheme?.();
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  unpinYear();
  select(null);
});
// A link to a person turns People on, and one to a discipline Disciplines, since each is drawn only
// with its switch on
function turnOn(id: string): void {
  const box = document.getElementById(id) as HTMLInputElement;
  if (box.checked) return;
  box.checked = true;
  box.dispatchEvent(new Event("change"));
}
function showLayerFor(s: Selected): void {
  if (s?.kind === "person") turnOn("optPeople");
  if (s?.kind === "paradigm" && paradigms.get(s.id)?.kind === "discipline") turnOn("optDisciplines");
}
// The page's details asked for (once; a failure is logged and tried again on the next request).
// When they arrive the people are known, and the panel and the highlight take them in (the
// panel left alone while the keyboard is in it)
function loadDetails(): Promise<void> {
  return details.load().catch((e: unknown) => console.error(e));
}
void details.ready.then(() => {
  for (const p of data.people) people.set(p.id, p);
  if (!panel.contains(document.activeElement)) renderPanel("select");
  apply();
});
setTimeout(loadDetails, 3000);
// A pinch over the map never zooms the page: a trackpad pinch arrives as ctrl+wheel (Chromium,
// Firefox) or as Safari's gesture events, which the river and the network turn into their own zoom
// and which the map head and the Lifecycles view, having none, cancel. Elsewhere the browser keeps
// its zoom, which a reader uses to enlarge the text
const mapColumn = document.querySelector<HTMLElement>(".map-column");
mapColumn?.addEventListener("wheel", (e) => { if (e.ctrlKey) e.preventDefault(); }, { passive: false });
for (const type of ["gesturestart", "gesturechange", "gestureend"]) mapColumn?.addEventListener(type, (e) => e.preventDefault());
// Once the first view is drawn and the details are in, the Lifecycles view's chunk and indices are
// fetched in an idle moment (72 KB gzipped), so its tab opens without waiting on the network; a reader
// asking to save data is spared it. A failure here is silent: the tab fetches again when opened
let warmed = false;
function warmLifecycles(): void {
  if (warmed || (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  warmed = true;
  const idle = (f: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 1000));
  void details.ready.then(() =>
    idle(() => {
      void import("./lifecycles").catch(() => {});
      void lifecyclesData(base).catch(() => {});
    }),
  );
}
// a link naming a person is read once the people are known
const namesPerson = (hash: string) => /(^#|\/)q-/.test(hash);

// The selection is set before the view, as on first paint, so every hash written on the way
// carries it and a reload at any moment keeps it
window.addEventListener("hashchange", async () => {
  if (namesPerson(location.hash)) await loadDetails();
  const h = readHash(ctx);
  showLayerFor(h.selected);
  select(h.selected, { write: false });
  views.set(h.view);
  writeHash(ctx, views.current, selected);
  drawings[views.current]?.reveal?.(selected);
});

// First paint, once the people are known if the link names a person. The state is set directly,
// since `select` ignores a no-op and the hash names no selection on a bare URL; an unusable hash is
// dropped. The selection is set before the view so the view switch never writes a hash without it.
// Only the view the URL opens is made now (the switch makes any other one), so a link to another
// view never fetches the river.
async function firstPaint(): Promise<void> {
  if (namesPerson(location.hash)) await loadDetails();
  const initial = readHash(ctx);
  showLayerFor(initial.selected);
  selected = initial.selected;
  views.set(initial.view);
  open(views.current);
  writeHash(ctx, views.current, selected);
  renderPanel("select");
  apply();
}
void firstPaint();
