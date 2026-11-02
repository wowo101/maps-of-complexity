# Phase Transitions & Critical Phenomena: is its size real?

**Answer (2026-11-02): mostly real, and not because its query catches statistical mechanics.** Its band is the
largest on the river because it was by far the largest literature among the programmes from about 1965 to 1995 and
stays large after that. Two things qualify the reading, and neither is a measurement error:

- **Granularity.** As the dataset defines it, the programme is a physics subfield, critical phenomena and phase
  transitions with spin glasses. The project's own institutions record calls it “a physics subfield”
  (`WORK/importance/institutions/part-1.md`). It is measured, like every programme, as a share of its home fields,
  here 64–83 % Physics and Astronomy. At its height it matches 1.4 % of that field's output. No other programme comes near
  that share: the next largest peaks at 0.8 %.
- **The late tail is mostly uptake elsewhere.** From 2000, about a third of its matched works are core
  critical-phenomena work (9 of 25 judged here). The rest is the vocabulary carried into mathematics, cosmology,
  machine learning and materials, plus particle physics' renormalisation group, which the precision correction
  already removes. The method counts applications as uptake for every programme. Even so, under a uniform
  core-only rule its lead *grows*, because the other large programmes are more application-heavy than it is.

**On the river nothing defensible makes it small.** The S-curve (`src/lib/river/heights.ts`) maps every index above
about three times the median programme's maximum to 80–100 % of full height. Phase Transitions stays above that from
about 1968 to 2024, 24 years of it after its recorded end of 2000. Halving its peak uptake would still draw the
band at 92 % of full height. Under every alternative tried here it remains the largest or second-largest band by area
(6.3–8.1 % of all band area, against 7.9 % now). A linear height scale would make it *larger* (9.5 %).

**Scope decided (Wolfgang, 2026-11-02): the programme stays the whole subfield, with no split** (section 5).

This is a research note. Nothing in `src/`, the data or the committed indices was changed. Every alternative ran as
a full composite in memory (`harness.py`).

## 1. How the programme is measured

- **Query** (`biblio/queries.json`, id 22, v3, final): “critical phenomena”, “critical exponent(s)”,
  “renormalization/renormalisation group”, “Ising model”, “universality class” or “spin glass”, in title and
  abstract. Density-matrix, numerical and similarity RG are excluded, as are the RNG k-ε turbulence models. **“Phase
  transition” is not a term**, and neither is anything generic to statistical mechanics (entropy, ensembles, kinetic
  theory, Boltzmann). Precision as judged on 25 works per era is 0.958 to 1979, 0.75 for 1980–99 and 0.76 from
  2000.
- **Home fields** (`composite/fields.json`): Physics and Astronomy 0.83, 0.79 and 0.64 of its matches by era.
  Materials Science, Mathematics and Engineering make up most of the rest.
- **Canon** (`biblio/canon.json`): 18 works, the joint largest (median 13). They are Ising 1925 through Stauffer &
  Aharony 1985, with four percolation works.
- **Uptake I** (`operationalisation.md`): a weighted mean of P (matched works × precision × abstract-drift factor,
  plus 9 × the top-decile matches, per million works of the home fields; weight 0.35), C (canon citers per
  million of *all* works, divided by mean reference length; 0.30) and B (Ngram frequency of “critical phenomena”,
  “renormalization group” and “critical exponents”; 0.15). Each is on its pinned common scale, raised by events and
  institutions by at most half, and smoothed. **Generativity G** is core top-decile work as a share of the home
  fields (0.7) plus the canon's own years (0.3). G sets the shade and the dates but not the band's height.

**Where the size comes from** (`decompose.py`, 1980, the year of its maximum):

| | P | C | B | events boost | I |
|---|---|---|---|---|---|
| Phase Transitions | 18.50 | 6.69 | 6.59 | 0.39 | 15.75 |
| Cybernetics | 1.77 | 3.54 | 14.03 | | 7.33 (max 14.29 in 1967) |
| Chaos Theory | 2.32 | 3.19 | 0.42 | | 3.62 (max 13.04 in 1993) |

