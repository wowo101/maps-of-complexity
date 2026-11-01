// The data files, served for reuse under CC0, and the page's own files: the four series of the
// measured indices the Lifecycles view reads (`lifecyclesFile`), the network view's layout
// (`buildNetworkLayout`) and the works, people and Wikipedia titles the page fetches after its
// first view (`splitViewData`); those and the indices on one line, since indented their long
// series would take several times the bytes
import type { APIRoute, GetStaticPaths } from "astro";
import descriptions from "../../data/descriptions.json";
import importance from "../../data/importance.json";
import paradigms from "../../data/paradigms.json";
import people from "../../data/people.json";
import relationships from "../../data/relationships.json";
import works from "../../data/works.json";
import { lifecyclesFile } from "../../lib/lifecycles";
import { loadImportance } from "../../lib/river/importance";
import { buildNetworkLayout, buildViewData, splitViewData } from "../../lib/view/data";

const view = buildViewData();
const FILES = { paradigms, relationships, descriptions, people, works, importance, lifecycles: lifecyclesFile(loadImportance()), network: buildNetworkLayout(view), details: splitViewData(view).details };
const COMPACT = new Set<string>(["importance", "lifecycles", "network", "details"]);

export const getStaticPaths: GetStaticPaths = () => Object.keys(FILES).map((file) => ({ params: { file } }));

export const GET: APIRoute = ({ params }) =>
  new Response(JSON.stringify(FILES[params.file as keyof typeof FILES], null, COMPACT.has(params.file!) ? undefined : 2), { headers: { "Content-Type": "application/json; charset=utf-8" } });
