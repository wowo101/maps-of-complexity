// Links the people and paradigms a text names, at build time. A person is found by their full name
// as the dataset spells it, or, in a text about one of their paradigms, by that name without its
// middle or leading initials (“Herbert Simon” for Herbert A. Simon, “Doyne Farmer” for J. Doyne
// Farmer); a paradigm by its name or one of its `aliases` (its prose file's header), in any case. A
// straight and a curly apostrophe count as one. The longest name wins where names overlap, and only a
// name's first mention in a text is linked. Titles (`*…*`) and anything in curly quotes (“…”) are left
// alone, and so is a paradigm's name inside a proper name: capitalised and followed by a capitalised
// word (“Dynamical Systems Collective”) or a journal's volume (“Cognitive Science 9:147”), or after an
// institution and of, on, for or in (“Beijer Institute of Ecological Economics”).
// The writer can force a link, `[[Target]]` or `[[Target|shown text]]` (a paradigm, an alias or a
// person, named as the dataset names them), or stop the one mention, `[[!text]]`. A link comes out as
// `[[token|text]]`, the token a selection's hash token (`p12`, `q-reka-albert`), which the panel draws
// as a link (`prose` in view/details.ts); `plainOf` gives a source text without its marks.

interface PersonName {
  token: string;
  // a short form links only in a text about one of these paradigms; a full name anywhere
  paradigms?: ReadonlySet<number>;
}

export interface LinkIndex {
  // paradigm names and aliases, lower case, and people's names and short forms as spelt, each to its token
  paradigms: Map<string, string>;
  people: Map<string, PersonName>;
  pattern: RegExp;
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/’/g, "['’]");
const same = (s: string) => s.replace(/'/g, "’");
const MARK = /\[\[(!?)([^\]|]+)(?:\|([^\]]+))?\]\]/g;
const INSTITUTION = /\b(Institute|Society|Department|Conference|Centre|Center|School|Journal|Academy|Association|Laboratory|Foundation|Council|Workshop|Symposium)\s+(of|on|for|in)\s+$/;
const INITIAL = /^\p{Lu}\p{Ll}?\.$/u;

// A name without its middle and leading initials, or itself where it has none to drop
export function shortName(name: string): string {
  const words = name.split(" ");
  const kept = words.filter((w, i) => i === words.length - 1 || !INITIAL.test(w));
  return kept.length >= 2 ? kept.join(" ") : name;
}

export function linkIndex(
  paradigms: readonly { id: number; name: string; aliases?: readonly string[] }[],
  people: readonly { name: string; slug: string; paradigms?: readonly number[] }[],
): LinkIndex {
  const byParadigm = new Map<string, string>();
  for (const p of paradigms) for (const n of [p.name, ...(p.aliases ?? [])]) {
    const key = same(n.toLowerCase());
    if (byParadigm.has(key) && byParadigm.get(key) !== `p${p.id}`) throw new Error(`autolink: “${n}” names two paradigms`);
    byParadigm.set(key, `p${p.id}`);
  }
  const byPerson = new Map<string, PersonName>(people.map((q) => [same(q.name), { token: `q-${q.slug}` }]));
  // a short form two people share, or someone's full name, is no one's
  const shorts = new Map<string, PersonName | null>();
  for (const q of people) {
    const s = same(shortName(q.name));
    if (s === same(q.name) || byPerson.has(s)) continue;
    shorts.set(s, shorts.has(s) ? null : { token: `q-${q.slug}`, paradigms: new Set(q.paradigms ?? []) });
  }
  for (const [s, n] of shorts) if (n) byPerson.set(s, n);
  const names = [...byParadigm.keys(), ...byPerson.keys()].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}-])(?:${names.map(esc).join("|")})(?![\\p{L}\\p{N}-])`, "giu");
  return { paradigms: byParadigm, people: byPerson, pattern };
}

// The token a name stands for: a person by their exact name, else a paradigm in any case
function tokenOf(index: LinkIndex, name: string, about?: ReadonlySet<number>): { token: string; person: boolean } | undefined {
  const person = index.people.get(same(name));
  if (person && (!person.paradigms || [...person.paradigms].some((id) => about?.has(id)))) return { token: person.token, person: true };
  const paradigm = index.paradigms.get(same(name.toLowerCase()));
  return paradigm ? { token: paradigm, person: false } : undefined;
}

// `text` with its people and paradigms linked, none of the tokens in `self`; `about` the paradigms
// the text is about, in which a person's short form links
export function autolink(text: string, index: LinkIndex, self: ReadonlySet<string> = new Set(), about?: ReadonlySet<number>): string {
  for (const m of text.matchAll(/\*[^*]+\*/g)) if (m[0].includes("[[")) throw new Error(`autolink: a link inside a title, ${m[0]}; put the mark around the title's words or leave it out`);
  const spans: { at: number; end: number; token?: string; shown: string; forced: boolean }[] = [];
  // the writer's marks, then the titles and quotations, are taken out of the search
  let masked = text.replace(MARK, (m, stop: string, target: string, shown: string | undefined, at: number) => {
    if ((shown ?? target).includes("*")) throw new Error(`autolink: ${m} sets its text in italics, which a link cannot show`);
    if (stop) spans.push({ at, end: at + m.length, shown: target, forced: true });
    else {
      const t = tokenOf(index, target.trim());
      if (!t) throw new Error(`autolink: [[${target}]] names no paradigm or person`);
      spans.push({ at, end: at + m.length, token: t.token, shown: shown ?? target, forced: true });
    }
    return "\u0000".repeat(m.length);
  });
  masked = masked.replace(/\*[^*]+\*|“[^”]*”/g, (m) => "\u0000".repeat(m.length));
  for (const m of masked.matchAll(index.pattern)) {
    const shown = m[0], at = m.index;
    const t = tokenOf(index, shown, about);
    if (!t) continue; // a person's name in the wrong case, or a short form outside their paradigms
    if (!t.person && /^\p{Lu}/u.test(shown) && (/^\s[\p{Lu}\d]/u.test(masked.slice(at + shown.length)) || INSTITUTION.test(masked.slice(Math.max(0, at - 40), at)))) continue;
    spans.push({ at, end: at + shown.length, token: t.token, shown, forced: false });
  }
  spans.sort((a, b) => a.at - b.at);
  const seen = new Set(self);
  let out = "", from = 0;
  for (const s of spans) {
    out += text.slice(from, s.at);
    from = s.end;
    if (s.token && (s.forced || !seen.has(s.token))) {
      seen.add(s.token);
      out += `[[${s.token}|${s.shown}]]`;
    } else out += s.shown;
  }
  return out + text.slice(from);
}

// A source text without the writer's marks, as the data files serve it
export const plainOf = (text: string): string => text.replace(MARK, (_, stop: string, target: string, shown?: string) => (stop ? target : (shown ?? target)));

// The links in an autolinked text, in order
export const linksIn = (text: string): { token: string; text: string }[] =>
  [...text.matchAll(/\[\[([pq][^|\]]*)\|([^\]]+)\]\]/g)].map((m) => ({ token: m[1]!, text: m[2]! }));