P carries about two thirds of its weighted mean in 1980, C a fifth and B an eighth. P is large because the query
matches many works. In 1980 it matched 909 works, against 116 for Cybernetics and 75 for Catastrophe Theory, the next
largest. With precision 0.75 and drift factor 1.19 that is **13 077 per million works of its home fields**. Its
maximum is 14 075 (1986), against Chaos Theory's 8 396 (1995), Network Science's 4 583 and Agent-Based Modelling's
3 980 (`index.json`, U).

In absolute counts it is not outsized today. In 2020 it matched 3 102 works, against Agent-Based Modelling's 2 968,
Chaos Theory's 2 228 and Network Science's 2 171. Its home fields are smaller, though: 301 000 works against 763 000,
532 000 and 489 000. So its late U, 7 129 per million, is 1.7–2.1 times theirs.

## 2. The artefact hypotheses, tested

### (a) Do its terms catch a wider field?

**The samples** (`samples.py`, the 75 precision and 150 top-decile works judged for v3, with subfields from the
cached OpenAlex responses):

- **Precision sample.** 36 of 75 works are in Condensed Matter Physics (all judged relevant) and 10 in Nuclear and
  High Energy Physics (8 off-topic). 2 are in Statistical and Nonlinear Physics, and the rest are scattered over
  16 subfields.
- **Top-decile sample.** 53 of 150 are in Condensed Matter Physics (37 core) and 22 in Nuclear and High Energy
  Physics (17 off-topic). 21 are in Atomic, Molecular and Optics (13 core), and 7 in Statistical and Nonlinear
  Physics.

The one large leak is particle physics' renormalisation group: running couplings, supersymmetry and QCD
renormalisation. It is the bulk of the off-topic verdicts, and the precision correction already removes it from P.
Nothing in the samples is generic statistical mechanics. **Statistical Mechanics is a discipline in the dataset (id
21, unmeasured)**: “the chart's source of entropy, mean-field methods and criticality” (`docs/data-review.md`,
section 2). Its general literature does not enter this query.

**Core against routine use** (`judgements.txt`, re-judged here into core, uptake elsewhere, routine use in
physics, materials science or chemistry, and off-topic):

| era | core | uptake elsewhere | routine use | off-topic | unclear | core share |
|---|---|---|---|---|---|---|
| to 1979 | 20 | 2 | 1 | 1 | 1 | 0.83 |
| 1980–99 | 13 | 2 | 3 | 6 | 1 | 0.54 |
| 2000– | 9 | 8 | 2 | 6 | 0 | 0.36 |

Routine use of the vocabulary inside physics is small: 6 of 75, such as a ruthenate called spin-glass-like, an
Ising chain as a test bed and a measured binary-fluid phase equilibrium. After 2000 most non-core matches carry the
ideas elsewhere: large-deviation bounds, matrix models, gravitational collapse, quantum gravity, Ising machines,
space plasma and the philosophy of explanation. The top-decile sample agrees in direction (`biblio/noise.json`). Its
core share among on-topic works is 19/21 to 1979, 7/16 for 1980–99 and 34/70 from 2000.

**Samples of 25 are noisy.** For 1980–99 the two samples give 0.54 and 0.44 core of all, and 0.72 and 0.44 core
of on-topic.

**A uniform core-only rule shrinks the others more.** On-topic top-decile works that are core, from 2000:

| programme | core share |
|---|---|
| Phase Transitions | 0.49 |
| Network Science | 0.50 |
| Chaos Theory | 0.37 |
| Cybernetics | 0.21 |
| Cellular Automata | 0.20 |
| Agent-Based Modelling | 0.15 |

### (b) Do physics' volume and citation habits inflate it?

