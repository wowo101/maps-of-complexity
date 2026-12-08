// The views of the data, in tab order: everything the page knows of a view, and how its drawing
// is made. The tabs, tabpanels, loading notes and head strips (index.astro, at build time), the
// hash, the Fit label, the announcement, the empty panel and the page's opening of a view all
// read it; the first view is the one a bare URL opens. Every view's module is imported on demand
// through `chunk`, so the build, which reads this file, never evaluates view code.

import { countWord } from "../count-words.mjs";
import { HEIGHTS_LABELS } from "../river/lens";
import { chunk } from "./lazy";
import type { Drawing, NetworkLayout, ViewData, ViewEnv } from "./types";

export interface ViewSpec {
  // the view's name in the hash and in ids: `#kind/p12`, `tab-kind`, `view-kind`
  kind: string;
  // other names the hash accepts for it
  aliases?: readonly string[];
  // the tab's text, and what a screen reader hears when the tab opens
  label: string;
  announce: string;
  // the Fit button's accessible name in this view
  fitLabel: string;
  // the element the view draws into, inside its tabpanel
  surface: { id: string; className: string; role: string; label: string };
  // the tabpanel's note (`.view-note`) while the view loads, and when it could not be made
  note: { loading: string; failed: string };
  // a strip of its own in the sticky map head (an axis), shown only in this view and handed to
  // the mount as `env.strip`
  strip?: { className: string };
  // makes the drawing, the first time the view is shown (by the URL or its tab), its module
  // loaded through `chunk`
  mount: (env: ViewEnv) => Promise<Drawing>;
  // the empty panel: its heading, what the view shows (with the dataset's counts of paradigms and
  // influences), a key of its marks drawn in the colour `c`, and how to use it
  heading: string;
  intro: (paradigms: number, influences: number, data: ViewData) => string;
  keys: (c: string) => [svg: string, text: string][];
  how: string;
}

// the network view's layout (/data/network.json)
async function fetchNetwork(base: string): Promise<NetworkLayout> {
  const res = await fetch(`${base}/data/network.json`);
  if (!res.ok) throw new Error(`network.json: ${res.status}`);
  return (await res.json()) as NetworkLayout;
}


