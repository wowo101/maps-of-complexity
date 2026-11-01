# Institutions and events, part one: method, coverage, discrepancies

`part-1.json` holds 121 institutions, 25 events and 12 discrepancies for the 18 programmes in
Cybernetics & Systems, Dynamics & Self-Organisation and Complex Systems. Compiled 2026-10-12.

## Method as run

- **Candidates** came from the dataset’s own record (`docs/data-review.md`, `descriptions.json`,
  `works.json`), the Wikipedia list of systems-science organisations, the Complexity Explorer
  directory of centres, the ASC’s cybernetics timeline, and one history read in full: Aubin &
  Dahan Dalmedico 2002, “Writing the history of dynamical systems and chaos”, *Historia
  Mathematica* 29:273–339, for the chaos events.
- **Verification.** Every entry’s years were checked on a page that was actually fetched and
  is cited in `sources`. The institution’s own page, an archive, a university news release or a
  history was preferred to Wikipedia. Where only a search snippet supported a year, the entry
  says so in its `note` and carries `low` or `medium` confidence. Sources that could not be
  fetched (blocked, 403, 404) were removed from `sources` and not relied on.
- **Journals.** Founding years and ISSNs were checked against the anonymous Crossref journals
  API (`https://api.crossref.org/journals/{ISSN}`, no email, no `mailto`). Each cited Crossref
  URL was refetched at the end and its first DOI year compared with `founded`. Where Crossref
  starts later than the journal (Operations Research 1952 against DOIs from 1956; *Soziale
  Systeme* 1995 against 2001; *Complex Systems* 1987, DOIs from 2003), the year comes from the
  journal’s own or a library source. OpenAlex was not used.
- **Closed.** A year is given where an institution closed, merged, or was renamed *and*
  refocused (Kybernetik → Biological Cybernetics 1975; *Journal of Applied Systems Analysis* →
  *European Journal of Information Systems* 1991; SGSR → ISSS 1988, continued as a separate
  entry). Where a closure is a judgement or the last edition seen, rather than a documented end,
  the note says so: Lancaster 1999, MHRI 1967, Elmau symposia 1990, Namur association 1998,
  Heinz von Foerster conferences 2011.
- **Shares** are judgements, explained in each note. Programme ids from the part-two list are
  used where an institution serves both lists: SFI (27, 11), *Complex Systems* (26),
  *Cybernetics & Human Knowing* and *Constructivist Foundations* (29), FAU’s Center for Complex
  Systems and Brain Sciences (53).
- **Events.** Recurring series are recorded once, as `conference_series` institutions. The
  Macy conferences are the exception: they are an event with `end_year` 1953, because the
  operationalisation names them as the model of a constitutive event. `constitutive` is true
  only where a fetched source names the event as founding or as a turning point; that source is
  in `constitutive_source`.

## Points for the merge with part two

- **Shares are fixed over time, which distorts long-lived institutions.** The ASC, WOSC,
  *Kybernetes* and the Cybernetics Society served first-order cybernetics in the 1960s and
  second-order or management cybernetics later. RAND, the MPI for Biological Cybernetics and the
  Glushkov Institute drifted away from their programme without a documented refocus year, so
  `closed` stays null. Each is flagged in its note. Time-varying shares, or a cut at a judged
  year, would fix this.
- **The Hixon Symposium (1948)** belongs to Cellular Automata (26) in `works.json`. It is left
  to part two; add cybernetics (1) as a secondary programme there.
- **Not listed for lack of a verifiable year:** the Network Science Society (NetSci runs from
  2006), ESHIA (2006 per a search snippet only), Prigogine’s Brussels centre at ULB (CENOLI),
  the CEU Center for Network Science, Vermont’s Complex Systems Center, the IIASA Evolution and
  Ecology Program, the French national complex-systems network (RNSC, 2005–2019, from a
  registry that refused the fetcher) and the SFI 1986 workshop on complex adaptive systems
  (`works.json` id 88, cited to “SFI at 30”, which could not be found).
- **Deliberately left out:** INCOSE and IEEE SMC (systems engineering and control, not these
  programmes), GECCO (evolutionary computation broadly; ICGA 1985–1997 is kept for CAS), ASU’s
  Complex Adaptive Systems Initiative (2009; applied health and sustainability, CAS in name
  only), and the social-network-analysis tradition (INSNA 1977, *Social Networks* 1978), which
  predates network science and is a separate programme in the dataset’s terms. Counting it
  under 10 would move the start to 1977.

## Coverage by programme

Counts give entries naming the programme, then the sum of its shares, then events (with
constitutive events in brackets).