- **Volume.** P is a share of the home fields, so physics' size is divided out. The comparison it does not
  neutralise is granularity: a subfield-sized programme takes a large share of its field (section 1). Dividing P by
  all works instead removes the field normalisation (`all_works` below). That lowers its late tail most: I in 2020
  falls from 4.57 to 2.74 on live scales. The peak barely moves (15.36 to 14.61), and it ranks second to Cybernetics
  (14.97). The method was built to avoid this reading, in which physics outweighed sociology about 900 to 1. It also
  moves the dates of 38 programmes.
- **Citation density.**
  - The top-decile bar is the 90th percentile of the work's own subfield and year, over articles with a
    reference list (`top-decile/README.md`), so physics' citation habits do not raise N_top. Its flagged top-decile
    share (0.22 in 1980, 0.14 in 2020) is ordinary.
  - C counts citing works per million of all works, not per field. Its canon's distinct citers, 44 935 in all,
    rank 11th of 51, below Network Science (104 129), Chaos Theory (82 131) and Actor-Network Theory (62 217). Around 1980 its C (6.69) leads
    because most other canons had few citers yet: Chaos Theory's C was 3.19 and Cybernetics' 3.54.
- **Abstract coverage.** Matches outside titles need an abstract. Physics' coverage is close to the other fields'
  (0.39 in 1980 against the social sciences' 0.32; 0.67 against 0.61 in 2020, `drift/coverage.json`). Its own
  title matches carry an abstract at 0.67 in 2000–20, mid-range among the programmes (0.42–0.80). Scaling every
  programme to one common coverage (`coverage`) moves its maximum from 15.36 to 15.18.

### (c) Is its canon or core share generous?

- **Canon.** Its canon of 18 works is the joint largest. The four percolation works, foremost Stauffer & Aharony's
  textbook (20 % on its own), hold 29.5 % of its per-work citer counts (`biblio/c_by_work.json`). Percolation is a
  phase transition with critical exponents and belongs to the subject. Its citers reach into porous media, composites
  and networks. Without them (`pt_no_percolation`) I's maximum is 15.37.
- **Core share.** The core share sets G, not the band's height. Its G is far the largest (raw 20.6 in 1980, against
  9.0 for Chaos Theory), so its own shade, relative to its own peak, and its dates rest on many judged core works.
  Its core share on the bar (`t_core_bar`) is high to 1979: 0.44, 4th of 22 programmes judged there, median 0.19. Later
  it is mid-table: 0.165 (31st of 42), 0.153 and 0.184 (24th of 50, 16th of 51). The early value is what its judged
  core works give (19 of 25), so it lifts G in the 1970s honestly, and it does not reach the band's height.

### (d) What else the code suggests

- **B has no precision correction.** “renormalization group” also counts quantum field theory's books. Without the
  phrase (`pt_ngram`) the maximum is 14.84.
- **P's top-decile term uses the all-works precision.** For 1980–99 that is 0.75, while 0.64 of the judged
  top-decile works are on-topic. In that era the top term is about half of P, so P is about 7 % high there. The same
  holds for every programme, in whichever direction its samples fall.
- **The events and institutions boost** (0.39 in 1980, from two journal series and four meetings, the 1965 NBS
  conference counted as constitutive) is of the
  same order as the other large programmes' (0.5 for Cybernetics and Chaos Theory).

## 3. Alternatives and what each would change

All alternatives run through `variants.py`, with the river's heights from `river.py`, which mirrors `heights.ts`
(“area” is the sum of heights over the years drawn, a proxy for what the eye reads).

