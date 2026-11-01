# Living & Earth Systems – data review (32, 38, 40, 41, 42, 43, 44)

Reviewer's note: repo not edited. New work entries carry `"id": "NEW"` – assign the next free id (max is 189 now; other reviewers may claim ids too). Citation counts: Crossref `is-referenced-by-count` (CR) unless marked OpenAlex (OA) or Semantic Scholar (S2).

## Cross-cutting finding: "et al." as an author renders wrongly (high)

Verified by running `src/lib/view/cite.ts` on the real data (`/tmp/cp-review/cite-check-living.mts`):

| work | map label | panel citation lead |
|---|---|---|
| 165 | Lenton et al. 2008 | Lenton et al. (2008) |
| 167 | Rockström et al. 2009 | Rockström et al. (2009) |
| 176 | McFall-Ngai et al. 2013 | **McFall-Ngai, Hadfield & al. (2013)** |

Work 176 has three "authors", which is within the citation's `upTo = 3`, so `surname("et al.")` prints "al.". Work 167 only gets away with it because four entries go over the limit. Replace both with full author lists (below). Authors are plain strings: nothing ties them to `people.json`. Co-authors missing from people.json (Kriegler, Hall and Lucht in 165) therefore do no harm, and 165 needs no change. A guard in `tests/model.test.ts` that rejects an author matching `/et al/` would stop this coming back.

---

## 32 Resilience Thinking

**Contradictions**
- `people.json` Simon Levin (32) note: "Environ. Dev. Econ. 3:222". Crossref gives Levin et al. 1998, *Environment and Development Economics* 3(2):**221**–262 (17 authors). Change `3:222` → `3:221`. (high)
- Description: "Carl Folke and Brian Walker built the Resilience Alliance and the Stockholm Resilience Centre". Holling founded the Resilience Alliance (Wikipedia, C. S. Holling: "founder of the Resilience Alliance"; the dataset's own Holling note says the same). Rockström and Folke founded the SRC (the dataset's work 160 note). Walker was the RA's programme director and board chair (Wikipedia, Brian Walker (ecologist)); he did not found the SRC. Proposed: "Holling, Walker and Folke built the Resilience Alliance (1999), and Folke with Johan Rockström the Stockholm Resilience Centre (2007), around social-ecological systems". (medium)
- Brian Walker note: "director of the Resilience Alliance 2000–2010". The dates are not verifiable online. Wikipedia says "Program Director and Chair of the Board of the Resilience Alliance", and that sentence is tagged citation needed. Either soften to "programme director and board chair of the Resilience Alliance", or check the dates (see library). (low)
- "The IPCC now uses its definition": confirmed in substance. The AR6 glossary's "maintain their essential function, identity and structure" is resilience-thinking language (IPCC AR6 SYR Annex I, https://www.ipcc.ch/report/ar6/syr/downloads/report/IPCC_AR6_SYR_Annex-I.pdf). Keep.

**Works**
- Keep 63 (Holling 1973; CR 14,556) and 143 (Panarchy; OA 3,812).
- The key proponents Scheffer (rank 5) and Walker (rank 4) have no work. The field's most-cited later papers are Folke 2006 (CR 5,755), Scheffer et al. 2001 (CR 5,550), Walker et al. 2004 (CR 5,382) and Scheffer et al. 2009 (CR 4,253). The concepts "Regime shifts", "Early-warning signals" and "Critical slowing down" have no work behind them.
- **Add as a 4th (medium-high):** Scheffer et al. 2009. It is the source of two listed concepts and the bridge to 43, and it is already named in the year_note of rel 110.
```json
{"id": "NEW", "type": "paper", "title": "Early-warning signals for critical transitions", "authors": ["Marten Scheffer", "Jordi Bascompte", "William A. Brock", "Victor Brovkin", "Stephen R. Carpenter", "Vasilis Dakos", "Hermann Held", "Egbert H. van Nes", "Max Rietkerk", "George Sugihara"], "year": 2009, "paradigm_id": 32, "touches": [43], "note": "Nature 461:53–59 (2009); critical slowing down as a generic warning of regime shifts and tipping; Held and Brovkin carry it to climate tipping elements"}
```
- Alternative (medium): swap the SRC founding event (160) for Scheffer, Carpenter, Foley, Folke & Walker 2001, "Catastrophic shifts in ecosystems", Nature 413:591–596 (CR 5,550). It covers regime shifts and gives Walker and Folke a work. The SRC founding would then live on in the Folke and Rockström notes only, and 32 would lose its 2007 link to 43, which the 2009 paper restores.

