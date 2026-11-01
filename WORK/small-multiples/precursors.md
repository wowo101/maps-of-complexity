# Early matches and precursors

## Drawn ancestors: the few older works a programme builds on

**A drawn ancestor is a work dated before the programme's start that the programme builds on**, at most four per
programme (`WORK/importance/biblio/scripts/ancestors.py` compiles `biblio/ancestors.json`, which `composite.py` reads;
`tests/ancestors.test.ts`):

- **every canon work older than the start** (`biblio/canon.json`), never cut;
- **a judged precursor the programme cites**: one of its canon works or another of its judged precursors has it among
  its references, and it is either among the most cited of its field and year (OpenAlex's top decile, the flag the
  counts use) or cited by at least two of those works;
- **the cap is four**, the most any programme draws from its canon alone (Complexity Science and Chaos Theory). The canon's ancestors come first, then the qualifying
  precursors by citations from the programme, top decile first, older first. A precursor that is a canon work, or a
  second record of one already drawn (same year, one title the other's start), is not drawn again.

Every judged precursor stays out of every count, as its verdict in `exclusions/<id>.txt` says; the ones that do not
qualify are only not drawn. 67 ancestors are drawn, on 27 programmes; the rule changes nothing in `index.json` but
the `ancestors` lists.

**The citation test runs on the cache, which holds every canon reference list OpenAlex has.** Of the 230 canon works
of the 19 programmes with judged precursors, 141 have references in the cache and 82 an empty list (76 of them
books, whose OpenAlex records list no references); 7 have no OpenAlex record. `scripts/canon_refs.py` lists the
records the cache lacks and fetches them, one free singleton request each through `net.py` (137 requests, 0
credits, 2026-10-20). Where a programme's canon lists no references
a precursor qualifies only through the programme's other precursors. Bayesian Brain's nine precursors are cited by
none of its eleven canon works with references nor by each other, so they draw none (Bülthoff & Yuille 1991 and
Young, Landy & Maloney 1993 among them, both top decile).

The ancestors per programme (each canon work marked; a precursor with the works that cite it):

- **General Systems Theory** (1949): Bogdanov 1912, *Tectology* (canon; before 1925, so the river does not
  draw it).
- **Systems Thinking** (1968): none; Vickers 1963 is cited by none of its works.
- **Complexity Science** (1972): Weaver 1948, “Science and Complexity”; Jacobs 1961, *The Death and Life of
  Great American Cities*; Simon 1962, “The Architecture of Complexity”; Kauffman 1969, “Metabolic Stability and
  Epigenesis in Randomly Constructed Genetic Nets” (all canon). Weaver 1962 and Frank 1970 are cited by none.
- **Chaos Theory** (1975): Hadamard 1898 (not drawn, before 1925), Lorenz 1963, Mandelbrot 1967, Ruelle &
  Takens 1971 (all canon). Ruelle 1972 is cited by none.
- **Complex Adaptive Systems** (1986): Holland 1962, Buckley 1968, Holland 1975 (all canon).
- **Network Science** (1998): Erdős & Rényi 1960, Price 1965, Price 1976 (all canon).
- **Agent-Based Modelling** (1990): Schelling 1971, “Dynamic models of segregation” (canon).
- **Social Systems Theory** (1951): none; Schneider 1949 is cited by none.
- **Bayesian Brain** (1995): Hinton & Zemel 1994 (canon); its nine precursors are cited by none of its works.
- **Dissipative Structures & Synergetics** (1967): Ashby 1947, von Foerster 1960 (canon).
- **Predictive Processing** (1999): Gregory 1980, “Perceptions as hypotheses” (canon).
- **Phase Transitions & Critical Phenomena** (1937): Ising 1925, Peierls 1936 (canon). Tapp, Steacie & Maass
  1933 and Booth & Willson 1935 are cited by none.
- **Artificial Life** (1987): Barricelli 1963, Langton 1984, Braitenberg 1984 (canon); Langton 1986, “Studying
  artificial life with cellular automata”, precursor, cited by three canon works (Langton 1990, Bedau, McCaskill, Packard and others
  2000, Bedau 2003), outside the top decile.
- **Complexity Economics** (1987): none; Arthur's working paper of 1983 is cited by none of the cached canon
  records (they cite the published paper of 1989).
- **Basal Cognition & Diverse Intelligence** (2015): Lyon 2006, “The biogenic approach to cognition”, and van
  Duijn, Keijzer & Franken 2006, “Principles of minimal cognition” (canon); Levin 2007, “Large-scale biophysics: ion
  flows and regeneration”, cited by ten of its precursors; Blackiston, Adams, Lemire, Lobikin & Levin 2010, instructor
  cells' membrane potential converting melanocytes, top decile, cited by two canon works (TAME 2022 among them) and
  eight precursors. Eleven more qualify and are over the cap (Pai and others 2011 on eye patterning and Vandenberg and
  others 2011, each cited by eight; Adams 2008; Levin, Buznikov & Lauder 2006; Levin's papers of 2012–14 among them).
- **Symbiogenesis & Holobiont Biology** (1967): Mereschkowski 1905, Kozo-Polyansky 1924, Wallin 1927 (canon,
  the first two before 1925 and not drawn). Barricelli 1963 is cited by none (it is Artificial Life's canon).
- **Ecological Anthropology** (1963): Steward 1955, Frake 1962 (canon).
- **Actor-Network Theory** (1986): Law & Lodge 1984, *Science for Social Scientists* (canon); Callon 1984 is in
  the canon (as of 1986).
- **More-than-Human Anthropology** (2000): Descola 1994, Viveiros de Castro 1998 (canon).
- **Assemblage Theory & New Materialism** (1997): Deleuze & Guattari 1980 (canon).
- **Complex Thought & Critical Complexity** (1977): Morin 1973, *Le Paradigme perdu* (canon).
- **Dynamic Systems Approach to Development** (1987): Thelen, Fisher & Ridley-Johnson 1984 (canon).
- **Extended Evolutionary Synthesis** (2007): Laland, Odling-Smee & Feldman 1996, “The evolutionary
  consequences of niche construction: a theoretical investigation using two-locus theory”, cited by 15 of its
  precursors; Laland, Odling-Smee & Feldman 1999, “Evolutionary consequences of niche construction and their
  implications for ecology”, cited by 11; Odling-Smee, Laland & Feldman 2003, *Niche Construction*, and West-Eberhard
  2003, *Developmental Plasticity and Evolution* (canon). Seventeen more qualify and are over the cap.
- **Biosemiotics** (1992): Sebeok 1965, “Zoosemiotics: Juncture of Semiotics and the Biological Study of
  Behavior”, and Sebeok 1972, *Perspectives in Zoosemiotics* (canon); Sebeok 1965, “Animal Communication” (*Science*),
  top decile, cited by one precursor (Ramsay, “Time, space, and hierarchy in zoosemiotics”, 1969).
- **Ecological Economics** (1989): Georgescu-Roegen 1971, *The Entropy Law and the Economic Process*; Daly
  1977, *Steady-State Economics*; Martínez-Alier 1987, *Ecological Economics* (canon); Daly 1973, *Toward a
  Steady-State Economy*, top decile, cited by two precursors of 1987. One more qualifies and is over the cap (Daly 1980,
  *Economics, Ecology, Ethics*).
- **Econophysics & Sociophysics** (1995): Osborne 1959, “Brownian Motion in the Stock Market”, top decile, cited by
  Mantegna & Stanley 1995; Cox 1989 on voter-model consensus times and Weidlich 1991, “Physics and social science –
  the approach of synergetics”, top decile, cited by Castellano, Fortunato & Loreto 2009; Cox & Durrett 1991,
  “Nonlinear Voter Models”, top decile, cited by a precursor of 1992. Galam, Gefen & Shapir 1982, the first paper named
  sociophysics, is cited by one of the programme's works and outside the top decile, so it is not drawn.
- **Embodied & Extended Cognition** (1991): Brown, Collins & Duguid 1989, “Situated Cognition and the Culture of
  Learning”, top decile, cited by the anchored-instruction paper of 1990, a precursor.
- **Cultural Evolution** (1981): Feldman & Cavalli-Sforza 1976 (canon); Cavalli-Sforza & Feldman 1973 and 1975, models
  for cultural inheritance, and Durham 1976, “The adaptive significance of cultural behavior”, each top decile and
  cited by the precursors of 1975–80.
- **Urban Complexity & Scaling** (1994): Batty & Longley 1987, “Fractal-based description of urban form”;
  Batty, Longley & Fotheringham 1989, “Urban growth and form: scaling, fractal geometry, and diffusion-limited
  aggregation”, cited by four precursors; Fotheringham, Batty & Longley 1989, “Diffusion-limited aggregation and the
  fractal nature of urban growth”; Batty 1991, “Generating urban forms from diffusive growth”; all top decile.
  Longley, Batty & Shepherd 1991, “The size, shape and dimension of urban settlements”, top decile and cited once,
  is over the cap; the other four are cited by none (White & Engelen 1993 and Batty & Kim 1992 among them).
- **Collective Behaviour** (1995): Pitcher 1983, “Heuristic definitions of fish shoaling behaviour”, cited by
  Vicsek & Zafeiris 2012 (canon); Deneubourg & Goss 1989, “Collective patterns and decision-making”, cited by four
  canon works (Toner & Tu 1995, Sumpter 2006 and 2010, Vicsek & Zafeiris 2012); both top decile. Niwa's two papers
  on fish schooling (1993, 1994) are cited by none.

Each precursor's fate – drawn, in the canon, a second record, not cited, cited once outside the top decile, over the
cap – is in `biblio/ancestors.json` (`not_drawn`): 148 not cited, 4 cited once outside the top decile, 30 over the
cap, 11 in the canon. The sections below record how the matches before each start were judged.

## Matches before each start

**Every work a programme's query matches from 1925 to the year before its start is judged**, all but three of
1970 for Autopoiesis & Enactivism: across the 50 programmes 891 works, 616 false matches, 249 precursors and 26 kept
as the programme's own work or applications (the method page prints the counts, which `tests/method.test.ts`
derives from the data). Off-topic works and
precursors are out of every count but the precision samples (`WORK/importance/composite/README.md`, L1); the
lists are `WORK/importance/biblio/exclusions/<id>.txt` (programmes 1 and 52 match nothing before their start),
compiled by `scripts/exclusions.py`.

- **A precursor develops, before the programme existed, an idea it later took up; a keyword is not enough.**
  The doubtful verdicts were read again with their records: Vickers 1963 (appreciative systems, which soft
  systems took up), Schneider 1949 (in the Parsonian line before *The Social System*), Barricelli 1963
  (symbiogenesis tested numerically), the 1999 review of Abram's book, Andrew's 1980 review naming complex
  adaptive systems cybernetics' central theme. Callon's scallops paper of 1984 is a precursor of Actor-Network
  Theory's 1986 start and in its canon, so it draws no second mark.
- **Unclear verdicts are off-topic**: 19 works with no abstract exposed and no visible match, a later record's
  keywords (agent-based modelling on a 1972 economic history, predictive coding on visual-cortex papers of
  1987–93, active inference on a 2003 paper), or a misdated record (an artificial-life traffic simulation dated
  1970).
- **Core work judged before a start that later moved is a precursor**: Ruelle's strange attractors of 1972 for
  Chaos Theory (start 1975), and Tapp, Steacie and Maass's critical-point densities of 1933 for Phase Transitions.
  The works between an old and a moved start were listed and judged too (`exclusions/{8,16,22,26,29}.list.json`):
  Chaos Theory's three of 1973–74 and Cellular Automata's Löfgren 1958 (von Neumann's reliable switching
  automata, not cellular ones) off-topic, Bayesian Brain's Barrett, Yao and Rolland 1992 (human observers against
  the Bayesian ideal observer) a precursor. Autopoiesis & Enactivism's three further works of 1970 that OpenAlex
  counts are in no list and stay counted.
- **Applications and core work before the start stay counted**: outside Diverse Intelligence, Network Science's
  three social-network applications of 1993–96, Bayesian Brain's three observer-model applications, Complex
  Adaptive Systems' three uses of Buckley's concept, and one each for More-than-Human Anthropology, Complex
  Thought & Critical Complexity and the Dynamic Systems Approach to Development (`composite/README.md`, L6).
- **Pipeline order**: `exclusions.py`, `series.py`, `early.py`, `noise.py`, `case_tags.py --apply`,
  `composite.py`, `trajectories.py`, `pnpm river-index`, then `pnpm river-solve`. `early.py` subtracts only the
  excluded works its count covers and checks that no decade holds fewer matched works than judged ones (it had
  subtracted works only cited and works beyond the sample's window, leaving decades at −1).
- **Phase Transitions' 1930s decade** held one judged top-decile work, the 1933 experiment, which as core set
  the decade's core share to 1; as a precursor it is out, and the decade takes the era's core share. With the
  abstract drift corrected by the programme's own coverage (2026-10-21), G holds a tenth of its maximum from
  1936 to 1957, so the measured emergence is the start, 1937 (range 1935–1948).
- **A decade's correction no longer pools pre-start noise with the programme's own works**, and removing the
  noise lowers the early decades' precision less, so every programme's I and G sit up to about 3 % lower through
  the indicator scales than with the noise in.

## Operations Research's 1940s, judged in full

Operations Research & Systems Analysis is a discipline; its measurement is kept as a record and drawn nowhere.
Its start is 1937 (Bawdsey), so its matched works of 1937–49 are its own; one matched work lies before it from
1925 on (a misdated 1932 record). Every matched work of the 1940s is judged (Wolfgang, 2026-10-18), because the
early-tail sample's one judged top-decile work, Lack & Varley 1945, an application, had set the whole decade's
top-decile core share to 0 and kept G near zero until 1950. `WINDOW_END = {"37": 1949}` in
`WORK/importance/biblio/scripts/early_sample.py` extends the sample's window to 1949 (one 1948 top-decile work no
longer matches in OpenAlex's listing and stays unjudged). The verdicts are in `early/judgements/37.v3.txt`, by the
rubric of OR's top-decile verdicts: core is the programme's own practice and method (the wartime and military
groups, the field's accounts of itself, its methods, its meetings and institutions); an application takes OR to
another field's question (civil air traffic, agriculture, ornithology); off-topic is a passing mention or a wrong
record; no precursor is possible after the start. **21 core, 4 applications, 21 off-topic**; top decile 4 core of 6
(Kittel 1947, Horvath 1948, Goodeve 1948 and “Peacetime Implications of Operations Research” 1948), off-topic share
0.457. Measured: seed 1937, emergence 1944, peak 1956–1972, last at a quarter in 1993; first by uptake.

### The judged works of the 1940s

The reasons as recorded in `early/judgements/37.v3.txt`.

- **1942, off-topic** – `W1968584371`: Bragg, physicists after the war (Nature 1942): the training and employment of physicists, no abstract; operational research in passing.
- **1944, off-topic** – `W307347773`: misdated: a later OR-model report (Benson and Gurel) on a 1944 record.
- **1944, off-topic** – `W4249538985`: scientific personnel in the aircraft industry (Nature 1944): staffing, no abstract; operational research in passing.
- **1945, application** – `W2030947458` (top decile): Lack and Varley, detection of birds by radar (Nature 1945; re-checked 2026-10-18): an ornithological result of the wartime radar work, OR's practice taken to another field's question; no abstract.
- **1945, off-topic** – `W4231951794`: Adam Hilger Ltd.'s research and development (Nature 1945): an instrument firm, no abstract; operational research in passing.
- **1945, off-topic** – `W4237193388`: Nature's announcements column (Association of Scientific Workers), no abstract: operational research named in passing.
- **1945, off-topic** – `W4256504537`: Nature's announcements column (Air Ministry, Royal Observatory, Admiralty), no abstract: operational research named in passing.
- **1946, core** – `W4206739821`: Morse and Kimball, Methods of Operations Research (1946): the wartime OR group's methods text.
- **1946, off-topic** – `W4243081822`: botanist's biography; operational research in passing.
- **1946, core** – `W4254662959`: award to the chief of the 9th Bombardment Division's Operational Research Section (Radiology 1946): the abstract reports the section's work on lead crews, bridge interdiction and bombing accuracy, the wartime practice itself.
- **1946, off-topic** – `W4256260584`: radar observation of meteors; operational research in passing.
- **1947, off-topic** – `W2001534705`: Carter, the efficiency of universities (Higher Education Quarterly 1947): university productivity; the abstract names operational research once, beside common sense.
- **1947, off-topic** – `W2014530350`: misdated: Weathersby and Balderston on PPBS in higher-education planning, a 1970s paper (PPBS dates from the 1960s, 26 references) on a 1947 record.
- **1947, core** – `W2093141081` (top decile): Kittel, the nature and development of operations research (Science 1947, top decile): the field's account of itself.
- **1947, core** – `W2430884133`: Watson-Watt and Wansbrough-Jones, operational research in war and peace (Nature 1947): the wartime practice and its peacetime course.
- **1947, off-topic** – `W4205750806`: Committee on Industrial Productivity (Nature 1947): a government committee's notice, no abstract; operational research in passing.
- **1947, off-topic** – `W4248316464`: tube both heats and cools air (J. Franklin Inst. 1947): an air-conditioning note carrying another record's optimisation keywords, no abstract: wrong record.
- **1948, off-topic** – `W2072883736`: Weintroub's review of Science at War (Nature 1948): Britain's wartime science, of which operational research is one part beside radar, the atomic bomb and naval science; no abstract.
- **1948, core** – `W2086723132` (top decile): Horvath, operations research as a scientific basis for executive decisions (Am. Stat. 1948, top decile): the method and its claim.
- **1948, core** – `W2120965607`: Morse, mathematical problems in operations research (Bull. Am. Math. Soc. 1948): the method's mathematics.
- **1948, application** – `W2124941957`: Bowen, operational research into the air traffic problem (J. Navig. 1948): the abstract takes Goodeve's wartime OR to civil air traffic, OR taken to another field's question.
- **1948, off-topic** – `W2326869079`: Canadian chemistry (C&EN 1948): a laboratory visit; the abstract names a liaison group's "operational research" experience in passing.
- **1948, core** – `W2412834636`: C. F. G. (Goodeve), operational research in the research associations (Nature 1948): the practice's spread into industrial research, the field's own organisation.
- **1948, core** – `W4213290083`: present and future of operational research (Nature 1948): the field's account of itself.
- **1948, core** – `W4233649845`: methods of operational research (Nature 1948): the field's methods.
- **1948, core** – `W4240091310`: Waddington, operational research (Nature 1948): the wartime practice, U-boat warfare among its keywords.
- **1948, core** – `W4245332345` (top decile): Goodeve, operational research (Nature 1948, top decile): the wartime practice and its industrial uses, the field's account of itself.
- **1948, off-topic** – `W4245896306`: Stratton's appointment as Deputy Scientific Adviser to the Army Council (Nature 1948): a personal notice, no abstract; operational research in passing.
- **1948, core** – `W4247339557` (top decile): peacetime implications of operations research (Am. Stat. 1948, top decile): the field's account of itself.
- **1948, core** – `W4250379770`: the Operational Research Club (Nature 1948): the field's own society and its meetings.
- **1948, core** – `W4250627799`: Goodeve, operational research (Nature 1948, a second item): the field and its open problems.
- **1948, off-topic** – `W4251978463` (top decile): Mott, university physics in England (Physics Today 1948, top decile): the abstract names operational research once, among the wartime uses of physicists.
- **1948, core** – `W4252713105`: operations research (Physics Today 1948): the abstract reports a General Research Office set up at Johns Hopkins to apply scientific analysis to military problems, the practice's own institution.
- **1948, core** – `W4253268336`: Yates, operational research (Nature 1948): the field and its statistics, no abstract.
- **1948, off-topic** – `W4254223954`: Anderson's Messel Medal address on British research (C&EN 1948): government science; the abstract names operational research once.
- **1948, off-topic** – `W4256244119`: Varley's appointment to the Hope Professorship of Zoology (Nature 1948): a personal notice, no abstract; operational research in passing.
- **1948, core** – `W4300940954`: Blackett, operational research (1948, PubMed record): one of the wartime groups' leaders on the field.
- **1948, core** – `W4301848223`: Goodeve, operational research (1948, PubMed record): the field's account of itself.
- **1949, application** – `W2337821259`: Bell, operational research into air traffic control (J. R. Aeronaut. Soc. 1949): the abstract takes OR to civil airport congestion, another field's question.
- **1949, application** – `W2409877625`: Preuschen, operational research in German agriculture (1949, PubMed record): OR taken to farm work and management.
- **1949, off-topic** – `W4234120689`: Scientific Civil Service promotions (Nature 1949): a staffing notice, no abstract; operational research in passing.
- **1949, off-topic** – `W4235700366`: Wilsdon at the Wool Industries Research Association (Nature 1949): a personal notice, no abstract; operational research in passing.
- **1949, off-topic** – `W4240557245`: Committee on Industrial Productivity (Nature 1949): a government committee's notice, no abstract; operational research in passing.
- **1949, core** – `W4244604594`: operational research: meetings at Manchester (Nature 1949): the field's own meetings.
- **1949, core** – `W4247819799`: a summary of operational research in the Naval Air Training Command (1949): a military OR group's report, the practice itself.
- **1949, core** – `W4249786883`: operational research in industry (Nature 1949): the practice's spread into industry, the field's account of itself.

## Phase Transitions' start, 1937

Wolfgang set the start to 1937 (2026-10-18) with Landau's 1937 theory of phase transitions in the canon (evidence:
`WORK/phase-transitions-start.md`; reason: `docs/data-review.md`, its bullet).

- **Listed and judged.** The matches of 1935–36 (`exclusions/22.list.json`): four of 1935, none of 1936, none in
  the top decile. Egerton & Ubbelohde and Neumann & Aivazov, critical phenomena in the oxidation and
  self-inflammation of hydrocarbons (Nature 1935), are off-topic, ignition limits in combustion; so is a Nature
  “Societies and Academies” list. Booth & Willson, critical phenomena of the system argon–boron trifluoride (J. Am.
  Chem. Soc. 1935), is a precursor, critical points of a gas mixture in the line of Kuenen's experiments and of
  Tapp, Steacie & Maass 1933.
- **Canon.** Landau 1937 is one canon work in two parts, as his Collected Papers print it (no. 29): part I
  (`W3129339083`) the primary record, part II (`W2587800796`) and the English translation of 1965 (`W2336209363`) its
  aliases (`../importance/biblio/canon_overrides.json`). Peierls 1936, before the start, is an ancestor and not among
  the canon's years.
- **Measurement.** G relative to its maximum: 0.16–0.18 in 1937–41, 0.10–0.12 in 1944–47, 0.10–0.19 to 1957;
  the measured emergence is 1937 (range 1935–1948), on the index of 2026-10-21 (`docs/data-review.md`, its
  bullet). On the title-ratio drift correction it replaced, G dipped to 0.098 in 1941 and the emergence was 1950.

## The precursors outside Diverse Intelligence

All 27; of these only Langton 1986 is drawn as an ancestor (above), and Callon 1984 is a canon work; reasons as recorded in
`exclusions/<id>.txt`.

- **Systems Thinking** (1968), 1963 – `W4239554095`: Vickers's appreciative behaviour (1963), the appreciative-systems idea Checkland's soft systems later took up; matched through stray modern keywords
- **Complexity Science** (1972), 1962 – `W2005428437`: Weaver 1962 on problems of simplicity, disorganised and organised complexity: the concept complexity science took up
- **Complexity Science** (1972), 1970 – `W2982433520`: Lawrence K. Frank on organised complexities (1970): Weaver's concept extended to social and biological problems
- **Chaos Theory** (1975), 1972 – `W1667871771`: Ruelle, strange attractors as a mathematical explanation of turbulence (Lect. Notes Phys. 1972): the strange attractor of Ruelle and Takens 1971, before chaos theory named itself (Li and Yorke 1975)
- **Complex Adaptive Systems** (1986), 1980, top decile – `W1966383018`: 1980 review naming complex adaptive systems the central theme of cybernetics: adaptive-systems precursor
- **Complex Adaptive Systems** (1986), 1983 – `W3139802886`: Goldberg's 1983 dissertation with genetic algorithms and a learning classifier system for pipeline control: develops Holland's classifier systems before the programme
- **Complex Adaptive Systems** (1986), 1984 – `W2065776780`: exposition of Buckley's open-systems theory of society as a complex adaptive system (1984), the sociological line the term came from
- **Complex Adaptive Systems** (1986), 1985 – `W1707788465`: Goldberg 1985 rule learning with genetic algorithms in a learning classifier system: classifier-system method before the programme
- **Agent-Based Modelling** (1990), 1989, top decile – `W1988348070`: Smith and Huston's theory of plant-community dynamics (1989), built on an individual-based forest model
- **Agent-Based Modelling** (1990), 1989 – `W2028866198`: Rogers's reply to Lomnicki and Sedziwy (1989) in the debate on individual differences and population dynamics, the ecology of individuals that individual-based modelling took up
- **Social Systems Theory** (1951), 1949 – `W2424468355`: Schneider on psychiatric views of freedom and the theory of social systems (1949), in the Parsonian line before The Social System
- **Bayesian Brain** (1995), 1990 – `W1584471444`: Bayesian models for seeing shape and depth (1990)
- **Bayesian Brain** (1995), 1991, top decile – `W2034813979`: Shape-from-X: psychophysics and computation (1991)
- **Bayesian Brain** (1995), 1991 – `W4255657430`: Shape from X (1991, second record)
- **Bayesian Brain** (1995), 1992 – `W2117863806`: human detection against an ideal Bayesian observer in inhomogeneous backgrounds (1992): ideal-observer analysis the programme took up
- **Bayesian Brain** (1995), 1992 – `W4321261938`: Barrett, Yao and Rolland, efficiency of human observers relative to linear-discriminant models (OSA 1992): human detection measured against the Bayesian ideal observer, the ideal-observer analysis the programme took up
- **Bayesian Brain** (1995), 1992 – `W4321262844`: combining multiple cues to spatial location (1992): reliability-weighted cue combination
- **Bayesian Brain** (1995), 1993, top decile – `W2141299556`: perturbation analysis of depth from texture and motion cues (1993)
- **Bayesian Brain** (1995), 1993 – `W2517370538`: shape from texture: ideal observers and human psychophysics (1993)
- **Bayesian Brain** (1995), 1994 – `W802687524`: psychophysical support for a Bayesian framework of depth-cue integration (1994)
- **Phase Transitions & Critical Phenomena** (1937), 1933, top decile – `W2094713084`: Tapp, Steacie and Maass, density of a vapour in equilibrium with its liquid near the critical temperature, with a review of a century's theory of critical phenomena (Can. J. Res. 1933): experiment before Peierls 1936
- **Phase Transitions & Critical Phenomena** (1937), 1935 – `W2325209129`: Booth and Willson, critical phenomena of the system argon–boron trifluoride (J. Am. Chem. Soc. 1935): critical points of a binary gas mixture, in the line of Kuenen's experiments, before Landau 1937
- **Artificial Life** (1987), 1986 – `W2001024377`: Langton's studying artificial life with cellular automata (1986), the programme's immediate precursor
- **Complexity Economics** (1987), 1983, top decile – `W2338267152`: Arthur, competing technologies and historical small events (1983 working paper): the increasing-returns argument before the SFI programme
- **Symbiogenesis & Holobiont Biology** (1967), 1963 – `W3011244588`: Barricelli's numerical testing of evolution theories (1963): symbiogenetic evolution simulated
- **Actor-Network Theory** (1986), 1984, top decile – `W2167757977`: Callon, some elements of a sociology of translation (1984/86): the scallops paper, the programme's founding precursor
- **More-than-Human Anthropology** (2000), 1999 – `W2161451571`: review of Abram's book grounding language in a sensuous, more-than-human world (1999), the notion the programme took up

## Diverse Intelligence, judged afresh

- **Identified.** One list request (`scripts/exclusions.py --list 39 1800 2014`, 10 credits) returned all 67 works
  dated before 2015, with the same per-year counts as `series.json` (1968, 1970, four in 1983, 1984, 1986, 1989, 1992,
  then 57 from 1995 to 2014). Authors, venue and references came from free OpenAlex singletons, abstracts from the
  cache where OpenAlex exposes one; it exposes none for most of the pre-1995 works, which matched through hidden
  abstracts. Citation evidence: which of the 67 the canon's 12 records and the later pre-2015 works cite.
- **Judged** off-topic (a false match: another sense, a wrong or misdated record, no visible match, one framing
  sentence) or precursor (develops, before the programme existed, an idea it later took up: bioelectric control of
  form, minimal or basal cognition). Four works are neither: two papers, two records each, that apply the precursor
  tradition's ideas to another question (communication between synthetic and natural cells, 2013; active perception
  in vascular patterning, 2014). They stay in the counts, as the early-tail rubric files such work (an application
  before the seed). One verdict of the early-tail pass is reversed: Enlow 1968 on Wolff's law, called a precursor
  there, is off-topic here; its subject is bone remodelling under load, the bioelectric link is a keyword, and nothing
  in the programme's later literature cites it. Rose 1970 is the one pre-1995 work the programme's own line cites
  (Levin, Buznikov and Lauder 2006).
- **The ten works behind the early bumps** (1968–1992): six off-topic – Enlow's orthodontics paper; Hewitt's
  *Georgian Syntax*, a top-decile linguistics record; a 1983 pharmacology paper on Pavlovian conditioning carrying
  another record's “basal cognition” keywords; Saier and Jacobson's chapter on microbial differentiation and a
  review of their book; Rink and Jacob on calcium oscillations, top decile, with another record's morphogen keywords.
  Four precursors – Rose 1970 on bioelectric fields setting the polarity of regeneration in Tubularia; Borghi and
  others 1983 on bioelectrical polarity in Acetabularia; Hall 1983 on bioelectricity and cartilage; Miwa and
  Kushihashi 1992 on bioelectric potentials that fluctuate before a shoot forms.
- **Also out of C:** the two works dated before 2006 that cite the canon (`--cites 39 2006`, 1 credit): a paper in
  *Contrastes* filed under 1970 that cites van Duijn, Keijzer and Franken 2006 (misdated), and Stewart and Coutinho
  2004, linked to Lyon's paper of 2006 before it appeared. The first was the whole of the 1970 bump in I.

### The mechanism, in `WORK/importance/biblio/`

- `exclusions/<id>.txt` (39's, for example): one line per work, `<work id> <o|p> <reason>`, and `= <id> <title>` for the title an
  ancestor is drawn with (one garbled record title; the conference record of van Duijn, Keijzer and Franken 2006,
  drawn as the same mark as the journal paper). `exclusions/39.list.json` holds the listed records.
- `scripts/exclusions.py` compiles `exclusions.json`: each work's year and top-decile flag from the record the
  counts were taken beside, its authors, venue and references (C membership is a reference to a canon ID), and the
  counts to subtract per year.
- `series.py` subtracts them from `P_all`, `P_top10` and `C` and records what it took per programme
  (`excluded`); `early.py` and `noise.py` keep the verdicts, flag the works `excluded` and leave them out of counts
  and tallies; `case_tags.py --apply` skips them; `scripts/ancestors.py` draws the few the programme cites as
  ancestors (above), one mark per work. A rerun from the cache
  reproduces all of it; the other programmes' files (`exclusions/<id>.txt`) work the same way.

### Precursors enter the dataset as ancestors, not as `works.json` entries

Precursors are not `src/data/works.json` entries anchored to the programme; the dataset has no such form:
`src/lib/model.ts` rejects a work dated outside its anchor's span (“year … lies outside …”), so no work in
`works.json` is older than its anchor. The precursor works `works.json` does hold (Lorenz 1963, Ruelle and Takens
1971, Ising 1925) are anchored to the discipline they came from, with a note naming the programme they preceded;
Diverse Intelligence has no such discipline on the map (neither developmental biology nor embodied cognition is a
paradigm). The form that exists for works older than a programme is the **ancestor**: canon works dated before the
seed, which `composite.py` keeps out of G and lists as `ancestors`, and which the river draws as marks on a thread
into the band, with the tooltip “Precursor of Diverse Intelligence (year), title”. The few precursors a
programme cites follow that pattern (above), taken from `exclusions.json` rather than the canon, so that citations
*to* them stay out of C (a canon ancestor's citations count). Diverse Intelligence has four ancestors: Lyon 2006 and
van Duijn, Keijzer and Franken 2006 from the canon, Levin 2007 and Blackiston and others 2010 from its precursors. Holding them in `works.json`
instead would need a model change: a precursor work allowed before its anchor's start, and a way to draw it on the
timeline.

## The judged works of Diverse Intelligence

All 67 matched works dated before 2015, and the two citing records; the reasons as recorded in `exclusions/39.txt`.

- **1968, off-topic** – `W2011905369` (no abstract exposed): Enlow, Wolff's law and the factor of architectonic circumstance (Am. J. Orthod. 1968): bone remodelling under load; piezoelectricity only in the keywords, no abstract, cited by no later matched work.
- **1970, off-topic** – `W159177361` (not matched; cites the canon): Diéguez Lucena, cognitive systems and mental representations from an evolutionary perspective (Contrastes), dated 1970 but citing van Duijn, Keijzer and Franken 2006: a misdated record, out of C.
- **1970, precursor** – `W2022050663`: Rose, differentiation in regenerating Tubularia needs a bioelectric field whose polarity sets the polarity of morphogenesis (Am. Zool. 1970); cited by Levin, Buznikov and Lauder 2006.
- **1983, off-topic** – `W1543817630` (top decile, no abstract exposed): Hewitt, Georgian syntax (Lingua 1983): linguistics, no abstract, wrong record.
- **1983, precursor** – `W2006769369` (no abstract exposed): Borghi, Puiseux-Dao, Durand-Clément and Dazy, morphogenesis and bioelectrical polarity in Acetabularia (Plant Sci. Lett. 1983).
- **1983, off-topic** – `W2034810500` (no abstract exposed): Cunningham, Crabbe and Rigter, Pavlovian conditioning of drug-induced temperature changes (Pharmacol. Ther. 1983): behavioural pharmacology; 'basal cognition' and 'gene regulatory networks' are keywords of another record.
- **1983, precursor** – `W209997589` (no abstract exposed): Hall, bioelectricity and cartilage (in *Cartilage*, 1983): electrical control of skeletal growth.
- **1984, off-topic** – `W60216148` (no abstract exposed): Saier and Jacobson, molecular events accompanying morphogenesis (chapter, 1984): microbial differentiation; 'bioelectrical activity' in the keywords only.
- **1986, off-topic** – `W644421021` (no abstract exposed): review of Saier and Jacobson's *The Molecular Basis of Sex and Differentiation* (J. Steroid Biochem. 1986): microbial differentiation.
- **1989, off-topic** – `W2050890071` (top decile, no abstract exposed): Rink and Jacob, calcium oscillations in non-excitable cells (Trends Neurosci. 1989): cell signalling; the morphogen and organiser keywords are another record's.
- **1992, precursor** – `W2331464686`: Miwa and Kushihashi, bioelectric potentials on callus and root fluctuate before a shoot forms (Trans. JSME C 1992).
- **1995, off-topic** – `W2016832600`: Hentschel and Fine, neuronal morphogenesis as diffusion-limited growth (Fractals 1995): bioelectric in the sense of neural excitability.
- **1995, precursor** – `W2025429547`: Lanz and McFarland, representation, goals and minimal cognition in animal robotics (Int. Stud. Philos. Sci. 1995).
- **1996, precursor** – `W771341` (no abstract exposed): Vanden Driessche and others, the plasma membrane of Acetabularia as an integrating function in morphogenesis (chapter, 1996).
- **1997, off-topic** – `W2257067548`: ART neural network for mammograms (1997): 'high level cognition', no match visible.
- **1999, off-topic** – `W2166267710`: Newsome and Stein-Aviles, primate models of visually based cognition (ILAR J. 1999): 'based cognition' stemmed onto basal cognition.
- **1999, off-topic** – `W4243963317`: introduction to an ILAR issue on vision research (1999): no match visible.
- **2000, precursor** – `W2475143732` (no abstract exposed): Lanz and McFarland, philosophical perspectives on representation, goals and cognition (chapter, 2000), minimal cognition.
- **2001, precursor** – `W2011566031` (no abstract exposed): Shang, electrophysiology of growth control: organisers as bioelectric singularities (Life Sci. 2001), though framed by acupuncture.
- **2002, off-topic** – `W1831746381`: expert system for switching sequences in substations (2002): 'cognition model' in the engineering sense.
- **2002, off-topic** – `W2097192380` (top decile): multielectrode recording of cortical networks in vitro (2002): bioelectric in the sense of neural firing.
- **2003, precursor** – `W2019819764`: Keijzer, making decisions does not suffice for minimal cognition (Adapt. Behav. 2003); cited by van Duijn, Keijzer and Franken 2006.
- **2004, off-topic** – `W2112983186` (not matched; cites the canon): Stewart and Coutinho, the affirmation of self (Artif. Life 2004), linked to Lyon's paper of 2006 two years before it appeared: a wrong reference, out of C.
- **2005, precursor** – `W1525870543` (no abstract exposed): Ponticorvo and Miglino, action-based cognition in robots without sensors (2005), minimal cognition.
- **2006, precursor** – `W2010142066` (top decile): Levin, Buznikov and Lauder, of minds and embryos: serotonergic controls of pre-neural morphogenesis (Dev. Neurosci. 2006); cited by the canon (TAME 2022).
- **2006, off-topic** – `W2013806241` (no abstract exposed): Loehlin, review of a book on human ability (Intelligence 2006): multiple intelligences, another sense.
- **2006, precursor** – `W2102283162` (no abstract exposed): Levin, Adams and others, bioelectrical controls of morphogenesis (Dev. Biol. 2006).
- **2006, precursor** – `W2141442097` (top decile): van Duijn, Keijzer and Franken, principles of minimal cognition (Adapt. Behav. 2006); already in the canon, older than the seed.
- **2006, precursor** – `W3006185881` (top decile): strategies and techniques for investigating biophysical signals in patterning (chapter, 2006).
- **2006, precursor** – `W3023222503` (no abstract exposed): van Duijn, Keijzer and Franken, principles of minimal cognition (ECAL 2006, the conference record).
- **2007, precursor** – `W1604315786` (no abstract exposed): Fernández-León and Di Paolo, neural uncertainty and sensorimotor robustness in evolved minimal agents (2007).
- **2007, precursor** – `W2049656714` (no abstract exposed): Levin, large-scale biophysics: ion flows and regeneration (Trends Cell Biol. 2007).
- **2007, off-topic** – `W635946653`: understanding multiple intelligences (2007): 'diverse intelligences' in Gardner's sense.
- **2008, precursor** – `W2070836611`: Adams, ions as regulators of morphogenesis in development and regeneration (Tissue Eng. A 2008).
- **2008, precursor** – `W2076535503`: Tseng and Levin, tail regeneration in Xenopus with bioelectric signals (J. Dent. Res. 2008).
- **2008, off-topic** – `W2241233773`: Grossberg, self-organising brain-inspired cognitive architectures (2008): no match visible.
- **2008, off-topic** – `W2441499841`: overview of regenerative medicine (2008): no match visible.
- **2008, off-topic** – `W2614403489`: Magnani, multimodal abduction (2008): no match visible.
- **2009, precursor** – `W2050308603` (no abstract exposed): Shang, singularity in the morphogen gradient and bioelectric field of growth control (Biophys. J. 2009).
- **2010, off-topic** – `W1499371436`: entrepreneurial skills and 'qualities of mind' in arts education (2010): another sense.
- **2010, precursor** – `W2039922706` (top decile): Hanczyc and Ikegami, chemical basis for minimal cognition in self-moving oil droplets (Artif. Life 2010).
- **2010, precursor** – `W2099205862` (top decile): Blackiston, Adams, Lemire, Lobikin and Levin, membrane potential of instructor cells converts melanocytes (Dis. Model. Mech. 2010); cited by the canon.
- **2011, precursor** – `W1969477307` (no abstract exposed): Morse, Herrera, Clowes, Montebelli and Ziemke, the role of robotic modelling in cognitive science (New Ideas Psychol. 2011).
- **2011, precursor** – `W1989874421` (top decile): Vandenberg, Morrie and Adams, V-ATPase voltage and pH regionalisation required for craniofacial morphogenesis (Dev. Dyn. 2011); cited by the canon.
- **2011, precursor** – `W2125682417` (top decile): Calvo Garzón and Keijzer, plants: adaptive behaviour, root-brains and minimal cognition (Adapt. Behav. 2011).
- **2011, precursor** – `W2149733855` (top decile): Pai, Aw, Shomrat, Lemire and Levin, transmembrane voltage controls eye patterning in Xenopus (Development 2011); cited by the canon.
- **2011, off-topic** – `W4254021961`: Highlights in Developmental Dynamics (2011): a journal's highlights section.
- **2012, precursor** – `W136260268` (no abstract exposed): Wróbel, Joachimczak, Montebelli and Lowe, evolution of minimal cognition in an animat run by a gene regulatory network (2012).
- **2012, off-topic** – `W2094169778`: embryoid bodies in an intercellular cancer collision (Cancer Manag. Res. 2012): no match visible.
- **2012, precursor** – `W2101542661` (top decile, no abstract exposed): Levin, morphogenetic fields in embryogenesis, regeneration and cancer (BioSystems 2012); cited by the canon.
- **2012, precursor** – `W2132898622`: Pai, Vandenberg, Blackiston and Levin, bioelectrical left-right asymmetry of neurally derived tissues (Stem Cells Int. 2012).
- **2012, precursor** – `W2149659626`: Levin and Stevenson, regulation of cell behaviour and tissue patterning by bioelectrical signals (Annu. Rev. Biomed. Eng. 2012); cited by the canon.
- **2012, off-topic** – `W2261360803`: intellectual diversity in education (2012): multiple intelligences, another sense.
- **2012, off-topic** – `W4231676653`: BioEssays 3/2012: a cover-image record.
- **2012, off-topic** – `W4245335359`: BioEssays 3/2012: a cover-image record without a title.
- **2012, off-topic** – `W4249904611`: BioEssays 3/2012: a second cover-image record.
- **2012, off-topic** – `W4301328750`: embryoid bodies in an intercellular cancer collision, second record (2012).
- **2013, precursor** – `W1927644290` (top decile): Levin, reprogramming cells and tissue patterning via bioelectrical pathways (WIREs Syst. Biol. Med. 2013).
- **2013, kept** – `W2001793155`: application: chemical communication between synthetic and natural cells, built on autopoiesis and minimal cognition.
- **2013, precursor** – `W2100967971` (top decile): Chernet and Levin, transmembrane voltage in the detection and control of tumours in Xenopus (Dis. Model. Mech. 2013).
- **2013, kept** – `W3103517283`: application: the same paper, second record.
- **2013, precursor** – `W4404943972`: Castro, principles of minimal cognition in slime moulds and social bacteria (2013).
- **2014, off-topic** – `W2036940686` (top decile): telocytes' T-type calcium channels (Histochem. Cell Biol. 2014): bioelectrical morphogenesis in one framing sentence.
- **2014, precursor** – `W2117636863` (top decile): Levin, endogenous bioelectrical networks store non-genetic patterning information (J. Physiol. 2014).
- **2014, kept** – `W2323602828` (top decile): application: a sensorimotor (active-perception) lens on vascular patterning.
- **2014, precursor** – `W2331312463`: Erdei and Wróbel, evolution of animats following a moving target (2014), minimal cognition in evolved agents.
- **2014, precursor** – `W2919222488`: Erdei and Wróbel, evolution of animats following a moving target, second record (2014).
- **2014, precursor** – `W2950173070`: Pai and Levin, bioelectric controls of stem-cell function (chapter, 2014).
- **2014, kept** – `W3023117926` (top decile): application: the same paper, second record.
