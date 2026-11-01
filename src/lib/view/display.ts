// The Show flyout: a button that opens a panel of show/hide switches. The panel
// closes on the button, on a press outside it, when focus leaves the flyout, and on
// Escape, which returns focus to the button unless it sits elsewhere on the page. The
// Influences switch is the parent of one switch per relationship type.

export function wireFlyout(root: HTMLElement): void {
  const button = root.querySelector<HTMLButtonElement>("button[aria-controls]")!;
  const panel = document.getElementById(button.getAttribute("aria-controls")!)!;
  const isOpen = () => button.getAttribute("aria-expanded") === "true";
  const open = (on: boolean, refocus = false) => {
    panel.hidden = !on;
    button.setAttribute("aria-expanded", String(on));
    if (refocus) button.focus();
  };
  button.addEventListener("click", () => open(!isOpen()));
  // Captured before the page's own Escape, which clears the selection: while the flyout
  // is open, Escape closes it and nothing else
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key !== "Escape" || !isOpen()) return;
      e.stopPropagation();
      const focus = document.activeElement;
      open(false, root.contains(focus) || focus === document.body);
    },
    true,
  );
  document.addEventListener("pointerdown", (e) => {
    if (isOpen() && !root.contains(e.target as Node)) open(false);
  });
  // A click inside moves focus to nothing (no related target) and keeps it open
  root.addEventListener("focusout", (e) => {
    const next = e.relatedTarget as Node | null;
    if (next && !root.contains(next)) open(false);
  });
}

// A screen this narrow (the page's narrowest breakpoint): the river opens at full size and the
// Lifecycles view wraps its panels
export const NARROW = "(max-width: 600px)";

// A choice kept in local storage: the stored value when it is one of `values`, else the fallback, the first by default
export function storedChoice<T extends string>(key: string, values: readonly T[], fallback: T = values[0]!): T {
  try {
    const v = localStorage.getItem(key);
    if (v !== null && (values as readonly string[]).includes(v)) return v as T;
  } catch {
    // blocked storage: the default
  }
  return fallback;
}
export function storeChoice(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // blocked storage: the choice lasts for this page
  }
}

// Radios named `name` set from the choice stored under `key`, which each change stores; the
// choice is reported to `onChange` now and whenever it changes
export function wireStoredRadios<T extends string>(name: string, key: string, values: readonly T[], onChange: (value: T) => void): void {
  const radios = [...document.querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${name}"]`)];
  const chosen = storedChoice(key, values);
  for (const r of radios) {
    r.checked = r.value === chosen;
    r.addEventListener("change", () => {
      if (!r.checked) return;
      storeChoice(key, r.value);
      onChange(r.value as T);
    });
  }
  onChange(chosen);
}

// A checkbox reported to `onChange` now and whenever it changes
export function wireToggle(id: string, onChange: (checked: boolean) => void): void {
  const box = document.getElementById(id) as HTMLInputElement;
  const set = () => onChange(box.checked);
  box.addEventListener("change", set);
  set();
}

// The parent is checked when every type is, mixed when some are; toggling it turns every
// type on, or off when all were on. `onChange` gets the shown types now and on each change.
export function wireInfluenceSwitches(parent: HTMLInputElement, types: HTMLInputElement[], onChange: (shown: Set<string>) => void): void {
  const report = () => {
    const on = types.filter((b) => b.checked);
    parent.checked = on.length === types.length;
    parent.indeterminate = on.length > 0 && on.length < types.length;
    onChange(new Set(on.map((b) => b.dataset.type!)));
  };
  parent.addEventListener("change", () => {
    // A mixed parent reads as unchecked and a click checks it: show everything
    for (const b of types) b.checked = parent.checked;
    report();
  });
  for (const b of types) b.addEventListener("change", report);
  report();
}