## 38 Systems Ecology

**Contradictions**
- Description: "H. T. Odum's energy systems language and emergy accounting closed the programme in the 1990s". The energy systems language dates from Odum's energetics work up to *Environment, Power and Society* (1971). Wikipedia (Howard T. Odum) says the energetics chapter of *Fundamentals* (1953) introduced his energy circuit language. Only emergy, with *Environmental Accounting* (1996), belongs to the 1990s. Proposed: "H. T. Odum's energy systems language (1971) and his emergy accounting of the 1990s closed the programme". (medium-high)
- George Van Dyne note: "led the IBP Grassland Biome at NREL from 1967". NREL was founded in 1967 "in anticipation of" NSF IBP funding, and the US IBP Grassland Biome ran from 1968 (NREL history, https://www.nrel.colostate.edu/about-us/nrel-history/). → "founded NREL at Colorado State in 1967 and led the US IBP Grassland Biome from 1968". Work 39's note, "under Van Dyne (NREL, 1967)", can stay. (medium)
- The notes checked out: Jørgensen (Ecological Modelling 1975, ISEM 1978; Wikipedia); Patten's four volumes of 1971, 1972, 1975 and 1976; Hutchinson 1948; Lindeman 1942; Walters wrote the systems-ecology chapter of the 1971 third edition (Egerton 2017, Bull. ESA, doi 10.1002/bes2.1337).

**Key ideas**
| concept | current link | proposal | reason |
|---|---|---|---|
| Ecological network analysis | null | `Ascendency` (medium) | The article is Ulanowicz's network-analysis index of flow networks (Ulanowicz 1986, whose note is in the data). "Ecological network" is a trap: it covers food-web and mutualism graphs. |
| Cybernetic nature of ecosystems | null | replace with "Ecosystem development" → `Ecological succession#Eugene Odum` (medium); otherwise keep null | Patten & Odum 1981 (Am. Nat. 118:886) postdates the peak. It answered Engelberg & Boyarsky 1979, and no article covers that exchange. Odum 1969 (work 50) is a listed work, and Holling builds the adaptive cycle on it (rel 89). |
| the rest | – | keep | links checked; the articles exist in the intended sense |

**Works**
- The key proponent H. T. Odum (rank 2) has no work, although the description names his Silver Springs study. **Add a 4th (high):**
```json
{"id": "NEW", "type": "paper", "title": "Trophic structure and productivity of Silver Springs, Florida", "authors": ["Howard T. Odum"], "year": 1957, "paradigm_id": 38, "touches": [], "note": "Ecol. Monogr. 27:55–112 (1957); the first complete energy budget of a natural ecosystem (Wikipedia, Howard T. Odum)"}
```
  CR 579. The alternative is H. T. Odum, *Environment, Power and Society* (Wiley-Interscience 1971; OA about 1,100), the book of the energy systems language. It displaces nothing.
- Keep 24, 39 and 50 (Odum 1969: OA 5,479).

## 40 Symbiogenesis & Holobiont Biology

**Contradictions**
- Work 176 authors (see cross-cutting). Full list from Crossref (doi 10.1073/pnas.1218525110, 26 authors):
```json
["Margaret McFall-Ngai", "Michael G. Hadfield", "Thomas C. G. Bosch", "Hannah V. Carey", "Tomislav Domazet-Lošo", "Angela E. Douglas", "Nicole Dubilier", "Gerard Eberl", "Tadashi Fukami", "Scott Gilbert", "Ute Hentschel", "Nicole King", "Staffan Kjelleberg", "Andrew H. Knoll", "Natacha Kremer", "Sarkis K. Mazmanian", "Jessica L. Metcalf", "Kenneth Nealson", "Naomi E. Pierce", "John F. Rawls", "Ann Reid", "Edward G. Ruby", "Mary Rumpho", "Jon G. Sanders", "Diethard Tautz", "Jennifer J. Wernegreen"]
```
  Gilbert is written "Scott Gilbert", matching people.json. (high)
- Description: "Ribosomal RNA sequencing bore her out from 1975, with the phylogenies of Schwartz and Dayhoff (1978) among the evidence". From memory, Schwartz & Dayhoff build their trees from ferredoxin, c-type cytochrome and 5S rRNA sequences, so "ribosomal RNA sequencing" undersells them; I could not get the abstract online (PubMed 202030 has none). Proposed: "Sequence data bore her out from 1975: chloroplast ribosomal RNA (Zablen et al.; Bonen & Doolittle) and the protein and RNA phylogenies of Schwartz and Dayhoff (1978)". (medium; see library)
- Boris Kozo-Polyansky note: "English 2010, ed. Margulis". Crossref (doi 10.4159/9780674056589) and Harvard UP give "trans. Victor Fet, ed. Fet & Margulis". → "Symbiogenesis: A New Principle of Evolution (1924; English, Harvard UP 2010, trans. and ed. Victor Fet with Margulis); precursor". (medium)

**Key ideas**
| concept | current link | proposal | reason |
|---|---|---|---|
| Serial endosymbiosis | Symbiogenesis | `Symbiogenesis#From endosymbionts to organelles` (medium) | Three concepts all link to the same page; this section holds the serial-endosymbiosis figure. |
| Endosymbiotic origin of mitochondria and plastids | Symbiogenesis | merge into "Serial endosymbiosis" (medium) | The same claim; the page's own lead names it the serial endosymbiotic theory. |
| Multispecies individuality | null | trim, or merge into "Holobiont" (medium) | No article covers biological individuality (the titles "Biological individuality" and "Individuality (biology)" are missing). The Holobiont article covers the idea. |
| Host–microbe co-development | null | `Ecological evolutionary developmental biology#Symbiotic interactions` (medium-high) | Gilbert's developmental symbiosis (Gilbert, Bosch & Ledón-Rettig 2015 is cited there), with a separate "Ecology and the holobiont" section. |
| Holobiont, Hologenome, Symbiogenesis | – | keep | correct |

**Works**
- Keep 45 (Sagan 1967; CR 1,520), 164 (CR 1,516) and 176 (CR 2,581).
- The key proponent Gilbert (rank 4) has no work, and "Multispecies individuality" rests on his 2012 paper. **Add a 4th (medium):**
```json
{"id": "NEW", "type": "paper", "title": "A symbiotic view of life: we have never been individuals", "authors": ["Scott Gilbert", "Jan Sapp", "Alfred I. Tauber"], "year": 2012, "paradigm_id": 40, "touches": [], "note": "Q. Rev. Biol. 87:325–341 (2012); the holobiont as the unit of anatomy, development, physiology, immunity and evolution"}
```
  CR 906. `touches: [46]` is probable, since Haraway builds sympoiesis on it in *Staying with the Trouble* ch. 3, but I could not confirm the citation online (see library). The alternative is Bordenstein & Theis 2015, PLoS Biol. 13:e1002226 (CR 1,129). This leaves the 1967–2008 gap: Margulis's *Symbiosis in Cell Evolution* (1981) would fill it, but I found no reliable citation count for it.

**Draft claim: corrected.** Margulis did see Khakhina, *Concepts of Symbiogenesis* (Yale UP 1992, eds Margulis & McMenamin, trans. Merkel & Coalson; Crossref, Kew Bull. review doi 10.2307/4110276), and Kozo-Polyansky (Harvard UP 2010, trans. Fet, eds Fet & Margulis) into English. Mereschkowski's own papers, however, reached English through Martin & Kowallik 1999 (Eur. J. Phycol. 34:287–295, the 1905 paper) and Kowallik & Martin 2021 (BioSystems 199:104281, the 1910 paper), not through Margulis. Proposed wording: "Russian biologists such as Mereschkowski and Kozo-Polyansky had proposed as much decades earlier; Margulis later saw Khakhina's history of that work (1992) and Kozo-Polyansky's book (2010) into English." The CONTENT-DRAFT line can then go.

## 41 Gaia Theory

**Contradictions**: none found. Checked: Hitchcock & Lovelock 1967, Icarus 7:149–159 (Crossref); Lovelock 1972, Atmos. Environ. 6:579–580; Lovelock & Margulis 1974, Tellus 26:2–10; Daisyworld, Tellus B 35:284–289; Kirchner 1989, Rev. Geophys. 27:223; Lenton 1998, Nature 394:439. Schellnhuber 1999 does cite Lenton 1998, as rel 102 claims (Crossref reference list of doi 10.1038/35011515).

**Key ideas**
| concept | current link | proposal | reason |
|---|---|---|---|
| Atmospheric disequilibrium as a sign of life | Biosignature | `Biosignature#Atmospheric` (high) | That section states the disequilibrium argument and cites Lovelock 1965. |
| Feedback hierarchy from organism to globe | null | replace with "CLAW hypothesis" → `CLAW hypothesis` (medium-high) | No article covers the current wording. CLAW (Charlson, Lovelock, Andreae & Warren 1987, Nature 326:655; CR 3,496, the most-cited Gaian paper) is the canonical biota–climate feedback. |
| Darwinized Gaia | null | `Gaia hypothesis#Natural selection and evolution` (high) | The section covers Doolittle 1981, then his ITSNTS proposal and "Darwinizing Gaia" (2017). |
| Autopoietic Gaia | null | keep null (medium) | Neither Gaia hypothesis nor Lynn Margulis discusses Margulis's autopoietic reading; "autopoietic" appears once, in a quotation from Abram. |
| Planetary homeostasis, Geophysiology | Gaia hypothesis | keep | "Geophysiology" redirects to Gaia hypothesis, so the link is right. |

**Works**
- Keep 61, 66 and 78.
- Daisyworld, which the description names as the answer to the Darwinian critique, and whose author Watson (key rank 3) has no work, is missing. **Add a 4th (high):**
```json
{"id": "NEW", "type": "paper", "title": "Biological homeostasis of the global environment: the parable of Daisyworld", "authors": ["Andrew Watson", "James Lovelock"], "year": 1983, "paradigm_id": 41, "touches": [42], "note": "Tellus B 35:284–289 (1983); the first model answer to the Darwinian critique; von Bloh, Block & Schellnhuber 1997 (Tellus B 49:249) run it as a geophysiological model"}
```
  ESS starts in 1983, so the touch is legal. Its evidence is the carrier of rel 102.
- The alternative 4th is CLAW 1987 (Nature 326:655–661; CR 3,496), with `touches: [42]`. It is Gaia's most-cited paper and set the research agenda of IGBP-era atmospheric chemistry. Use it if Daisyworld is felt to be covered by its concept alone.

**Draft claim: confirmed.** Lovelock 1965 (Nature 207:568, the physical basis for life detection) and Hitchcock & Lovelock 1967 (Icarus 7:149, Hitchcock first author, Crossref) support the description as worded. It rightly leaves out the unverified claim that Lovelock insisted on her first authorship.

## 42 Earth System Science

**Contradictions**
- Syukuro Manabe note: "coupled climate models (Manabe & Wetherald 1967; Manabe & Bryan 1969)". Manabe & Wetherald 1967 (J. Atmos. Sci. 24:241–259) is a one-dimensional radiative–convective model, not a coupled one; Manabe & Bryan 1969 (J. Atmos. Sci. 26:786–789) is the first coupled ocean–atmosphere model. → "radiative–convective model of CO2 warming (Manabe & Wetherald 1967, J. Atmos. Sci. 24:241); first coupled ocean–atmosphere model (Manabe & Bryan 1969, J. Atmos. Sci. 26:786); 2021 physics Nobel". (high)
- Work 139 authors: `["Berrien Moore"]`. The declaration was drawn up by the chairs of the four programmes: Moore (IGBP), Arild Underdal (IHDP), Peter Lemke (WCRP) and Michel Loreau (DIVERSITAS) (Wikipedia, Berrien Moore). Optional: list all four. The map labels the event by `short`, so nothing visible changes. (low)
- The notes checked out: Moore chaired the IGBP SC 1998–2002 and led the 2001 conference (Wikipedia); Walker chaired GCTE 1990–1997; Steffen was IGBP executive director 1998–2004; Crutzen was an IGBP SC vice-chair (IGBP SC officers list); Hasselmann 1976, Tellus 28:473; Rahmstorf 1995, Nature 378:145; Broecker 1987, Nature 328:123. The description's Gaia sentence also checks out. Steffen et al. 2020 (Nat. Rev. Earth Environ. 1:54–63) say ESS was "inspired … by novel perspectives such as the Gaia hypothesis". Barton 2023 is "Branding the Earth: Selling Earth system science in the United States, 1983–1988", Soc. Stud. Sci. 53(1):49–80, and it finds no archival evidence that Gaia informed the ESSC.

**Key ideas**
| concept | current link | proposal | reason |
|---|---|---|---|
| Earth as an integrated system | null | `Earth system science#Definition` (high) | The section quotes the definition "treat the Earth as an integrated system". |
| Stochastic climate models | null | `Klaus Hasselmann#Professional background and climate research` (medium) | That section covers his stochastic forcing of climate by weather; no article "Stochastic climate model" or "Hasselmann model" exists. |
| Stochastic resonance in climate | Stochastic resonance | `Stochastic resonance#Climatological interpretation` (high) | The section exists; the lead also cites Benzi 1982. |
| Biosphere (Vernadsky) | Biosphere | `Biosphere#Origin and use of the term` (medium) | That section introduces Vernadsky; no article on the book *The Biosphere* exists. |
| Earth system analysis | Earth system science | keep | The redirect "Earth system analysis" leads there, which confirms the meaning. |
| General circulation and Earth system models, Global change | – | keep | correct |

**Works**
- Keep 90 and 139.
- The key proponent Manabe (rank 2) has no work. Manabe & Wetherald 1967 and 1975, and Manabe & Bryan 1969, predate the 1983 start, so the schema forbids them; they belong in his note (see above). **Add a 3rd, inside the lifetime (medium):**
```json
{"id": "NEW", "type": "paper", "title": "Two stable equilibria of a coupled ocean–atmosphere model", "authors": ["Syukuro Manabe", "Ronald J. Stouffer"], "year": 1988, "paradigm_id": 42, "touches": [], "note": "J. Climate 1:841–866 (1988); two stable states of the Atlantic overturning in a coupled general circulation model, the multiple-equilibria result behind the later tipping elements"}
```
  CR 593. It carries the field's complexity content (bistability) that 43 inherits. The alternative is Schellnhuber 1999, "'Earth system' analysis and the second Copernican revolution", Nature 402:C19–C23 (CR 382), which sources the listed concept "Earth system analysis" and is already in rel 102's year_note.

**Draft claim: confirmed at the source.** The IGBP's own page (archived 2016: http://web.archive.org/web/20160304123127/http://www.igbp.net/about/history/2001amsterdamdeclarationonearthsystemscience.4.1b8ae20512db692f2a680001312.html) reads: "The Earth System behaves as a single, self-regulating system comprised of physical, chemical, biological and human components." The description's wording stands, and the CONTENT-DRAFT line can go. The conference was "Challenges of a Changing Earth: Global Change Open Science Conference", 10–13 July 2001 (Springer proceedings, eds Steffen et al. 2002).

## 43 Planetary Boundaries & Tipping Points

**Contradictions**
- Work 167 authors (see cross-cutting). Katherine Richardson is 27th of 29, not third. Full list from Crossref (doi 10.1038/461472a):
```json
["Johan Rockström", "Will Steffen", "Kevin Noone", "Åsa Persson", "F. Stuart Chapin", "Eric F. Lambin", "Timothy Lenton", "Marten Scheffer", "Carl Folke", "Hans Joachim Schellnhuber", "Björn Nykvist", "Cynthia A. de Wit", "Terry Hughes", "Sander van der Leeuw", "Henning Rodhe", "Sverker Sörlin", "Peter K. Snyder", "Robert Costanza", "Uno Svedin", "Malin Falkenmark", "Louise Karlberg", "Robert W. Corell", "Victoria J. Fabry", "James Hansen", "Brian Walker", "Diana Liverman", "Katherine Richardson", "Paul Crutzen", "Jonathan A. Foley"]
```
  The names are written as people.json writes them (Timothy Lenton, Paul Crutzen). With the full list, the note's "Folke, Walker, Scheffer, Crutzen, Schellnhuber and Lenton among co-authors" can shrink to the venue. (high)
- Description: "Johan Rockström, Will Steffen, Katherine Richardson and colleagues" reads as an author order. Richardson is there for the 2015 and 2023 updates, so either drop her from the 2009 sentence or move her to the update sentence: "…updates led by Steffen (2015) and Richardson (2023) found more boundaries crossed". (medium)
- Description: "Tipping elements are bifurcations". Too strong. Lenton et al. 2008 define tipping elements by small perturbations causing qualitative change. Wikipedia (Tipping points in the climate system#Mathematical theory) separates bifurcation-, noise- and rate-induced tipping, and critical slowing down warns only of the first. → "Many tipping elements are modelled as bifurcations, and critical slowing down gives early warning of them." (medium-high)
- "Six of nine in 2023, seven in the 2025 check" is confirmed: ocean acidification was newly breached (PIK/SRC, 24 September 2025, https://www.stockholmresilience.org/news--events/general-news/2025-09-24-seven-of-nine-planetary-boundaries-now-breached.html).
- The notes checked out: Lenton et al. 2008, PNAS 105:1786–1793, seven authors as listed; Held & Kleinen 2004, GRL 31:L23207; Carpenter & Brock 2006, Ecol. Lett. 9:311; Steffen et al. 2015, Science 347:1259855, whose authors include Biggs and Carpenter, as their notes say.

**Key ideas**: all linked, and every section exists (Anthropocene#Mid-20th century (Great Acceleration); Tipping points in the climate system#Early warning signals and #Cascading tipping points). Keep.

**Works**: keep 135, 165 and 167. The optional 4th would be Steffen et al. 2015 (CR 9,538, the update that set the current framework), but nothing crucial is missing, so I would not add it. Leave 165 alone: Kriegler, Hall and Lucht need no people entries.

## 44 Ecological Anthropology

**Contradictions**: none found. Checked: Vayda & McCay 1975, Annu. Rev. Anthropol. 4:293–306 (Crossref); Rappaport 1971, Am. Anthropol. 73:59; Harris 1966, Curr. Anthropol. 7:51.

**Key ideas**
| concept | current link | proposal | reason |
|---|---|---|---|
| Ecosystem approach | null | `Ecological anthropology#History of the domain and leading researchers` (medium) | The article "Ecosystem approach" is a trap: it is the CBD management strategy. The history section defines the approach as studying "a single ecosystem including a human population". |
| Ritual regulation | null | `Roy Rappaport#Work` (medium-high) | That section covers ritual's regulating role among the Maring. |
| Homeostasis and negative feedback | null | trim (medium) | This is generic cybernetic vocabulary, already carried by "Ritual regulation" and the Cybernetics edge. "Homeostasis" is the physiological article. |
| Energy-flow analysis | null | `Energy flow (ecology)` (medium) | Same meaning (Rappaport's caloric input–output accounting); the title "Ecological energetics" redirects there. |
| Human populations as ecological populations | null | merge into "Ecosystem approach", or keep null (medium) | The only coverage is a quotation in Roy Rappaport#Work ("populations in the ecological sense"), which the ritual concept would already use. |
| Carrying capacity, Cognized and operational models | – | keep | "Cognized environment" is the anthropological article on Rappaport's distinction. |

**Works**
- Keep 38 (Geertz 1963) and 49 (Pigs).
- The key proponents Vayda (rank 2) and McCay (rank 4) have no work, and the description's turn in 1975 has no work behind it. **Add a 4th (medium-high):**
```json
{"id": "NEW", "type": "paper", "title": "New directions in ecology and ecological anthropology", "authors": ["Andrew P. Vayda", "Bonnie McCay"], "year": 1975, "paradigm_id": 44, "touches": [], "note": "Annu. Rev. Anthropol. 4:293–306 (1975); the critique of equilibrium and homeostasis in the ecosystem approach; Abel & Stepp 2003 (Ecol. Soc. 7(3):12) date the break with ecosystems ecology from it"}
```
  CR 197, S2 284. Rel 114's year_note already names it. The alternative is a swap for Rappaport 1971 (work 56, OA 264), which would leave Rappaport with one work, but 56 carries the Cybernetics link (rel 115). A later source says Vayda and McCay drew on Holling's resilience (Chu 2026, J. Planning History), and if they cite Holling 1973, `touches: [32]` applies (resilience began in 1973). I could not verify that online.

---

## For the author's library
- **Vayda & McCay 1975**, Annu. Rev. Anthropol. 4:293–306, reference list: does it cite Holling 1973? If so, add `touches: [32]` to the new work, and perhaps an edge 32 → 44.
- **Haraway, *Staying with the Trouble* (Duke UP 2016), ch. 3** (Symbiogenesis, sympoiesis …): does she cite Gilbert, Sapp & Tauber 2012? If so, add `touches: [46]` to the proposed Gilbert work.
- **Schwartz & Dayhoff 1978**, Science 199:395, abstract: which sequences (ferredoxin, c-type cytochromes, 5S rRNA)? Settles the wording of the rRNA sentence in 40.
- **Brian Walker's Resilience Alliance dates** ("2000–2010"): Walker's CSIRO or RA CV, or the RA history page. Only Wikipedia's uncited "Program Director and Chair of the Board" is online.
- **Lovelock, *Homage to Gaia* (OUP 2000)**, the JPL chapter: settles whether Lovelock insisted on Hitchcock's first authorship. The data already omits the claim, so this is only needed if you want it back in.
- Optional: the title page of *Fundamentals of Ecology*, 1st edn (Saunders 1953). Is Howard T. Odum named "in collaboration with"? If so, work 24's authors could include him.

## Decisions for Wolfgang
1. Whether to lift to four works in 32 (Scheffer 2009, or instead swap SRC → Scheffer 2001), 38 (Silver Springs), 40 (Gilbert et al. 2012), 41 (Daisyworld or CLAW) and 44 (Vayda & McCay 1975), and add a 3rd to the discipline 42 (Manabe & Stouffer 1988, or Schellnhuber 1999). Each changes the counts in `docs/data-review.md` §6 ("134 landmark works … three per programme and two per discipline"), which must change with the data.
2. Gaia's concept list: replace "Feedback hierarchy from organism to globe" with CLAW. Keep "Autopoietic Gaia" unlinked, or drop it despite the "two Gaias" framing in data-review §3.
3. Systems Ecology: replace "Cybernetic nature of ecosystems" with "Ecosystem development (succession)", or keep it unlinked as the Cybernetics bridge.
4. Ecological Anthropology: trim or merge "Homeostasis and negative feedback" and "Human populations as ecological populations".
5. Whether to add a test rejecting "et al." as an author (recommended).