| variant | its I max (rank) | the largest other | its height 1980 / 2000 / 2020 (units of 10) | its band area, rank |
|---|---|---|---|---|
| now | 15.75 (1) | Cybernetics 14.29 | 10.0 / 9.4 / 8.3 | 7.9 %, 1 |
| core work only (`pt_core`) | 13.68 (2) | Cybernetics 14.29 | 9.9 / 9.0 / 7.1 | 7.5 %, 1 |
| no routine use (`pt_noroutine`) | 14.67 (1) | Cybernetics 14.29 | 10.0 / 9.3 / 8.2 | 7.8 %, 1 |
| canon without percolation | 15.37 (1) | Cybernetics 14.29 | 10.0 / 9.3 / 8.3 | 7.9 %, 1 |
| books without “renormalization group” | 14.84 (1) | Cybernetics 14.29 | 10.0 / 9.4 / 8.3 | 7.9 %, 1 |
| the three together (`pt_strict`) | 12.66 (3) | Cybernetics 14.29, Chaos Theory 13.04 | 9.8 / 8.6 / 6.8 | 7.3 %, 1 |
| every programme core-only, live scales (`all_core`) | 18.11 (1) | Cybernetics 14.10 | 9.9 / 9.0 / 7.8 | 8.1 %, 1 |
| P per million of all works, live (`all_works`) | 14.61 (2) | Cybernetics 14.97 | 10.0 / 9.2 / 7.1 | 6.3 %, 2 |
| one common abstract coverage, live (`coverage`) | 15.18 (1) | Cybernetics 14.36 | 10.0 / 9.4 / 8.3 | 7.9 %, 1 |

The live variants compare with the method on live scales, where its maximum is 15.36 and its area 7.9 %.

- **Its own band.** At most the late tail thins: 2020 height 6.8 instead of 8.3 under the strictest reading. The
  peak stays at full height in every variant.
