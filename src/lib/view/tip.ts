// The page's one tooltip, shared by the river, the Lifecycles view and the network: a work's full
// citation, or a precursor's title, following the pointer; the network's ties show theirs through showTip.

import { citationNode } from "./cite";
import type { ViewWork } from "./types";

// Elements whose tooltip is wired; wiring one again does nothing
const tipped = new WeakSet<Element>();
let tipNode: HTMLDivElement | null = null;
function tipElement(): HTMLDivElement {
  if (tipNode) return tipNode;
  tipNode = document.createElement("div");
  tipNode.className = "work-tip";
  tipNode.hidden = true;
  document.body.append(tipNode);
  return tipNode;
}

// The tooltip holding `content` beside a point on the screen, and hidden
export function showTip(content: Node, x: number, y: number): void {
  const tip = tipElement();
  tip.replaceChildren(content);
  placeAt(tip, x, y);
}
function placeAt(tip: HTMLDivElement, x: number, y: number): void {
  tip.hidden = false;
  tip.style.left = `${x + 14}px`;
  tip.style.top = `${y + 16}px`;
}
export function hideTip(): void {
  if (tipNode) tipNode.hidden = true;
}

function precursorNode(node: SVGElement): HTMLSpanElement {
  const span = document.createElement("span");
  span.className = "cite";
  span.append(`Precursor of ${node.dataset.band} (${node.dataset.year}), ${node.dataset.title}`);
  return span;
}

// A tooltip with the full citation, following the pointer over a work's mark, label or line, or
// over a precursor's mark on the river, anywhere inside `root`; with `influence`, also over a wedge of the
// river's counter-river or its year, showing what `influence` writes for the relationship; with `move`, also over a
// person's move on the river, showing what `move` writes for the mark
export function wireTip(root: HTMLElement, works: Map<number, ViewWork>, influence?: (id: number) => Node, move?: (mark: SVGElement) => Node): void {
  if (tipped.has(root)) return;
  tipped.add(root);
  const tip = tipElement();
  let shown: number | null = null;
  const workAt = (t: EventTarget | null) => (t as Element | null)?.closest<SVGElement>(".pwork, .pwork-links, .pancestor");
  let wedgeShown: number | null = null;
  let moveShown: SVGElement | null = null;
  const place = (e: PointerEvent) => placeAt(tip, e.clientX, e.clientY);
  root.addEventListener("pointermove", (e) => {
    const mark = move ? (e.target as Element | null)?.closest<SVGElement>(".pmove-hit, .pmove, .pmove-dot") : null;
    if (mark) {
      if (mark !== moveShown) tip.replaceChildren(move!(mark));
      moveShown = mark;
      wedgeShown = null;
      shown = null;
      return place(e);
    }
    moveShown = null;
    const wedge = influence ? (e.target as Element | null)?.closest<SVGElement>(".pwedge, .pwedge-year") : null;
    if (wedge) {
      const id = Number(wedge.dataset.id);
      if (id !== wedgeShown) tip.replaceChildren(influence!(id));
      wedgeShown = id;
      shown = null;
      return place(e);
    }
    wedgeShown = null;
    const node = workAt(e.target);
    if (!node) {
      tip.hidden = true;
      shown = null;
      return;
    }
    // a work's citation, built once while the pointer stays on it, or for the river's mark of a
    // work older than its programme, its title, year and programme (it is not in the works data)
    if (node.classList.contains("pancestor")) {
      tip.replaceChildren(precursorNode(node));
      shown = null;
    } else if (Number(node.dataset.id) !== shown) {
      shown = Number(node.dataset.id);
      tip.replaceChildren(citationNode(works.get(shown)!));
    }
    place(e);
  });
  root.addEventListener("pointerleave", () => {
    tip.hidden = true;
    shown = null;
    wedgeShown = null;
    moveShown = null;
  });
}
