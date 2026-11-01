# Languages, the canon counted once, and the end rule on the eras' shares (re-measurement round, 2026-10-22)

**Status: merged and written to the records (2026-10-22): no re-pin (the tripwire holds); Complex Adaptive Systems
and Complex Thought ongoing, Social Systems Theory ended in 2010 and Systems Ecology's peak from 1967, by the rules
(Wolfgang, 2026-10-22; System Dynamics' end is the bar check's, `../bar-check/README.md`); the notes of Systems Thinking, Autopoiesis & Enactivism and Complexity Economics and Social Systems
Theory's `peak_note` dropped; re-indexed and re-solved.** Wolfgang's four decisions of 2026-10-22 are in the pipeline: (1) a non-English judged
top-decile work is read against the bar of its own language; (2) a canon work that is also a flagged top-decile match
counts in the canon only; (3) a language audit of all 50 programmes, with query terms and canon works added by one rule
where a non-English school is of real size; (4) the end rule, and `dates.py`, read each era's judged core share and
redraw it from its Jeffreys posterior.

**Result** (`composite.py` on the pin of 2026-10-22, then `ends.py` and `dates.py` read-only):

- **The tripwire holds**: the live constants depart from `scale.json` by P +0.6 %, C +0.2 %, Gt −1.8 %, Gc +0.6 %,
  Gt/Gc −2.4 %; B, E and N not at all (`composite.py --check` exits 0).
- **Schools of real size** (a tenth of a programme's literature in one reading): German for Social Systems Theory and
  for Second-order Cybernetics, and Portuguese, Spanish and French for Complex Thought, whose query has carried them
  since v3. Russian for Cybernetics, French for Actor-Network Theory and Assemblage, Spanish and Portuguese for
  Autopoiesis & Enactivism and for Social Systems Theory fall below. Social Systems Theory (query v3) and Second-order
  Cybernetics (v3) gained their German terms, judged in precision and top-decile samples of their own; Social Systems
  Theory gained three canon works its history names (Teubner 1993, Stichweh 2000, Baecker 2005).
- **Rule years that move without a note:** System Dynamics ongoing → 2019 (thin, ended in 59 % of the redraws, D
  2013, range 2002–2019); Complex Adaptive Systems 2010 → ongoing (ongoing, 0.87); Complex Thought & Critical
  Complexity 2011 → ongoing (ongoing, 0.96); Systems Ecology's peak start 1966 → 1967 (range 1967–1972). No start
  moves.
- **Notes that become unneeded:** the `end_note`s of Systems Thinking, Autopoiesis & Enactivism and Complexity
  Economics (the rule reads all three ongoing) and Social Systems Theory's `peak_note` (the rule now keeps 1984–1998;
  measured peak 1987–2001). Of the other six `end_note`s, Social Systems Theory's goes too (its end follows the rule, 2010); five stay with new figures (table below).
- **T/U** rises for Social Systems Theory (0.024 → 0.043 median over its drawn years) and Complex Thought
  (0.003 → 0.005), and falls where canon works were much of the judged core (Second-order Cybernetics 0.130 → 0.026,
  Autopoiesis & Enactivism 0.023 → 0.008, Gaia 0.043 → 0.017, Cynefin 0.029 → 0.012). **Uptake** moves only for the
  three programmes whose queries or language shares changed (I max ×1.06 Social Systems Theory, ×1.10 Second-order
  Cybernetics, ×1.07 Complex Thought); one rank changes (Social Systems Theory 27 → 26, Ecological Economics 26 → 27).
- **Credits:** 2 393 keyed OpenAlex credits through `../biblio/scripts/net.py` (ledger lines from 22 717 of
  `../biblio/cache/ledger.jsonl`): the audit 550, the canon records 520, the language bars 449, the probes 180, the
  added strata 400 (samples, counts, overlaps, the refinement check), the judged works' citations and languages 104
  (refetched once the added works shifted the batches), field mixes, drift, early tails and series 160, the subfields'
  bars 6, the canon's C and recall 24. No request carried personal information (the OpenAlex key is read by `net.py`
  alone; the fifteen Wikipedia articles read for terms and histories were fetched with a generic User-Agent, into
  `work/wiki/`, kept out of the record). The author's library was read where it held a source.

## Decision 1: the language bar (`../biblio/scripts/top_bar.py`, `lang_title.py`)

