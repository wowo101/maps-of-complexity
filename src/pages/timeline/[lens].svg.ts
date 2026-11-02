// The river in each reading and each scale of heights (`RIVER_FILES`), fetched by the page the first
// time the River tab opens (and preloaded by the home page's head script when the hash opens the river)
import type { APIRoute, GetStaticPaths } from "astro";
import { RIVER_FILES } from "../../lib/river/lens";
import { cachedRiverSvg } from "../../lib/river/cache";

export const getStaticPaths: GetStaticPaths = () => RIVER_FILES.map(({ lens, heights, file }) => ({ params: { lens: file }, props: { lens, heights } }));

export const GET: APIRoute = ({ props }) => new Response(cachedRiverSvg(props.lens, undefined, { heights: props.heights }), { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
