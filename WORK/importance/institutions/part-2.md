# Institutions and events, part two: 22 programmes

`part-2.json` holds 66 institutions, 28 events and 9 discrepancies for the programmes in
Computational Modelling (11, 26, 27), Mind & Cognition (12, 16, 18, 29, 39, 53), Living &
Earth Systems (32, 38, 40, 41, 43, 44) and Social & Relational Complexity (45–51). Compiled
2026-10-12. Coverage is uneven: good for Artificial Life, Agent-Based Modelling, Resilience,
Planetary Boundaries, Cellular Automata and Complexity & Organisation; thin for Predictive
Processing, Bayesian Brain, the Dynamic Systems Approach, Complexity Sociology, Cynefin and
Actor-Network Theory, where the field has few dedicated institutions rather than where the
search stopped short (see the per-programme notes).

## Before using these numbers

- **OpenAlex budget.** For journal ISSNs and first-year output I queried OpenAlex anonymously
  (about 35 calls, some at 10 credits each). By the end the anonymous daily allowance on this
  connection was exhausted (HTTP 429, retry after about 15 hours). If the bibliometrics agent
  runs anonymously from the same machine, part of its day's 1 000 credits went here. I
  switched to the Crossref API for the remaining DOI checks.
- **Two fields beyond the schema.** `dedication` (0–1, on 10 institutions) is the share of an
  institution's scope that lies on this chart at all, where shares among programmes cannot
  say it: Phenomenology and the Cognitive Sciences is half phenomenology, Symbiosis covers
  mutualism ecology too. Multiply the kind weight by it. `dedicated_from` (on the CSI only)
  is the year an older institution became the programme's home; count from there, not from
  `founded`.
- **Shares to part-one programmes.** Three entries give shares to 42 (Earth System Science)
  or 52 (Commons): Ecology and Society, the Exeter Global Systems Institute and The
  Anthropocene Review. Check that part one does not list them again.
- **Closed means last verified** in a few series whose later editions I did not find
  (Resilience conferences, last seen 2017; OEE workshops, 2021; WCSS, 2010; New Materialisms
  conferences, 2017). Each says so in its note; only the OEE series is closed at its last
  edition, the rest are left open.

## Method as run

1. Read the dataset entries, `docs/data-review.md` sections 1–4 and the descriptions for the
   22 programmes, and listed candidate institutions and events from the founding stories
   there, from the programmes' own literatures, and from searches per programme (society,
   journal, conference series, centre, special issue).
2. Fetched each candidate's own page where it loaded (society history pages, conference
   archives, journal pages, university news), otherwise Wikipedia, a library catalogue,
   a repository record or the Crossref/OpenAlex record of a DOI. Every entry cites at least
   one URL that was fetched and read; years were checked there. Where a year is inferred
   (from an edition number, or from OpenAlex's first year of output), the note says so.
3. Confidence: **high** – the year is stated at an institutional or primary source; **medium**
   – stated only on Wikipedia or a secondary page, or inferred from numbering; **low** –
   conflicting sources, or the year rests on a search snippet I could not open.
4. Constitutive is set to true only where a history or the field's own literature presents
   the event as founding or a turning point, and that source is the one cited: ALife I
   (1987), SimSoc (1992), the IBP (1964–74), the first Gaia Chapman conference (1988), Keele
   1997 for ANT, Kirksey & Helmreich 2010 for multispecies ethnography, and Urry 2005 for
   the complexity turn.
5. Bot-protected sites (dblp, some publishers) were not worked around; their facts were
   taken from other pages or left out.

## Per programme

**Agent-Based Modelling (11).** JASSS (1998), ESSA (2003) and the SimSoc/ESSA/SSC series (from
1992), CRESS (1997), CSSSA (2009, successor of NAACSOS), WCSS (2006), CECAN (2016, shared);
events SimSoc 1992 and the 2001 Sackler colloquium. Fair coverage. Missing for want of a
verifiable date: NAACSOS's founding, PAAA, the MABS workshops, the Swarm Development Group,
CoMSES Net, the Brookings Center on Social and Economic Dynamics, Northwestern's CCL, George
Mason's Center for Social Complexity and its PhD programme, Manchester's Centre for Policy
Modelling (site unreachable).

**Cellular Automata (26).** ACRI (1994), AUTOMATA (1995), the Journal of Cellular Automata
(2006), the NKS / Wolfram Summer School (2003, low: its focus drifted); event Los Alamos 1983.
Wolfram's Complex Systems journal (1987, ISSN 0891-2513, Complex Systems Publications) is
left to part one as a complex-systems journal; if part one does not list it, give it about
0.4 to 26. Not found with dates: MIT's Information Mechanics group, the NKS conferences of
2003–07, the 1989 Los Alamos CA meeting.

**Artificial Life (27).** The best-covered programme: ALIFE (1987), ECAL (1991–2018), ISAL
(2001), Artificial Life (1993), Adaptive Behavior (1992) and SAB (1990), AROB and its journal,
the OEE workshops, plus shares in ICDO and IAS-Research. ISAB's founding year (1995 in one
source) could not be verified.

