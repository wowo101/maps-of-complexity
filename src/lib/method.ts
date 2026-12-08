// The method page's text, kept in Markdown (`src/data/method.md`): its YAML header gives the page's
// title and description, and its body the sections, each `##` heading one entry of the contents,
// anchored by its text. `{name}` in the text is a figure from the data (`methodValues`), an image on a
// line of its own a screenshot detail in both themes (public/method/<name>-<theme>.webp, written by
// scripts/method-shots.mjs at twice its CSS size; the page's theme shows one, main.css), and a term
// over a `: definition` line a definition list. Rendered by satteri, Astro's own Markdown engine, with
// smart punctuation, a spaced hyphen set as an en dash; a slip that would render wrong stops the build
// (`refuse`). Read through Vite, so the build and the tests load it and the dev server reloads on an edit.

import { readFileSync } from "node:fs";
import { join } from "node:path";
import { markdownToHtml, type HastNode, type HastPluginDefinition } from "satteri";
import { parse } from "yaml";
import { z } from "zod";
import { CATEGORIES } from "./config";
import { loadModel, RELATIONSHIP_TYPES } from "./model";
import { pairsOf, type Placed } from "./people";
import { loadProse, typeset } from "./prose";
import { loadImportance } from "./river/importance";
import { HEIGHTS_LABELS } from "./river/lens";
import paradigmsJson from "../data/paradigms.json";
import source from "../data/method.md?raw";

const header = z.strictObject({ title: z.string().trim().min(1), description: z.string().trim().min(1) });

// The people layer's figures: entry years and their sources, the moves (a person's two paradigms entered three
// or more years apart), the ordered pairs of paradigms those moves carry from the earlier to the later, of
// these the pairs with no influence either way, and those joining two families
function peopleFigures() {
  const model = loadModel();
  const places = new Map<number, Placed>(model.paradigms.map((p) => [p.id, { id: p.id, startYear: p.startYear, kind: p.kind }]));
  const linked = new Set(model.relationships.flatMap((r) => [`${r.source.id}-${r.target.id}`, `${r.target.id}-${r.source.id}`]));
  const family = new Map(model.paradigms.map((p) => [p.id, p.category]));
  const carried = new Map<string, [number, number]>();
  let moves = 0, entries = 0, measured = 0;
  for (const q of model.people) {
    const own = q.affiliations.flatMap((a) => (a.entry ? [{ paradigmId: a.paradigm.id, ...a.entry }] : []));
    entries += own.length;
    measured += own.filter((e) => e.source === "measured").length;
    for (const pr of pairsOf(own, places)) {
      if (!pr.directed) continue;
      moves++;
      carried.set(`${pr.a}-${pr.b}`, [pr.a, pr.b]);
    }
  }
  const all = [...carried.values()];
  const bare = all.filter(([a, b]) => !linked.has(`${a}-${b}`));
  const across = (pairs: [number, number][]) => pairs.filter(([a, b]) => family.get(a) !== family.get(b)).length;
  const influenced = all.filter((x) => !bare.includes(x));
  return { entries, measured, moves, carried: all.length, bare: bare.length, across: across(all), bareAcross: across(bare), influenced: influenced.length, influencedAcross: across(influenced) };
}

