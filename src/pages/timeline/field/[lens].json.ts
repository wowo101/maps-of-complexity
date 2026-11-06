// Each drawing's field (field.ts), fetched by the page the first time a counter-river is drawn on it
import type { APIRoute, GetStaticPaths } from "astro";
import { RIVER_FILES } from "../../../lib/river/lens";
import { cachedRiverField } from "../../../lib/river/cache";

export const getStaticPaths: GetStaticPaths = () => RIVER_FILES.map(({ lens, heights, file }) => ({ params: { lens: file }, props: { lens, heights } }));

export const GET: APIRoute = ({ props }) => new Response(cachedRiverField(props.lens, undefined, { heights: props.heights }), { headers: { "Content-Type": "application/json; charset=utf-8" } });
