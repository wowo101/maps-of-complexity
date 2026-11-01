# Data review 2026-09-28 – overview

Eight reports in this directory: cybernetics-systems, dynamics, complex-systems, computational,
mind, living-earth, social (research per category), prose (all 47 descriptions). Each carries
the evidence, old → new wording and ready JSON. Nothing in the repo is changed yet.

## A. Corrections to apply (high confidence, sourced)

Descriptions
- 1 Cybernetics: Cannon coined homeostasis (1926); Ashby's are the homeostat and requisite variety.
- 3 Information Theory: Shannon's entropy has the form of Boltzmann's and Gibbs's, it is not "Boltzmann's".
- 6 System Dynamics: Forrester's case was employment cycles at GE's Kentucky appliance plants
  (hand simulation, mid-1950s), not a supply chain; Dennis Meadows directed Limits to Growth.
- 7 Complexity Science: SFI founders were Cowan, Gell-Mann, Pines and Los Alamos colleagues;
  Philip Anderson spoke at the 1984 founding workshops (also his people note).
- 13 Second-order Cybernetics: "Cybernetics of Cybernetics" is von Foerster's title, not Mead's.
- 16 Bayesian Brain: Knill & Pouget named the "Bayesian coding hypothesis"; Körding & Wolpert
  (not Wolpert & Körding) combine prior and evidence; cue integration is Ernst & Banks 2002;
  "1990s" contradicts the 2004 items.
- 18 Predictive Processing: interoception is Seth 2012–13, not Being You (2021).
- 20 Dynamical Systems: the three-body memoir is 1890; 1881 is the qualitative theory.
- 24 Catastrophe Theory: seven elementary catastrophes for up to four control factors.
- 26 Cellular Automata: Wolfram 1983 (elementary rules) and 1984 (four classes) are two papers;
  Life's universality was sketched in Winning Ways (1982).
- 31 Evolutionary Game Theory: Axelrod's tournaments 1980, book 1984.
- 32 Resilience Thinking: Holling founded the Resilience Alliance; Rockström and Folke the SRC.
- 34 Connectionism: backprop made networks with hidden layers trainable (not "deep" in 1986);
  Boltzmann machines are Hinton & Sejnowski.
- 37 OR: Morse's Anti-Submarine Warfare Operations Research Group (1942), US Navy.
- 38 Systems Ecology: energy systems language by 1971; only emergy is 1990s.
- 40 Symbiogenesis: Margulis saw Khakhina and Kozo-Polyansky into English; Mereschkowski
  reached English through Martin & Kowallik (1999).
- 43 Planetary Boundaries: tipping elements are often modelled as bifurcations (noise- and
  rate-induced tipping exist).
- 45 ANT: John Law was not at the École des Mines.
- 48 General & Critical Complexity: Morin met cybernetics in Paris in 1968 (Groupe des Dix);
  at the Salk (1969–70) Wilden introduced him to Bateson and GST; von Neumann's automata and
  von Foerster's order from noise came via Atlan after his return. Also relationship 127's
  year_note, data-review §5 and CONTENT-DRAFT.
- 53 Dynamic Systems: Thelen, Kelso & Fogel 1987 is kicking and stepping, not reaching.

Notes and works
- Works 167 and 176: real author lists replace the literal "et al." (176 renders as
  "McFall-Ngai, Hadfield & al."); add a model test that rejects "et al." as an author.
- Work 15 (Bertalanffy 1945): unpublished, first printed Biologia Generalis 19:114 (1949).
- Work 18: Shannon's Macy talk (1950) was "The redundancy of English", not the 1948 paper.
- Work 87: Ostrom's Annapolis 1985 role confirmed; drop "not individually checked".
- Work 121 Swarm: beta Oct 1995, 1.0 in 1997; year stays 1996.
- Work 185 Being You: touches [] (it draws on active inference, did not shape it).
- People notes: Lenz venue Phys. Z. 21:613; Spencer Dynamic Thinking 2015; Manabe &
  Wetherald 1967 is 1-D radiative–convective (Manabe & Bryan 1969 first coupled); Van Dyne
  NREL 1967, IBP Grassland 1968; Kozo-Polyansky 2010 translated by Fet, Margulis co-editor;
  Levin et al. 1998 page 3:221; Werbos pp. 493–525.
- Content-draft claims now settled: Zeeman applications (confirmed), Morse (confirmed,
  narrowed), Game of Life (reworded), Complexity Economics central banks (confirmed), Gaia
  (confirmed), Amsterdam Declaration (confirmed at source), Diverse Intelligence (Levin's
  "pattern memory" / "target morphology" wording), Cynefin (reworded), Morin death 29 May 2026
  (confirmed), SFI founders (corrected), Bayesian brain (corrected), Symbiogenesis (corrected),
  Morin–Salk (corrected).

## B. Decisions

