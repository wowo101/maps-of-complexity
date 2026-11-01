// How an influence reads in the panel.

// How a relationship's link reads between its two paradigms
export const linkPhrase = (type: string): string => (type === "Critique" ? " was critiqued by " : " fed into ");

// How a relationship type reads in the panel
export const typeLabel = (type: string): string => (type === "Critique" ? "Critique: defined against its source" : `${type} influence`);
