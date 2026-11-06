# The counter-river: prototype and audit

`prototype.html` is the accepted prototype of the disciplines' counter-river on the river (Wolfgang,
2026-11-06); `docs/superpowers/specs/2026-11-06-discipline-counter-river-design.md` is the design it
fixes. The prototype draws over a copy of the built shape-and-shade river (Readable) and samples that
SVG in the browser; the build is to compute the same geometry from the stack (the design says how).

- `prototype.html` loads `/files/base.css`, `/files/vars.css` (the `:root` and theme blocks of the
  built `index.html`), `/files/shade.svg` (`dist/timeline/shade.svg`) and `/files/disc.json` from the
  directory it is served from, and exposes the last drawing as `window.__S` (`ents`, each with
  `upper`, `lower`, `lines`, `det`, `e` (the exact entry), `flow`, `Lc`, `width`).
- `disc.json`: the paradigms (name, kind, category index, start) and the influences from disciplines
  into programmes (`inflows`, with `note` from `year_note`), and those between programmes (`strands`).
- `audit.mjs <url>` selects every discipline and every programme a discipline fed (52) and checks each
  tube: no twist, no x going back, no jump over 6 units between neighbouring columns (3 units apart), no
  kink (second difference over 1.2), no squeeze below 60 % of its width before its funnel, no reversal
  of more than 4 units before its funnel, a tip landing within 6 units of its last column, an entry
  slope within 0.12 of the river's flow there; across tubes: no overlap over 0.5 between detached
  wedges, the band touching at the left edge, no two consecutive tubes parting (over 3) and touching
  again (under 0.5); and no console error. Each check failed on an earlier prototype before it was
  trusted. At acceptance it reported 5 residues in 52 selections, none in Statistical Mechanics or
  Dynamical Systems: a 6.3-unit step (Statistical Mechanics → Dynamical Disease, with that programme
  selected), one entry angle (Information Theory → Free Energy Principle, −0.34 against −0.10) and
  three places where two tubes into the same band touch again near their entries.
- `shot.mjs <url> <out.png> <selection id> <unused> [x,y,w,h]` screenshots a selection (`DARK=1` for
  the dark scheme, `DSF=3` for a close-up).
