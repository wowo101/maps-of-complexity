// @ts-check
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "astro/config";

// Served at the root of its host, so assets have no prefix; the preload links below share it
const BASE = "";

// `astro build` keeps its own Vite cache: sharing one, a build rewrites the pre-bundled
// dependencies of a dev server running in the same checkout and drops three.js from them
const building = process.argv.includes("build");

// The home page names in `<link rel="modulepreload">` the modules its script imports and the river
// view's chunk with its imports, so the browser fetches them alongside the page script rather than
// one round trip after another; the chunks' names are read from the client bundle, and a build
// that cannot find one stops
const PRELOAD = { page: resolve("src/pages/index.astro"), html: "index.html", views: [resolve("src/lib/view/river.ts")] };
function preloadModules() {
  /** @type {Set<string>} */
  const files = new Set();
  return {
    name: "preload-modules",
    hooks: {
      /** @param {{ updateConfig: (c: object) => void }} o */
      "astro:config:setup": ({ updateConfig }) =>
        updateConfig({
          vite: {
            plugins: [
              {
                name: "preload-modules",
                apply: "build",
                /** @param {unknown} _ @param {Record<string, { type: string; fileName: string; facadeModuleId?: string | null; imports?: string[] }>} bundle */
                generateBundle(_, bundle) {
                  const chunks = Object.values(bundle).filter((c) => c.type === "chunk");
                  const page = chunks.find((c) => c.facadeModuleId?.startsWith(`${PRELOAD.page}?astro&type=script`));
                  if (!page) return;
                  // the page's own chunk, which a view's chunk imports back, is its script already
                  const seen = new Set([page.fileName]);
                  /** @param {string} file */
                  const add = (file) => {
                    if (seen.has(file)) return;
                    seen.add(file);
                    files.add(file);
                    for (const dep of chunks.find((c) => c.fileName === file)?.imports ?? []) add(dep);
                  };
                  for (const dep of page.imports ?? []) add(dep);
                  for (const view of PRELOAD.views) {
                    const chunk = chunks.find((c) => c.facadeModuleId === view);
                    if (!chunk) throw new Error(`preload-modules: no chunk for ${view}`);
                    add(chunk.fileName);
                  }
                },
              },
            ],
          },
        }),
      /** @param {{ dir: URL }} o */
      "astro:build:done": ({ dir }) => {
        if (files.size === 0) throw new Error("preload-modules: the page's script chunk was not found");
        const path = new URL(PRELOAD.html, dir);
        const html = readFileSync(path, "utf8");
        const at = html.indexOf('<script type="module"');
        if (at < 0) throw new Error(`preload-modules: no module script in ${PRELOAD.html}`);
        const links = [...files].map((f) => `<link rel="modulepreload" href="${BASE}/${f}">`).join("");
        writeFileSync(path, html.slice(0, at) + links + html.slice(at));
      },
    },
  };
}

// Served by Cloudflare Pages at the root of its host.
export default defineConfig({
  site: "https://maps-of-complexity.pages.dev",
  base: `${BASE}/`,
  integrations: [preloadModules()],
  vite: building ? { cacheDir: "node_modules/.vite-build" } : {},
});
