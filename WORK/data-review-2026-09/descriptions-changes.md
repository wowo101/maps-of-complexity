# descriptions.json – factual changes, 2026-09-28

All 47 entries now carry the prose report's rewrites (`prose.md`), title markup (books in `*…*`, papers and articles in curly quotes) and the factual corrections below. `pnpm -s test tests/model.test.ts` passes (42 tests), including the new check that every `*` is closed. Style-only changes and added titles are not listed.

Titles: added where the text names a publication (“paper”, “book”, “article”, “essay”, “review”, “study”) or cites it as Author (year) in running prose. Parenthetical citations use “(Author year)” with no comma. Titles come from works.json, the category reports, or were checked today (Weaver's “Science and Complexity” on Wikipedia; Hitchcock & Lovelock and Bedau et al. on Crossref; Beinhocker's *The Origin of Wealth* and the ODI's *Exploring the Science of Complexity* on Open Library).

## Per entry (facts only)

- 1 Cybernetics: Ashby built the homeostat (1948) and stated requisite variety in *An Introduction to Cybernetics* (1956); homeostasis is no longer credited to him.
- 3 Information Theory: Shannon's entropy “has the form of” Boltzmann's and Gibbs's entropy, no longer “was Boltzmann's”.
- 4 General Systems Theory: “argued from the 1930s” kept (Wikipedia, General systems theory: lectures from 1937; Jackson 2000: an embryonic GST in the 1920s and 1930s). “Zu einer allgemeinen Systemlehre” added as written in 1945 and first printed in 1949. He founded “in 1954 the society that became” the SGSR, no longer the SGSR itself in 1954.
- 6 System Dynamics: Forrester's case is now the employment cycles at GE's Kentucky appliance plants, simulated by hand in the mid-1950s, no longer a supply chain in 1956. *The Limits to Growth* is now written by the four authors for a project Dennis Meadows directed, no longer “led by Donella Meadows”.
- 7 Complexity Science: SFI is now set up by Cowan, Gell-Mann, Pines and Los Alamos colleagues, with Anderson speaking at the founding workshops. He is no longer listed as a founder.
- 10 Network Science: Vespignani now has his first name (Alessandro).
- 13 Second-order Cybernetics: Mead's 1967 keynote was published under von Foerster's title “Cybernetics of Cybernetics”; the name is no longer credited to Mead.
- 16 Bayesian Brain: “from the mid-1990s” replaces “in the 1990s”. Knill & Pouget's “The Bayesian brain” (2004) named the “Bayesian coding hypothesis”. The experiments are now Ernst and Banks 2002 (cue integration) and Körding and Wolpert 2004 (priors against evidence), no longer “Wolpert and Körding”.
- 17 Self-Organisation: Tsing deleted from the humanities clause. “British” dropped from “complexity sociology”, since Reed and Harvey's affiliation is unconfirmed (see 49). The Nobel is now the prize in Chemistry. Haken's *Synergetics* (1977) is now named.
- 18 Predictive Processing: Seth's extension to interoception and selfhood is now dated 2012–13; *Being You* (2021) is now only its popularisation. Hohwy's *The Predictive Mind* is dated 2013.
- 20 Dynamical Systems: Poincaré now runs from the 1881 memoir on curves defined by differential equations to the three-body prize memoir (1890), no longer “the three-body problem from 1881”.
- 24 Catastrophe Theory: the classification now holds for systems with up to four control factors. Thom's book now has its French title, with “(1972; English 1975)”. Mather's clause was optional in the report and is not added.
- 26 Cellular Automata: Wolfram's study of the elementary rules (1983) and his four classes (1984) are now two works. Life's universality is now sketched by Conway, Berlekamp and Guy in *Winning Ways* (1982), no longer simply “shown to be Turing-complete”.
- 31 Evolutionary Game Theory: Axelrod's tournaments are now dated 1980, with the book in 1984.
- 32 Resilience Thinking: Holling, Walker and Folke built the Resilience Alliance (1999), and Folke and Rockström the Stockholm Resilience Centre (2007). Walker is no longer credited with the SRC.
- 34 Connectionism: Rumelhart, Hinton and Williams (1986) made backpropagation the way to train networks with hidden layers, no longer “deep networks”. The Boltzmann machines are now Hinton and Sejnowski's.
- 37 Operations Research: Morse's Anti-Submarine Warfare Operations Research Group (1942) brought OR to the US Navy, replacing “led its American counterpart”. Hitch and McKean's book is now named.
- 38 Systems Ecology: the energy systems language is now dated by 1971 (*Environment, Power and Society*) and only emergy to the 1990s. The claim that both “closed the programme in the 1990s” is gone.
- 39 Diverse Intelligence: bioelectric patterns “store a memory of the target form that growth and regeneration work towards”, following Levin's “pattern memory” and “target morphology”.
- 40 Symbiogenesis: Margulis saw Khakhina's *Concepts of Symbiogenesis* (1992) and Kozo-Polyansky's *Symbiogenesis* (2010) into English. Mereschkowski reached English through Martin and Kowallik (1999), no longer through Margulis. The rRNA sentence no longer implies that Schwartz and Dayhoff's phylogenies were rRNA-only (see below). “Animals in a bacterial world” is now credited to McFall-Ngai “and colleagues”.
- 41 Gaia Theory: no factual change; the Hitchcock and Lovelock title was added.
- 43 Planetary Boundaries: “Many tipping elements are modelled as bifurcations” replaces “Tipping elements are bifurcations”. Richardson moved from the 2009 author list to the 2023 update (Steffen 2015, Richardson 2023).
- 44 Ecological Anthropology: the 1975 critique is now attributed to Vayda and McCay's “New directions in ecology and ecological anthropology”.
- 45 ANT: Callon, Latour and Akrich built ANT at the CSI of the École des Mines, “with John Law in Britain”. Law is no longer placed at the École des Mines.
- 46 More-than-Human Anthropology: the Tsing ← Prigogine and Stengers clause is deleted.
- 47 Assemblage Theory: DeLanda and Braidotti coined “new materialism” each independently, no longer jointly.
- 48 General & Critical Complexity: Morin came to cybernetics in Paris in 1968, and to Bateson and GST at the Salk (1969–70). Von Neumann's automata and von Foerster's order from noise reached him through Henri Atlan after his return. The Salk Institute is no longer the source of all three.
- 49 Complexity Sociology: Reed and Harvey “joined complexity to Bhaskar's critical realism”, no longer “began a British complex realism”. The wording no longer depends on their affiliation. Their 1992 work is marked as a paper, not a book.
- 51 Cynefin: “one probes first, with parallel safe-to-fail experiments, then senses and responds” replaces “probes before analysis”. The EU field guide is now named.
- 52 Commons: now opens with Vincent Ostrom, Tiebout and Warren's “The Organization of Government in Metropolitan Areas: A Theoretical Inquiry” (1961), which introduced polycentricity, then *Governing the Commons*.
- 53 Dynamic Systems: Thelen, Kelso and Fogel (1987) now treat infant “kicking and stepping”, no longer “stepping and reaching”.

## Not applied, and why

- 40, the rRNA sentence: the report's replacement (Zablen et al.; Bonen & Doolittle; protein and RNA phylogenies) was written from memory, and the reviewer could not reach the Schwartz & Dayhoff abstract (library item). The sentence is instead rephrased neutrally: rRNA sequences confirmed her from 1975, and the sequence phylogenies of Schwartz and Dayhoff (1978) added to the evidence.
- 9, Holland at the 1986 workshop: the claim is unverified (Waldrop library item), and the report says to keep it pending that check. It is kept.
- 17, “Latour, DeLanda and complexity sociology draw on it more than on Santa Fe”: kept without Tsing. The dynamics report flags only Tsing as unverified.
- 24, Mather's stability theory: optional in the report, and left out to keep the length.
- 50, Glouberman and Zimmerman (2002) and Uhl-Bien (2007): no titles added. They are cited as ideas with a year, not by title, and the discussion paper's title is not in the reports.
- 41, 42 and 24: bare citations are kept in the “(Author year)” form: Doolittle 1981; Dawkins 1982; Steffen et al. 2020; Barton 2023; Zahler and Sussmann 1977.
- New works from the brief are named in the text only where the reports tie them to a description sentence: Ashby 1956, Haken 1977, Rumelhart, Hinton and Williams 1986, the Ostrom, Tiebout and Warren 1961 paper, and Sterman, which was already there. The others (Kálmán, Boulding, Feigenbaum, Ray, Nash, Maynard Smith 1982, Hopfield, Silver Springs, TAME, Daisyworld, Latour 2005, Tsing 2015) were already named as ideas, or are not needed.

## Lengths

Descriptions run from 67 to 125 words. These run over 115: 7 (116), 17 (119), 40 (125), 41 (116), 45 (123), 48 (124), 50 (122) and 51 (125). The corrections that need them are in 40, 45 and 48 (the Mereschkowski route, Law and the CSI, Morin's three stations). The titles that need them are in 50 and 51.
