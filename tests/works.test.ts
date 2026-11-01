import { describe, expect, it } from "vitest";
import { type Citable, citation, spreadMarks, surname, workLabel } from "../src/lib/works";

const work = (over: Partial<Citable>): Citable => ({ type: "book", title: "T", short: "", authors: [], year: 1950, ...over });

describe("spreadMarks", () => {
  const gaps = (xs: number[]) => xs.slice(1).map((x, i) => x - xs[i]!);
  it("pushes close marks apart and keeps their order", () => {
    const out = spreadMarks([150, 151, 152], 8, 0, 1000);
    expect(Math.min(...gaps(out))).toBeGreaterThanOrEqual(8);
    expect(out).toEqual([...out].sort((a, b) => a - b));
  });
  it("centres a pushed run on the marks it came from", () => {
    const out = spreadMarks([150, 150, 150], 8, 0, 1000);
    expect(out).toEqual([142, 150, 158]);
  });
  it("keeps marks that are already apart", () => {
    expect(spreadMarks([100, 200], 8, 0, 1000)).toEqual([100, 200]);
  });
  it("stays within the bounds", () => {
    const out = spreadMarks([110, 110, 110], 8, 106, 300);
    expect(out[0]).toBeGreaterThanOrEqual(106);
    expect(Math.min(...gaps(out))).toBeGreaterThanOrEqual(8);
  });
});

describe("surname", () => {
  it("keeps a name particle and drops a generational suffix", () => {
    expect(["Norbert Wiener", "John von Neumann", "Tim van Gelder", "William W. Behrens III", "Robert May", "Humberto Maturana"].map(surname)).toEqual(["Wiener", "von Neumann", "van Gelder", "Behrens", "May", "Maturana"]);
  });
});

describe("workLabel", () => {
  it("names one, two or more authors with the year", () => {
    expect(workLabel(work({ authors: ["Norbert Wiener"], year: 1948 }))).toBe("Wiener 1948");
    expect(workLabel(work({ authors: ["Humberto Maturana", "Francisco Varela"], year: 1980 }))).toBe("Maturana & Varela 1980");
    expect(workLabel(work({ authors: ["Arturo Rosenblueth", "Norbert Wiener", "Julian Bigelow"], year: 1943 }))).toBe("Rosenblueth et al. 1943");
  });
  it("keeps the host and name of an event and the name of software", () => {
    expect(workLabel(work({ type: "event", short: "SFI: CAS workshop", authors: ["John Holland"] }))).toBe("SFI: CAS workshop");
    expect(workLabel(work({ type: "software", short: "NetLogo", authors: ["Uri Wilensky"] }))).toBe("NetLogo");
  });
});

describe("citation", () => {
  it("gives authors and year, then a paper's title in quotation marks", () => {
    expect(citation(work({ type: "paper", title: "A Mathematical Theory of Communication", authors: ["Claude Shannon"], year: 1948 }))).toEqual({ lead: "Shannon (1948)", title: "“A Mathematical Theory of Communication”", italic: false });
  });
  it("sets a book's title in italics and lists up to three authors", () => {
    expect(citation(work({ type: "book", title: "Order out of Chaos", authors: ["Ilya Prigogine", "Isabelle Stengers"], year: 1984 }))).toEqual({ lead: "Prigogine & Stengers (1984)", title: "Order out of Chaos", italic: true });
    expect(citation(work({ authors: ["A B", "C D", "E F", "G H"], year: 1990 })).lead).toBe("B et al. (1990)");
    expect(citation(work({ authors: ["A B", "C D", "E F"], year: 1990 })).lead).toBe("B, D & F (1990)");
  });
  it("names an event by its label and span", () => {
    expect(citation(work({ type: "event", title: "Macy Conferences on Cybernetics", short: "Macy Foundation conferences", year: 1946, endYear: 1953 }))).toEqual({ lead: "Macy Foundation conferences (1946–1953)", title: "Macy Conferences on Cybernetics", italic: false });
  });
});