**The rule.** A judged top-decile work read in a language other than English is top-decile when its citations reach
the 90th percentile of the articles with a reference list in its own language, subfield and year. Where that class has
fewer than 400 articles (the pipeline's `THIN`), step 1 takes its language's field bar times the subfield's ratio to its
field (the all-language `k1` the main bar's step 1 uses); where the language's field is thin too, step 2 takes the work's
all-language bar times the language's measured ratio to it: the median, over the measured years where both have 400
articles, of the language's subfield bar over the all-language subfield bar, else the language's median in the field,
else over the language, else over all languages. Bars are read in the measured years around the work's year and
interpolated in log, as for the main bar. Every other work keeps its bar.

**Which language a work is in** (`lang_title.py`). OpenAlex's `language` misfires: 13 Physical Review papers are
labelled Latvian, English monographs German. A work is read in OpenAlex's language only where its title agrees: a
non-Latin script the language uses, or more of the language's function words than English ones (a word both use counts
for neither, an English possessive counts as English), or a tie with a letter the language uses and English does not;
where the title ties, the abstract's function words decide, and where nothing decides, OpenAlex's label stands. Of the
5 082 judged works, OpenAlex labels 177 non-English (3 have no label); 131 are read in their label's language (de 63,
es 25, pt 19, fr 13, and 11 in nine other languages), 46 as English (lv 13, de 15, es 5, fr 5, and 8 others). Checked
by reading all 177 titles, three are misread, all towards English (the all-language bar they had): a German review
of Nicolis and Prigogine (1978) whose title is mostly the book's, a Spanish nursing paper with an English title
(“The organizations transcomplejas…”, 2008), and a Japanese review of an English book whose title is mostly Latin
script. One read as German is German with an English phrase (“There's a new Marshall in town – Niklas Luhmanns
Medien…”, 2008).

With this round's added samples (below), 5 164 judged works: 218 are read in a language other than English (German 140,
Spanish 25, Portuguese 19, French 13, 11 others); the 77 German works the added terms brought pass at 0.12 on the
all-language bar and 0.47 on their own.

**What it fetched.** The judged works' languages (100 ids a request; 51 requests at first, answered by the cache of
2026-10-22, and 52 again once the added works shifted the batches) and the full citation distribution
(`group_by=cited_by_count`) of every language-subfield and language-field class a non-English work reads, in the
measured years around its year and in 2010 and 2020 for the ratios: 454 distributions, 449 credits.

**Validation.** Every language subfield-year measured with 400 articles or more (85, all from 2000 on: German sociology
only from 2010; no language class before 2000 reaches 400), estimated as if thin, work-weighted (`top_bar.json`,
`language.validation`):

| estimate | bias | median error | 90th percentile error | subfield-years |
|---|---|---|---|---|
| the all-language bar (what the works had) | 3.70× | 270 % | 610 % | 85 |
| step 1: the language's field bar × the subfield's ratio | 0.92 | 17 % | 49 % | 67 |
| step 2: the all-language bar × the language's ratio (that subfield-year left out of it) | 1.14 | 32 % | 93 % | 85 |

