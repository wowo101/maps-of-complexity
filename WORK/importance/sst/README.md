# Social Systems Theory (14): is the missing post-1984 rise real? (2026-10-22)

**Status: the corrections are in the pipeline (Wolfgang, 2026-10-22; `../languages/README.md`).** The language bar is
general (every non-English judged work); the German and autopoietic-law terms are query v3 (the German clause refined
once, judged in samples of its own); three of the six school works joined the canon, those a history names (Teubner
1993, Stichweh 2000, Baecker 2005; the other three are named by none found); *The Social System* and every other canon
record among the flagged matches count in the canon only. With its German chapters on the type bar too (`../bar-check/README.md`) the measured peak is 1987–2001 (ranges
1984–1991, 1997–2005), so the record's 1984–1998 follows the rule, and the end is measured (ended in 87 % of
resamples, 5.0 core top-decile works a year at a 1989–1998 height, range 2007–2018), which the record follows with
2010. The research below, with its scenarios, is the evidence
the decisions rest on.

**Finding: mostly an artefact, and the bar is the part of the pipeline that makes it.** The judges found as much
core work after 1984 as before (core share of the top decile 0.415 in 1980–99, 0.385 in 2000–11), but the
pipeline's own bar keeps a tenth of it (0.043, 0.062), where it keeps about half of other programmes' core. Almost
half of Social Systems Theory's judged top-decile works since 1980 are not in English (46 %; 44 of the 50 programmes
have 3 % or less), and OpenAlex barely holds the literature that cites them. Only 7–15 % of German sociology
articles in OpenAlex carry a reference list, against 29–47 % of English ones, so the 90th percentile of German
sociology articles with references is 11–30 citations, against the pipeline's 82–124 for the subfield. None of
the 17 non-English core articles judged (nearly all German) passes the bar.

**It was not a Luhmann show either.** 120 of the 200 most-cited works since 1984 by fifteen of his successors pass
the bar as it stands: Teubner and Fischer-Lescano's “Regime-Collisions”, Nassehi's *Muster*, Stichweh's *Die
Weltgesellschaft*, Baecker's *Form und Formen der Kommunikation*, Esposito's *The Future of Futures*, Buzan and
Albert's “Differentiation”, Fuhse's “The Meaning Structure of Social Networks”. The query reaches 7–9 % of that
school's output and 21 of those 200 works, so the judged sample is mostly reception, critique and application that
names Luhmann. That miss lowers the level more than the shape: the query catches Parsons's own work of the 1950s
just as poorly (3 of 25 records that pass).