1. Works cap. The agents propose ~38 additions (134 → ~172). Recommended set (15, fills a
   rank-1/2 or peak gap, or is the field's decisive work):
   Ashby 1956 (1), Kálmán 1960 (2), Boulding 1956 (4), Feigenbaum 1978 (8), Haken 1977 (17),
   Ray 1991 (27), Nash 1950 (30), Maynard Smith 1982 (31), Hopfield 1982 and Rumelhart,
   Hinton & Williams 1986 (34), H. T. Odum 1957 (38), Levin 2022 TAME (39), Watson & Lovelock
   1983 Daisyworld (41), Latour 2005 (45), Tsing 2015 (46).
   Plus one swap: Sterman 2000 for World Dynamics (6).
   Optional: Meadows 1999 (5), Hitch & McKean 1960 or Morse & Kimball 1951 (37), Smale 1967
   (20), Wilson 1971 or Onsager 1944 (22), Beggs & Plenz 2003 (28), Gell-Mann 1994 (9), Arthur
   1999 or Farmer & Foley 2009 (33), Ostrom 2010 (52), Bonabeau 2002 or Grimm 2006 (11),
   von Neumann/Burks 1966 (26), Parr, Pezzulo & Friston 2022 (12), Ernst & Banks 2002 (16),
   Thelen et al. 2001 (53), Thompson 2007 (29), Scheffer et al. 2009 (32), Gilbert, Sapp &
   Tauber 2012 (40), Manabe & Stouffer 1988 (42), Vayda & McCay 1975 (44), Barad 2007 (47),
   Plsek & Greenhalgh 2001 (50), Byrne 1998 (49), Juarrero 1999 (48).
   Disciplines are at two by rule; Kálmán, Nash and Hopfield/RHW break it.
2. Key-idea links into a proponent's article (Luhmann, Arthur, Rappaport, Stengers, Kohn,
   Walby, Urry, Bennett, Schöner, Ackoff) or a book's (Being You#Summary). Proposed rule:
   accept only where the section discusses the idea by name; otherwise null with reason, or trim.
3. Key-idea trims and replacements per report (e.g. "Gaia 2.0" out, "Obligatory passage
   point" and "Blackboxing" in for ANT; "Diverse intelligence" out as a repeat of the name;
   CLAW for Gaia's feedback hierarchy; Polycrisis for 48, whose Wikipedia section is tagged
   as possibly AI-generated).
4. Start years: General Systems Theory 1945 (paper unpublished until 1949); Commons &
   Polycentric Governance 1985 vs 1961 (Ostrom, Tiebout & Warren).
5. Key ranks: Hartley to non-key (3); Luhmann rank 1 (14); Braidotti and Zimmerman at rank 2
   (47, 50); Dhar for Jensen (28).
6. Relationship 17's carrier: Nicolis & Prigogine 1987, year 1979 → 1987 (re-lays out the map).
7. Tsing and Prigogine & Stengers: descriptions 17 and 46 cite the debt, data-review §5
   dropped the edge as one endnote. Delete the clauses, or check Tsing 2015.
8. Prose: accept the added titles, first names and expansions; drop the three "on this chart".
9. Italics for titles inside descriptions (renderer change).
10. "Agent-Based Modeling" → "Modelling".
11. People: add Volker Grimm, Oyama, and co-authors of new works as non-key?

## C. For the author's library

- Winning Ways vol. 2 ch. 25: sketch or proof of Life's universality; pp. 817–850?
- Burks's introduction to von Neumann 1966: credits Ulam with the cellular setting?
- Rosenblatt 1958 references: cites McCulloch & Pitts, Hebb and Ashby (rel 71)?
- 1987 ALife workshop dates (21–25 September?).
- Tsing 2015: where Prigogine and Stengers are cited (items 7).
- Feigenbaum 1978/1979: does it cite Wilson (Wilson → Chaos touch)?
- Lyapunov 1907 French translation, Ann. Fac. Sci. Toulouse, pages.
- Kolmogorov 1965, Problemy Peredachi Informatsii, pages.
- Waldrop 1992 ch. 3–5: the 1986 SFI CAS workshop (month, organisers Cowan & Feldman, Holland's
  role; rel 6); ch. 1: Arthur reading Prigogine at IIASA 1979.
- Cowan 2010 memoir: May 1984 incorporation.
- Stacey 1995 references: which Gell-Mann 1994.
- Thompson, Mind in Life: page for developmental systems theory.
- Source for "Maturana at the BCL 1968–69" (rel 57).
- Vayda & McCay 1975 references: cite Holling 1973?
- Haraway, Staying with the Trouble ch. 3: cites Gilbert et al. 2012?
- Schwartz & Dayhoff 1978: which sequences.
- Brian Walker, Resilience Alliance dates (2000–2010).
- Fundamentals of Ecology (1953) title page: Howard Odum as co-author?
- Bertalanffy, GST (1968): why the 1945 paper went unpublished.
- Luhmann, Soziale Systeme bibliography: cites the 1974 BCL report (work 64 → 14)?
- Müller & Müller 2007: when the BCL closed (1974/75/76).
- Arnold & Wade 2015 (Procedia CS 44:669): Richmond coining "systems thinking" 1987.
- Reed & Harvey 1992 (J. Theory Soc. Behav. 22(4):353): affiliations (Reno?), content, and
  whether it cites Prigogine & Stengers (rel 134).
