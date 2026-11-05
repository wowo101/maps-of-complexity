// The prose kept in Markdown, one file per record: each paradigm's summary and description
// (`src/data/paradigms/<name>.md`) and the biographies with their sources
// (`src/data/people/<name>.md`). A file opens with a YAML header (a paradigm's may list `aliases`, the other
// names `autolink.ts` links to it) between `---` lines and is named
// after its record's name as a link token; the body is the text, a blank line starting a new
// paragraph (a biography has one), set in curly quotes, en dashes and ellipses as it is read
// (`typeset`). Read through Vite, so the build and the tests load it and the dev server reloads on
// an edit; the tsx scripts never import it.

import { smartypantsu } from "smartypants";
import { parseDocument, visit } from "yaml";
import { z } from "zod";
import { loadModel, slugOf, type Model } from "./model";

const paradigmFiles = import.meta.glob("../data/paradigms/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const personFiles = import.meta.glob("../data/people/*.md", { query: "?raw", import: "default", eager: true }) as Record<string, string>;

export interface Description {
  summary: string;
  // paragraphs separated by a blank line
  description: string;
  // the other names a text may call the paradigm by, which `autolink.ts` links as its name
  aliases: string[];
}

export interface Bio {
  bio: string;
  // the page the panel's “More on …” link opens
  more: { label: string; url: string };
}

export interface Prose {
  descriptions: Map<number, Description>;
  bios: Map<string, Bio>;
}

const paradigmHeader = z.strictObject({ id: z.number().int().nonnegative(), summary: z.string().trim().min(1), aliases: z.array(z.string().trim().min(1)).optional() });
// `sources`, the pages and notes the biography was written from, is kept in the file alone
const personHeader = z.strictObject({ name: z.string().min(1), more: z.strictObject({ label: z.string().min(1), url: z.url() }), sources: z.array(z.string().min(1)).min(1) });

// Straight quotes and apostrophes made curly, ` - ` and `--` an en dash, `---` an em dash (which the
// tests refuse) and `...` an ellipsis. Smartypants reads HTML, so meanwhile a literal `<` and `>` are
// set aside, a dash is written as the entity it recognises, the `*emphasis*` marks are tags (a quote
// beside any of them then turns the right way), and an abbreviated year (’72) is set beforehand,
// since it sets only the first. A quoted bare year ('1984') still opens the wrong way
const LT = "\u0001", GT = "\u0002";
export function typeset(text: string): string {
  const guarded = text
    .replace(/</g, LT)
    .replace(/>/g, GT)
    .replace(/(^|[^\p{L}\p{N}])'(?=\d\ds?\b)/gu, "$1’")
    .replace(/–/g, "&#8211;")
    .replace(/—/g, "&#8212;")
    .replace(/\*([^*\s](?:[^*]*[^*\s])?)\*/g, "<em>$1</em>");
  return smartypantsu(guarded, "qDe").replace(/<\/?em>/g, "*").replace(/ - /g, " – ").replaceAll(LT, "<").replaceAll(GT, ">");
}

// The header and the body's paragraphs, each paragraph's lines joined by a space
function split(text: string): { header: unknown; paragraphs: string[] } {
  const m = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n|$)([\s\S]*)$/.exec(text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"));
  if (!m) throw new Error("it does not open with a header between --- lines");
  const doc = parseDocument(m[1]!);
  if (doc.errors.length) throw new Error(doc.errors[0]!.message);
  // A ` #` starts a YAML comment, which would cut a summary short without a word
  let comment = !!(doc.comment || doc.commentBefore);
  visit(doc, { Node: (_, n) => void (comment ||= !!(n.comment || n.commentBefore)) });
  if (comment) throw new Error("the header holds a comment (a ` #` ends a value there); put the text in double quotes");
  const header = doc.toJS();
  const paragraphs = m[2]!.trim().split(/\n\s*\n/).map((p) => p.trim().split(/\s*\n\s*/).join(" ")).filter((p) => p !== "");
  return { header, paragraphs };
}

const fileName = (path: string) => path.slice(path.lastIndexOf("/") + 1);

// Validates the files against the model; throws with every issue listed
export function buildProse(model: Model, paradigms: Record<string, string>, people: Record<string, string>): Prose {
  const issues: string[] = [];
  const descriptions = new Map<number, Description>();
  const bios = new Map<string, Bio>();
  const read = <T>(path: string, text: string, schema: z.ZodType<T>): { header: T; paragraphs: string[] } | undefined => {
    try {
      const { header, paragraphs } = split(text);
      const parsed = schema.safeParse(header);
      if (!parsed.success) issues.push(`${path}: ${z.prettifyError(parsed.error)}`);
      else return { header: parsed.data, paragraphs };
    } catch (e) {
      issues.push(`${path}: ${(e as Error).message}`);
    }
    return undefined;
  };
  const named = (path: string, name: string) => {
    const want = `${slugOf(name)}.md`;
    if (fileName(path) !== want) issues.push(`${path}: the file for ${name} is named ${want}`);
  };
  for (const [path, text] of Object.entries(paradigms)) {
    const r = read(path, text, paradigmHeader);
    if (!r) continue;
    const p = model.paradigmMap.get(r.header.id);
    if (!p) { issues.push(`${path}: no paradigm has id ${r.header.id}`); continue; }
    named(path, p.name);
    if (descriptions.has(p.id)) issues.push(`${path}: paradigm ${p.id} has a second file`);
    descriptions.set(p.id, { summary: typeset(r.header.summary), description: r.paragraphs.map(typeset).join("\n\n"), aliases: r.header.aliases ?? [] });
  }
  const names = new Set(model.people.map((p) => p.name));
  for (const [path, text] of Object.entries(people)) {
    const r = read(path, text, personHeader);
    if (!r) continue;
    if (!names.has(r.header.name)) { issues.push(`${path}: no person in people.json is named ${r.header.name}`); continue; }
    named(path, r.header.name);
    if (bios.has(r.header.name)) issues.push(`${path}: ${r.header.name} has a second file`);
    if (r.paragraphs.length !== 1) issues.push(`${path}: a biography is one paragraph, not ${r.paragraphs.length}`);
    bios.set(r.header.name, { bio: typeset(r.paragraphs.join(" ")), more: r.header.more });
  }
  if (issues.length) throw new Error(`Prose validation failed:\n${issues.join("\n")}`);
  return { descriptions, bios };
}

let bundled: Prose | undefined;

// The bundled prose, validated against the bundled model
export function loadProse(): Prose {
  return (bundled ??= buildProse(loadModel(), paradigmFiles, personFiles));
}
