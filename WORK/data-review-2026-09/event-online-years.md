# Relationship years: events and online-first dates

Checked on 2026-10-01 against the rule that a relationship's `year` is the earliest documented transmission: talks and events count, and a paper's online date counts when it came before the print issue. Crossref was queried anonymously (`api.crossref.org/works`, no mailto, no polite-pool header) and compared on `published-online` against `published-print`. For papers from before about 2000, Crossref's `published-online` is the publisher's digitisation date and always comes later than print (Stacey 1995: 2007; Biersack 1999: 2008), so it was ignored.

## Proposed changes

| id | now | proposed | evidence | proposed `year_note` |
|---|---|---|---|---|
| 88 | 1948 | **1946** | Hutchinson was one of the four featured speakers at the New York Academy of Sciences conference on teleological mechanisms, which Lawrence Frank arranged right after the second Macy conference in October 1946 (American Society for Cybernetics, Macy conference summary: https://www.asc-cybernetics.org/foundations/history/MacySummary.htm). Kline 2015, *The Cybernetics Moment*, p. 24 and n. 68 (p. 257), dates the conference by its printed programme to 21–22 October 1946. Wiener's paper in the same volume came out of it (http://s3.amazonaws.com/arena-attachments/896511/56e11f4611a4359451be3429c729191a.pdf). Crossref lists vol. 50 no. 4 (October 1948) as Frank's foreword, Wiener, Hutchinson (pp. 221–246), Livingston and McCulloch: https://api.crossref.org/works/10.1111/j.1749-6632.1948.tb39854.x. Hutchinson's text itself refers back to “Professor Wiener’s contribution” (reprint: https://people.wku.edu/charles.smith/biogeog/HUTC1948.htm). | Hutchinson, “Circular causal systems in ecology”, given at the New York Academy of Sciences conference on teleological mechanisms, 21–22 October 1946, and published in 1948 (Ann. N. Y. Acad. Sci. 50:221), grounds the Odums’ systems ecology (Taylor 1988, “Technocratic optimism, H. T. Odum, and the partial transformation of ecological metaphor after World War II”, J. Hist. Biol. 21:213; Hammond 1997, “Ecology and Ideology in the General Systems Community”, Environ. Hist. 3:197); Patten & Odum 1981, “The Cybernetic Nature of Ecosystems” (Am. Nat. 118:886) |
| 97 | 2006 | **2005** (or 2004, see below) | Online 19 October 2005, print March 2006 (vol. 7 no. 1). Sources: Crossref https://api.crossref.org/works/10.1007/s10339-005-0016-8, and Europe PMC (PMID 16628463, electronic publication 2005-10-19, print 2006-03-01): https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=DOI:10.1007/s10339-005-0016-8&format=json. Springer's article page is behind a bot wall. Springer's own citation export gives only the issue date. | Lyon, “The biogenic approach to cognition”, published online in October 2005 (Cogn. Process. 7:11, 2006); Lyon 2015, “The cognitive cell: bacterial behavior reconsidered” (Front. Microbiol. 6:264) |
| 118 | 2012 | **2011** | Latour posted the article on his website on 8 October 2011 with its abstract, described as accepted by the *British Journal of Sociology*. The Wayback Machine has the post on 6 December 2011 (http://web.archive.org/web/20111206220455/http://www.bruno-latour.fr:80/node/238). By 30 November 2011 his article list linked the full text, `123-WHOLE-PART-FINAL.pdf` (http://web.archive.org/web/20111130081049/http://www.bruno-latour.fr:80/article). The earliest archived copy of that PDF is from 31 January 2012; it cites Epstein & Axtell 1996 for multi-agent models and Schelling 1971, as the note says. Wiley's online date, 14 December 2012, is in the same year as the print issue. The relationship is drawn in the network view only (`timeline: false`). | Latour, Jensen, Venturini, Grauwin & Boullier, “‘The whole is always smaller than its parts’: a digital test of Gabriel Tarde’s monads”, posted on Latour’s website in 2011 and published in 2012 (Br. J. Sociol. 63:590), set a one-level standpoint against multi-agent models, citing Epstein & Axtell 1996, *Growing Artificial Societies*, and Schelling 1971, “Dynamic models of segregation” (J. Math. Sociol. 1:143) |
| 137 | 2007 | **2005** | The note's own second item comes first: Urry, “The Complexities of the Global”, Theory Cult. Soc. 22(5):235, October 2005 (Crossref https://api.crossref.org/works/10.1177/0263276405057201). It sets Luhmann's complexity-reducing systems against complex relationality, which is a critique transmission in its own right. Walby's paper is dated December 2007 (Crossref https://api.crossref.org/works/10.1177/0048393107307663), with no earlier online date. Relationship 138 already uses the same Urry paper with 2005. | Urry 2005, “The Complexities of the Global” (Theory Cult. Soc. 22(5):235), contrasts Luhmann’s complexity-reducing systems with complex relationality; Walby 2007, “Complexity Theory, Systems Theory, and Multiple Intersecting Social Inequalities” (Philos. Soc. Sci. 37:449), revises the concept of system through complexity against Luhmann |

## For decision: the note names an earlier event or work

These follow from the rule, but each depends on reading the earlier item as the transmission itself rather than as background.

| id | now | candidate | why | candidate `year_note` |
|---|---|---|---|---|
| 128 | 1977 | 1972 | The note names von Foerster's “Notes pour une épistémologie des objets vivants” as given at Royaumont in 1972. The proceedings are catalogued as the Colloque sur l’unité de l’homme, Royaumont, September 1972, with the essays and discussions presented and commented by Edgar Morin and Massimo Piattelli-Palmarini (Seuil 1974; library record https://mediatheques.montpellier3m.fr/ESBAMA/doc/CAMO/644590/l-unite-de-l-homme-invariants-biologiques-et-universaux-culturels). So Morin received the paper at the colloquium, or at the latest while editing it for 1974. Not verified: that von Foerster gave it in person, and Morin's part in organising the meeting (search summaries only). | Von Foerster, “Notes pour une épistémologie des objets vivants”, at the Royaumont colloquium on the unity of man, September 1972, published 1974 in Morin & Piattelli-Palmarini (eds), *L’Unité de l’homme*; Morin 1977, *La Méthode 1: La Nature de la nature*, builds recursion and auto-reference on it and on “On Constructing a Reality” (1973); Morin 2005/2007, “Restricted complexity, general complexity”, on non-trivial machines |
| 89 | 1973 | 1966 | The note says Holling wrote in Watt (ed.) 1966. The chapter is Holling, “The strategy of building models of complex ecological systems”, pp. 195–214 (the reference as given in Evans et al. 2013, https://www.zoology.ubc.ca/let/pdfs/Evans-etal_2013.pdf). This is the same kind of case as 160, where Arthur reading Prigogine in 1979 counts eight years before complexity economics. Against it: the 1966 chapter is systems-analysis modelling with no resilience concept yet, and 1966 is already the year of 156 (OR → Systems Ecology) through the same volume. | Holling 1966, “The strategy of building models of complex ecological systems”, in Watt (ed.), *Systems Analysis in Ecology*; Holling 1973, “Resilience and Stability of Ecological Systems” (Annu. Rev. Ecol. Syst. 4:1), cites Walters 1971, … (rest as now) |
| 116 | 2000 | 1999, or earlier | The note's own Biersack 1999 (Am. Anthropol. 101:5, print March 1999; Crossref https://api.crossref.org/works/10.1525/aa.1999.101.1.5) comes before 2000. “Reprinted in” 2000 implies that Ingold's critique appeared earlier. Ingold, “Culture and the perception of the environment”, in Croll & Parkin (eds) 1992, *Bush Base: Forest Farm*, pp. 39–56, is the likely original, but whether it carries the critique of Rappaport is the open item already listed in `src/data/CONTENT-DRAFT.md`. If it does, the year is 1992. | Depends on which Ingold essay it is; not drafted |

## Checked, no change

Journal papers from 1995 on whose online date falls in the year already used:

- 25 and 80: Rao & Ballard, Nat. Neurosci. 2:79. Issue of January 1999, no online date in Crossref, no preprint found.
- 27, 82 and 92: Friston, Phil. Trans. R. Soc. B 360:815. Online and print both 29 April 2005.
- 43: Newman & Watts, Phys. Rev. E 60:7332. Published 1 December 1999; the arXiv preprint (cond-mat/9904419) dates from 28 April 1999, the same year.
- 63: Levin, Ecosystems 1:431, September 1998.
- 68: Schweitzer et al., Science 325:422, 24 July 2009.
- 77: Friston, Nat. Rev. Neurosci. 11:127. Online 13 January 2010, print February 2010.
- 83: Friston, J. R. Soc. Interface 10:20130475, 6 September 2013.
- 91: Friston, Kilner & Harrison, J. Physiol. Paris 100:70. Issue of July 2006; the DOI suffix implies October 2006, so either way it is 2006.
- 93: Dayan, Hinton, Neal & Zemel, Neural Comput. 7:889, September 1995.
- 95: Kriegman et al., PNAS 117:1853. Online 13 January 2020, print 28 January 2020.
- 96: Friston, Levin, Sengupta & Pezzulo, J. R. Soc. Interface 12:20141383. Online 6 April 2015 (Crossref).
- 102: von Bloh, Block & Schellnhuber, Tellus B 49:249, July 1997.
- 105, 106 and 108: Rockström et al. Ecol. Soc. 14(2):32 is dated 2009. The Nature paper was online 23 September 2009, print 24 September. Crutzen & Stoermer 2000 is a newsletter with no DOI; the year is unaffected.
- 107: Held & Kleinen, Geophys. Res. Lett. 31:L23207. Online 10 December 2004.
- 122: Kirksey & Helmreich, Cult. Anthropol. 25:545, online 13 October 2010. De la Cadena, Cult. Anthropol. 25:334, May 2010.
- 126: Bennett, Political Theory 32:347, June 2004.
- 132, 136 and 138: Urry, Theory Cult. Soc. 22(5), October 2005.
- 133: Cilliers et al., Ecol. Soc. 18(3):1, 2013.
- 140 and 141: Stacey, Strateg. Manag. J. 16:477, 1995.
- 143: Richardson & Cilliers, Emergence 3(1):5, April 2001.
- 144: Snowden, J. Knowl. Manag. 6(2):100, May 2002.
- 145, 146, 147, 148 and 155: Kurtz & Snowden, IBM Syst. J. 42(3):462, 2003.
- 150: Janssen & Ostrom, Ecol. Soc. 11(2):37, 2006.

Secondary citations in notes, which do not set a year, have online dates earlier than their print years: Barton 2023 (102) was online 12 September 2022, and Lane 2022 (86) has an issue date of July 2022 and an online date of October 2022. Neither year changes. Whether to restate such citations by their online year is a matter of style.

Notes whose event is already the year used: 4 (Budapest, November 1980), 6 (SFI workshop, August 1986), 8 (Watts at SFI from 1998), 11 (ASC keynote, October 1967), 17 and 160 (Arthur, 1979), 33 (seventh Macy conference, March 1950), 34 (MIT memorandum, 1956), 50 (Hixon Symposium, September 1948), 57 (BCL course, 1968–69), 66 (SFI economics workshop, 1987), 112 (London lecture, November 2011), 127 (Groupe des Dix, 1968), 131 (Cerisy, 2005) and 157 (SFI founding workshop, October 1984). In 51 the 1987 workshop named in the note comes after the year, so it changes nothing.

## Could not be verified

- **88**: neither Taylor 1988 nor Heims 1991 could be read; JSTOR, Wiley and ScienceDirect refuse automated requests. Frank's foreword, the volume's own statement of the conference, is behind Wiley's paywall. The 1946 date rests on Kline's citation of the printed programme together with the ASC summary naming Hutchinson as a speaker. Both are consistent with the volume's contents.
- **97, a possible 2004**: Lyon, “Autopoiesis and knowing: reflections on Maturana’s biogenic explanation of cognition”, Cybernetics & Human Knowing 11(4):21–46, 2004. Its existence and venue are confirmed by search listings (ResearchGate and academia.edu entries). Its text and abstract could not be read: Ingenta, ResearchGate and academia.edu block automated requests, and Semantic Scholar rate-limited. `src/data/CONTENT-DRAFT.md` already flags it. If it is what its title says, 97 moves to 2004 rather than 2005, and the note would lead with it.
- **118**: the 2011 abstract is archived. The 2011 full text is linked from the archived article list, but the earliest archived copy of the PDF is from January 2012, so its multi-agent citations are confirmed only in that copy.
- **128**: whether von Foerster spoke at Royaumont in person, and the exact dates of the colloquium.
- **A lead not pursued**: Urry 2003, *Global Complexity*, which `docs/data-review.md` mentions for Complexity Sociology's start. If it already cites Cilliers, Holland or Kauffman, or sets itself against Luhmann, relationships 132, 136, 137 and 138 could move to 2003. This was not checked.

When any of these land, the same commit should update the matching rows in `docs/data-review.md` (88 and 97 are also in its **Open** paragraph) and the items in `src/data/CONTENT-DRAFT.md` (the 1946 conference and Lyon 2004).
