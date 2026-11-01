// The river's band orders across re-solves: the order a re-solve keeps, and the order the braid
// starts from.
import type { Paradigm, Relationship } from "../../src/lib/model";

// The band order a re-solve keeps: the pinned one while it lists exactly the programmes (a data
// change that adds or removes none), so the river keeps the order readers know; null when a
// programme is added or removed, and the order is solved afresh.
export function keptOrder(pinned: readonly number[], programmes: readonly number[]): number[] | null {
  const want = new Set(programmes);
  return pinned.length === want.size && pinned.every((id) => want.has(id)) ? [...pinned] : null;
}

// The order the braid starts from: the pinned band order without the programmes no longer drawn,
// and the new programmes, earliest first (then by id), each attached to its strongest partner
// already placed (then the lowest id). A programme's new partners follow it, the strongest link
// first (then the lowest id), each with its own; one with no partner goes last.
export function seedOrder(pinned: readonly number[], programmes: readonly Paradigm[], relationships: readonly Relationship[]): number[] {
  const ids = new Set(programmes.map((p) => p.id));
  const kept = pinned.filter((id) => ids.has(id));
  const placed = new Set(kept);
  const added = programmes.filter((p) => !placed.has(p.id)).sort((a, b) => a.startYear - b.startYear || a.id - b.id);
  const after = new Map<number, { id: number; strength: number }[]>(), last: number[] = [];
  for (const p of added) {
    const partner = relationships
      .filter((r) => r.source.id === p.id || r.target.id === p.id)
      .map((r) => ({ id: r.source.id === p.id ? r.target.id : r.source.id, strength: r.strength }))
      .filter((q) => placed.has(q.id))
      .sort((a, b) => b.strength - a.strength || a.id - b.id)[0];
    if (partner) after.set(partner.id, [...(after.get(partner.id) ?? []), { id: p.id, strength: partner.strength }]);
    else last.push(p.id);
    placed.add(p.id);
  }
  const order: number[] = [];
  const visit = (id: number) => {
    order.push(id);
    for (const q of (after.get(id) ?? []).sort((a, b) => b.strength - a.strength || a.id - b.id)) visit(q.id);
  };
  for (const id of [...kept, ...last]) visit(id);
  return order;
}
