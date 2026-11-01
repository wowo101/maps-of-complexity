import { describe, expect, it } from "vitest";
import { emphasisRuns, plainText, wikiUrl } from "../../src/lib/view/details";
import { linkPhrase, typeLabel } from "../../src/lib/view/words";

describe("typeLabel", () => {
  it("reads a critique as one", () => {
    expect(typeLabel("Critique")).toBe("Critique: defined against its source");
  });
  it("reads the other types as influences", () => {
    expect(typeLabel("Foundation")).toBe("Foundation influence");
  });
});

describe("linkPhrase", () => {
  it("says a critique was critiqued", () => {
    expect(linkPhrase("Critique")).toBe(" was critiqued by ");
  });
  it("says the other types fed into their target", () => {
    expect(linkPhrase("Synthesis")).toBe(" fed into ");
  });
});

describe("emphasisRuns", () => {
  it("sets a title marked with asterisks in italics", () => {
    expect(emphasisRuns("Wiener's *Cybernetics* (1948) named it")).toEqual([
      { text: "Wiener's ", em: false },
      { text: "Cybernetics", em: true },
      { text: " (1948) named it", em: false },
    ]);
  });
  it("keeps a lone asterisk as text and sets adjacent marks apart", () => {
    expect(emphasisRuns("a * b")).toEqual([{ text: "a * b", em: false }]);
    expect(emphasisRuns("*A**B*")).toEqual([{ text: "A", em: true }, { text: "B", em: true }]);
  });
  it("drops the marks for a plain tooltip", () => {
    expect(plainText("MIT Press; *Industrial Dynamics* (1961)")).toBe("MIT Press; Industrial Dynamics (1961)");
  });
  it("leaves text without marks as one plain run", () => {
    expect(emphasisRuns("No titles here.")).toEqual([{ text: "No titles here.", em: false }]);
  });
});

describe("wikiUrl", () => {
  it("links a title with spaces as underscores", () => {
    expect(wikiUrl("Norbert Wiener")).toBe("https://en.wikipedia.org/wiki/Norbert_Wiener");
  });
  it("encodes characters that would break the path and keeps a section anchor", () => {
    expect(wikiUrl("Actor–network theory#Translation")).toBe("https://en.wikipedia.org/wiki/Actor%E2%80%93network_theory#Translation");
    expect(wikiUrl("John Law (sociologist)")).toBe("https://en.wikipedia.org/wiki/John_Law_(sociologist)");
  });
});

import { worksOf } from "../../src/lib/view/details";
import type { ViewData, ViewWork } from "../../src/lib/view/types";

const work = (over: Partial<ViewWork>): ViewWork => ({ id: 1, type: "book", title: "T", short: "T", authors: [], year: 1950, anchorId: 1, touches: [], note: "n", ...over });

describe("worksOf", () => {
  const data = { works: [work({ id: 1, year: 1960 }), work({ id: 2, year: 1948 }), work({ id: 3, anchorId: 2, touches: [1], year: 1955 }), work({ id: 4, anchorId: 2 })] } as ViewData;
  it("lists a paradigm's anchored works by year, then the works that touch it", () => {
    const { anchored, touching } = worksOf(data, 1);
    expect(anchored.map((w) => w.id)).toEqual([2, 1]);
    expect(touching.map((w) => w.id)).toEqual([3]);
  });
});