**What would correct it, and what it would move** (G rebuilt from `index.json`'s Gt and Gc, which it reproduces
exactly; the peak is G's run at 70 % of its maximum):

| change | G in 1990 / maximum | maximum | peak |
|---|---|---|---|
| as stored | 0.67 | 1954 | 1951–1957 |
| a non-English work's bar taken from its own language (× 0.2, measured 0.12–0.25) | 0.91 | 1954 | 1951–1957 |
| the same, and German and autopoietic-law terms in the query (+35 % T after 1984; +20 % leaves 1954 by 2 %) | 1.00 | 1990 | 1986–2001 |
| the same bar, and six of the school's works in the canon (1987–2005) | 1.00 | 1993 | 1986–2006 |
| the same bar, and *The Social System* counted once, in the canon only | 1.00 | 1990 | 1986–2000 |
| the judges' core share with no bar after 1960 (ceiling) | 0.98 | 1997 | 1985–2002 |

- **The language correction is the main one, and it belongs in the pipeline, not in this programme.** Its rule
  would be to take a non-English judged work's bar over the articles with references of its language, subfield
  and year, or else the language's measured ratio to the all-language bar. It moves Social Systems Theory's core
  share to 0.17 in 1980–99 and 0.146 in 2000–11. Among the others it moves Complex Thought & Critical Complexity
  most (2012–24: 0.04 → 0.14); eight more move by 0.02–0.04 in one or two eras, among them Second-order Cybernetics,
  Autopoiesis & Enactivism and Gaia Theory. Alone it brings the Luhmann hump to 0.91 of the Parsons hump. Any one of the
  three further corrections at its estimated size, each defensible on its own, makes Luhmann's years the maximum, with a peak of 1986–2000 to 1986–2006; the
  record's 1984–1998 lies within the rule's two years of tolerance of it.
- **Read honestly, the programme has two generative phases of about equal height**, Parsons's and Luhmann's school's.
  Corrected, the two humps stand within 4–11 % of each other, which is inside the measurement's noise: the 1950s height
  rests on seven flagged works, one of them *The Social System* itself.
- **The query change** (German terms: 7 415 works in 1984–2024, 96 % German, against 12 054 matched now) is the
  documented path of precision samples, top-decile judgements, `fields.py`, the drift files and the composite. On
  the bar as it stands it adds about one core work that passes a year (+30–80 % on T after 1984) and moves no date
  alone.
- **Canon additions** need histories that name the works (`canon_research/`, “The canon” in
  `../composite/README.md`). Today the canon has no work after Luhmann's own.
- **Books and chapters.** Chapters and conference papers take their own type's bar (`../bar-check/README.md`);
  books keep the articles' bar, their own classes being thin.

Credits: 339 keyed OpenAlex credits through `../biblio/scripts/net.py` (ledger labels `sst …`), and free
autocomplete and singleton lookups. No request carried personal information. `net.py` appended to the tracked
`../biblio/cache/ledger.jsonl` and added cache files, as it does for every probe. The throwaway scripts were under
`/tmp/sst/`, and their requests are in the cache.

## Where it stands (index.json on the pipeline's own bar)

Smoothed series from `../composite/index.json` (U and T in works per million works of the home fields; Gt and Gc
on the common scales):

| year | G / max | Gt | Gc | U | T | T/U |
|---|---|---|---|---|---|---|
| 1951 | 0.76 | 0.70 | 1.56 | 64 | 18.1 | 0.28 |
| 1954 | 1.00 | 0.55 | 0.94 | 121 | 23.7 | 0.20 |
| 1957 | 0.75 | 0.68 | 0.95 | 125 | 18.0 | 0.14 |
| 1972 | 0.36 | 0.09 | 0.67 | 138 | 3.5 | 0.025 |
| 1984 | 0.35 | 0.13 | 0.78 | 159 | 4.3 | 0.027 |
| 1990 | 0.67 | 0.09 | 1.83 | 265 | 3.6 | 0.014 |
| 1996 | 0.66 | 0.10 | 1.34 | 336 | 4.1 | 0.012 |
| 2002 | 0.29 | 0.15 | 0.25 | 387 | 5.3 | 0.014 |
| 2011 | 0.09 | 0.10 | 0.00 | 337 | 3.6 | 0.011 |

The second rise of 1987–1998 is the canon years term alone (seven Luhmann books, 1984–1997); Gt, the top-decile
core work, stays flat at about a seventh of its 1950s level from 1960 to 2024.

## What T is made of, era by era

T = flagged top-decile matches × the share that is core and passes the bar × drift / home fields.

- **The 1950s height is about five works.** The early tail judged every flagged work of the decade (6, one more
  excluded): *The Social System* (1951, 8 691 citations; also a canon work, so it counts twice, in Gt and in the
  canon years), Parsons's “The Superego and the Theory of Social Systems” (1952, 104) and “Some Comments on the
  State of the General Theory of Action” (1953, 60), and Lockwood's “Some Remarks on *The Social System*” (1956,
  209) pass; `core_share_bar` 0.667. Over the decade's 7 flagged works that is about half a core work a year,
  against home fields of 32 000–36 000 works a year (field 33, Social Sciences, at 0.73 of the mix), so 17–24 per
  million. Their bars are estimated from the field (32–51; 12.9 for the 1952 paper, filed under Cultural Studies),
  but their citations clear any plausible bar: the estimate does not decide them.