| id | programme | institutions | share sum | events | assessment |
|---|---|---|---|---|---|
| 1 | Cybernetics | 15 | 10.9 | 5 (3) | good for international bodies and journals; national societies thin |
| 4 | General Systems Theory | 18 | 10.4 | 1 (1) | good |
| 5 | Systems Thinking | 16 | 10.4 | 0 | fair; no constitutive event found |
| 6 | System Dynamics | 7 | 7.0 | 1 | good for the core; national chapters omitted |
| 13 | Second-order Cybernetics | 7 | 4.1 | 2 (2) | fair |
| 14 | Social Systems Theory | 6 | 4.8 | 0 | thin |
| 37 | Operations Research & Systems Analysis | 17 | 16.7 | 0 | good for international bodies; national OR societies omitted |
| 8 | Chaos Theory | 13 | 10.8 | 8 (1) | good |
| 17 | Self-Organisation Theory | 7 | 4.8 | 4 (1) | fair; the Brussels side is missing |
| 22 | Phase Transitions & Critical Phenomena | 3 | 2.3 | 4 (1) | thin by nature |
| 24 | Catastrophe Theory | 0 | 0 | 1 | thin by nature |
| 28 | Self-Organised Criticality | 0 | 0 | 2 | thin by nature |
| 7 | Complexity Science | 21 | 15.1 | 1 (1) | good for leading centres; many university centres omitted |
| 9 | Complex Adaptive Systems | 6 | 3.6 | 1 (1) | thin |
| 10 | Network Science | 12 | 8.3 | 0 | fair |
| 31 | Evolutionary Game Theory | 1 | 1.0 | 0 | thin |
| 33 | Complexity Economics | 6 | 4.4 | 3 (2) | fair |
| 52 | Commons & Polycentric Governance | 5 | 5.0 | 1 (1) | good for the core |

- **Cybernetics (1).** This covers the international societies (ASC, Namur association, WOSC,
  Cybernetics Society, OSGK), the BCL, the Ratio Club and the main journals. The Soviet
  institute and journal are included, but Soviet *kibernetika* meant computing and control,
  so their fit is loose. Not covered: the many national societies on the systems-sciences list
  (Mexico, Argentina, Germany’s GWS, Poland and others) and the Brunel and Reading departments
  of cybernetics. Their dates could not be checked in the time, and they matter little at
  international standing. The International Association for Cybernetics after 1998 is
  unverified.
- **General Systems Theory (4).** The SGSR line is fully dated: SGSR, *General Systems*,
  *Behavioral Science*, *Systems Research*, IJGS, IFSR, BCSSS, MHRI and Binghamton. Portland
  State’s 1970 start rests on an article title and a blocked full text, so it is `low`.
- **Systems Thinking (5).** Lancaster, Hull, UKSS, SPAR, the Lancaster journal, MIT COL and SoL
  are covered. No history names a constitutive event. The Open University systems group, the
  Wharton Social Systems Sciences programme and Ackoff’s Busch Center are missing because no
  dates were verified. The Lancaster founding year (1965) comes from Jenkins’s chair; its
  closure (1999) is derived from Checkland’s thirty-year programme.
- **System Dynamics (6).** The core is covered. The MIT group’s year is Forrester’s arrival
  (1956), not a documented founding. National chapters, the Albany and WPI programmes and
  Climate Interactive are not covered.
- **Second-order Cybernetics (13).** Its entries are mostly shared with 1 and 29. Pask’s
  System Research Ltd is missing.
- **Social Systems Theory (14).** This is thin, and it should be. The Parsons era has only
  the Harvard Department of Social Relations, which is `low` and not dedicated. The Luhmann era
  has *Soziale Systeme*, the edition project, the Dubrovnik conference and RC51. Bielefeld’s
  faculty was never a dedicated Luhmann institute.
- **Operations Research & Systems Analysis (37).** International societies, the founding US
  and UK bodies, five journals, RAND, OEG, the MIT ORC, the DoD systems-analysis office and
  IIASA are covered. National OR societies (Japan, Germany, France and others) are omitted.
  Adding them would only deepen the end-year discrepancy below.
- **Chaos Theory (8).** Journals, CNLS, UCSD INLS, Dynamics Days and SCTPLS are covered. The
  events come from Aubin & Dahan Dalmedico, the one history read in full; their 1977 New York
  conference is the constitutive event. Not covered: the Santa Cruz Dynamical Systems
  Collective (informal), the UT Austin Center for Nonlinear Dynamics and the SIAM Activity
  Group on Dynamical Systems (none verified).
- **Self-Organisation Theory (17).** The UT Austin Prigogine centre (1967–2006), the Elmau
  synergetics symposia (`low`: only 1972 and 1977 checked on a fetched page), the Springer
  Series in Synergetics, FAU and the *Journal of Non-Equilibrium Thermodynamics* are covered.
  Missing: Prigogine’s Brussels group and Haken’s Stuttgart institute as institutions, for lack
  of dates.
- **Phase Transitions & Critical Phenomena (22).** A physics subfield builds no institutions
  of its own; StatPhys and the *Journal of Statistical Physics* belong to Statistical Mechanics
  (21), a discipline outside the index. N will be near zero, and E carries the 1965 NBS
  conference.