On the 41 works whose own language bar is measured in both their years, the mean pass weight is 0.352 measured, 0.486
by step 1 (each work's weight moves by 0.135 on average) and 0.387 by step 2 (0.081). Step 1 errs less on the bars and
leans low (so it passes more); step 2 errs more on the bars but less on these works' passes. **The holdout cannot reach
the early years:** German sociology's articles with references reach 400 only from 2010, so every German work before
about 2008 reads step 2, a ratio measured in 2010–2024 carried back two to four decades. This is the weakest part of
the rule; its direction is unknown (the ratio may have been smaller when German sociology was a larger share of its
field, or larger when fewer German articles carried references).

**The ratios** (language bar over all-language bar, 30 language-subfields measured): German 0.17–0.49 (Sociology and
Political Science 0.29, Political Science and International Relations 0.38, Education 0.49, Clinical Psychology
0.17); Spanish 0.17–0.58 (sociology 0.17); Portuguese 0.09–0.43 (sociology 0.19); French 0.25–0.68 (sociology 0.25). The research estimate for German sociology and law was 0.12–0.25 (`../sst/README.md`);
measured on 400 articles or more it is 0.29.

**What it moves on the samples judged before this round** (the language bar alone; the works read in a language, mean
pass weight before → after): German 63 works 0.06 → 0.18, Spanish 25 works 0 → 0.37, Portuguese 19 works 0.05 → 0.58,
French 13 works 0.23 → 0.39; the 11 in other languages pass at 0 either way but one Russian record. Era shares that
move by 0.005 or more:

| programme | era | `t_core_bar` | `top_pass` |
|---|---|---|---|
| Social Systems Theory | 1980–1999 | 0.043 → 0.128 | 0.18 → 0.26 |
| | 2000–2011 | 0.062 → 0.104 | 0.22 → 0.28 |
| | 2012–2024 | | 0.16 → 0.20 |
| Complex Thought & Critical Complexity | 2000–2011 | 0.04 → 0.06 | 0.16 → 0.40 |
| | 2012–2024 | 0.04 → 0.14 | 0.12 → 0.55 |
| Second-order Cybernetics | 2012–2024 | 0.104 → 0.130 | 0.20 → 0.23 |
| Autopoiesis & Enactivism | 1980–1999, 2012–2024 | | 0.38 → 0.39, 0.32 → 0.36 |
| Gaia Theory | 2012–2024 | | 0.35 → 0.39 |
| Ecological Anthropology | 2000–2011 | | 0.28 → 0.32 |

## Decision 2: a canon work counts once, in the canon (`../biblio/scripts/canon_top.py`)

**The rule.** A canon work enters G through the canon years (Gc, from its own year), and where its record is also one of
the programme's matches that OpenAlex flags top-decile, a second time through T (Gt). `canon_top.py` lists those records,
one request a programme (its final query and filter, the top-decile flag, and the canon's ids, primary records and
edition aliases): `canon_top.json`. A record counts in the canon only where the canon years count it (canon year at or
after the start; an older canon work is an ancestor, kept out of G, so it stays in T) and it is not already excluded by
id. The composite takes these records out of the top-decile count that T, the end rule and the dates read; P's
top-decile term keeps them (uptake is not double-counted: a work's own citations are C's, its presence P's). `noise.py`
and `early.py` flag them `canon`, and `top_bar.py` leaves them out of the core shares T reads (`t_core_bar`,
`core_share_bar`) but not out of the pass share P reads (`top_pass`).

**What it touches:** **324 canon records in all 50 programmes** are flagged top-decile matches of their own programme's
query (322 on the queries and canons before this round; Social Systems Theory's v3 adds *Soziale Systeme* and *Die
Weltgesellschaft*); 12 more are listed but stay (ancestors, or excluded by id); 114 of them were in the judged samples,
where they were nearly always core and passing. The count falls by 1 to 16 works a programme
(Catastrophe Theory 16, Self-Organised Criticality 15, Autopoiesis & Enactivism 14, Phase Transitions 13); in the eras
and decades the samples judged, the core share falls where the canon was much of the judged core (Second-order
Cybernetics' to 1979 era 0.667 → 0, its 1970s decade 1.0 → none; the Free Energy Principle's 2000–2011 0.588 → 0.462;
Cybernetics' to 1979 0.163 → 0.109).

## Decision 3: the language audit, and additions by one rule (`../biblio/scripts/languages.py`)

**The readings** (`../biblio/languages.json`, on the queries before this round): per programme and language, the share
of (a) the works its query matches, 1925–2024 (OpenAlex's label; 10 credits a programme), (b) the works citing its
canon (1 credit), (c) its judged top-decile works from 1980 (the language they are read in, `lang_title.py`), and (d)
for the schools named as likely and those the readings came near, the matches with a **probe** added: the language's
established terms for the programme, from a cited article, matched outside the present query, counted in that
language and scaled by the precision of a reading of 20 of their titles (`probes.txt`), every probed language's
estimated works added to the denominator.

**The threshold: a language is a school of real size where it holds a tenth of the programme's literature in one
reading** (on at least 200 works; 10 judged works for reading c). Why a tenth: the readings fall into two groups.
Social Systems Theory and Complex Thought hold 22–50 % in their leading language in two or three readings each; every
other programme stays under 10 % in every reading but one probe (Second-order Cybernetics' German, 12.7 %), and most
under 4 %. Below a tenth the language bar cannot move T by more than the sampling error of an era's share: with the
largest pass gain measured (Portuguese, 0.05 → 0.58, against a mean pass of about 0.4), a language holding a share s of
the top decile moves T by at most about 1.4 s, so 14 % at s = 0.1, against a 50-work era's 95 % interval of ±0.14 on
shares of 0.3–0.5 (30–45 %). Above a tenth, a query that misses the language's own terms loses more of its literature
than the precision samples can see.

| programme | matches | non-English (leading languages) | canon citers non-English | judged from 1980 non-English | probe (terms; outside the query → in the language; title precision) | largest reading | school |
|---|---|---|---|---|---|---|---|
| Social Systems Theory | 12 169 | 61 % (de 31.0, es 9.6, pt 9.4) | 29 % (de 22.5) | 43 % of 125 (de 33 %) | de: the German clause, 6 204 → 6 005, 0.60; es: *teoría de (los) sistemas sociales*, 97 → 94, 0.67; pt: *teoria dos sistemas sociais*, 76 → 72, 0.83 | de 46.4 % (with probe) | **German** (Spanish 9.7 % and Portuguese 9.4 % at most, below) |
| Complex Thought & Critical Complexity | 4 510 | 91 % (pt 50.2, es 32.2, fr 7.2) | 23 % (fr 10.2) | 67 % of 54 | – | pt 50.2 % | **Portuguese, Spanish, French** (terms in the query since v3, 2026-10-15) |
| Second-order Cybernetics | 1 503 | 10 % (de 3.3) | 17 % (de 9.2) | 4 % | de: *radikaler Konstruktivismus*, *Kybernetik zweiter Ordnung*, 237 → 229, 0.71 | de 12.7 % (with probe) | **German** |
| Autopoiesis & Enactivism | 9 120 | 18 % (es 5.1, pt 3.6, de 3.3) | 11 % (es 2.6) | 8 % | es: *autopoiético*, *enacción*, *enactivismo*, *biología del conocer/amor*, 848 → 383, 0.44; pt: *autopoiese*, *autopoiético*, *enação*, *biologia do conhecer/amor*, 1 121 → 813, 0.35 | es 6.6 %, pt 6.4 % | below |
| Cybernetics | 24 328 | 9 % (es 1.6, ru 1.5, de 1.4) | 10 % (de 2.8) | 0 | ru: *кибернетика* and its forms, 1 161 → 936, 0.32 | ru 2.7 % | below |
| Actor-Network Theory | 11 115 | 11 % (pt 2.9, es 1.3, fr 1.3) | 9 % (de 2.2) | 5 % | fr: *acteur-réseau*, *sociologie de la traduction*, 372 → 334, 0.08 | fr 1.5 % | below |
| Assemblage Theory & New Materialism | 4 465 | 4 % (de 1.0) | 8 % (de 2.2) | 0 | fr: *agencement* with Deleuze or Guattari, 162 → 72, 0.83 | fr 1.6 % | below |
| Gaia Theory | 1 423 | 12 % (es 4.2) | 5 % | 3 % | – | under 200 works in any language | below |
| every other programme | | under 10 % (largest: General Systems Theory 11 % over all languages, es 3.0) | under 15 % over all languages, no language over 3 % | 5 % or less | – | 4 % or less | below |

- **The probes' title readings** show why the named schools stay below: the Russian *кибернетика* is mostly the
  Soviet name of computing (6 of 19 read in cybernetics' sense); the French *sociologie de la traduction* is mostly
  translation studies (1 of 13); the Portuguese *autopoiese* is mostly Brazilian legal autopoiesis after Luhmann,
  Social Systems Theory's, not Autopoiesis & Enactivism's (6 of 17 in Maturana's and Varela's sense).
- **Spanish and Portuguese Social Systems Theory** (Chilean, Mexican and Brazilian reception) name Luhmann and are
  already matched by the query's `Luhmann`; their own terms add under 100 works each.
- **The likely schools checked and below:** Russian for Cybernetics, French for Actor-Network Theory and Assemblage,
  Spanish and Portuguese for Autopoiesis & Enactivism, Spanish and Portuguese for Social Systems Theory. French and
  Spanish for Complex Thought are above, and in its query since v3.
- Credits: 550 for the readings, 160 for the probes (each a group_by and a 20-work sample) and 20 for the German probe.

### What was added

**Social Systems Theory, query v3** (`queries.json`; v2, the unrefined German clause, is in its history with its
judged precision). Added to v1: the German clause (*soziale Systeme*, *funktionale Differenzierung*, *Beobachtung
zweiter Ordnung* and their forms; *systemtheoretisch*, *Systemtheorie*, *Funktionssystem* and *Weltgesellschaft* gated
to the theory's social vocabulary) and the autopoietic social and legal terms (*autopoietic law*, *legal autopoiesis*,
*social autopoiesis* and kin). Terms from de.wikipedia, Systemtheorie (Luhmann), and Rogowski's entry (below). The
ungated clause of v2 read 0.29 to 1979 and 0.52 in 1980–1999 on its added works (technical system theory, the St Gallen
management model, mathematics' *Funktionssysteme*), so it was refined once.

**Second-order Cybernetics, query v3**: added the German terms of radical constructivism and second-order cybernetics
(de.wikipedia, Radikaler Konstruktivismus; Kybernetik zweiter Ordnung).

**How the added terms are measured** (`../biblio/scripts/add_terms.py`, `bump_query.py --add`, `precision.py`): in two
strata. The old query's works keep their judged samples and verdicts. The works only the added clause matches are
sampled on their own: 25 an era for precision, judged as the precision samples are (y/n/u), the two strata's precisions
weighed by their matched works; and their top-decile works at the old era sample's own sampling fraction, so the union is
a sample of the new version's top decile and every share reads it unchanged.

| programme | era | old: works, precision | added: works, precision (judged) | version's precision |
|---|---|---|---|---|
| Social Systems Theory | to 1979 | 210, 0.84 | 153, 0.545 (y 12, n 10, u 3) | 0.716 |
| | 1980–1999 | 1 311, 0.71 | 704, 0.762 (y 16, n 5, u 4) | 0.727 |
| | 2000–2026 | 12 029, 0.78 | 3 859, 0.85 (y 17, n 3, u 5) | 0.799 |
| Second-order Cybernetics | to 1979 | 13, 0.69 | none | 0.692 |
| | 1980–1999 | 232, 0.92 | 101, 0.88 (y 22, n 3) | 0.906 |
| | 2000–2026 | 1 490, 0.90 | 151, 0.82 (y 18, n 4, u 3) | 0.892 |

Social Systems Theory's added works before 1980 read 0.545 (German sociology's *soziale Systeme* in Parsons's sense
and its critics, beside medicine and engineering records that pass the gate); the era stays above 0.7 with the old
stratum. Second-order Cybernetics' era to 1979 is unchanged (0.692, accepted before).

Top-decile works added and judged (c/a/o/u): Social Systems Theory 72 (to 1979 17 of 32, 1980–1999 27 of 132,
2000–2011 21 of 278, 2012–2024 7 of 225); Second-order Cybernetics 11 (7 of 18, 2 of 7, 2 of 5). Early tails: 14 more
works judged for Social Systems Theory (12 off-topic, 2 applications); 8 matches of 1925–1950 added to
`../biblio/exclusions/14.txt` (all off-topic: mathematics, anatomy, physics). Second-order Cybernetics' early tail is
unchanged.

**Overlap with the neighbours' queries** (`../biblio/probes/languages-overlap.json`; of the works the added clause
brings, all years): Social Systems Theory's 4 739 added works share 243 (5.1 %) with Autopoiesis & Enactivism's query
(the autopoietic legal and social terms), 20 with Second-order Cybernetics', 4 with General Systems Theory's, 1 with
Actor-Network Theory's, none with Complexity Sociology's. Second-order Cybernetics' 252 added works share 33 (13 %) with
Social Systems Theory's new query and 12 (4.8 %) with Autopoiesis & Enactivism's.

**Canon works added** (the canon rule; `../biblio/canon_research/group-1.json`): Social Systems Theory's canon held
nothing after Luhmann's own. Rogowski's entry on Luhmann in *The Blackwell Encyclopedia of Sociology* (2007, pp.
2675–2678, page numbers checked against the running heads and the index) names three works of the
school as developments of the theory, and they join the canon: Teubner, *Law as an Autopoietic System* (1993; p. 2677),
Stichweh, *Die Weltgesellschaft* (2000; p. 2678, cited as 2001) and Baecker, *Form und Formen der Kommunikation* (2005;
p. 2676). The other three school works the research weighed (`../sst/README.md`) are named by no history found
(de.wikipedia's Systemtheorie (Luhmann) names the school's people, not their works; Horster's *Niklas Luhmann* and
Viskovatoff's *Foundations* name works only as reception). Second-order Cybernetics: the German history
(de.wikipedia, Radikaler Konstruktivismus) names Glasersfeld's 1974 paper, already in the canon, as the term's
origin, and Watzlawick's books as its popularisation, not its constitution; nothing added. Complex Thought: nothing
added in this round.

## Decision 4: the end rule on the eras' shares, and `dates.py` resampled the same way

`ends.py` now reads each year's core share from the composite's own era curve (the line T draws: each era's
`t_core_bar` at its midpoint, linear between, the early-tail decades' shares where they apply), and in each of its 200
resamples draws every era's share from its Jeffreys posterior Beta(k + 0.5, n − k + 0.5), holding the shares before
the start's tenth year (variant C of `../ends-variant/README.md`). The logistic and the bootstrap of judged works are
gone. `ends.era_weights` and `ends.posterior_shift` are shared with `dates.py`.

**`dates.py` resamples the same way** (decided here): its bootstrap of each era's judged works had the weakness the
end rule had, an era of 0 of n never moves, and two rules reading one core share should draw its uncertainty
alike. Its resamples now draw each era's share from the same posterior (all years moved, as before).

**Check against the research run.** On the data of ff49f649, the new `ends.py` against `ends-variant/harness.py C`
(the same rule, with its Beta draws from a second generator and a bootstrap consumed before them, so different
draws): 46 of 50 programmes agree on status, verdict, D and the rule's year. The four that differ do so by the
draws: Complex Adaptive Systems' confidence is 0.78 here against 0.83 there (so unsettled, rule 2010, against
ongoing), Agent-Based Modelling's, Gaia Theory's and Cynefin's rule years move by a year with the range's edge.
`era_weights` reproduces every era's `t_core_bar` (all 50 programmes, every era, within its rounding).

## The run: what the rules would move

`composite.py` (pinned, not `--pin`), then `ends.py` and `dates.py` without `--write`, against the record of
`lane-compare` (`src/data/paradigms.json` unchanged). Before = the committed `index.json` of ff49f649.

### Ends (`ends.py`)

| programme | record | rule before → after | verdict (status) and confidence before → after | D, range after | works a year at the height (years) after |
|---|---|---|---|---|---|
| System Dynamics | ongoing | ongoing → **2019** | ongoing 0.96 → thin (ended) 0.59 | 2013, 2002–2019 | 1.0 (1989–1998) |
| Complex Adaptive Systems | 2010 | 2010 → **ongoing** | unsettled (ended) 0.79 → ongoing 0.87 | –, 2002–2021 | 5.0 (2015–2024) |
| Complex Thought & Critical Complexity | 2011 | 2011 → **ongoing** | thin (ended) 0.73 → ongoing 0.96 | –, 2003–2021 | 1.3 (2013–2022) |
| Systems Thinking | ongoing, end_note | 2008 → ongoing | unsettled (ended) 0.57 → ongoing 0.88 | –, 1998–2018 | 11.6 (2015–2024) |
| Autopoiesis & Enactivism | ongoing, end_note | 2012 → ongoing | unsettled (ended) 0.79 → thin (ongoing) 0.77 | –, 2000–2010 | 1.0 (1987–1996) |
| Complexity Economics | ongoing, end_note | 2015 → ongoing | ended 0.84 → thin (ongoing) 0.47 | –, 2009–2020 | 1.0 (1995–2004) |
| Agent-Based Modelling | ongoing, end_note | 2021 → 2020 | unsettled (ended) 0.71 → unsettled (ended) 0.66 | 2014, 2010–2020 | 6.9 (1996–2005) |
| Second-order Cybernetics | 1985, end_note | 2010 → 2000 | ended 0.99 → ended 0.92 | 2002, 1999–2015 | 1.7 (1989–1998) |
| Social Systems Theory | 2020, end_note | 2011 → 2010 | thin (ended) 0.98 → ended 0.83 | 2012, 2004–2018 | 3.9 (1988–1997) |
| Gaia Theory | ongoing, end_note | 2010 → 2011 | thin (ended) 0.99 → thin (ended) 0.81 | 2002, 1998–2011 | 0.8 (1989–1998) |
| Complexity Sociology | ongoing, end_note | 2016 → 2019 | thin (ended) 0.99 → thin (ended) 0.76 | 2014, 2006–2019 | 0.1 (2001–2010) |
| Cynefin | ongoing, end_note | 2018 → 2018 | thin (ended) 0.98 → thin (ended) 0.68 | 2014, 2009–2018 | 0.1 (2003–2012) |
| Chaos Theory | 2000 | 2000 → 2000 | ended 0.99 → unsettled (ended) 0.66 | 1999, 1996–2003 | 35.3 (1983–1992) |
| Complexity & Organisation | 2012 | 2012 → 2012 | ended 0.99 → unsettled (ended) 0.60 | 2014, 2009–2019 | 2.3 (1996–2005) |
| Econophysics & Sociophysics | 2015 | 2015 → 2015 | ended 0.89 → unsettled (declining) 0.16 | 2020, 2012–2021 | 12.4 (1999–2008) |
| Evolutionary Game Theory | ongoing | ongoing → ongoing | unsettled (ongoing) 0.77 → ongoing 0.97 | –, 2006–2015 | 4.7 (1979–1988) |
| Actor-Network Theory | ongoing | ongoing → ongoing | unsettled (declining) 0.15 → ongoing 0.83 | –, 2014–2021 | 13.7 (2007–2016) |
| Commons & Polycentric Governance | ongoing | ongoing → ongoing | unsettled (ongoing) 0.59 → ongoing 0.93 | –, 2014–2021 | 3.2 (1991–2000) |

- **Departures without a note: three.** System Dynamics and Complex Adaptive Systems as the research run predicted
  (`../ends-variant/README.md`); Complex Thought because the language bar lifts its 2012–2024 core share from 0.04 to
  0.14, so its height moves to 2013–2022 and it reads ongoing.
- **`end_note`s unneeded: Systems Thinking, Autopoiesis & Enactivism, Complexity Economics** (the rule reads each
  ongoing). **With new figures:** Agent-Based Modelling (unsettled, ended in 66 % of the redraws, range 2010–2020),
  Social Systems Theory (now *ended*, 83 %, D 2012, range 2004–2018: the record 2020 lies outside it; the measured end
  is no longer thin, 3.9 works a year at a 1988–1997 height), Complexity Sociology (thin, 76 %, range 2006–2019),
  Cynefin (thin, 68 %, range 2009–2018), and two whose notes quote figures older than this round: Second-order
  Cybernetics (its note's “three in four redraws end, the decline in 2015–2019, after a height in 1994–2003”; now
  ended in 92 %, D 2002, range 1999–2015, height 1989–1998), Gaia Theory (its note's “2.0 core top-decile works a year at
  its height … range 2007–2015”; now 0.8 a year, ended in 81 %, range 1998–2011).
- `D` moves for most programmes (the eras' shares replace the logistic), so `lifecycle.decline` changes and the river's
  pin needs the re-solve after `pnpm river-index`.

### Starts and peaks (`dates.py`)

- **No start moves.** **One peak departs:** Systems Ecology's peak start 1966 → 1967 (measured peak 1969–1975
  unchanged; its range is now 1967–1972, since both the canon leave-one-out and the redraws begin at 1969, not 1968,
  once its canon records are out of T; the record's 1966 was the range's first year).
- **Social Systems Theory's `peak_note` is unneeded:** the measured peak moves from 1951–1957 (Parsons's years) to
  1987–2001 (ranges 1983–1991 and 1997–2004), so the record's 1984–1998 is the rule's choice. Its emergence stays 1951.
- Measured peaks that move inside their ranges (records unchanged): General Systems Theory 1949–1953 → 1971–1979
  (ranges 1948–1974, 1951–1982: Bertalanffy's canon works are out of T, so the 1950s height falls to the canon years'
  share), Ecological Anthropology 1967–1983 → 1967–1974, Gaia 1974–1990 → 1976–1990, and a year here or there for
  thirteen others (`work/moves.txt`, kept out of the record).

### T/U and uptake (the programmes the changes touch)

T/U is the median over the drawn years (start to end, or to 2024) of the smoothed T over U (`scripts/tu_compare.py`);
uptake is I's maximum on the pinned scales.

| id | programme | T/U before → after | change | I max after / before | rank | G peak (measured) |
|---|---|---|---|---|---|---|
| 14 | Social Systems Theory | 0.024 → 0.043 | +81 % | 1.06 | 27 → 26 | 1951–1957 → 1987–2001 |
| 48 | Complex Thought & Critical Complexity | 0.003 → 0.005 | +87 % | 1.07 | 47 | 2000–2006 |
| 13 | Second-order Cybernetics | 0.130 → 0.026 | −80 % | 1.10 | 45 | 1973–1978 → 1972–1978 |
| 29 | Autopoiesis & Enactivism | 0.023 → 0.008 | −63 % | 1.00 | 23 | 2005–2015 |
| 41 | Gaia Theory | 0.043 → 0.017 | −60 % | 1.00 | 30 | 1974–1990 → 1976–1990 |
| 51 | Cynefin | 0.029 → 0.012 | −58 % | 1.00 | 49 | 2002–2009 |
| 49 | Complexity Sociology | 0.031 → 0.015 | −51 % | 1.00 | 50 | 1998–2010 |
| 39 | Basal Cognition & Diverse Intelligence | 0.152 → 0.080 | −47 % | 1.00 | 48 | 2020–2024 |
| 53 | Dynamic Systems Approach to Development | 0.176 → 0.097 | −45 % | 1.00 | 41 | 1992–1997 → 1992–1998 |
| 4 | General Systems Theory | 0.019 → 0.011 | −44 % | 1.00 | 9 | 1949–1953 → 1971–1979 |
| 24 | Catastrophe Theory | 0.049 → 0.027 | −44 % | 1.00 | 11 | 1976–1982 → 1975–1982 |
| 47 | Assemblage Theory & New Materialism | 0.127 → 0.080 | −37 % | 1.00 | 13 | 2004–2016 |
| 1 | Cybernetics | 0.024 → 0.015 | −36 % | 1.00 | 2 | 1947–1952 → 1948–1953 |
| 38 | Systems Ecology | 0.078 → 0.056 | −28 % | 1.00 | 14 | 1969–1975 |
| 70 | Network Approach to Psychopathology | 0.257 → 0.191 | −26 % | 1.00 | 32 | 2017–2024 |
| 5 | Systems Thinking | 0.015 → 0.011 | −25 % | 1.00 | 8 | 1990–1995 |
| 71 | Dynamical Disease & Physiological Complexity | 0.071 → 0.053 | −25 % | 1.00 | 34 | 1992–2005 |
| 43 | Planetary Boundaries & Tipping Points | 0.110 → 0.084 | −24 % | 1.00 | 12 | 2020–2024 |
| 67 | Embodied & Extended Cognition | 0.049 → 0.039 | −21 % | 1.00 | 16 | 1999–2013 → 1998–2013 |
| 33 | Complexity Economics | 0.036 → 0.029 | −19 % | 1.00 | 37 | 1993–2002 |
| 9 | Complex Adaptive Systems | 0.024 → 0.020 | −18 % | 1.00 | 25 | 1994–2001 |
| 65 | Collective Behaviour | 0.190 → 0.160 | −16 % | 1.00 | 42 | 2006–2015 → 2007–2015 |
| 12 | Free Energy Principle & Active Inference | 0.250 → 0.218 | −13 % | 1.00 | 28 | 2010–2024 → 2011–2024 |
| 16 | Bayesian Brain | 0.103 → 0.092 | −10 % | 1.00 | 43 | 2003–2012 → 2004–2013 |
| 28 | Self-Organised Criticality | 0.113 → 0.101 | −10 % | 1.00 | 21 | 1990–1999 |

Every other programme's T/U moves by under 10 % (all of them through the canon counted once; the full table, all 50,
is `work/tu_all.md`, kept out of the record). T falls wherever a canon work was a flagged match in the judged years,
most where the canon is large against a small top decile. Uptake changes only through P: the three programmes whose
query or language pass shares changed. The median ratio of T's peak to U's peak goes from 0.052 to 0.048 (a twentieth
still).

**Social Systems Theory's era shares** (`t_core_bar`): to 1979 0.174 → 0.184, 1980–1999 0.043 → 0.153, 2000–2011
0.062 → 0.091, 2012–2024 0.045 → 0.071; its 1950s early-tail decade 0.667 → 0.429 (*The Social System* counts in the
canon only, and two medical records the German terms match join the decade's judged works). Second-order Cybernetics'
to 1979 share 0.667 → 0 (its only judged core there were canon works), 1980–1999 0.25 → 0.29, 2012–2024 0.104 → 0.145.

## The records written

`src/data/paradigms.json` takes the moves above: Complex Adaptive Systems and Complex Thought ongoing, Systems Ecology's
peak from 1967 and Social Systems Theory in 2010 (System Dynamics' end is the bar check's); the four `end_note`s and the
`peak_note` above removed, and the other five notes on the figures of this run. `importance.json` is re-derived and the
river re-solved on the kept band order. The tests, `docs/data-review.md` (sections 1, 3 and 4), the method page and
`CLAUDE.md` follow.

## Unsettled

- **The early German bars.** No German language class reaches 400 articles with references before 2010, so every German
  work before about 2008 reads step 2, a ratio from 2010–2024 (0.29 for sociology). The Social Systems Theory peak of
  1987–2001 rests on it; on the all-language bar the same data put the peak at 1951–1957.
- **Complex Adaptive Systems' flip to ongoing** rests on one core work of 18 judged in 2012–2024 (as in the research run);
  **System Dynamics' end** on 0 of 21 core in 2012–2024 and a height of 1.0 works a year, at the thin floor (1.05).
- **Complex Thought's ongoing** rests on a thin 2012–2024 core: 2 of 25 judged works are core and pass, one of them a
  Portuguese review of Morin that passes only on its language's bar (the era's share 0.04 → 0.14).
- **The three canon works** rest on one encyclopedia entry; it names them as developments of Luhmann's theory, which the
  canon rule reads as constitutive. Teubner's book is resolved by `canon.py` to a 1994 record of 677 citations that lists
  Joachim Savelsberg beside Teubner as authors (a review merged with the book, by the look of it); the 1993 Blackwell
  record is its alias.
- **Probe readings** are title readings of 20 works, not judged samples; only the school sizes rest on them. Second-order
  Cybernetics' German reading (12.7 %) is the one near the threshold.
- **A misread language** (three of 177 known, all towards English) keeps the all-language bar; the rule's reading of
  the 77 German works the added terms brought was not re-read title by title (their titles are German by construction
  of the query).

## Files and rerun

- `../biblio/scripts/lang_title.py`, `top_bar.py` (`langbars`, the `language` section of `top_bar.json`),
  `canon_top.py` (`canon_top.json`), `languages.py` (`languages.json`), `add_terms.py`, `bump_query.py --add [--base N]`,
  `precision.py` (strata), `overlap_added.py` (`probes/languages-overlap.json`), `carry_judgements.py` (leaves open
  verdicts uncarried); `../composite/ends.py`, `dates.py`, `composite.py`.
- `probes.txt` (the probes' title readings); `verdicts/` (this round's verdicts as filled into the judgement files);
  `scripts/` (throwaways: the checks above, `bars_capped.py`, `moves.py`, `tu_compare.py`, `method_figures.py`);
  `work/` (copies of the indices and logs, kept out of the record).
- Rerun, from `WORK/importance/biblio`: `scripts/canon_top.py`, then `scripts/noise.py`, `scripts/early.py`,
  `scripts/case_tags.py --apply`, `scripts/top_bar.py works`, `langbars`, `bars`, then `scripts/top_bar.py`; from the
  root, `composite.py`, `ends.py`, `dates.py`. `scripts/languages.py` reads its readings from the cache (on the queries
  before this round; `--fetch` to read today's).