- **After 1980 the judges' core share survives the bar at a tenth.** `t_core_case` against `t_core_bar`
  (`../biblio/noise.json`): 1980–99 0.415 → 0.043, 2000–11 0.385 → 0.062, 2012–24 0.25 → 0.045. Of the 19 core works
  sampled in 1980–99 two pass: Scharpf's “Politische Steuerung und politische Institutionen” (1989, 240 citations)
  and Luhmann's *Observations on Modernity* (1998, 461). The rest read 2–50 citations against a sociology bar of
  74–117: *Niklas Luhmann – beobachtet* (1993) 22, “Funktionale Differenzierung – wohin?” (1995) 3, Teubner's
  “Law as an Autopoietic System” (chapter record, 1995) 11, “The End of Luhmann's Social Systems Theory” (1997) 34.
- **The flagged count itself rises**: 1–2 a year in the 1950s, 9–18 in 1986–96, 39–82 in 2000–16
  (`../biblio/series.json`, `P_top10`). T is flat after 1960 because the home fields grow as fast (196 000 works a
  year in 1990, 1.05 million in 2010) and the core-and-pass share is a tenth of the judged one.

## Language: Social Systems Theory is the one programme whose judged top decile is half non-English

Every one of the 5 082 judged top-decile works' language was fetched (51 credits, label `sst lang`). Over the judged
works from 1980:

| | judged works | pass share |
|---|---|---|
| English, all programmes | 4 292 | 0.397 |
| German | 71 | 0.113 |
| Spanish | 30 | 0.067 |
| Portuguese | 19 | 0.053 |
| French | 15 | 0.267 |
| core works, English, all programmes | 1 701 | 0.471 |
| core works, not English, all programmes | 52 | 0.192 |

- **Social Systems Theory**: 125 judged works from 1980, 46 % not in English (next: Complex Thought & Critical
  Complexity, 70 % of 54, with 6 core works; then Autopoiesis & Enactivism and Phase Transitions at 9 %; 44 of the
  50 programmes at 3 % or less). Its 38 core works pass at 0.16; its 11 English core works at 0.36, its 27 others at
  about 0.05.
- Sociology programmes with English core pass at 0.50 (Complexity Sociology, Commons), 0.58 (Actor-Network Theory),
  0.72 (Assemblage Theory), so even Social Systems Theory's English core passes at about two thirds of theirs.

## The bar a German sociology work faces

The bar is the 90th percentile of the subfield's articles with a reference list, whatever their language. Measured
by language (`group_by=cited_by_count`, 43 credits, label `sst langbar`), articles with references:

| subfield, year | German: articles, bar | Spanish or Portuguese: articles, bar | English: articles, bar | pipeline's bar (all languages) |
|---|---|---|---|---|
| Sociology and Political Science 1990 | 66, 11.5 | 113, 11.7 | 5 371, 100.0 | about 95 |
| 2000 | 200, 30.5 | 692, 24.2 | 10 864, 141.1 | about 124 |
| 2010 | 448, 18.6 | 4 123, 13.3 | 28 824, 100.0 | 81.8 |
| Law 1990 | 17, 7.3 | 39, 5.5 | 720, 48.0 | |
| 2000 | 39, 6.1 | 109, 6.0 | 1 326, 50.1 | |
| 2010 | 112, 6.4 | 931, 6.2 | 2 877, 37.4 | |

And how much of each language's sociology carries a reference list at all (label `sst refcov`), share of OpenAlex's
records in subfield 3312 with `referenced_works_count:>0`:

| year | English articles | German articles | English books and chapters | German books and chapters |
|---|---|---|---|---|
| 1990 | 0.29 (18 698) | 0.07 (962) | 0.12 (5 525) | 0.21 (1 558) |
| 2000 | 0.30 (35 628) | 0.09 (2 321) | 0.12 (11 918) | 0.35 (3 047) |
| 2010 | 0.31 (93 388) | 0.10 (4 279) | 0.14 (32 373) | 0.19 (7 672) |
| 2020 | 0.47 (137 570) | 0.15 (5 412) | 0.24 (72 969) | 0.20 (11 156) |

A German article in OpenAlex is a third as likely as an English one to carry the references through which it would
cite a Luhmann-school work, and OpenAlex holds 4 000–5 000 German sociology articles a year against 90 000–140 000
English ones. The citing side of a German-language school is missing, so its works' counts are low against a bar set
by English sociology; within German sociology articles with references the bar is an eighth to a quarter of the
pipeline's.

