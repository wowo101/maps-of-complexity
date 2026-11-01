# Cellular Automata → Complex Adaptive Systems: research note

Researched 2026-10-01. Read-only; no repo file changed.

## Recommendation: draw the edge, Foundation, strength 5, year 1962

```json
{"source_id": 26, "target_id": 9, "strength": 5, "type": "Foundation", "year": 1962,
 "year_note": "Holland 1962, “Outline for a Logical Theory of Adaptive Systems” (J. ACM 9:297), cites von Neumann’s cellular-automaton manuscript and Holland’s own iterative circuit computers, and was reprinted in Burks (ed.) 1970, *Essays on Cellular Automata*; Holland 1998, *Emergence: From Chaos to Order*, makes cellular automata and Conway’s Life an early test of its constrained generating procedures",
 "layout_note": "precedes the bar, target start used"}
```

- **Edge: yes.** It is documented in Holland’s own texts from 1962 to 2012, and it does not run through Complexity Science. The existing CA → Complexity Science edge (157) carries Wolfram at the SFI founding workshop. This edge carries the Michigan route: Burks’s Logic of Computers group, where cellular automata and Holland’s theory of adaptation grew side by side.
- **Type: Foundation** (test 5).
  - Not Critique.
  - Not Evolution: CAS as a programme (1986) grows out of the SFI, which is edge 6. Holland’s training in Burks’s group is exactly the founder-lineage case you said does not make Evolution.
  - Not Synthesis: no CAS programmatic text names cellular automata as one of the programmes it unifies.
  - Not Application: CAS’s core – genetic algorithms, classifier systems, tags, internal models, building blocks – is not cellular-automaton machinery. Its population dynamics come from Fisher and Wright, whom the 1962 paper also cites. Cellular automata give the substrate in 1962 and an exemplar in 1998; neither is a method transferred unchanged.
- **Strength: 5.**
  - Why not 6 or more: none of CAS’s defining concepts comes from cellular automata, and after 1962 the cellular framing gives way to schemata and populations. In the programme’s own era (1986 on), cellular automata appear as an illustration: one chapter of *Emergence*, one paragraph of *Signals and Boundaries*, one footnote of Holland & Miller 1991.
  - Why not 4 or less: the 1962 link is primary, explicit and structural – the founding paper of the line sits inside the cellular-automata literature. The programme-era mentions are real, not inferred.
- **Year: 1962.** This is the earliest documented transmission into the adaptive-systems theory that CAS carries forward. The map already treats Holland’s pre-1986 work as CAS canon (`docs/data-review.md`: “Holland 1975 for complex adaptive systems”).
  - **Alternative:** if you want the year inside the programme, use **1998** with the *Emergence* half of the note alone. In that case I would drop the strength to 4–5, because the 1998 use is illustrative.

**Correction to the brief:** the 1962 paper is J. ACM 9(3):**297**–314, not 279. Crossref and Burks’s 1969 bibliography both give 297. The 279 comes from the English Wikipedia article on Holland, which prints “pp. 279–314”.

**Framing to push back on:** read as “CA is a co-parent of CAS”, the edge overstates things. Holland’s 1962 theory takes its formal substrate from von Neumann’s cellular automata, but its dynamics come from Fisher’s *Genetical Theory of Natural Selection*. That is why I chose Foundation at 5, not a stronger type. If the map ever gains a population-genetics node, that would be CAS’s heavier missing parent.

## Evidence

### 1. Holland 1962: the adaptive-systems paper is built on cellular automata (primary, verified by its reference list)

