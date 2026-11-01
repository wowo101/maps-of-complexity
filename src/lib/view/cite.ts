// A work's citation as DOM: the lead, a comma, and the title in its style (`citation` in
// src/lib/works.ts).

import { citation, type Citable } from "../works";

export function citationNode(w: Citable): HTMLSpanElement {
  const { lead, title, italic } = citation(w);
  const span = document.createElement("span");
  span.className = "cite";
  const t = document.createElement(italic ? "i" : "span");
  t.textContent = title;
  span.append(`${lead}, `, t);
  return span;
}
