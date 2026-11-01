// Influence graph helpers: who fed whom, transitively, and how far apart they are.

export interface Edge {
  id: number;
  sourceId: number;
  targetId: number;
}

interface Lineage {
  // Steps from the focus to each paradigm upstream of it and downstream of it; the
  // focus itself is 0
  distance: Map<number, number>;
  // Relationship ids between two paradigms in the lineage, with the larger of their
  // endpoints' distances; an influence between two lineage members that bypasses the
  // focus counts too, so no edge inside the lit neighbourhood is drawn as unconnected
  edgeDistance: Map<number, number>;
  // Direct neighbours only
  direct: Set<number>;
}

export class Graph {
  private readonly incoming = new Map<number, Edge[]>();
  private readonly outgoing = new Map<number, Edge[]>();

  constructor(edges: Edge[]) {
    for (const e of edges) {
      if (!this.incoming.has(e.targetId)) this.incoming.set(e.targetId, []);
      if (!this.outgoing.has(e.sourceId)) this.outgoing.set(e.sourceId, []);
      this.incoming.get(e.targetId)!.push(e);
      this.outgoing.get(e.sourceId)!.push(e);
    }
  }

  sources(id: number): Edge[] {
    return this.incoming.get(id) ?? [];
  }

  targets(id: number): Edge[] {
    return this.outgoing.get(id) ?? [];
  }

  // Everything upstream and downstream of `id`, following influences transitively,
  // with the number of steps to each
  lineage(id: number): Lineage {
    const distance = new Map<number, number>([[id, 0]]);
    const edgeDistance = new Map<number, number>();
    const walk = (next: (n: number) => Edge[], pick: (e: Edge) => number) => {
      const queue = [id];
      const seen = new Set([id]);
      while (queue.length) {
        const n = queue.shift()!;
        const d = distance.get(n)!;
        for (const e of next(n)) {
          const m = pick(e);
          if (!seen.has(m)) {
            seen.add(m);
            distance.set(m, Math.min(distance.get(m) ?? Infinity, d + 1));
            queue.push(m);
          }
          edgeDistance.set(e.id, Math.min(edgeDistance.get(e.id) ?? Infinity, Math.max(d, distance.get(m)!)));
        }
      }
    };
    walk((n) => this.sources(n), (e) => e.sourceId);
    walk((n) => this.targets(n), (e) => e.targetId);
    for (const [n, d] of distance)
      for (const e of this.targets(n)) {
        const dm = distance.get(e.targetId);
        if (dm !== undefined && !edgeDistance.has(e.id)) edgeDistance.set(e.id, Math.max(d, dm));
      }
    return {
      distance,
      edgeDistance,
      direct: new Set([...this.sources(id).map((e) => e.sourceId), ...this.targets(id).map((e) => e.targetId)]),
    };
  }
}