## The query: what it reaches of the school and of the founders

The query (v1) is `"social systems theory" OR "theory of social systems" OR "social system theory" OR Luhmann OR
("social system" AND Parsons)`, on title and abstract. It reaches a work that names Luhmann or the English phrase.
That leaves out Luhmann's own books and his successors' work, which name neither, and German titles, whose terms
are *Systemtheorie*, *Funktionssystem* or *Weltgesellschaft*.

**The school.** Fifteen authors resolved in OpenAlex: Baecker, Nassehi, Stichweh, Esposito, P. Fuchs, Willke,
Kieserling, Fischer-Lescano, Kjær, Thornhill, Moeller, Åkerstrøm Andersen, M. Albert, Fuhse, and G. Teubner, whom
OpenAlex splits over several profiles (labels `sst school …`). Their works of 1984–2024, against those the query
matches:

| era | works | matched |
|---|---|---|
| 1984–1999 | 313 | 22 (7 %) |
| 2000–2011 | 1 180 | 112 (9 %) |
| 2012–2024 | 2 011 | 133 (7 %) |

49 % of them are in German and 40 % in English; 46 % are book chapters and 6 % books. Of their 200 most-cited works
since 1984 (40–956 citations), 120 pass the bar, 21 are matched, and 8 are both. The list carries some noise from
OpenAlex's author profiles (a goat prion paper under one Esposito profile, a COVID forecast, Thornhill's Jaspers
translation).

**Luhmann himself** (1984–2024): 1 150 records, 61 % German, 65 % book chapters. 7–9 % of each era is matched. Of
his 200 most-cited records, 132 pass and 35 are matched. OpenAlex dates many of them by a reprint or a translation
(*Die Wirtschaft der Gesellschaft* 2015, *Die Kunst der Gesellschaft* 2015, *Die Gesellschaft der Gesellschaft*
2000). His books enter G through the canon years (seven, 1984–1997), not through T.

**Parsons, for symmetry** (1949–1966, labels `sst parsons …`): of his 25 records of 1951–1960 that pass the bar, 3
are matched (*The Social System*, “The Superego and the Theory of Social Systems”, “Some Comments on the State of
the General Theory of Action”). So the query misses the founders' own work in both eras by about the same factor
(Parsons 22 unmatched records that pass, against 3 matched; Luhmann 65 against about 12 in 1984–99). The asymmetry
lies elsewhere.

## The bar, era by era, on the works the query does reach

Core works that are top-decile and pass, as counted (P_top10 × `t_core_bar`), against what the judges' core share
would count:

| years | flagged top-decile matches | core and passing | core by the judges |
|---|---|---|---|
| 1951–1960 | 7 | about 5 | about 6 |
| 1984–1999 | 230 | 10 | 95 |
| 2000–2011 | 673 | 42 | 259 |
| 2012–2024 | 816 | 37 | 204 |

The bar takes a fifth of the 1950s core and nine tenths of the core after 1984. Per million works of the home fields
(34 000 a year in the 1950s, 196 000 in 1990, 1.05 million in 2010) the five works of the 1950s outweigh the ten of
1984–99. That divisor is common to every programme. The bar's cut is not: it is where Social Systems Theory departs.

By language and type, the core works judged from 1980 across all programmes:

| core works from 1980 | works | pass share |
|---|---|---|
| articles, English | 1 355 | 0.52 |
| articles, not English | 32 | 0.12 |
| books and chapters, English | 268 | 0.29 |
| books and chapters, not English | 20 | 0.30 |
| Social Systems Theory, articles, English | 7 | 0.29 |
| Social Systems Theory, articles, not English | 17 | 0.00 |
| Social Systems Theory, books and chapters, English | 4 | 0.50 |
| Social Systems Theory, books and chapters, not English | 10 | 0.20 |

Recomputed with each non-English judged work's bar times 0.2 (the measured ratio of the German or Iberian sociology
and law bars to the subfield's: 0.12–0.25), the core-and-pass share per era (the stored values are reproduced with the
factor 1):

