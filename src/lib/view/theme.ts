// The colour scheme: a stored choice of light or dark, or auto, which follows the
// system. The page's head script sets html[data-theme] before first paint; this keeps
// it current and tells the page when it changes. Storage may be blocked; then the
// choice is auto and nothing is remembered.

import type { ThemeName } from "../palette";

type ThemeChoice = "auto" | "light" | "dark";
export type { ThemeName };

const KEY = "theme";
const CHOICES: ThemeChoice[] = ["auto", "light", "dark"];
const system = matchMedia("(prefers-color-scheme: dark)");

const stored = (): string | null => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};
const store = (choice: ThemeChoice): void => {
  try {
    if (choice === "auto") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, choice);
  } catch {
    // Blocked storage: the choice lasts for the page
  }
};

const readChoice = (): ThemeChoice => {
  const v = stored();
  return v === "light" || v === "dark" ? v : "auto";
};
export const resolve = (choice: ThemeChoice): ThemeName => (choice === "auto" ? (system.matches ? "dark" : "light") : choice);
export const currentTheme = (): ThemeName => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

// A radiogroup of three buttons: the checked one is the only tab stop, and Left and
// Right move between them
export function wireTheme(group: HTMLElement, onChange: (theme: ThemeName) => void): void {
  const buttons = new Map(CHOICES.map((c) => [c, group.querySelector<HTMLButtonElement>(`[data-theme-choice="${c}"]`)!]));
  let choice = readChoice();
  const paint = () => {
    for (const [c, b] of buttons) {
      b.setAttribute("aria-checked", String(c === choice));
      b.tabIndex = c === choice ? 0 : -1;
    }
  };
  const apply = () => {
    const theme = resolve(choice);
    if (document.documentElement.dataset.theme !== theme) {
      document.documentElement.dataset.theme = theme;
      onChange(theme);
    }
  };
  const set = (next: ThemeChoice) => {
    choice = next;
    store(next);
    paint();
    apply();
  };
  for (const [c, b] of buttons) {
    b.addEventListener("click", () => set(c));
    b.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const i = CHOICES.indexOf(c);
      const next = CHOICES[(i + (e.key === "ArrowRight" ? 1 : CHOICES.length - 1)) % CHOICES.length];
      buttons.get(next)!.focus();
      set(next);
    });
  }
  system.addEventListener("change", () => {
    if (choice === "auto") apply();
  });
  paint();
  apply();
}