// The figures the text names in braces
export function methodValues(): Record<string, string | number> {
  const model = loadModel();
  const programmes = model.paradigms.filter((p) => p.kind === "programme");
  const count = (type: string) => model.relationships.filter((r) => r.type === type).length;
  const works = (type: string) => model.works.filter((w) => w.type === type).length;
  const strengths = model.relationships.map((r) => r.strength);
  const importance = loadImportance();
  const types = Object.fromEntries(RELATIONSHIP_TYPES.map((t) => [t, count(t)]));
  const people = peopleFigures();
  return {
    paradigms: model.paradigms.length,
    programmes: programmes.length,
    disciplines: model.paradigms.length - programmes.length,
    families: CATEGORIES.length,
    familyNames: CATEGORIES.join(", "),
    influences: model.relationships.length,
    ended: programmes.filter((p) => !p.ongoing).length,
    // the programmes whose end is the measured rule's, those with no `end_note`
    endsByRule: paradigmsJson.filter((p) => p.kind === "programme" && !("end_note" in p)).length,
    papers: works("paper"),
    books: works("book"),
    events: works("event"),
    software: works("software"),
    works: model.works.length,
    people: model.people.length,
    biographies: loadProse().bios.size,
    peopleEntries: people.entries,
    peopleMeasured: people.measured,
    peopleMoves: people.moves,
    peopleCarried: people.carried,
    peopleBare: people.bare,
    peopleAcross: people.across,
    peopleBareAcross: people.bareAcross,
    peopleInfluenced: people.influenced,
    peopleInfluencedAcross: people.influencedAcross,
    critiques: types.Critique!,
    evolutions: types.Evolution!,
    syntheses: types.Synthesis!,
    applications: types.Application!,
    foundations: types.Foundation!,
    weakest: Math.min(...strengths),
    strongest: Math.max(...strengths),
    firstYear: importance.years[0],
    lastYear: importance.last,
    readable: HEIGHTS_LABELS.total,
    toScale: HEIGHTS_LABELS.scale,
  };
}

// A text with every `{name}` filled in; a name `methodValues` lacks, or a brace left over, throws
export function fillValues(text: string, values: Record<string, string | number>): string {
  const filled = text.replace(/\{(\w+)\}/g, (m, name: string) => {
    if (!(name in values)) throw new Error(`src/data/method.md: no figure named ${m}`);
    return String(values[name]);
  });
  if (/[{}]/.test(filled)) throw new Error(`src/data/method.md: a brace that names no figure in “${text.trim().slice(0, 80)}”`);
  return filled;
}

// The slips the Markdown allows that would render wrong, each a stop with the fix
const SLIPS: [RegExp, string][] = [
  [/<dd>\s*<p>/, "a definition follows its term with no blank line between them"],
  [/<\/dt>\s*<dt>/, "a term stands on one line, its definition on the next, starting “: ”"],
  [/(<p>|\n):/, "a definition starts with a colon and a space"],
  [/—/, "an em dash (typed ---) is not used; type -- or a spaced hyphen for an en dash"],
  [/[{}]/, "a brace that names no figure"],
];
function refuse(html: string, base: string) {
  for (const [slip, fix] of SLIPS) {
    const m = slip.exec(html);
    if (m) throw new Error(`src/data/method.md: ${fix}, near “${html.slice(Math.max(0, m.index - 60), m.index + 40).replace(/<[^>]+>/g, "")}”`);
  }
  for (const m of html.matchAll(/<img src="([^"]*)"/g)) if (!m[1]!.startsWith(`${base}/method/`)) throw new Error(`src/data/method.md: the image ${m[1]} stands on a line of its own, as ![alt](name "Caption")`);
}

// A WebP's size from its header: the lossy `VP8 ` frame, the lossless `VP8L` one or the extended `VP8X` canvas
export function webpSize(file: string): { width: number; height: number } {
  const b = readFileSync(file);
  if (b.toString("latin1", 0, 4) !== "RIFF" || b.toString("latin1", 8, 12) !== "WEBP") throw new Error(`${file} is no WebP`);
  const chunk = b.toString("latin1", 12, 16);
  if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  if (chunk === "VP8L") {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (chunk === "VP8X") return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  throw new Error(`${file}: unknown WebP chunk ${chunk}`);
}

const element = (tagName: string, properties: Record<string, unknown>, children: HastNode[] = []) => ({ type: "element", tagName, properties, children }) as unknown as HastNode;
const LICENCE = /^https:\/\/(creativecommons\.org\/|www\.mozilla\.org\/MPL\/)/;

export interface Section {
  id: string;
  text: string;
}

export interface MethodPage {
  title: string;
  description: string;
  html: string;
  // the `##` headings, in page order
  sections: Section[];
}

// GitHub's heading anchors: lower case, punctuation dropped, spaces as hyphens, repeats numbered
function slugger() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const slug = text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-");
    const n = seen.get(slug) ?? 0;
    seen.set(slug, n + 1);
    return n ? `${slug}-${n}` : slug;
  };
}

