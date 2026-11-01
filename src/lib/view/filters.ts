// The category filter and the search.

import type { ViewParadigm } from "./types";

export class Filters {
  // Categories shown; all of them to begin with
  readonly active: Set<string>;
  query = "";

  constructor(categories: string[]) {
    this.active = new Set(categories);
  }

  // In a category shown, whatever the search
  shown = (p: ViewParadigm): boolean => this.active.has(p.category);

  matches = (p: ViewParadigm): boolean => {
    if (!this.active.has(p.category)) return false;
    if (!this.query) return true;
    return [p.name, ...p.keyProponents, ...p.otherPeople, ...p.keyConcepts].join(" ").toLowerCase().includes(this.query);
  };
}

// A click hides a category and fades its paradigms; another click shows it again
export function wireCategoryButtons(buttons: Iterable<HTMLButtonElement>, filters: Filters, onChange: () => void): void {
  for (const b of buttons) {
    b.addEventListener("click", () => {
      const c = b.dataset.category!;
      if (filters.active.has(c)) filters.active.delete(c);
      else filters.active.add(c);
      const on = filters.active.has(c);
      b.classList.toggle("is-off", !on);
      b.setAttribute("aria-pressed", String(on));
      onChange();
    });
  }
}

// The search field filters as it is typed in; Escape or its clear button, shown while there
// is a query, empties it
export function wireSearch(input: HTMLInputElement, clear: HTMLButtonElement, filters: Filters, onChange: () => void, onEnter: () => void): void {
  const set = (value: string) => {
    filters.query = value.trim().toLowerCase();
    clear.hidden = !value;
    onChange();
  };
  input.addEventListener("input", () => set(input.value));
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") onEnter();
    if (e.key === "Escape" && input.value) {
      e.stopPropagation();
      input.value = "";
      set("");
    }
  });
  clear.addEventListener("click", () => {
    input.value = "";
    set("");
    input.focus();
  });
}