| era | stored | bar × 0.33 | bar × 0.2 | judges, no bar |
|---|---|---|---|---|
| to 1979 | 0.174 | 0.174 | 0.233 | 0.478 |
| 1980–1999 | 0.043 | 0.149 | 0.170 | 0.415 |
| 2000–2011 | 0.062 | 0.083 | 0.146 | 0.385 |
| 2012–2024 | 0.045 | 0.045 | 0.045 | 0.25 |

The last era does not move: its non-English works are applications. English core work after 1984 is real but thin.
Social Systems Theory's English core passes at 0.36, against 0.50–0.72 for Complexity Sociology, Commons,
Actor-Network Theory and Assemblage Theory. Part of the gap is therefore real: the international reception of
Luhmann in English sociology journals was modest. The school's English books and articles still clear the bar
(above).

## Candidate query terms (outside the present query, 1984–2024; labels `sst cand …`)

| terms | works | per era (1984–99, 2000–11, 2012–24) | languages | what the most-cited are |
|---|---|---|---|---|
| German: *Systemtheorie*, *systemtheoretisch(e/en)*, *Funktionssystem(e)*, *funktionale Differenzierung*, *Weltgesellschaft*, *soziale(r) Systeme*, *Beobachtung zweiter Ordnung* | 7 415 | 1 345, 2 745, 3 325 | de 7 095, en 183 | *Soziale Systeme* itself (2 705 citations), Stichweh, Willke, Baecker, Kneer & Nassehi, Schimank, Vogd; about two in five off the programme (qualitative interviewing, Ropohl's systems theory of technology, family therapy, Beck's world society) |
| autopoietic social and legal: `"autopoietic social"`, `"social autopoiesis"`, `"autopoietic law"`, `"legal autopoiesis"` and kin | 169 | 28, 59, 82 | en 147 | Luhmann's “The Autopoiesis of Social Systems” (406), Teubner's *Autopoietic Law* (312), “Autopoiesis in Law and Society” (159); a few design and origin-of-life works |
| *functional differentiation*, *function system(s)*, *second-order observation* with a society term | 1 571 | 107, 439, 1 025 | en 1 364 | mostly noise (dual-function radar communications, cell differentiation); a few core (Buzan & Albert, Stichweh, Esposito & Stark). Not usable without a tighter gate |
| Spanish, Portuguese and Italian *sistemas sociales* and *diferenciación funcional* | 4 947 | 367, 1 279, 3 301 | es 2 825, pt 1 628 | mostly noise (Harvey, ornithology); the Spanish translations of Luhmann and Parsons. Not usable |

In the German set, OpenAlex flags 200, 422 and 341 works top-decile. In a random sample of 50 of them (seed
20261022), 4 pass the bar, among them Willke's *Systemtheorie* (1993) and *Journalismus als soziales System* (1994).
By my reading of titles, not a judged sample, one or two of the 50 are core and pass, so about 0.02–0.04, and
0.05–0.09 with the language bar. That puts the German terms at about one more core work a year, on a T after 1984
that counts about two (+30–80 %); with the language bar, about +30–40 % on a T that is then 2.4–4 times higher.

## Caveats

- The scenarios scale the stored Gt by the ratio of the era curves (the composite's interpolation between era
  midpoints, after the early tail's window to 1960). They do not rerun `composite.py`, `dates.py` or `ends.py`. A
  correction made in the pipeline also moves the scales a little, so the tripwire should be checked, and the end
  rule's reading (now `thin`, height 1950–1959 at 0.7 works a year) has to be read again with it.
- The German-language bars rest on 17–448 articles with references a subfield-year, below the pipeline's
  `THIN` of 400 in most of them. They hold as an order of magnitude (an eighth to a quarter of the subfield's), not as
  bars.
- The precision of the German terms and the core share of their top decile are my rough readings of titles. A query
  change needs the judged samples the pipeline requires.
- The 1950s height (seven flagged works, about five counted as core) is as fragile as the post-1984 floor is depressed.
  Whether OpenAlex's thin social sciences of the 1950s (34 000 works a year) favour a programme born then is not
  tested.