- **Catastrophe Theory (24) and Self-Organised Criticality (28).** No dedicated institution
  exists in either case. Catastrophe theory has the 1975 Battelle Seattle conference. Zeeman’s
  Warwick symposia (1973–74) could not be verified. SOC has the 2000 ICTP workshop and the 2016
  *Space Science Reviews* special issue. Their N series will be zero, so the composite should
  renormalise without N for these two, not read the zero as low importance.
- **Complexity Science (7).** SFI, NECSI, CSS/CCS, ICCS, CCSR, the three journals, the
  MPI-PKS, CSH, ISC-PIF, IXXI, Michigan, NICO, Bristol and Warwick are covered. The directory
  lists about forty more university centres (Southampton, Imperial, Sydney, UNAM, Aberdeen,
  UC Davis and others) whose years were not checked. The list is therefore complete for
  international standing only. *Emergence/E:CO* is left to part two (48, 50).
- **Complex Adaptive Systems (9).** Its institutions are mostly SFI and Michigan shares, plus
  ICGA and *Complex Adaptive Systems Modeling*. The programme is institutionally hard to
  separate from complexity science.
- **Network Science (10).** NetSci, three journals, CCNR, the Northeastern institute and the
  Northeastern PhD are covered. The Network Science Society itself, Indiana’s CNetS/IUNI, the
  CEU department and the Army Network Science CTA are missing for lack of verified dates.
- **Evolutionary Game Theory (31).** Only Harvard’s PED (2003–2021). EGT lives in theoretical
  biology and economics departments without dedicated bodies. N is uninformative here.
- **Complexity Economics (33).** SFI’s economics share, WEHIA, JEIC, the Econophysics
  Colloquium and INET Oxford’s programme (`low`) are covered. The Society for Computational
  Economics and *Computational Economics* (1988) were left out as computational economics
  broadly; *Journal of Economic Dynamics and Control* was left out as not dedicated.
- **Commons & Polycentric Governance (52).** The Workshop, IASC, its conferences, IJC and
  ASU’s CSID/CBIE cover the core. The Workshop on the Workshop conferences are undated.

## Discrepancies with the dataset

Institutional stock lags ideas by design: a centre or journal follows a field’s first
results, and it outlives the field’s generative phase. Most of what follows is that lag,
reported so that the composite can judge it, not taken as a correction on its own.

1. **Operations Research & Systems Analysis ends 1975 in the dataset; its institutions do
   not end.** INFORMS, the OR Society, IFORS, EURO (founded 1975), IIASA and EJOR (1977) are
   all active. The 1975 end is Ackoff’s paradigm verdict. With N at weight 0.15 and P likely
   also ongoing, the index will probably not end this bar. The question is whether these bodies
   represent the programme or the discipline it became.
2. **Cybernetics peaks later institutionally (about 1956–1972) than the dataset’s 1946–1960.**
   Its societies and journals also persist past 1980, but from the 1970s they serve
   second-order and management cybernetics. With fixed shares, N will overstate Cybernetics
   after 1980 and understate Second-order Cybernetics.
3. **Second-order Cybernetics (end 2000) and Social Systems Theory (end 2000) remain
   institutionally active.** For 13 this means *Cybernetics & Human Knowing*, *Constructivist
   Foundations*, the von Foerster conferences to 2011 and the RC51 journal from 2000. For 14 it
   means *Soziale Systeme* to 2024, the Luhmann edition to 2030 and the Dubrovnik conference.
   Both ends rest on the generativity criterion, which institutions cannot test. Expect the
   index to show a long tail.
4. **System Dynamics institutionalised after its dataset peak (1961–1975).** The Society
   dates from 1983 and the Review from 1985; the degree programmes began in 1995 and 2010. N
   rises to the present.
5. **Chaos Theory’s journals and centres date from 1980–1993, later than its 1975–1990 peak,
   and all persist past its 2000 end.** By then they publish nonlinear science broadly, which
   suggests reallocating part of their share to Dynamical Systems (20) after about 2000.
6. **Complexity Science has no dedicated institution before 1984**, twelve years after its
   1972 start (Anderson’s paper). New institutions kept arriving to 2020, so the institutional
   peak falls well after the dataset’s 1984–2000.
7. **Network Science’s institutions date from 2004–2016**, and the stock is still rising after
   the dataset’s 2001–2012 peak.
8. **Commons & Polycentric Governance has its first dedicated institution in 1973** (the
   Bloomington Workshop) and its field network from 1984, against a 1961 start that marks
   the polycentricity paper.
9. **A minor doc claim.** `docs/data-review.md` (section 1) and `descriptions.json` (node 13)
   date the BCL’s closure to 1976. Wikipedia says 1974 and the Illinois ECE department says
   1975 (after von Foerster’s retirement); 1976 matches the subtitle of the Müller & Müller
   history. The range is 1974–1976, so the dataset’s claim stands but is not uniquely
   supported. No change is proposed.

No discrepancy was found for General Systems Theory, whose SGSR-to-ISSS rename in 1988
matches the dataset’s end, nor for Systems Thinking, CAS, Complexity Economics or Phase
Transitions. EGT, Catastrophe Theory and SOC have too few institutions to test.
