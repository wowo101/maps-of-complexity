// The tabs that switch the views, one per entry of the registry: a tab carries `data-view` and
// names its tabpanel in `aria-controls`. The active tab is the only one in the tab order; Left
// and Right move between them.

import { HOME, VIEWS, type ViewKind } from "./registry";

interface ViewSwitch {
  readonly current: ViewKind;
  set(view: ViewKind): void;
}

export function wireViewSwitch(tablist: HTMLElement, onChange: (v: ViewKind) => void): ViewSwitch {
  const tabs = new Map(VIEWS.map((v) => [v, tablist.querySelector<HTMLButtonElement>(`[data-view="${v}"]`)!]));
  const panels = new Map(VIEWS.map((v) => [v, document.getElementById(tabs.get(v)!.getAttribute("aria-controls")!)!]));
  let current: ViewKind = HOME;
  const paint = () => {
    for (const v of VIEWS) {
      const on = v === current;
      tabs.get(v)!.setAttribute("aria-selected", String(on));
      tabs.get(v)!.tabIndex = on ? 0 : -1;
      panels.get(v)!.hidden = !on;
    }
    document.body.dataset.view = current;
  };
  const set = (view: ViewKind) => {
    if (view === current) return;
    current = view;
    paint();
    onChange(view);
  };
  for (const [v, b] of tabs) {
    b.addEventListener("click", () => set(v));
    b.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const i = VIEWS.indexOf(v);
      const next = VIEWS[(i + (e.key === "ArrowRight" ? 1 : VIEWS.length - 1)) % VIEWS.length]!;
      tabs.get(next)!.focus();
      set(next);
    });
  }
  paint();
  return {
    get current() {
      return current;
    },
    set,
  };
}
