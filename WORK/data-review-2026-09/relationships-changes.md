# relationships.json – year_note changes, 2026-09-28

All 119 `year_note`s were rewritten in the worktree (`complexity-paradigms-review`,
`src/data/relationships.json`). No other field changed: `year`, ids, strengths and types are identical to
the file before, and the file round-trips through `jsonio`. The model and view tests pass. The
one failing test is the layout snapshot in `tests/layout/engine.test.ts`: the layout never reads
`year_note`, so the failure comes from the new start years for General Systems Theory (4) and Commons (52).

## What every note got

- Each cited work now carries its title the first time the note mentions it: `*Book*` for books,
  edited volumes, lecture series and reports; “Paper” for papers, chapters, talks, memos and
  the Dempster thesis. Papers also carry venue and volume:page where Crossref confirmed them.
- Titles come from Crossref (anonymous `query.bibliographic`, DOI records and reference lists),
  Open Library, or the source text itself. The titles already in `works.json` were cross-checked there.
- ASCII apostrophes became ’ in all notes, matching `descriptions.json`.

## Notes changed beyond titles and markup

- **127 (Morin): corrected.** The note now uses social.md's wording, plus the Wilden clause from
  the same report: “cybernetics as an introduction to complexity through the Groupe des Dix in Paris (1968); Bateson and
  general systems theory through Anthony Wilden at the Salk Institute (1969–70); von Neumann’s
  automata and von Foerster’s order from noise through Henri Atlan after his return”. The
  matching row in `docs/data-review.md` §5 still has the old text. That file is not mine to edit.
- **137, 138 (Urry 2005): the work is now identified.** Both notes now cite “The Complexities of the Global”,
  Theory Cult. Soc. 22(5):235, and not “The Complexity Turn” (22(5):1).
  - The Complexity Turn's Crossref reference list (65 entries) has no Latour.
  - The Global paper cites Latour 1999, “On Recalling ANT”, and quotes it on circulating entities.
  - The Global paper also has the passage the note describes: “Luhmann 1991, 1995, for a related if more
    sophisticated analysis of systems as complexity-reducing”, set against complex relationality.
    I read this in the full text, not only in the reference list.
  - 132 and 136 are The Complexity Turn: it cites Cilliers 1998, Holland 1998 and Kauffman 1993.
- **141:** Stacey 1995's Crossref reference list shows that the Gell-Mann 1994 it cites is
  *The Quark and the Jaguar*. This settles the OVERVIEW §C library item. Stacey lists
  Kauffman's *Origins of Order* as 1992; the note keeps 1993.
- **108:** the paper that builds on “limits to growth (Meadows et al. 1972, 2004)” is the
  Ecol. Soc. long form (I read the PDF). The Nature short form cites neither edition. The note now
  names the Ecol. Soc. paper and both Meadows titles.
- **128:** “Morin 2005/2007 on non-trivial machines” is “Restricted complexity, general
  complexity”, section 13, “On non-trivial machines” (arXiv cs/0610049). The von Foerster
  Royaumont talk is “Notes pour une épistémologie des objets vivants”, published in *L’Unité de l’homme*
  (Seuil 1974).
- **33:** the note now gives the talk's title, “The Redundancy of English”. It comes from the
  dynamics report (Pias (ed.) 2003, p. 248).
- **11:** Mead's keynote is given as published under the title “Cybernetics of Cybernetics”. This
  follows the correction for description 13: von Foerster's title, not Mead's.
- **Descriptors dropped where the added title now says the same:**
  - 3: “on open systems”
  - 7: “artificial adaptive agents”
  - 43: “percolation and scaling on the small-world model”
  - 54: “the Swarm toolkit”
  - 104: “stochastic climate models”
  - 107: “detect climate bifurcations by degenerate fingerprinting”
  - 116: “on the new ecologies”
  - 134: “on dissipative social systems”
- **Rewording only:**
  - 82: “Phil Trans B” became “Phil. Trans. R. Soc. B”.
  - 143: the editors “open” Emergence 3(1) with their introduction, whose Crossref record is
    the special editors' introduction.

## References I could not verify (left as author–year, or flagged)

- **35 Lur’e & Postnikov 1944 (Prikl. Mat. Mekh. 8):** no title added. Secondary sources
  translate it as “On the theory of stability of control(led) systems”, pp. 246–248. I did not
  see the original.
- **84 Dantzig, “Linear Programming, history chapter”:** left unchanged. It could be *Linear Programming and
  Extensions* (1963, ch. 2) or Dantzig 2002, “Linear Programming”, Oper. Res. 50(1):42–47. Both
  recount the October 1947 meeting with von Neumann.
- **110 “May 1971–72”:** no titles added. Holling 1973 cites three May papers (refs 23–25), and the
  reference list in the IIASA scan (RP-73-3) is illegible. Candidates:
  - May 1971, “Stability in multispecies community models”, Math. Biosci. 12:59
  - May 1972, “Limit cycles in predator-prey communities”, Science 177:900
  - May 1972, “Will a large complex system be stable?”, Nature 238:413

  **Minorsky 1962** is given as *Nonlinear Oscillations*. This is inferred: it is his 1962 book, and
  Holling's text cites “Minorsky 26” for Kolmogorov's theorem. I did not see the reference entry.
- **89 Walters 1971:** the chapter title “Systems ecology: the systems approach and mathematical
  models in ecology” (Odum, *Fundamentals of Ecology*, 3rd edn 1971, pp. 276–292) comes from
  secondary listings. Holling's own reference list is illegible in the scan.
- **100 Denbigh:** *The Thermodynamics of the Steady State* (Methuen 1951) is his only book of that
  title. I did not see Lovelock & Margulis's reference entry.
- **34 Forrester's 1956 memo:** pages are Syst. Dyn. Rev. 19:329–345 per Crossref. Other listings
  give 331–345.
- **116:** the note names no author–year for Ingold's critique of Rappaport. Only the book
  got markup; I did not identify the essay.
- **57:** “Maturana at the BCL 1968–69” is still unsourced. It is already on the library list.

## Report corrections not applied (medium/low)

- **17:** Nicolis & Prigogine 1987 as its carrier (complex-systems, medium). Decided against:
  only the Waldrop title was added.
- **6:** the organisers and month of the 1986 SFI workshop are unconfirmed (complex-systems, low; Waldrop
  library check).
- **134:** whether Reed & Harvey 1992 already build on Prigogine & Stengers, which would move the year
  to 1992 (social, open; library check).
- **71:** the unverified “cites McCulloch & Pitts, Hebb and Ashby” is in `docs/data-review.md`, not in the
  note. Nothing to apply.
- Every other report called its relationship notes confirmed: 3, 29, 33, 36, 51, 77, 94, 102
  and 151.

## Start years (item 4)

No relationship year falls before its source's or target's start, with General Systems Theory at 1949 and Commons
at 1961. Relationships touching them:
- 1 (1967), 3 (1969) and 87 (1964) from 4
- 149 (1990) and 150 (2006) into 52
- 151 (1996) from 52

Every note saying “equals target start” or “target start used” still matches `paradigms.json`.