- **The other bands.** Heights are relative to the largest maximum and centred on the median one. A Phase
  Transitions-only change that leaves it on top changes nothing else. One that drops it below Cybernetics rescales
  every band by about 1 % (Cybernetics' 14.29 becomes the top). The uniform variants move every programme by its own
  inputs.
- **Dates.** The precision, canon-uptake and Ngram variants leave G, T and the end rule untouched. The start (1937),
  measured peak (1973–86) and end (2000, D 2002) do not move, and the river's pin would break only on I. In core and halo,
  the core share T/U rises with core-only uptake: 0.081 → 0.104 in 1980, 0.034 → 0.058 in 2000, drawing a core of
  42 % instead of 32 % of the band in 1980. `all_works` changes the denominators G reads too. Its emergence moves to
  1961, its peak to 1972–85 and D to 1999, and 38 programmes' dates move. `coverage` moves 8 programmes' dates, not
  its own.
- **Significance rank.** It would fall from 1 to 2 or 3 only under `pt_core`, `pt_strict` and `all_works`.

**The S-curve is not the artefact either** (`curve.py`). Its band takes 7.9 % of all band area under the river's
S-curve. It would take 9.1 % with heights by the square root of I and 9.5 % with heights linear in I, because the
S-curve compresses the top and lifts the small programmes. What the S-curve does is keep a programme at its uptake
plateau near full height. At 4.5–4.7 in 2020–24, Phase Transitions' I is still above every other programme's
maximum but the top three, so its band is drawn at 82–83 % of full height 24 years after its recorded end. Those
years are 31 % of its area. That is the design (uptake drawn past the generative end; `WORK/river/`), and it applies
to every programme.

## 4. What the history says

The measurement shows critical phenomena as the largest literature among the programmes from the late 1960s to the
1990s. The sources agree that it was a large, fast-growing field then.

- The Royal Swedish Academy's press release for Wilson's 1982 prize says the failure of Landau's theory near the
  critical point “led to extensive and detailed studies of a large number of systems”. It calls universality, that
  “many systems, different and completely unrelated, can show identical behaviour near the critical point”, “a
  physical result of great generality”. It notes that Wilson's ideas “have also found application within particle
  physics”, the sense the precision samples judge off-topic
  (https://www.nobelprize.org/prizes/physics/1982/press-release/).
- Wegner's memoir of Kadanoff dates the growth: “In 1967 the interest in critical phenomena had strongly grown.” He
  names the reviews of that year by Fisher, Heller, and Kadanoff and coworkers (F. J. Wegner, *J. Stat. Phys.*,
  2016, arXiv:1609.02719, https://ar5iv.labs.arxiv.org/html/1609.02719).
- The 2021 press release says Parisi's spin-glass discoveries describe “many different and apparently entirely
  random materials and phenomena, not only in physics but also in other, very different areas, such as mathematics,
  biology, neuroscience and machine learning” (https://www.nobelprize.org/prizes/physics/2021/press-release/). This
  is the spread the post-2000 samples show.
- The project's earlier record, `WORK/phase-transitions-start.md`, holds sources checked at the time. Niss finds
  critical phenomena emerging as an umbrella term in the 1960s, and Kadanoff called the NBS conference of April 1965
  the inauguration of a new field.

## 5. Scope, and the full subfield mix

**Decided: Phase Transitions & Critical Phenomena stays the whole subfield, with no split (Wolfgang, 2026-11-02).**
The query, canon and data are unchanged.

**The full subfield mix agrees with the samples and leaves the verdict as it is.** One approved, anonymous OpenAlex
request (2026-11-02, 10 credits) grouped the v3 query's matches by subfield. Every request detail is recorded beside
this file: the URL in `openalex-subfields.url`; the status, byte count and time in `openalex-subfields.status`; the
response headers in `openalex-subfields.headers`; the body in `openalex-subfields.json`. The User-Agent was the
site's URL; it sent no key, no mailto and no personal information. The response's notice invites requesting a key by
email, which was not done.

The request matches 111 060 works, against 110 976 in `biblio/series.json`, so it reproduces the pipeline's query.
`subfields.py` compares the shares with the judged samples (all years pooled; the samples are stratified by era):

| subfield | all matches | precision sample (75) | top-decile sample (150) |
|---|---|---|---|
| Condensed Matter Physics | 42.1 % | 48 % | 35 % |
| Nuclear and High Energy Physics | 12.2 % | 13 % | 15 % |
| Atomic and Molecular Physics, and Optics | 9.2 % | 5 % | 14 % |
| Electronic, Optical and Magnetic Materials | 5.3 % | 3 % | 2 % |
| Materials Chemistry | 4.2 % | 1 % | 3 % |
| Mathematical Physics | 3.9 % | 4 % | 5 % |
| Statistical and Nonlinear Physics | 3.8 % | 3 % | 5 % |
| Applied Mathematics | 2.5 % | 0 % | 4 % |
| Artificial Intelligence | 2.5 % | 1 % | 1 % |
| other 181 subfields | 14.3 % | 22 % | 16 % |

**Particle-physics share.** Nuclear and High Energy Physics, where the samples' off-topic renormalisation-group work
sits (8 of 10 and 17 of 22 judged off-topic), is 12.2 % of all matches, as in the samples. At the samples' off-topic
rate that is about 10 % of all matches, already inside the precision correction.

**Materials share.** Electronic, Optical and Magnetic Materials and Materials Chemistry together are 9.5 % of all
matches. The precision sample holds 4 %, and in the samples these works are mostly applications or routine use (6 of
9 judged). Routine use may therefore be up to twice the sample's 6 of 75. Even then, removing it would lower
Phase Transitions' maximum by about 13 % rather than 7 %, to about 13.6, second to Cybernetics' 14.29 (section 3). On the river it
stays the largest band.

**Statistical mechanics.** Generic statistical mechanics would show in Statistical and Nonlinear Physics, which is
3.8 %. The query does not catch the discipline.

## Files

| file | what it does |
|---|---|
| `harness.py` | runs `composite.py` in memory with inputs patched or its source edited, capturing every write |
| `check_harness.py` | must pass: the baseline and a no-op edit reproduce `index.json`; a patched input and an edited source must not |
| `peaks.py`, `decompose.py` | each programme's maximum and its inputs by year |
| `subfields.py`, `openalex-subfields.*` | the full subfield mix from the one approved request, against the samples |
| `samples.py` | the judged samples with their subfields; reads the predecessor repository's OpenAlex cache, read only |
| `judgements.txt` | the five-way re-judging of the precision sample |
| `variants.py`, `variants.json` | the alternatives and their results |
| `river.py`, `curve.py` | the band heights and areas, and the S-curve against other mappings |

Run anything here under `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0`. A composite run takes about
27 s.