**Active Inference (12).** IWAI (2020), the Active Inference Institute (2022, its Lab
predecessor undated), the Applied Active Inference Symposium (2021). Complete as far as I can
tell; there is no dedicated journal or university institute.

**Bayesian Brain (16).** No dedicated institution; a share of IWAI. Events: IPAM workshop
2005, the TiCS special issue 2006. The programme lived in computational-neuroscience venues
(NIPS/NeurIPS workshops, Cosyne, the Gatsby Unit) that are not dedicated to it. Thin by
nature.

**Predictive Processing (18).** No dedicated institution found. Events: Philosophy and
Predictive Processing (2017), the Synthese special issue (2018). Andy Clark's ERC project and
the Sussex Centre for Consciousness Science are not dedicated. Thin by nature.

**Autopoiesis & Enactivism (29).** Escuela Matríztica (2000), Phenomenology and the Cognitive
Sciences (2002, dedication 0.5), IAS-Research (2007), shares in Adaptive Behavior and SAB;
events JCS The View from Within (1999), Synthese 2018. Missing: anything for the 1970s–80s
autopoiesis phase (Zeleny's 1977–81 AAAS symposium was not verified), the 2006 Enaction
summer school on Oléron (seen only in search results), the Mind & Life Institute (contemplative
science, excluded), and Constructivist Foundations and Cybernetics & Human Knowing, which belong
to part one's second-order cybernetics.

**Diverse Intelligence (39).** Allen Discovery Center (2016), ICDO (2020, low); event the
Phil Trans B basal-cognition double issue (2021). Templeton's Diverse Intelligences programme
and its summer institute are excluded, as the dataset excludes them. The journal
Bioelectricity was not checked.

**Dynamic Systems Approach to Development (53).** Only the DFT Summer School (c. 2009) and the
Developmental Science special issue (2003). Thin; Indiana and Iowa centres were not found
with dates.

**Resilience Thinking (32).** Resilience Alliance (1999), Conservation Ecology / Ecology and
Society (1997), Stockholm Resilience Centre (2007, shared with 43), the triennial resilience
conferences (2008–2017), the Stellenbosch CST (2015–2020, shared with 48). No event is
recorded: the founding moments are papers and books. The Beijer Institute (ecological
economics) and IIASA's ecology project under Holling (1973–) are not dedicated or not dated.

**Systems Ecology (38).** Ecological Modelling (1975), ISEM (1978), the UGA Institute of
(Radiation) Ecology (1961–2001); events the IBP (1964–74, entered as a conference for want of
a kind) and ISEM's first conference (1978). Missing: Colorado State's NREL (Van Dyne, 1967,
page did not state it), the UF Center for Wetlands / H. T. Odum Center, the biennial Emergy
Research Conferences (from c. 1999, numbering only) and ISAER.

**Symbiogenesis & Holobiont Biology (40).** Symbiosis journal (1985), the International
Society of Endocytobiology and its colloquia (1980), the International Symbiosis Society (low,
c. 1996), the International Conferences on Holobionts (2017); event the 1989 conference behind
Margulis & Fester (low).

**Gaia Theory (41).** Gaia Network (1998–2001), Gaia in Oxford meetings (1994–99), shares in
Exeter's GSI; events Camelford 1987, Chapman 1988 and 2000. Good. The GSL Earth System Science
group after 2001 is left to part one.

**Planetary Boundaries & Tipping Points (43).** Stockholm Resilience Centre (share), Exeter GSI
(2018), Earth Commission (2019), the Global Tipping Points conferences (2022), The Anthropocene
Review (2014), the Anthropocene Working Group (2009); event the first Global Tipping Points
Report (2023). The 2005 Berlin workshop on tipping points cited in Lenton et al. 2008 could
not be confirmed at the source (PNAS and PMC did not load).

**Ecological Anthropology (44).** Human Ecology (1972, dedication 0.5), the Anthropology and
Environment Society (1996, low, shared with 46); event Man the Hunter (1966). Thin by nature:
the programme was a handful of departments (Columbia, Michigan, Rutgers) rather than
institutions, and none was found with a dedicated unit.

**Actor-Network Theory (45).** CSI (1967, dedicated from 1982) and the Sciences Po médialab
(2009); event Keele 1997. Thin by nature: ANT had no society or journal of its own and lived
in STS venues. Latour's SPEAP programme (2010) was not verified.

**More-than-Human Anthropology (46).** AURA (2013–2018), Environmental Humanities (2012),
shares in The Anthropocene Review and A&E; events Cultural Anthropology 2010 and Patchy
Anthropocene (2019). The Multispecies Salon exhibitions (from 2006) had no dated page that
loaded. HAU and the Rachel Carson Center are excluded as not dedicated.

**Assemblage Theory & New Materialism (47).** COST IS1307 (2014–18), the New Materialisms
conferences (2010), Matter (2020), a share in Environmental Humanities. Deleuze Studies and its
conferences are excluded: dedicated to Deleuze, not to the programme.

**General & Critical Complexity (48).** APC (1997, low; MCX from 1988–89 unverified), the
Multiversidad Mundo Real (low, founding year disputed), shares in E:CO, ISCE and the CST;
event Royaumont 1972. Not found with dates: Stellenbosch's Centre for Studies in Complexity
(2009 in a snippet only), the Centre Edgar Morin at the EHESS, the UNESCO Itinerant Chair.

**Complexity Sociology (49).** CECAN (2016), a share in CSSSA; event TCS 2005. Thin; no
dedicated journal or society was found.

**Complexity & Organisation (50).** Hertfordshire's Complexity and Management Centre (1995)
and DMan (2000), Plexus (2001), ISCE (1999–2018), Emergence / E:CO (1999); events Organization
Science 1999, the BMJ series 2001, Leadership Quarterly 2007. The LSE Complexity Research
Programme (seminars from December 1992) had no verifiable founding year.

**Cynefin & Anthro-complexity (51).** IBM Cynefin Centre (2002–2005), Cognitive Edge / The
Cynefin Company (2005), a share in E:CO. Complete for what exists; no events.

## Discrepancies with the dataset

Institutions lag ideas by five to fifteen years almost everywhere in this set, so N alone
should not move a start year. The discrepancies that matter are where institutions *outlive*
a bounded programme or peak late.

- **Artificial Life ends 2010 in the dataset; its institutions do not.** The ALIFE conference,
  ISAL, the journal and AROB are all active in 2026, and the 2018 merger of ALIFE and ECAL into
  an annual conference signals growth. The dataset's end rests on the absence of new core
  theory, which N cannot measure, but the index will hold 27 high after 2010.
- **Cellular Automata ends 2005, peaks 1970–1990; its institutions arrive after 1994.** ACRI,
  AUTOMATA and the Journal of Cellular Automata run from 1994–2006 to the present. N peaks well
  after the dataset's peak and continues past its end.
- **The Dynamic Systems Approach ends 2015; the DFT Summer School runs annually from about
  2009 to 2025.** The dataset already names dynamic field theory as the reason to reverse.
- **Gaia peaks 1979–1991; its institutional peak is 1987–2001** (Camelford, the two Chapman
  conferences, the Oxford meetings, the Gaia Network).
- **Holobiont biology peaks 2007–2016; its conference series begins in 2017.**
- **Assemblage & New Materialism peaks 2006–2016; its institutions cluster 2010–2020** (annual
  conferences from 2010, COST 2014–18, Matter from 2020).
- **Systems Ecology ends 1995; ISEM and Ecological Modelling keep growing,** though as
  ecological modelling in general. Weak evidence; damp them after 1995.
- **Active Inference has no institution before 2020,** then three in three years: support for
  its peak running to the present, not a challenge to the 2005 start.

## Open leads, not entered

Emergy conferences (UF, from c. 1999) and ISAER; NAACSOS's founding year; ISAB (1995?);
the 2006 Oléron Enaction summer school; the Berlin 2005 tipping-points workshop; the Multispecies
Salon (2006–); Stellenbosch CSC (2009); MCX (1988–89); NREL Colorado State (1967); the Zeleny
autopoiesis symposium (1977); later editions of the resilience, WCSS and New Materialisms
series. Each needs one page that states the year.
