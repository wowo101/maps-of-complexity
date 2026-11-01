// The river in each reading, fetched by the page the first time the River tab opens (and
// preloaded by the home page's head script when the hash opens the river)
import type { APIRoute, GetStaticPaths } from "astro";
import { LENSES, type Lens } from "../../lib/river/lens";
import { cachedRiverSvg } from "../../lib/river/cache";

export const getStaticPaths: GetStaticPaths = () => LENSES.map((lens) => ({ params: { lens } }));

export const GET: APIRoute = ({ params }) => new Response(cachedRiverSvg(params.lens as Lens), { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