export const VIEW_SPECS = [
  {
    kind: "river",
    // readers know the view as the Timeline (the code calls it the river); the home view writes no
    // name in the hash, and "#timeline" or "#river" opens it
    aliases: ["timeline"],
    label: "Timeline",
    announce: "Timeline view",
    fitLabel: "Fit the timeline to the window",
    surface: { id: "river-area", className: "river", role: "group", label: "Timeline of the complexity research programmes and the influences between them" },
    note: { loading: "Loading the timeline", failed: "The timeline could not be loaded." },
    strip: { className: "river-axis-strip" },
    mount: (env) => chunk(() => import("./river")).then((m) => m.mountRiver(env)),
    heading: "How to read the timeline",
    intro: () => "The timeline draws the research programmes as bands over time, their strength, duration and connectivity measured from the literature since 1925 and estimated before.",
    keys: (c) => [
      [`<svg viewBox="0 0 56 22"><defs><linearGradient id="kriv"><stop offset="0" stop-color="${c}" stop-opacity=".3"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity=".3"/></linearGradient></defs><path d="M2 13 C14 13 18 4 30 4 L54 4 L54 18 L30 18 C20 18 14 15 2 15 Z" fill="url(#kriv)"/></svg>`, `Shape and shade: larger means more uptake (how much the wider literature uses and writes about it; “${HEIGHTS_LABELS.scale}” under “Show” draws it in proportion), darker the nearer it is to its own generative peak (when it produced the most new work of note).`],
      [`<svg viewBox="0 0 56 22"><rect x="2" y="3" width="52" height="16" rx="8" fill="${c}" fill-opacity=".4"/><rect x="2" y="8" width="52" height="6" rx="3" fill="${c}"/></svg>`, "Core and halo: the pale halo is uptake, the same size as the band in shape and shade; the solid core is the share of the work on the programme that is new core work of note. Switch between the two under “Show”."],
      [`<svg viewBox="0 0 56 22"><path d="M2 4 C24 4 32 18 54 18 L54 21 C32 21 24 7 2 7 Z" fill="${c}" fill-opacity=".7"/></svg>`, "An influence of strength 6 or more, leaving one programme and joining another; the weaker ones are listed in the panel."],
      [`<svg viewBox="0 0 56 22"><path d="M6 11 L50 11" stroke="${c}" stroke-width="1.4"/><circle cx="6" cy="11" r="3" fill="${c}"/></svg>`, "A thread from a work that predates the programme, which later built on it."],
      [`<svg viewBox="0 0 56 22"><rect x="2" y="5" width="52" height="12" rx="6" fill="${c}" fill-opacity=".45"/><circle cx="14" cy="9" r="3.2" fill="currentColor"/><circle cx="28" cy="14" r="3.2" fill="var(--bg)" stroke="currentColor" stroke-width="1.4"/><rect x="38.8" y="7.8" width="6.4" height="6.4" fill="currentColor"/></svg>`, "A paper or book (circle), event (ring) or software (square) in a programme, leaning towards the programmes it also shaped. Hover it for the reference."],
      [`<svg viewBox="0 0 56 22"><path d="M9 15 L47 7" stroke="var(--fg-2)" stroke-width="1.25" stroke-linecap="round"/><circle cx="9" cy="15" r="3.5" fill="none" stroke="var(--fg-2)" stroke-width="1.5"/><circle cx="47" cy="7" r="3.5" fill="none" stroke="var(--fg-2)" stroke-width="1.5"/></svg>`, "A person’s move from one programme to another: a small ring where they entered each, joined by a thin line. Select a person, or a programme with “People’s moves” under “Show”, to see them; hover one to see who."],
    ],
    how: "Zoom in with the buttons, ctrl+wheel or a pinch to read the labels, and scroll along the timeline; “Fit” makes it as wide as the window. Hover a band to preview it here and select it to keep it and trace its lineage. Point at the years above or below the timeline to light the programmes near their peak of generativity then, and press to keep the year.",
  },
  {
    kind: "network",
    // the names the network view has carried
    aliases: ["3d", "graph"],
    label: "Network",
    announce: "Network view",
    fitLabel: "Reset view",
    surface: { id: "space", className: "space", role: "img", label: "Three-dimensional network of complexity-science paradigms and the influences between them" },
    note: { loading: "Loading the network", failed: "The network view could not be loaded." },
    // the layout and the page's details (its people) are fetched beside the chunk; a failure of
    // any fails the mount
    mount: async (env) => {
      const layout = fetchNetwork(env.base), details = env.details.load();
      layout.catch(() => {});
      details.catch(() => {});
      const m = await chunk(() => import("./space"));
      await details;
      return m.mountSpace(env, await layout);
    },
    heading: "How to read the network",
    intro: (p, a) => `The network draws the research programmes in three dimensions, pulled together by the influences between them. Under “Show”, add the disciplines they drew on, for all ${p} paradigms and ${a} influences, the people, and ties between the paradigms that share people.`,
    keys: (c) => [
      [`<svg viewBox="0 0 56 22"><defs><radialGradient id="k3d" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="${c}" stop-opacity="0"/></radialGradient></defs><circle cx="16" cy="11" r="9" fill="${c}"/><circle cx="16" cy="11" r="9" fill="url(#k3d)"/><circle cx="40" cy="11" r="5" fill="${c}"/><circle cx="40" cy="11" r="5" fill="url(#k3d)"/></svg>`, "A research programme; larger means more significant at its peak."],
      [`<svg viewBox="0 0 56 22"><circle cx="28" cy="11" r="10" fill="${c}" fill-opacity=".2"/><circle cx="28" cy="11" r="1.2" fill="${c}"/></svg>`, "A discipline the programmes drew on: a balloon around a small core, with those programmes gathered at its surface."],
      [`<svg viewBox="0 0 56 22"><path d="M4 5 L52 10 L52 12 L4 17 Z" fill="${c}" fill-opacity=".8"/><ellipse cx="4" cy="11" rx="1.6" ry="6" fill="${c}"/></svg>`, "An influence, wide where it leaves a paradigm and narrowing towards the one it fed."],
      [`<svg viewBox="0 0 56 22"><circle cx="10" cy="11" r="2.5" fill="var(--fg-3)"/><circle cx="24" cy="11" r="4" fill="var(--fg-2)"/><circle cx="42" cy="11" r="7" fill="var(--fg)"/></svg>`, "A person who contributed to a paradigm; larger and darker the more paradigms they worked in. Hover a paradigm to see all of its people."],
      [`<svg viewBox="0 0 56 22"><path d="M4 11 H43" stroke="var(--fg-2)" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M43 5 L52 11 L43 17 Z" fill="var(--fg-2)"/></svg>`, "People who worked in both paradigms, thicker the more there are; the head points where every one of them moved. Hover it to see who."],
    ],
    how: "Drag to orbit; ctrl+wheel or the buttons zoom; “Fit” returns to the start. Hover a sphere to preview it here and select it to keep it and trace its lineage. This view needs a pointer; the timeline and the lifecycles work from the keyboard, as do the links in a paradigm’s panel.",
  },
  {
    kind: "lifecycles",
    label: "Lifecycles",
    announce: "Lifecycles view",
    // the view has no zoom, so the buttons hide in it
    fitLabel: "Reset view",
    surface: { id: "lifecycles-area", className: "lifecycles", role: "group", label: "Uptake and generativity of each research programme over time, one panel per programme" },
    note: { loading: "Loading the lifecycles", failed: "The lifecycles could not be loaded." },
    mount: (env) => chunk(() => import("./lifecycles")).then((m) => m.mountLifecycles(env)),
    heading: "How to read the lifecycles",
    intro: (p, _a, data) => `Each panel shows one research programme from ${data.measured[0]} to ${data.measured[1]}. The solid line is its uptake, the dashed line its generativity. The ${countWord(p - data.paradigms.filter((x) => x.kind === "programme").length)} disciplines are not measured and have no panel.`,
    keys: (c) => [
      [`<svg viewBox="0 0 56 22"><path d="M2 19 C16 19 20 4 31 4 S45 12 54 12" fill="none" stroke="${c}" stroke-width="1.5"/></svg>`, "Uptake: how much the wider literature uses the programme – its name, its founding works and books about it. On the works scale: all works on it."],
      [`<svg viewBox="0 0 56 22"><path d="M2 19 C12 19 14 3 24 3 S38 17 54 17" fill="none" stroke="${c.replace(/\)$/, "-ink)")}" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`, "Generativity: how much new work of note the programme produces – its own work among the most cited in its field – and when its key works appeared. On the works scale: its core top works."],
      [`<svg viewBox="0 0 56 22"><rect x="18" y="2" width="22" height="15" fill="var(--lc-band)"/><path d="M2 17 L54 17" stroke="var(--line-2)"/><path d="M10 17 V21 M46 17 V21" stroke="var(--fg-2)" stroke-width="1.5"/></svg>`, "The programme’s peak years, shaded. Ticks below the line mark its first and last year."],
      [`<svg viewBox="0 0 56 22"><circle cx="14" cy="11" r="3.2" fill="currentColor"/><circle cx="28" cy="11" r="3.2" fill="var(--bg)" stroke="currentColor" stroke-width="1.4"/><rect x="38.8" y="7.8" width="6.4" height="6.4" fill="currentColor"/></svg>`, "In a selected panel: a paper or book (circle), event (ring) or software (square) in the year it appeared. Hover it for the reference."],
    ],
    how: "Hover a panel to see that year in every panel and to read about the programme here. Click a panel to keep it selected and show its works and events; click it again, or anywhere off the panels, to clear it. From the keyboard, Tab to a panel: Enter selects it and the arrow keys read a year (Shift by ten, Home and End the first and last). Under “Show”, choose each line relative to its own peak, or all works and core top works per million in the programme’s fields, on a square-root axis. Group, sort and fit the panels with the tools above.",
  },
] as const satisfies readonly ViewSpec[];

export type ViewKind = (typeof VIEW_SPECS)[number]["kind"];
export const VIEWS: readonly ViewKind[] = VIEW_SPECS.map((v) => v.kind);
// The view a bare URL, or a hash naming no view, opens
export const HOME: ViewKind = VIEWS[0]!;

const SPECS = new Map<string, ViewSpec>(VIEW_SPECS.map((v) => [v.kind, v]));
export const viewSpec = (kind: ViewKind): ViewSpec => SPECS.get(kind)!;

// The view a hash's first part names, by its name or an alias. The home view is written with no
// name in the hash, but a link naming it opens it too
export function viewNamed(head: string): ViewKind | undefined {
  return VIEW_SPECS.find((v): boolean => v.kind === head || ((v as ViewSpec).aliases ?? []).includes(head))?.kind;
}