- Holland, “Outline for a Logical Theory of Adaptive Systems”, *J. ACM* 9(3):297–314, July 1962. DOI [10.1145/321127.321128](https://doi.org/10.1145/321127.321128); metadata from [Crossref](https://api.crossref.org/works/10.1145/321127.321128).
- The reference list deposited with Crossref includes:
  - Burks 1960, on computation, behaviour and structure in fixed and growing automata (*Self-Organizing Systems*);
  - Holland 1959, the universal computer running arbitrarily many sub-programmes at once ([10.1145/1460299.1460311](https://doi.org/10.1145/1460299.1460311));
  - Holland 1960, “Iterative circuit computers” ([10.1145/1460361.1460397](https://doi.org/10.1145/1460361.1460397));
  - E. F. Moore 1959, on machine models of self-reproduction;
  - von Neumann’s Hixon lecture;
  - von Neumann’s **unpublished manuscript** titled in the list “The theory of automata. Construction, reproduction, homogeneity” – his cellular model of self-reproduction;
  - alongside Fisher 1958 (Dover reprint) and Sewall Wright 1960.
- The abstract and section titles come only from search-engine excerpts of the ACM PDF; the page itself returned 403. They give the aim as a theory of automata suited to adaptation, drawing on automata theory “particularly … growing automata”. A section 4 realises generation procedures as populations of interacting programs in an iterative circuit computer. I did not read this at source; see the library list.
- **Iterative circuit computers are cellular automata by the cellular-automata community’s own definition.** Burks, *Von Neumann’s Self-Reproducing Automata*, Univ. of Michigan technical report 08226-11-T, June 1969 (federal report, “Distribution of this document is unlimited”; copy at <https://fab.cba.mit.edu/classes/865.18/replication/Burks.pdf>):
  - It states that cellular automata are the main theme of *Essays on Cellular Automata* and are also called tessellation automata and iterative circuit computers.
  - It cites Holland’s path-building in iterative circuit computers as a variant of the cellular scheme.
  - It describes a Logic of Computers Group project on cellular systems directed by Holland, Ronald Brender and Burks.

### 2. Reprinted in the cellular-automata anthology

- Burks 1969’s bibliography marks four Holland papers “Also in Essays on Cellular Automata”: the 1962 “Outline” (J. ACM 9, July 1962, 297–314), the 1960 “Iterative Circuit Computers”, the 1959 universal computer, and the 1965 “Iterative Circuit Computers: Characterization and Resume of Advantages and Disadvantages”.
- Burks (ed.), *Essays on Cellular Automata*, Univ. of Illinois Press, 1970, xxvi + 375 pp.
  - [Open Library](https://openlibrary.org/books/OL5753951M/Essays_on_cellular_automata.) gives LCCN 71083547 and OCLC 104181.
  - [Google Books](https://books.google.co.uk/books?id=Mu9LAAAAMAAJ) counts 20 in-volume hits each for “Holland” and “adaptive systems”, and lists “adaptive system” among its common phrases.
  - The English Wikipedia article on Holland also lists “Hierarchical descriptions, universal spaces, and adaptive systems” in this volume.
- **Holland 1975 cites the anthology too.** *Adaptation in Natural and Artificial Systems*, MIT Press 1992 edition, p. 168: discussing spatially distributed populations, Holland points to cellular automata, Brender 1969 and Burks (ed.) 1970, and expects a spatial diffusion of schemata. Index: “Cellular automata, 168”. The preface (p. xiv) puts Burks first among those who provided the research setting. Seen as [Google Books snippets](https://books.google.co.uk/books?id=5EgGaBkwvWcC).
- **Holland’s doctoral adviser was Burks.** Melanie Mitchell, *Complexity: A Guided Tour* (OUP 2009), p. 127, calls Holland in some sense the academic grandchild of von Neumann, through Burks, who completed von Neumann’s work on self-reproducing automata ([Google Books](https://books.google.co.uk/books?id=bbN-6aDFrrAC)). This is lineage, not transmission; it is cited only for context.

### 3. Waldrop 1992 confirms the setting

- Waldrop, *Complexity* (Simon & Schuster), snippets via [Google Books](https://books.google.co.uk/books?id=VP9TWZtVvq8C):
  - pp. 161–162: Burks and the Logic of Computers group.
  - p. 166: Holland stays on in that group as a postdoc, sets out to build a rigorous theory of adaptation, and writes the “Logical Theory of Adaptive Systems” paper. The snippet shows the title ending “… Informally Described”, possibly an earlier report version.
  - p. 198: Langton as a former student of Holland and Burks.
  - pp. 217–220: Langton finding von Neumann, Burks, Codd and *Essays on Cellular Automata*.
- **Waldrop’s cellular-automata story runs through Langton into Artificial Life (edge 51), not into CAS.** So Waldrop supports the shared Michigan setting, not a programme-level transmission.

### 4. In the programme’s own texts (1991–2012): illustrative uses

- **Holland & Miller 1991**, “Artificial Adaptive Agents in Economic Theory” (Am. Econ. Rev. 81:365; [SFI working paper 91-05-025](https://sfi-edu.s3.amazonaws.com/sfi-edu/production/uploads/sfi-com/dev/uploads/filer/2f/f9/2ff9c62a-ff50-4a9e-b46c-3202982c1f4c/91-05-025.pdf)). This is the CAS programmatic statement the map already uses (edge 7).
  - Footnote 1 (p. 365) marks the limits of a general theory of complex adaptive systems with simple cellular automata whose questions are computationally irreducible.
  - No Wolfram citation.
- **Holland 1998, *Emergence: From Chaos to Order*.** OUP printing, [Google Books](https://books.google.co.uk/books?id=JINlW1XziBUC) snippets and contents. Chapter 7, “Constrained Generating Procedures”, has sections “Cellular Automata as cgp’s”, “A Simple Cellular Automaton” and “Gliders” (pp. 136–141).
  - p. 13: von Neumann, on an idea of Ulam’s, described a self-reproducing machine.
  - p. 136: Holland makes cellular automata an early test of whether cgp’s can model complex systems, noting they have proved useful tools for investigating complex systems.
  - p. 138: Conway’s Life.
  - Index: cellular automata, tiling of, pp. 194–201. Tony Curzon Price’s [JASSS review](https://www.jasss.org/1/4/review1.html) independently cites pp. 194–197 on Life’s gliders as an aggregate cgp.
- **Holland 2012, *Signals and Boundaries: Building Blocks for Complex Adaptive Systems*** (MIT Press). p. 48: the cellular automata introduced by Ulam and von Neumann provide spatial distribution, a simple physics on a discrete geometry. [Google Books](https://books.google.co.uk/books?id=hL34DwAAQBAJ).
- **SFI Adaptive Computation programme.** Mitchell, Hraber & Crutchfield 1993, “Revisiting the Edge of Chaos: Evolving Cellular Automata to Perform Computations” (Complex Systems 7:89; [arXiv adap-org/9303003](https://arxiv.org/abs/adap-org/9303003)), SFI working paper 93-03-014, funded under SFI’s Adaptive Computation programme.
  - It uses Holland’s genetic algorithm on cellular automata, following Packard 1988, “Adaptation toward the edge of chaos” (in Kelso, Mandell & Shlesinger (eds.), *Dynamic Patterns in Complex Systems*, pp. 293–301).
  - This is CA–CAS traffic, but mostly in the other direction (CAS method applied to CA). Its ideas also reach CAS through ALife and Complexity Science, so I did not use it as the anchor.

## What I could not verify

- **The full text of Holland 1962.** The ACM DL, the PDF and Semantic Scholar all returned 403; Crossref and OpenAlex carry no abstract. The reference list is verified; the abstract wording and the section-4 title are not.
- **The final contents page of *Essays on Cellular Automata* (1970)**, with page ranges. The reprint of the 1962 paper rests on Burks’s 1969 “Also in” announcement, the Google Books hit counts and Holland’s own 1975 citation. One search summary claimed pp. 296–319 for the reprint; I could not trace that to a source.
- **That von Neumann’s manuscript, as titled in Holland’s reference list, is Part II of *Theory of Self-Reproducing Automata* (1966).** Secondary search summaries say so; I did not see the 1966 contents page.
- **Holland 1995, *Hidden Order*,** on von Neumann’s self-reproducing machine (the brief’s lead). The Google Books edition has no preview, the archive.org search-inside returned 403, and Koza’s review (Artificial Life, 1996) does not mention it.
- **Gell-Mann 1994, *The Quark and the Jaguar*:** whether it discusses cellular automata. Previews are too limited; absence is not established.
- **The August 1986 SFI CAS workshop programme:** whether any cellular-automata talk was given.
- **Forrest & Mitchell 2016,** “Adaptive Computation: The Multidisciplinary Legacy of John H. Holland”, CACM 59(8):58–63 ([10.1145/2964342](https://doi.org/10.1145/2964342)). Returned 403. It likely describes the iterative-circuit-computer period and is the best single secondary source to check.

## Library list (print only)

1. Holland 1962, J. ACM 9:297–314: read §4 and the introduction for how the iterative circuit computer carries the theory; confirm the abstract wording.
2. Burks (ed.) 1970, *Essays on Cellular Automata*: the contents page, Holland’s chapters and their page ranges, and Burks’s introduction on why adaptive systems belong in a cellular-automata volume.
3. von Neumann 1966, *Theory of Self-Reproducing Automata* (ed. Burks): the Part II title.
4. Holland 1995, *Hidden Order*: index entries for von Neumann and cellular automata; whether Echo’s sites are a cellular space.
5. Gell-Mann 1994, *The Quark and the Jaguar*: index entry for cellular automata.
6. Waldrop 1992, pp. 161–166: Holland’s 1962 paper and the Logic of Computers group in full context; the exact title Waldrop gives.
7. Forrest & Mitchell 2016, CACM 59(8):58–63.
8. The SFI archive (or Waldrop’s chapter on it): the programme of the August 1986 Complex Adaptive Systems workshop.

## If the edge is adopted

- `docs/data-review.md` needs a row in the relationship table, and an entry in the section on years that precede the target.
- Any relationship counts in that file and in `CLAUDE.md` would change, for example “115 of the 119”, if the flag is left true.
- CAS currently has one parent, so the six-parent cap is not in play.
- A layout check is due: the edge adds a CA–CAS adjacency demand to the pinned lanes.
