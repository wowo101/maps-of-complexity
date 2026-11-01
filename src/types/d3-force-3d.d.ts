// Minimal types for the parts of d3-force-3d the 3D layout uses
declare module "d3-force-3d" {
  export interface Node3D {
    index?: number;
    x: number;
    y: number;
    z: number;
    vx?: number;
    vy?: number;
    vz?: number;
    fx?: number | null;
    fy?: number | null;
    fz?: number | null;
  }
  export interface Force<N> {
    (alpha: number): void;
    initialize?(nodes: N[], random: () => number): void;
  }
  export interface Simulation<N> {
    tick(iterations?: number): this;
    stop(): this;
    alpha(): number;
    alpha(a: number): this;
    alphaMin(): number;
    randomSource(source: () => number): this;
    force(name: string, force: Force<N> | null): this;
    nodes(): N[];
  }
  export interface ForceLink<N, L> extends Force<N> {
    id(fn: (n: N) => number): this;
    distance(fn: (l: L) => number): this;
  }
  export interface ForceMany<N> extends Force<N> {
    strength(s: number | ((n: N) => number)): this;
  }
  export interface ForceCollide<N> extends Force<N> {
    radius(fn: (n: N) => number): this;
    iterations(n: number): this;
  }
  export interface ForceAxis<N> extends Force<N> {
    strength(s: number): this;
  }
  export function forceSimulation<N extends Node3D>(nodes: N[], numDimensions?: 1 | 2 | 3): Simulation<N>;
  export function forceLink<N, L>(links: L[]): ForceLink<N, L>;
  export function forceManyBody<N>(): ForceMany<N>;
  export function forceCollide<N>(): ForceCollide<N>;
  export function forceX<N>(x?: number): ForceAxis<N>;
  export function forceY<N>(y?: number): ForceAxis<N>;
  export function forceZ<N>(z?: number): ForceAxis<N>;
}
