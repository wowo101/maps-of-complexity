// What can be selected, and the token that names it in the hash and on the panel's buttons:
// "p12" a paradigm, "r3" a relationship, "q-reka-albert" a person.

import type { ViewContext } from "./types";

export type Selected = { kind: "paradigm"; id: number } | { kind: "relationship"; id: number } | { kind: "person"; id: number } | null;

// The token parseSelection reads back
export function selectionToken(ctx: ViewContext, s: NonNullable<Selected>): string {
  if (s.kind === "person") return `q-${ctx.people.get(s.id)!.slug}`;
  return `${s.kind === "paradigm" ? "p" : "r"}${s.id}`;
}

export const sameSelection = (a: Selected, b: Selected): boolean => (a === null && b === null) || (a !== null && b !== null && a.kind === b.kind && a.id === b.id);

// "p12" -> paradigm 12, "r3" -> relationship 3, "q-reka-albert" -> that person, anything
// else -> null
export function parseSelection(ctx: ViewContext, token: string): Selected {
  const person = /^q-([a-z0-9-]+)$/.exec(token);
  if (person) {
    const found = [...ctx.people.values()].find((p) => p.slug === person[1]);
    return found ? { kind: "person", id: found.id } : null;
  }
  const m = /^([pr])(\d+)$/.exec(token);
  if (!m) return null;
  const id = Number(m[2]);
  if (m[1] === "p") return ctx.paradigms.has(id) ? { kind: "paradigm", id } : null;
  return ctx.relationships.has(id) ? { kind: "relationship", id } : null;
}
