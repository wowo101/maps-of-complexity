// The comparison page's script, bundled by build.ts: the site's own highlight and river code, so a
// selection lights each drawing exactly as the River tab does.
import { Graph } from "../../../src/lib/view/graph";
import { computeHighlight } from "../../../src/lib/view/highlight";
import { applyRiver } from "../../../src/lib/view/river";

(globalThis as unknown as { Layering: unknown }).Layering = { Graph, computeHighlight, applyRiver };
