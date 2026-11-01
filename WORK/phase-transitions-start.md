# Phase Transitions & Critical Phenomena: when does the programme start?

**Decided (Wolfgang, 2026-10-18): the programme starts in 1937, with Landau's 1937 theory of phase transitions added
to its canon.** Applied the same day: `src/data/paradigms.json`, the canon (part I `W3129339083`, with part II
`W2587800796` and the English translation of 1965 `W2336209363` as aliases), the four matches of 1935 judged, the
reason in `docs/data-review.md`. **The measured emergence is 1937 (range 1935–1948)** on the index of 2026-10-21,
which corrects the abstract drift by the programme's own coverage: G holds a tenth of its maximum from 1936 to 1957.
On the title-ratio correction before it, the emergence was 1950, as the sections below record (G in 1941 at 0.098 of
its maximum, Peierls 1936 being an ancestor outside the canon's years). Details: `WORK/small-multiples/precursors.md`,
“Phase Transitions' start, 1937”.

Working note, 2026-10-18; read-only research, nothing in the data changed when it was written.

## The answer

**The recorded evidence does not support 1935.** No founding work, event or recollection falls in
1935 itself; the year came from the measurement of 2026-10-14, when a 1933 critical-point experiment
was still judged core, and that verdict has since been reversed. The record holds two real
candidates and one weaker one:

- **1944, Onsager's exact solution of the two-dimensional Ising model**, is the founding paper the
  accounts converge on: Domb titles the chapter it opens “The Onsager Revolution”, Wilson's Nobel
  lecture names it as the solution that “explicity violated the mean field predictions”, and Niss
  documents the “flood of publications” that it and Kramers & Wannier set off. It is the
  programme's own early work in the sense the method page allows for a start before the measured
  rise.
- **The early to mid 1960s** are when historians and proponents date critical phenomena as a field
  with its own community and agenda: Niss finds the term emerging as an umbrella term in that
  decade, and Kadanoff calls the National Bureau of Standards conference of April 1965 “an
  inauguration of a new field”. The measurement agrees: G holds a tenth of its maximum without a
  break only from 1961.
- **1937** (Landau's theory, Mayer's condensation theory, the van der Waals centenary congress) is
  the best-evidenced late-1930s year, and Kadanoff dates the displacement of mean-field theory from
  it; but the work of that decade went on under the heading of cooperative phenomena and
  order–disorder, and Landau's theory is the mean-field framework the 1960s programme defined
  itself against.

**Recommendation: start 1944.** It is the founding paper by the map's definition, six years
before the measured emergence of 1950, and it needs no knife-edge. Ising 1925, Peierls 1936 and
Kramers & Wannier 1941 become the programme's ancestors. If Wolfgang would rather the bar start
with the community, as a strict reading of “research programme” asks, the year is 1965, and
Onsager, Landau and Yang–Lee become ancestors too. The measured emergence of 1950 is a transient:
the early-1950s burst around Onsager's announced magnetisation and Yang and Lee's papers of 1952,
followed by a dip below a tenth in 1955–60 that matches the recollections of the 1950s as the
low point (“the Ising disease”).

## 1. The project's own record

### What the data say now

- `src/data/paradigms.json`, id 22: start 1935, peak 1973–1985, end 2005, significance 8.5.
- `docs/data-review.md`, section 2 bullet “Phase Transitions & Critical Phenomena 1935–2005”: start
  1935, “with Peierls 1936, Kramers & Wannier 1941 and Onsager 1944 its first canon works; Ising 1925
  is the precursor”; the start is marked open for Wolfgang since the clean-up of 2026-10-17. The
  criterion paragraph above the table of 2026-10-14 names this start as one of two the measurement
  does not support (Operations Research's 1937, set by judgement, is the other).
- `docs/data-review.md`, table “Decisions of 2026-10-14”: start 1925 → 1935, peak 1966–1985 →
  1973–1985, ongoing → end 2005; measured “G holds a tenth from 1935”. `WORK/importance/composite/
  proposals.json` proposed 1935 with the caveat that “a founding text earlier than that may still
  justify the stated start; check the rationale”; `decisions.json` records the acceptance with no
  note.
- **Stale claim found:** `docs/data-review.md`, near the end of its sources section, still lists
  “Phase Transitions 1925” among the start years that are “the founding paper, book or institution
  named in the corresponding Wikipedia article”. It predates the move to 1935 (not fixed here: this
  task is read-only).

### Works, people, influences

- `works.json`: no work anchored on the programme before 1966. Ising 1925 (id 7) is anchored on
  Statistical Mechanics (21), its note calling it a “precursor of Phase Transitions & Critical
  Phenomena”. On the programme itself: Kadanoff 1966 (block spins) and Parisi 1979; touching it:
  Anderson 1972 and Hopfield 1982. **No event, meeting, school or institution is recorded for the
  programme at all**, though the 1965 conference is the one the historians name.
- `people.json`, key proponents in rank order: Landau (Landau 1937, order-parameter theory),
  Onsager (1944), Kadanoff (1966), Wilson (1971), Parisi (1979). Others: Lenz 1920, Ising 1925,
  Ehrenfest 1933 (classification by order, prompted by the helium lambda transition), Peierls 1936,
  Widom 1965, Fisher (Wilson & Fisher 1972), Sherrington & Kirkpatrick 1975, Edwards & Anderson
  1975, Thouless, Anderson & Palmer 1977, Sinai, Bak.
- `descriptions.json`: Ising 1925, Landau 1937 and Onsager 1944 “posed the problem”; Kadanoff and
  Wilson 1971 “solved it”.
- `relationships.json`: one incoming influence, 38 Statistical Mechanics → Phase Transitions,
  Evolution, strength 9, year 1925 (Ising), `layout_note` “precedes the bar”; `docs/data-review.md`
  justifies it as “Ising, Onsager, Landau: a direct continuation”. Outgoing: 42 to Self-Organised
  Criticality (1987), 43 to Network Science (1999), 44 to Complexity Science (1972).

### The canon and the measurement

- `WORK/importance/biblio/canon.json`, programme 22, 17 works: Ising 1925, Peierls 1936, Kramers &
  Wannier 1941, Onsager 1944, Yang 1952, Yang & Lee 1952, Broadbent & Hammersley 1957, Kadanoff
  1966, Stanley 1971, Wilson 1971, Wilson & Fisher 1972, Fisher 1974, Hohenberg & Halperin 1977,
  Parisi 1979, Stauffer 1979, Kesten 1982, Stauffer & Aharony 1985. Ising 1925 is in the canon
  though `works.json` files it under Statistical Mechanics; being older than
  the seed it is drawn as an ancestor and does not enter `canon_years`.
- **Landau 1937 is not in the canon**, although `people.json` ranks Landau first and the
  description names his 1937 theory among the three that posed the problem. Nor are Widom 1965,
  Fisher's 1967 review, the Domb–Green series or any 1960s scaling paper other than Kadanoff's.
  The canon's historical entries were drawn from Wikipedia articles (`source_url`), which explains
  the gap better than any judgement does.
- `WORK/importance/composite/index.json`, `derived.lifecycle`: seed 1935, emergence 1950, peak
  1973–1985, decline 2007. The river's ancestors (`src/data/importance.json`): Ising 1925 and Tapp,
  Steacie & Maass 1933.
- G relative to its maximum (1979), read from `index.json`: 0.063 in 1935, 0.107–0.117 in 1937–40,
  0.096 in 1941, a trough of 0.059 in 1946, 0.110–0.133 in 1950–54, a second trough of 0.080 in
  1958, then a rise without a break from 1961 (0.103), through 0.199 in 1966, 0.446 in 1970 and
  0.745 in 1973. The uptake-based `derived.emerge` is also 1961 (`composite/report.md`: “emerges
  1961 (start 1935)”).
- What makes the early humps: G is 0.7 core top-decile share (Gt) and 0.3 canon years (Gc),
  smoothed over ±4 years. A scratch decomposition (the formula from `composite.py`, run against
  `index.json`) shows the canon term is small, at most 0.022 of the maximum before 1960. Both early
  humps, 1937–40 and 1950–54, are the core term: matched top-decile works at the era's core share,
  since the 1930s decade lost its one judged top-decile verdict (Tapp, Steacie & Maass 1933, now a
  precursor) on 2026-10-17. **The 1935 of 2026-10-14 itself rested on that 1933 experiment judged
  core.**
- Counterfactual, same scratch script, with the start kept at 1935: one more canon work in 1937 (Landau) lifts 1941 to 0.103 and
  the measured emergence to 1937; one more in 1950 changes nothing. One canon entry decides between
  1937 and 1950, so the measurement cannot settle the question; the history has to.
- How pre-start matches were judged: `WORK/importance/biblio/README.md`, “Precursor-rich tails”:
  Kuenen and others on the critical phenomena of gases and mixtures, 1894–1917, 13 of 19 pre-1925
  works, are precursors; `WORK/small-multiples/precursors.md` judges Tapp, Steacie & Maass 1933 a
  precursor of the 1935 start (“experiment before Peierls 1936”), leaves the start open, and notes
  that 1935–44 has no early-tail sample of its own (it was sampled for the old 1925 seed). A later
  start would need the matches between 1935 and the new start judged.
- The method page (`src/pages/method.astro`, “The paradigms”): a research programme is “a
  community working on shared questions and methods”, with founding works, people who carry it on,
  and institutions, journals or meetings of its own; a paradigm starts “with its founding paper,
  book or institution”, and a programme “within a few years of its emergence, or earlier where its
  own early work came before the measured rise”, Operations Research from 1937 being the example.

## 2. The historical record

Every date below was checked at the source: bibliographic data through the Crossref records of the
DOIs, quotations in the texts named. Quotations are verbatim with their page; everything else is
paraphrase.

### Phase transitions as a topic, before the programme (1869–1933)

- Andrews's carbon-dioxide experiments of 1869 established a critical temperature above which liquid
  and gas merge (Domb 1996, publisher's description). Wilson's Nobel lecture opens its history with
  van der Waals's theory of the liquid–vapour critical point, “developed over a century ago
  following experiments of Andrews”, and Weiss's theory of the Curie point, and adds that “Even
  before 1900, experiments indicated discrepancies with mean field theory” (Wilson 1982, p. 112).
- The matched works of 1894–1917 that the project judged precursors (Kuenen and others) belong to
  this tradition. So does Tapp, Steacie & Maass 1933: an experiment on the coexistence curve in the
  van der Waals line, not work on the statistical-mechanical problem.
- Lenz 1920 proposed the model and Ising 1925 (Z. Phys. 31:253–258, February 1925) solved it in one
  dimension. Brush's history describes the model as “discussed by Ernst Ising in 1925 but suggested
  earlier (1920) by Wilhelm Lenz” (Brush 1967, abstract). Niss divides 1920–1950 into three phases:
  proposed as a realistic ferromagnet; from 1925 to 1936, after Heisenberg's quantum theory of
  ferromagnetism, dismissed as a model of ferromagnetism and studied as an approximation to
  Heisenberg's; then, after 1936, taken up as a model of “so-called cooperative phenomena”
  (Niss 2005, AHES 59:270). Ising had wrongly concluded that the model shows no transition in any
  dimension. **Nothing in the record makes 1925 a programme's start**: the model was set aside
  within the decade.

### The statistical-mechanical problem, 1934–1944

- Bragg & Williams 1934 (Proc. R. Soc. A 145:699) and Bethe 1935 (Proc. R. Soc. A 150:552) gave the
  order–disorder theory of alloys; Niss records that Bethe noted the analogy with Weiss's theory of
  ferromagnetism, and that the mathematically equivalent model was studied for alloys and gas
  adsorption (Niss 2005, AHES 59:270 and the section on alloys). Bethe 1935 is the one work of 1935
  that bears on the question, and it belongs to alloy theory.
- Peierls 1936 (Proc. Camb. Phil. Soc. 32:477–481, October 1936) proved that the model orders in two
  dimensions; Niss notes the name “Ising model” is usually ascribed to this paper, though Heisenberg
  used it eight years earlier (dissertation, p. 53).
- **1937 holds three events.** Landau's “On the theory of phase transitions” (Zh. Eksp. Teor. Fiz.
  7:19–32; Phys. Z. Sowjetunion 11:26 and 545, 1937; English in his *Collected Papers*, 1965, pp.
  193–215, as cited by Kadanoff 2009) gave the general order-parameter theory. Mayer's “The
  Statistical Mechanics of Condensing Systems. I” (J. Chem. Phys. 5:67–73, January 1937) gave the
  cluster theory of condensation, which Niss shows was received with great enthusiasm and dominated
  the liquid–gas area into the 1950s (dissertation, ch. 9). And the van der Waals centenary congress
  in Amsterdam, 23–26 November 1937 (announced in Nature 140:542, 1937), at which, in Folk's
  account, “Phase transitions was a highly discussed topic”, and Kramers, chairing a session on
  them, put to the audience's vote whether a finite system's partition function could produce a
  sharp transition, with no majority either way (Folk 2022, p. 40; Kadanoff 2009, p. 5, quoting
  E. G. D. Cohen on Uhlenbeck's recollection). Niss credits Kramers in 1937 with the answer, the
  thermodynamic limit (dissertation, p. 16).
- Kadanoff gives 1937 a chapter of its own, “The Year 1937: A Revolution Begins”, and writes that
  the displacement of mean-field theory near the critical point “we might say began in 1937 and
  culminated in Kenneth Wilson's enunciation of a replacement theory in 1971” (Kadanoff 2010, p. 30).
  But he describes the Landau theory itself “as the pinnacle of mean field theory descriptions”
  (p. 17), and Wilson places van der Waals's and Weiss's theories as
  “special cases of Landau's mean field theory” (Wilson 1982, p. 112): the framework the later
  programme overturned.
- Kramers & Wannier 1941 (Phys. Rev. 60:252–262, August 1941) located the two-dimensional critical
  point exactly by duality. Niss: “Kramers and Wannier's work marks the beginning of the modern era
  of the study of the Lenz-Ising model, even though the excitement following Onsager's solution of
  the two-dimensional model in zero external field caused the number of publications on it to
  increase dramatically” (Niss 2005, AHES 59:304).
- **Onsager 1944** (“Crystal Statistics. I. A Two-Dimensional Model with an Order-Disorder
  Transition”, Phys. Rev. 65:117–149, February 1944). Niss: “With Lars Onsager's solution of the
  Lenz-Ising model in 1944 it became crystal clear that equilibrium statistical mechanics is in fact
  able to accommodate phase transitions and the misgiving vanished” (dissertation, p. 16); “The work
  of Kramers and Wannier and Onsager precipated [sic] a flood of publications on the Lenz-Ising model
  whose focus was on the general properties of transition points in a wide range of physical
  systems rather than on the particular features of a given system” (dissertation, p. 33, the
  summary of the AHES paper). Wilson: “In 1944, Onsager published his famous solution to the two
  dimensional Ising model, which explicity [sic] violated the mean field predictions” (Wilson 1982,
  p. 112). Domb's history of the field titles the chapter that follows classical theory “The Onsager
  Revolution” (Domb 1996, table of contents).
- Niss's verdict on the whole period: around 1944 the model was used mainly “as a proof by example
  that the formalism of statistical mechanics is able to exhibit a phase transition” and as a test
  of approximations, but “was perceived to be too far removed from real systems to be able to say
  anything about their behaviour. In short, the Lenz-Ising model was a toy model” (dissertation,
  p. 87).

### Around 1950: a burst, then the trough

- Onsager announced the spontaneous magnetisation at a conference at Cornell in August 1948 and
  again at the Florence conference on statistical mechanics in 1949, which Folk calls “the first
  STATPHYS” after the war (Folk 2022, pp. 58 and 60). Yang published the proof, “The Spontaneous
  Magnetization of a Two-Dimensional Ising Model” (Phys. Rev. 85:808–816, March 1952); Yang and Lee
  published “Statistical Theory of Equations of State and Phase Transitions” I and II (Phys. Rev.
  87:404–409 and 410–419, August 1952), the second introducing the lattice gas.
- Domb took his PhD on lattice models of cooperative phenomena in 1949 and held the chair of
  theoretical physics at King's College London from 1954, where his group's series expansions
  became crucial in the 1960s (Niss, dissertation, pp. 100–102, from Domb 1990).
- **The recollections make the 1950s the low point, not the start.** Domb, of Oxford in 1949–52:
  “Elliott Montroll came to visit me at Oxford, he being one of the few people in the world
  interested in the Ising model at that time” (Domb 1990, p. 15, quoted in Niss, dissertation,
  p. 93); in 2002 to S. S. Schweber, “The Ising model was not very popular at the time [...]: It was
  the Heisenberg model that was considered interesting. The Onsager solution was thought to be a
  mathematical curiosity” (quoted in Niss, pp. 93–94). Yang in 1995: “Young physicists today may
  find it surprising, even unbelievable, that in the 1950's the Ising model and similar problems
  were not deemed important by most physicists. They were considered arcane exercises, narrowly
  interesting, mathematically seducing, but of little real consequence. There was the phrase [...]
  of ‘contracting the Ising disease’” (Yang 1995, p. 3, quoted in Niss, p. 94). Niss: “the interest
  in the model waned in the last half of the 1950s” (dissertation, p. 100).
- Wilson's lecture credits the 1950s with one strand that leads on: “In the 1950's, Domb, Sykes,
  Fisher and others studied simple models of critical phenomena in three dimensions with the help
  of high temperature series expansions”, obtaining exponents “in disagreement with mean field
  theory but in reasonable agreement with experiment” (Wilson 1982, p. 112).

### The 1960s: critical phenomena as a field

- Niss: “By the end of the 1960s the Lenz-Ising model in its various guises had become one of the
  most important models for understanding so-called critical phenomena. In this decade, the term
  critical phenomena emerged as an umbrella term for the transition points of a range of physically
  disparate phenomena” (dissertation, p. 87), the four “core areas” being the liquid–gas critical
  point, the Curie and Néel points and the order–disorder transition in alloys. He documents that
  “the intensive interest in the Lenz-Ising model was initiated in the 1960s” (p. 4), and that “it
  was gradually realised in the first half of the 1960s, that time was ripe for a general
  understanding of critical phenomena” (p. 148). The turn came mainly from experiments, Voronel's
  group's specific-heat singularities in argon and oxygen above all (p. v, the summary).
- **The conference of April 1965.** “Conference on Phenomena in the Neighborhood of Critical Points”,
  National Bureau of Standards, Washington, 5–8 April 1965, about 200 participants, sponsored by NBS,
  NSF and ONR; proceedings *Critical Phenomena*, ed. M. S. Green and J. V. Sengers, NBS Miscellaneous
  Publication 273 (1966), doi:10.6028/NBS.MP.273 (NIST and library catalogue records). Niss calls it
  “A seminal conference” and quotes Green's introduction on an ad hoc committee that judged “that
  April 1965 was an appropriate moment for a conference on critical phenomena” (Green 1966, p. xi,
  quoted in Niss, dissertation, p. 148; the proceedings themselves were not opened here, an 18 MB
  scan). Kadanoff: “The point of this conference was that behavior near the critical point formed a
  separate body of science that might be studied on its own merits, independent of the rest of the
  phase diagram. In the years just before the conference, enough work had been done so that the
  conference could serve as an inauguration of a new field” (Kadanoff 2010, p. 35).
- Kadanoff on the timing: critical behaviour is confined to a small region of the phase diagram
  and dominated by fluctuations, “These two facts provide a partial explanation of why it took until
  the 1960s before it became a major scientific concern. Nonetheless, most of the ideas used in the
  eventual theoretical synthesis were generated before the Second World War” (Kadanoff 2009, p. 24).
- Fisher in 1967, at the time: theories able to predict critical-point behaviour “have, however,
  developed mainly in the past decade or two and have been a focal point of activity in the last few
  years” (Fisher 1967, Rep. Prog. Phys. 30:615–730, pp. 617–618, quoted in Niss, p. 149).
- Wilson, of the same decade: “Throughout the sixties a major experimental effort pinned down
  critical exponents and more generally provided a solid experimental basis for theoretical studies
  going beyond mean field theory”, with “M. Green, Fisher, Widom, and Kadanoff providing major
  coordination efforts” (Wilson 1982, p. 112).
- The theory followed: Widom's scaling form of the equation of state (J. Chem. Phys. 43:3898–3905,
  December 1965, and its companion papers); Patashinskii & Pokrovskii 1964 (as cited by Kadanoff and
  Wilson); Kadanoff's block spins (Physics 2:263–272, June 1966), which Wilson names as the
  formulation of the scaling hypothesis “in 1966” (Wilson 1982, p. 113); the reviews of 1967
  (Fisher, Rep. Prog. Phys. 30:615; Kadanoff et al., Rev. Mod. Phys. 39:395; Brush's history,
  Rev. Mod. Phys. 39:883); Wilson's renormalisation group (Phys. Rev. B 4:3174–3183, November 1971)
  and Wilson & Fisher's ε expansion (Phys. Rev. Lett. 28:240–243, January 1972); Stanley's textbook
  (Oxford, 1971); the Domb–Green review series *Phase Transitions and Critical Phenomena* from 1972
  (Academic Press, twenty volumes to 2001). Niss names the systematic use of simple models in the
  second half of the decade “Fisher's programme” (dissertation, p. vi).
- Niss ties this to a wider change in condensed matter physics in the late 1950s and early 1960s,
  from recollections by Fisher, Seitz and Anderson; Seitz in 1981: “the whole business of
  cooperative phenomena took off” (Seitz 1981, p. 93, quoted in Niss, p. 195).

### Reading the record against the candidate years

| candidate | strongest evidence for | strongest evidence against |
|---|---|---|
| 1925 | Ising 1925 names the model the field later built on | dismissed within the decade (Niss); no community; the project already files it as a precursor |
| 1935 | Bethe 1935 on superlattices; the measurement of 2026-10-14 | no founding work of the programme in that year; the measured tenth rested on the 1933 experiment, since judged a precursor |
| 1937 | Landau's theory, Mayer's condensation theory and the van der Waals congress in one year; Kadanoff's “The Year 1937: A Revolution Begins” | the work went on as cooperative phenomena and order–disorder; Landau's is the mean-field theory the programme replaced; no community or meeting of its own |
| 1944 | Onsager: the founding paper in Domb, Wilson and Niss; the first exact non-mean-field result, the anomaly the programme set out to explain; the “flood of publications” | the model stayed a “toy model” and the field had no community until the 1960s |
| ~1950 | measured emergence; Florence 1949, Yang 1952, Yang & Lee 1952, Domb's group | the 1950s are recalled as the trough (“the Ising disease”); G falls below a tenth again in 1955–60 |
| 1960s | the term, the community, the experiments and the 1965 conference; Kadanoff's “inauguration of a new field”; G holds from 1961 without a break | would make Onsager, Landau and Yang–Lee ancestors, against the project's own description that they “posed the problem” |

## 3. Recommendation

**Start 1944.** By the method page a paradigm starts with its founding paper, and for a programme
earlier than its measured emergence “where its own early work came before the measured rise”.
Onsager 1944 is the paper Domb, Wilson and Niss treat as the turning point (Kadanoff, who dates the
turn from 1937, is the exception): the exact solution that made it “crystal clear” (Niss) that
statistical mechanics accommodates a transition, and the first exact result to violate mean-field
theory, the anomaly the 1960s programme was built to explain. It lies six years before the measured
emergence, the same kind of exception as Operations Research's 1937 but with a single named
founding work, and it no longer depends on whether G reaches 0.1 in 1941. Ising 1925, Peierls 1936
and Kramers & Wannier 1941 would be drawn as ancestors.

**The alternative is 1965**, if the start should mark the programme as a community rather than its
founding work: the NBS conference is the event both a historian (Niss) and a proponent (Kadanoff)
name as the field's inauguration, and G holds a tenth without a break from 1961. It is the stricter
reading of “research programme”, but it pushes every work the project's description names as having
“posed the problem” outside the bar.

**Not 1935, and 1937 only with a change to the canon.** 1935 has no founding work and its
measurement has been withdrawn. 1937 is well evidenced as a year in the theory of phase transitions,
but not as the start of this programme; if it is wanted, Landau 1937 should first enter the canon on
its own merits (its absence is a real gap), knowing that this one entry moves the measured
emergence to 1937 only while Peierls 1936 stays in the canon's years (a start at 1937 makes it an ancestor; the top of this note).

**What the measured 1950 reflects:** matched top-decile work of the late 1940s and early 1950s at the
era's core share (the canon adds at most 2 % of the maximum before 1960), the burst around Onsager's
announced magnetisation (1948–49), Yang (1952), Yang & Lee (1952) and the lattice gas. It is a
transient: G falls below a tenth again in 1955–60, as the recollections of the 1950s lead one to
expect, and the rise that lasts begins in 1961, with the field the historians date to the 1960s.

**What a change would touch** (not done): `paradigms.json` start; the data-review bullet, its
criterion paragraph and the stale “Phase Transitions 1925” in its sources section; the method page,
if it names the exceptions; a judgement of the matched works between 1935 and the new start
(`precursors.md`); the composite, `pnpm river-index` and `pnpm river-solve`; the affiliations and
influence 38 whose years then precede the bar; and an event for the 1965 conference in `works.json`,
which the record lacks whichever year is chosen.

## Sources

Opened for this note (all accessed 2026-10-18):

- Niss, M. (2005). *Phenomena, Models and Understanding: The Lenz-Ising Model and Critical Phenomena
  1920–1971*. PhD dissertation, IMFUFA, Roskilde University; IMFUFA text 444.
  https://thiele.ruc.dk/imfufatekster/pdf/444.pdf – full text; Part I reprints Niss (2005) below,
  with the journal's pages shown.
- Niss, M. (2005). “History of the Lenz-Ising Model 1920–1950: From Ferromagnetic to Cooperative
  Phenomena”. Archive for History of Exact Sciences 59:267–318. doi:10.1007/s00407-004-0088-3.
  Its sequels, 63:243–287 (2009, 1950–1965, doi:10.1007/s00407-008-0039-5) and 65:625–658 (2011,
  1965–1971, doi:10.1007/s00407-011-0086-1), were verified as records only; their content is
  quoted here from the dissertation.
- Kadanoff, L. P. (2009). “More is the Same; Phase Transitions and Mean Field Theories”.
  arXiv:0906.0653v2. https://arxiv.org/abs/0906.0653
- Kadanoff, L. P. (2010). “Theories of Matter: Infinities and Renormalization”. arXiv:1002.2985v1.
  https://arxiv.org/abs/1002.2985
- Wilson, K. G. (1982). “The Renormalization Group and Critical Phenomena”, Nobel lecture (1982),
  section III, “Some History Prior to 1971”.
  https://www.nobelprize.org/uploads/2018/06/wilson-lecture-2.pdf
- Folk, R. (2022). “The Survival of Ernst Ising and the Struggle to Solve His Model”.
  arXiv:2203.13849. https://arxiv.org/abs/2203.13849
- Brush, S. G. (1967). “History of the Lenz-Ising Model”. Rev. Mod. Phys. 39:883–893, abstract.
  https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.39.883
- Domb, C. (1996). *The Critical Point: A Historical Introduction to the Modern Theory of Critical
  Phenomena*. Taylor & Francis; publisher's description and table of contents only.
  https://www.routledge.com/products/9780429180156
- Green, M. S. and Sengers, J. V. (eds.) (1966). *Critical Phenomena: Proceedings of a Conference
  held in Washington, D.C., April 1965*. NBS Miscellaneous Publication 273. Record and dates from
  NIST; the text is quoted through Niss.
  https://nvlpubs.nist.gov/nistpubs/Legacy/MP/nbsmiscellaneouspub273.pdf
- Nature 140:542 (1937), “Centenary of Van der Waals”, record only. doi:10.1038/140542c0
- Wikipedia, “Landau theory” and “Phase Transitions and Critical Phenomena”, as pointers to Landau
  1937 and the Domb–Green series.
- Crossref records (https://api.crossref.org/works/DOI) for the dates, volumes and pages of: Ising
  1925 (10.1007/BF02980577), Bragg & Williams 1934 (10.1098/rspa.1934.0132), Bethe 1935
  (10.1098/rspa.1935.0122), Peierls 1936 (10.1017/S0305004100019174), Mayer 1937
  (10.1063/1.1749933), Kramers & Wannier 1941 (10.1103/PhysRev.60.252), Onsager 1944
  (10.1103/PhysRev.65.117), Yang 1952 (10.1103/PhysRev.85.808), Yang & Lee 1952
  (10.1103/PhysRev.87.404, .410), Widom 1965 (10.1063/1.1696618), Kadanoff 1966
  (10.1103/PhysicsPhysiqueFizika.2.263), Fisher 1967 (10.1088/0034-4885/30/2/306), Kadanoff et al.
  1967 (10.1103/RevModPhys.39.395), Wilson 1971 (10.1103/PhysRevB.4.3174), Wilson & Fisher 1972
  (10.1103/PhysRevLett.28.240).

Cited second-hand, through Niss or Kadanoff, and not opened: Domb (1990) and his 2002 interview with
Schweber; Yang (1995); Seitz (1981); Fisher (1967) for the quotation; Green (1966), p. xi; Landau
(1937) itself; Patashinskii & Pokrovskii (1964).

Project files: `src/data/{paradigms,works,people,relationships,descriptions}.json`,
`docs/data-review.md`, `src/pages/method.astro`, `WORK/importance/biblio/canon.json`,
`WORK/importance/biblio/README.md`, `WORK/importance/composite/{index.json,proposals.json,
decisions.json,README.md,report.md,composite.py}`, `WORK/small-multiples/precursors.md`.
