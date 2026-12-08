// The data every view draws from, as embedded in the page, and what the page needs of a view.

import type { Category } from "../config";
import type { Scale } from "../lifecycles";
import type { ParadigmKind, RelationshipType, WorkType } from "../model";
import type { Graph } from "./graph";
import type { Highlight } from "./highlight";
import type { MapHandlers } from "./interact";
import type { Layout3D, PeopleLayout } from "./layout3d";
import type { Selected } from "./selection";

export interface ViewParadigm {
  id: number;
  name: string;
  category: Category;
  kind: ParadigmKind;
  startYear: number;
  endYear: number;
  ongoing: boolean;
  peakStart: number;
  peakEnd: number;
  significance: number;
  keyProponents: string[];
  otherPeople: string[];
  keyConcepts: string[];
  summary: string;
  description: string;
}

export interface ViewRelationship {
  id: number;
  sourceId: number;
  targetId: number;
  strength: number;
  type: RelationshipType;
  year?: number;
  yearNote?: string;
}

export interface ViewWork {
  id: number;
  type: WorkType;
  title: string;
  // The map label of an event or software; empty for a paper or book, named by its authors
  short: string;
  authors: string[];
  year: number;
  endYear?: number;
  // The paradigm it is most associated with, and the others it shaped
  anchorId: number;
  touches: number[];
  note: string;
}

export interface ViewPerson {
  id: number;
  name: string;
  slug: string;
  // a short biography, and the page its “More on …” link opens (else the Wikipedia article, where
  // there is one)
  bio?: string;
  more?: { label: string; url: string };
  // entry: the year the person entered the paradigm, and whether a measurement or the note dates it
  affiliations: { paradigmId: number; key: boolean; note: string; entry?: { year: number; source: "measured" | "note" } }[];
}

export interface ViewData {
  paradigms: ViewParadigm[];
  relationships: ViewRelationship[];
  works: ViewWork[];
  people: ViewPerson[];
  // Wikipedia article titles for the people and ideas that have one
  wikipedia: Record<string, string>;
  // Category colours per theme, for the drawing that needs numbers; the SVG views and
  // the panel read the `--cat-N` custom properties instead
  colors: Record<"light" | "dark", Record<Category, string>>;
  categories: Category[];
  // the first year of the measured indices and the last measured one (src/data/importance.json)
  measured: [number, number];
}

// The network view's placement of the paradigms and the people, fetched with its chunk
export interface NetworkLayout {
  graph: Layout3D;
  people: PeopleLayout;
}

// The data with its lookups and its influence graph, which the panel, the highlight and the hash read
export interface ViewContext {
  data: ViewData;
  graph: Graph;
  paradigms: Map<number, ViewParadigm>;
  relationships: Map<number, ViewRelationship>;
  people: Map<number, ViewPerson>;
}

// What the Show switches set; each view takes the parts it draws
export interface DisplayState {
  // the relationship types whose influences are shown
  types: ReadonlySet<string>;
  works: boolean;
  people: boolean;
  // the disciplines, and every influence touching one
  disciplines: boolean;
  // the river's counter-river for a selected programme: the influences into it from disciplines
  disciplineInfluences: boolean;
  // the river's people's moves for a selected programme: the directed moves into and out of it
  peopleMoves: boolean;
  // the network's ties between paradigms that share people
  sharedPeople: boolean;
  // the Lifecycles view's scale: uptake and generativity each relative to its own peak, or all and
  // core top works per million works of the programme's home fields
  scale: Scale;
}

// What the zoom buttons drive in a view: zoom by a factor, and back to where the view opens
export interface ZoomControl {
  zoomBy(factor: number): void;
  reset(): void;
}

// What a view is made with: the data, the page's hover and activation handlers, the site's base
// path, the element it draws into and, when its spec declares one, its strip in the map head
// The people, works and Wikipedia titles, which the page fetches after its first view is drawn
// (`later.ts`): `ready` settles once they are in the page's data, `load` asks for them now
export type ViewDetails = Pick<ViewData, "works" | "people" | "wikipedia">;
export interface DetailsLoader {
  ready: Promise<void>;
  load(): Promise<void>;
}

export interface ViewEnv {
  data: ViewData;
  details: DetailsLoader;
  handlers: MapHandlers;
  base: string;
  surface: HTMLElement;
  strip?: HTMLElement;
}

// What the page needs of a view: a way to show a highlight, and what else the view takes
export interface Drawing {
  apply(h: Highlight): void;
  // the Show switches' state, on arrival and on every change
  setDisplay?(d: DisplayState): void;
  // brings a selection into sight, while the view is current
  reveal?(s: Selected): void;
  // repaints in a new theme, for a view whose colours are numbers, not custom properties
  setTheme?(): void;
  // what the zoom buttons drive; they hide in a view without one
  zoom?: ZoomControl;
}
