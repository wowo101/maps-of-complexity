# Title marks in people and work notes

People and work notes now follow the descriptions’ convention: book-length titles in
asterisks, paper, article, chapter and talk titles in curly double quotes, journals,
publishers, conferences, series and software plain, straight quotes and apostrophes curly.
Only `note` fields changed, plus quote characters in nine work `title` fields.

## Counts

- `people.json`: 424 of 649 affiliation notes changed; 408 gained marks (298 book titles,
  170 quoted titles), 16 changed apostrophes or quote characters only.
- `works.json`: 27 of 150 notes changed; 15 gained marks (12 book titles, 3 quoted
  titles), 12 changed apostrophes or quote characters only. Nine titles had straight
  quotes or apostrophes made curly (W26, W51, W59, W135, W163, W165, W172, W179, W84).
- Checks: `tests/model.test.ts` passes (42 tests). A script compared both files with
  `HEAD`: with `*`, curly and straight quotes removed every note and title is identical,
  no field other than `note` (and `title` in works) differs, every note passes the
  well-formedness regex, no mark spans a quote mark, no straight quote remains.

## Left unmarked: undecided

- P16.0 (Bogdanov) “Tektology’s bi-regulator”: the theory or the book; P16.1, with its
  dates 1912–1917, is marked as the book.
- P82.0 (Dennis Meadows) “the Limits to Growth project”: a project named after the book.
- P243.0 (Fukushima) “Neocognitron”: the model’s name, also the first word of the paper’s
  title.
- P322.1 (Werbos) “Beyond Regression”: an unpublished Harvard PhD thesis (1974), later
  reprinted inside *The Roots of Backpropagation* (1994); neither a book in its own right
  nor a paper.
- P352.0 (Bellman) “Dynamic programming (1957)”: the method or the book; P352.1, with a
  capital P, is marked as the book.
- W87 “Proceedings” (NRC 1986): a short form of the proceedings’ title, left plain.
- W88 “SFI at 30”: an SFI news feature, left plain as a source name.

Descriptive paraphrases in title position were left plain because they do not reproduce
the title: P13.0 (field guide), P40.0/P382.0 (complexity leadership theory, lower case),
P88.0 (Anosov), P193.2 (EvCA, lower case; P283.1 has it capitalised and is quoted),
P263.0 (Lewis 2000), P347.1 (Selten 1980), P360.0 (Preiser et al. 2018), P401.0
(Rahmstorf 1995), P417.0 (Boltzmann machine learning), P451.1 (“Rising variance as
leading indicator”), P458.0 (internal model).

## Judgement calls worth a look

- Reports and working papers were treated as papers and quoted: “Leverage Points”
  (P89.0, Sustainability Institute 1999), “A Safe and Just Space for Humanity” (P230.0,
  Oxfam discussion paper), “Ecosystems, systems ecology and systems ecologists” (P143.0,
  ORNL-3957), “Exploring the science of complexity” (P35.0, ODI working paper), “The Swarm
  Simulation System” (P302.0, SFI working paper), “Complicated and complex systems”
  (P394.0, Romanow Commission paper).
- Book-length reports italicised, following the descriptions: *Biology of Cognition*
  (P174.1, BCL report), *Cybernetics of Cybernetics* (P162.1, von Foerster’s 1974 BCL
  volume; Mead’s 1968 paper stays “Cybernetics of cybernetics”, P266.1), *Earth System
  Science: Overview* (P124.0).
- Truncated titles quoted as they stand in the note: “Open problems” (P58.0), “Systems
  thinking: critical thinking skills” (P34.0), “Rising variance” (P404.1).
- Web pages cited as sources quoted: “Operations research” (W11, Wikipedia article),
  “Our story” (W160, SRC page).
- Scare-quoted terms that are not titles became curly single quotes: ‘holobiont’ (P2.0),
  ‘systems thinking’ (P34.0), ‘symbiogenesis’ (P242.0), ‘Blackett’s circus’ (P314.0),
  ‘new materialism’ (P375.0), ‘chaos’ (P424.0), ‘Gaia’ (W61). A single-quoted term
  inside a title is nested as in the relationships: “The ‘Anthropocene’”, “‘Earth system’
  analysis and the second Copernican revolution”.
- Series and reference-work names stay plain: Course of Theoretical Physics (P252.0),
  International Library of Systems Theory and Philosophy (P171.0), Cowles Monograph 13,
  Sociological Review Monograph 32, SFI Studies in the Sciences of Complexity, Clarendon
  Lectures, the Ehrenfests’ Encyklopädie article’s venue.