export async function renderMethod(base: string, markdown = source, shots = join(process.cwd(), "public/method")): Promise<MethodPage> {
  const sections: Section[] = [];
  const slug = slugger();
  const values = methodValues();
  const plugin: HastPluginDefinition = {
    name: "method",
    element: {
      filter: ["h2", "h3", "a", "p"],
      visit(node, ctx) {
        const el = node;
        if (el.tagName === "h2" || el.tagName === "h3") {
          const text = ctx.textContent(node);
          const id = slug(text);
          ctx.setProperty(node, "id", id);
          if (el.tagName === "h2") sections.push({ id, text });
          return;
        }
        if (el.tagName === "a") {
          const href = String(el.properties?.href ?? "");
          if (href.startsWith("/")) ctx.setProperty(node, "href", base + href);
          if (LICENCE.test(href)) ctx.setProperty(node, "rel", "license");
          return;
        }
        // a paragraph holding one image alone is a screenshot detail
        const kids = el.children.filter((c) => !(c.type === "text" && !c.value.trim()));
        const img = kids[0];
        if (kids.length !== 1 || img?.type !== "element" || img.tagName !== "img") return;
        const name = String(img.properties?.src ?? ""), alt = String(img.properties?.alt ?? ""), caption = String(img.properties?.title ?? "");
        if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`src/data/method.md: an image's name is the screenshot's, such as “timeline”, not “${name}”`);
        if (!alt || !caption) throw new Error(`src/data/method.md: the screenshot ${name} needs alt text and a caption in quotes`);
        const size = webpSize(join(shots, `${name}-light.webp`));
        const dark = webpSize(join(shots, `${name}-dark.webp`));
        if (dark.width !== size.width || dark.height !== size.height) throw new Error(`public/method/${name}: the light and dark screenshots differ in size`);
        if (size.width % 2 || size.height % 2) throw new Error(`public/method/${name}: a screenshot is drawn at half its pixels, so its sides are even, not ${size.width} × ${size.height}`);
        const theme = (t: string) => element("img", { src: `${base}/method/${name}-${t}.webp`, alt, width: size.width / 2, height: size.height / 2, className: [`shot-${t}`], loading: "lazy", decoding: "async" });
        return element("figure", { className: ["method-shot"] }, [theme("light"), theme("dark"), element("figcaption", {}, [{ type: "text", value: caption } as unknown as HastNode])]);
      },
    },
    // the figures are filled in the parsed text, so a figure opening a paragraph never starts a list
    text(node) {
      const value = fillValues(node.value, values);
      if (value !== node.value) return { type: "text", value } as HastNode;
    },
  };
  // a spaced hyphen inside a line is an en dash, as in the other prose (`typeset`); satteri sets quotes, `--` and `...`
  const text = markdown.replace(/(\S) - (?=\S)/g, "$1 – ");
  const { html, frontmatter } = await markdownToHtml(text, {
    features: { gfm: { footnotes: false }, definitionList: true, smartPunctuation: true, frontmatter: true },
    hastPlugins: [plugin],
  });
  if (frontmatter?.kind !== "yaml") throw new Error("src/data/method.md opens with a YAML header between --- lines");
  const { title, description } = header.parse(parse(frontmatter.value));
  refuse(html, base);
  return { title: typeset(title), description: typeset(description), html, sections };
}

// The page's text as a reader sees it, its whitespace collapsed, for the tests that hold its figures to the data
export async function methodText(): Promise<string> {
  const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" };
  const { html } = await renderMethod("");
  return html.replace(/<[^>]+>/g, "").replace(/&(amp|lt|gt|quot|#39);/g, (_, e: string) => entities[e]!).replace(/\s+/g, " ");
}
