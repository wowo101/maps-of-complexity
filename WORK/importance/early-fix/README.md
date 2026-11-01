# Fixing the early-decade correction: what moves, and what the reader would see

**Status: applied (Wolfgang, 2026-10-18).** Fix A below – a decade's verdicts correct only the years its sample
judged – is in `early_decade` in `composite.py`; `index.json`, `src/data/importance.json` and the river's pin are
rerun on it, and the rerun reproduces the simulation's dates and counts (one emergence and four declines moved by a
year, ten peak windows, T > U years 14 → 2, T/U > 0.5 years 48 → 38). Cybernetics' stated peak follows the measured
window, 1947–1954 (`docs/data-review.md`). The method page, `docs/data-review.md` and the composite README (L2) say
so. The rest of this file is the investigation as simulated before the change, on scratch copies of `composite.py`
run from the tracked inputs with `python3 -I` (the unmodified copy reproduced `index.json` and `report.md` byte for
byte; no network requests).

## The answer

Limiting the correction to the judged years moves **one emergence and four declines, each by one year**:
Catastrophe Theory emerges in 1970 rather than 1971 (now its record's start), and Cybernetics declines in 1983
(1982), Bayesian Brain in 2022 (2023), Self-Organisation Theory in 1992 (1991) and Catastrophe Theory in 1986 (1985).
The generative peak window (`lifecycle.peak`, drawn by no view) moves for ten programmes, nine by a year at one end;
Cybernetics' shrinks from 1947–1973 to 1947–1954, but only because its generativity runs flat at 0.69–0.71 of its
maximum from 1955 to 1962 and the fix lowers it by up to two hundredths. No seed, and no other emergence or decline, moves.

The series move more than the dates. Generativity changes by up to 26 % of its maximum (Catastrophe Theory, 1978), 12 %
(Self-Organisation Theory) and 8 % (Complexity Science, Self-Organised Criticality); core top works T by up to 50 %
(Catastrophe Theory), 30 % (Autopoiesis & Enactivism) and 24 % (Complexity Science, Complexity & Organisation); all
works U by up to 21 % (Complexity & Organisation up, Complexity Sociology down) and 15 % (Gaia Theory); uptake I by
at most 6 %. Every one of these changes lies in a decade's unjudged years.

What a reader would see differently:

- **In the river's core and halo**, the core no longer fills the band in Commons & Polycentric Governance 1974–76
  (its share falls from the whole band to a quarter), and shrinks in Complexity Science's mid-1980s (0.86 → 0.29
  of the band). Second-order Cybernetics still fills it about 1975, where its only works are two judged core and
  top-decile, and narrows a little after (0.82 → 0.71 in 1977). Social Systems Theory gains a core over 1962–65, where one judged
  application of 1960 had set it to nothing. In Resilience Thinking the core stays wide (0.74–0.91 of the band over
  1983–90, the whole band over 1991–93): there T and U each rest on one or two works a year, and the era's two samples
  disagree (precision 0.167, core share 0.4 among top works). Smaller changes: Catastrophe Theory, Autopoiesis &
  Enactivism and Gaia Theory lose about a tenth of the band in their first fifteen years. Band widths (uptake) move by
  6 % or less, and Catastrophe Theory's band opens a year earlier.
- **In shape and shade**, Catastrophe Theory stays dark longer after 1980 (+0.13 of its generative peak in 1983),
  and Self-Organisation Theory darkens earlier (+0.09 in 1972).
- **In the Lifecycles view relative to peak**, the same two dashed lines move most; Complexity Science's and
  Autopoiesis & Enactivism's dip by up to 0.08 in the late 1980s.
- **In the Lifecycles view in works per million**, the solid line rises in Commons' 1970s (+0.16 of the axis), System
  Dynamics' late 1960s (+0.10), Gaia Theory's 1980s (+0.10) and Complexity & Organisation's 2000s (+0.13), and falls
  in Complexity Sociology's 2000s (−0.14); the dashed line falls in Catastrophe Theory's late 1970s (−0.12) and rises
  in Social Systems Theory's 1960s (+0.10).
- **Years where core top works exceed all works** fall from 14 programme-years to 2 (Cybernetics 1944 at 1.03, one
  1948 work smoothed backwards; Resilience Thinking 1992), and years above half from 48 to 38.

A river re-solve would be needed: the pin's digest covers I, G, `gen_rel` and the lifecycle, all of which change.
It costs about five CPU-minutes (255 CPU-s for the last one, 2026-10-18), and with band widths moving by 6 % at most
the kept band order should hold; the gap audit snapshot needs a look and `vitest -u`.

## What the correction does now, and why it leaks

`composite.py` corrects each programme's counts by two shares. **All matched works (U, and P in the uptake index)** are
multiplied by a precision, the share not judged off-topic; **top-decile works (T, and Gt in the generative index)** by
a core share, the share judged core (or precursor) among top-decile works. Both come from era-wide samples
(`precision.json`, `noise.json`) unless the year's calendar decade has early-tail verdicts in `early.json`: then the
decade's off-topic share sets the precision (`early_prec`) and its top-decile verdicts set the core share
(`early_core`), wherever the decade has three judged works, or one in a decade judged in full.

The early-tail sample covers every matched work before the programme's start and in its first ten years
(`window_end`, start + 9; Operations Research to 1949). Three things go wrong:

1. **A decade's verdicts spread to its unjudged years.** `early_decade` looks the year's decade up without asking
   whether the year is inside the window. For 32 programmes the window ends inside a decade that has usable verdicts,
   and its share then corrects the rest of that decade: 5 654 matched works in all, 1 455 of them top-decile, against
   verdicts on other years. The worst cases are a small judged year setting a large unjudged span: Complexity &
   Organisation's 29 works of 2000 correct the 618 of 2001–09; Catastrophe Theory's 20 works of 1970–74 (judged for an
   old start) the 317 of 1975–79; Network Science's sample of 2000–07 the 1 790 works of 2008–09.
2. **One verdict can set a decade's core share.** A decade judged in full takes its core share from as few as one
   top-decile verdict, which makes it 0 or 1: Social Systems Theory's one application of 1960 sets T to zero for
   1960–69; Complexity Science's and Gaia Theory's one core verdict sets it to the whole of the 1980s' top works.
   For the judged years themselves this is exact (every work in them was judged); the damage comes from (1).
3. **All works and top works are corrected by different samples**, so T can pass U. Where a decade judged in full
   finds every match off-topic, U is zero for the decade, while its top works, having no verdicts of their own, fall
   back to the era's core share: Commons' six off-topic works of 1970 zero U for 1970–79 while T keeps the era's
   share of 1.0; Resilience Thinking's one off-topic work of 1981 does the same for 1980–89. These are the
   artefact years named on the method page and in `WORK/river/uptake-generativity-consistency.md`, and every one of
   them lies in a decade's unjudged years, so (3) is mostly (1) seen from the other side.

## The candidate fixes, simulated

| variant | rule | T > U years | T/U > 0.5 years | lifecycle dates moved (emergence, decline) | side effects |
|---|---|---|---|---|---|
| current | | 14 | 48 | | |
| **A, judged years only** | a decade's verdicts correct only the years `≤ window_end`; later years take the era's precision and core share | 2 | 38 | Catastrophe Theory emergence 1971 → 1970; declines of Cybernetics, Bayesian Brain, Self-Organisation Theory, Catastrophe Theory, by a year | Catastrophe Theory joins the programmes whose generativity is mostly canon years at its maximum (28 → 29 of 40) |
| B, T follows U | where a decade's precision corrects U and its top decile has no verdicts, T's core share is at most that precision | 9 | 39 | Systems Thinking's decline 2012 → 2011 (through the scale) | fixes Commons only; Resilience Thinking 1986–92 stays, since the leak in (1) is untouched |
| B2 | as B, but T takes the decade's core share over all its judged works | 9 | 39 | as B | the all-works core share stands in for a top-decile one: Systems Ecology's T +21 %, Complexity Sociology's −35 % |
| A + B | both | 2 | 38 | as A | byte-identical to A: once verdicts stay in their years, no judged year leaves T uncorrected beside a zeroed U; B would only guard future data |
| A + three verdicts | A, and a decade's top-decile core share needs three verdicts in every mode | 2 | 29 | as A, and Complex Adaptive Systems 1986 → 1987, Predictive Processing 2000 → 2001 | replaces exact verdicts with era estimates: General Systems Theory's two core works of 1949–58 give way to the era share, its G −50 % in 1951 |
| A + clamp | A, and T at most U year by year | 0 | 22 | as A | clamps the better estimate to the worse: Second-order Cybernetics' two works of 1975, both judged core and top-decile, lose half their T because the decade's precision (0.5) comes from other years |
| A + per year | A, and in a decade judged in full each year takes its own year's verdicts | 3 | 49 | as A, and Operations Research 1944 → 1945 | year-to-year noise from samples of one or two works (Cynefin's T ±20 %, Social Systems Theory's −26 % in 1957); Resilience Thinking 1981–82 newly above U |

**Not simulated, the paid alternative:** judge the leaked years, running each window to its decade's end as was done
for Operations Research (`WINDOW_END` in `early_sample.py`). It keeps the decade corrections and makes them true, at
about 32 list requests (some 320 credits) and some 870 verdicts (40 per span where it holds more). It would buy
little over A where it matters most: the era samples that A falls back on already hold verdicts from the leaked years
themselves (Catastrophe Theory: 46 of the 49 sampled top-decile works to 1979 are from 1975–79, 16 of them core;
Bayesian Brain: 16 of 25 from 2005–09, 11 core; Ecological Anthropology: 16 of 25 from 1973–79, 14 core), against
the decade's 9, 13 and 5 verdicts on other years.

## Per programme, current → fix A

Lifecycle dates in bold where they move; seeds do not move. ΔI, ΔG, ΔU, ΔT: the largest change as a percentage of the
programme's current maximum, with its year. Core: the largest change of the river core's share of its band,
√min(1, T/U) as it was drawn then (linear since 2026-10-22: min(1, (T/U) / 0.25)), from the start on. The last two columns list the years from the start to 2024 where T > U and
T/U > 0.5.

| id | programme | seed | emergence | generative peak (not drawn) | decline | ΔI | ΔG | ΔU | ΔT | core share | T > U | T/U > 0.5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Cybernetics | 1943 | 1943 | **1947–1973 → 1947–1954** | **1982 → 1983** | +1 (1957) | -2 (1956) | +7 (1956) | -3 (1956) | 0.27 → 0.24 (1955) | 1944 → 1944 | 1944 → 1944 |
| 4 | General Systems Theory | 1949 | 1949 | 1970–1978 | 1985 | 0 | +1 (1951) | 0 | 0 | – | – → – | – → – |
| 5 | Systems Thinking | 1968 | 1968 | 1990–1995 | 2012 | 0 | +1 (1994) | +1 (1978) | 0 | – | – → – | – → – |
| 6 | System Dynamics | 1956 | 1961 | 1971–1977 | 2005 | 0 | 0 | +1 (1966) | 0 | 0.16 → 0.15 (1969) | – → – | – → – |
| 7 | Complexity Science | 1972 | 1972 | 1993–2000 | 2012 | +1 (1986) | -8 (1986) | +4 (1986) | -24 (1987) | 0.86 → 0.29 (1985) | – → – | 1983–1986 → – |
| 8 | Chaos Theory | 1975 | 1975 | 1982–1995 | 2003 | 0 | +1 (1989) | 0 | 0 | – | – → – | 1975–1977 → 1975–1977 |
| 9 | Complex Adaptive Systems | 1986 | 1986 | 1995–2002 | 2012 | +3 (1998) | +3 (1998) | +8 (1998) | +6 (1998) | – | – → – | – → – |
| 10 | Network Science | 1998 | 1998 | **2001–2013 → 2001–2012** | – | +1 (2009) | -4 (2009) | +1 (2008) | -7 (2009) | 0.35 → 0.34 (2009) | – → – | – → – |
| 11 | Agent-Based Modelling | 1990 | 1990 | 1996–2017 | – | 0 | +1 (2013) | 0 | 0 | – | – → – | – → – |
| 12 | Active Inference | 2005 | 2005 | **2010–2016 → 2010–2017** | – | +2 (2018) | +4 (2018) | +3 (2018) | +6 (2018) | 0.57 → 0.58 (2017) | – → – | – → – |
| 13 | Second-order Cybernetics | 1968 | 1968 | 1973–1978 | 1981 | +1 (1978) | -1 (1978) | +3 (1978) | -9 (1978) | 0.82 → 0.71 (1977) | 1975 → – | 1973–1977 → 1973–1977 |
| 14 | Social Systems Theory | 1951 | 1951 | 1986–2000 | 2009 | 0 | +3 (1965) | -2 (1967) | +10 (1967) | 0.00 → 0.41 (1962) | – → – | – → – |
| 16 | Bayesian Brain | 1995 | 1995 | **2003–2011 → 2003–2010** | **2023 → 2022** | +5 (2007) | +6 (2007) | +9 (2007) | +21 (2007) | 0.42 → 0.48 (2007) | – → – | – → – |
| 17 | Self-Organisation Theory | 1967 | 1967 | **1972–1983 → 1972–1984** | **1991 → 1992** | +1 (1978) | -12 (1978) | +4 (1978) | -18 (1978) | 0.49 → 0.43 (1978) | – → – | – → – |
| 18 | Predictive Processing | 1999 | 2000 | 2013–2021 | – | 0 | +1 (2017) | +1 (2009) | +1 (2009) | – | – → – | – → – |
| 22 | Phase Transitions & Critical Phenomena | 1937 | 1950 | 1973–1985 | 2007 | 0 | +1 (1979) | 0 | 0 | – | – → – | – → – |
| 24 | Catastrophe Theory | 1970 | **1971 → 1970** | **1976–1981 → 1976–1982** | **1985 → 1986** | +2 (1977) | -26 (1978) | +4 (1978) | -50 (1978) | 0.42 → 0.29 (1976) | – → – | – → – |
| 26 | Cellular Automata | 1960 | 1962 | 1985–1998 | 2012 | 0 | +1 (1991) | 0 | 0 | – | – → – | – → – |
| 27 | Artificial Life | 1987 | 1987 | **1991–1999 → 1991–1998** | 2008 | 0 | -5 (1998) | -1 (1998) | -10 (1998) | 0.37 → 0.35 (1998) | – → – | – → – |
| 28 | Self-Organised Criticality | 1987 | 1987 | 1990–2000 | 2005 | 0 | -8 (1998) | 0 | -15 (1998) | 0.39 → 0.35 (1999) | – → – | – → – |
| 29 | Autopoiesis & Enactivism | 1972 | 1972 | 2005–2015 | 2023 | +1 (1987) | -7 (1988) | +5 (1987) | -30 (1988) | 0.47 → 0.36 (1986) | – → – | 1972 → 1972 |
| 31 | Evolutionary Game Theory | 1973 | 1973 | 2020–2024 | – | -1 (1986) | -2 (1987) | -1 (1986) | -2 (1987) | – | – → – | 1975–1977 → 1975–1977 |
| 32 | Resilience Thinking | 1973 | 1973 | 2001–2009 | 2017 | 0 | 0 | 0 | 0 | 1.00 → 0.75 (1987) | 1984–1992 → 1992 | 1982–1994 → 1983–1994 |
| 33 | Complexity Economics | 1987 | 1988 | 1997–2007 | 2020 | +1 (1999) | -1 (1998) | +2 (1999) | -2 (1999) | 0.60 → 0.57 (1996) | – → – | 1987–1990 → 1987–1990 |
| 37 | Operations Research & Systems Analysis | 1937 | 1944 | 1956–1972 | 1993 | 0 | +1 (1960) | 0 | 0 | – | – → – | – → – |
| 38 | Systems Ecology | 1953 | 1953 | 1969–1974 | 1989 | -1 (1966) | 0 | -5 (1966) | 0 | 0.44 → 0.51 (1966) | – → – | – → – |
| 39 | Diverse Intelligence | 2015 | 2015 | 2020–2024 | – | 0 | 0 | 0 | 0 | – | – → – | – → – |
| 40 | Symbiogenesis & Holobiont Biology | 1967 | 1967 | 2014–2019 | – | 0 | -1 (1979) | 0 | -5 (1979) | 0.57 → 0.50 (1979) | – → – | 1972–1975 → 1972–1974 |
| 41 | Gaia Theory | 1972 | 1972 | 1975–1990 | 2016 | +1 (1988) | -2 (1989) | +15 (1988) | -16 (1989) | 0.54 → 0.43 (1982) | – → – | – → – |
| 43 | Planetary Boundaries & Tipping Points | 2000 | 2000 | 2020–2024 | – | 0 | 0 | 0 | 0 | – | – → – | – → – |
| 44 | Ecological Anthropology | 1963 | 1963 | **1967–1974 → 1967–1975** | 1987 | -1 (1978) | +6 (1977) | -10 (1978) | +21 (1977) | 0.38 → 0.46 (1976) | – → – | – → – |
| 45 | Actor-Network Theory | 1986 | 1986 | **1989–2002 → 1989–2001** | – | 0 | -6 (1998) | -1 (1998) | -16 (1998) | 0.54 → 0.47 (1997) | – → – | – → – |
| 46 | More-than-Human Anthropology | 2000 | 2000 | 2012–2018 | – | 0 | 0 | 0 | 0 | – | – → – | – → – |
| 47 | Assemblage Theory & New Materialism | 1997 | 1997 | 2004–2015 | 2022 | 0 | +1 (2008) | +1 (2008) | +3 (2007) | 0.49 → 0.47 (2006) | – → – | – → – |
| 48 | General & Critical Complexity | 1977 | 1977 | 2000–2006 | 2010 | 0 | 0 | 0 | 0 | – | – → – | – → – |
| 49 | Complexity Sociology | 1992 | 1992 | 1998–2010 | 2016 | -3 (2005) | 0 | -21 (2006) | 0 | 0.39 → 0.48 (2005) | – → – | – → – |
| 50 | Complexity & Organisation | 1991 | 1991 | 1996–2003 | 2009 | +6 (2005) | +3 (2003) | +21 (2005) | +24 (2003) | 0.34 → 0.35 (2003) | – → – | – → – |
| 51 | Cynefin & Anthro-complexity | 1999 | 1999 | 2002–2009 | – | 0 | 0 | 0 | -8 (2009) | 0.34 → 0.32 (2009) | – → – | – → – |
| 52 | Commons & Polycentric Governance | 1961 | 1961 | 2007–2014 | 2023 | 0 | 0 | +3 (1975) | 0 | 1.00 → 0.26 (1974) | 1974–1976 → – | 1974–1983 → 1978–1983 |
| 53 | Dynamic Systems Approach to Development | 1987 | 1987 | **1992–1999 → 1992–1998** | 2009 | -2 (1998) | -5 (1998) | -6 (1998) | -19 (1997) | 0.44 → 0.40 (1998) | – → – | – → – |

## The plots

Each figure shows the current measurement (orange) against fix A (blue) on the Lifecycles view's two scales and as
the river core's share of its band; solid lines are uptake (I) and all works (U), dashed ones generativity (G) and core
top works (T), and the shaded years are the decade's unjudged ones. The works axis is shared between the two
measurements, with the view's square root and its ticks at the top and at a sixteenth of it.
The plots were drawn as SVG and rendered with the repository's Playwright Chromium, since this machine's Python has
no matplotlib.

![cybernetics](01-cybernetics.png)

![system dynamics](06-system-dynamics.png)

![complexity science](07-complexity-science.png)

![second order cybernetics](13-second-order-cybernetics.png)

![social systems theory](14-social-systems-theory.png)

![bayesian brain](16-bayesian-brain.png)

![self organisation theory](17-self-organisation-theory.png)

![catastrophe theory](24-catastrophe-theory.png)

![autopoiesis enactivism](29-autopoiesis-enactivism.png)

![resilience thinking](32-resilience-thinking.png)

![gaia theory](41-gaia-theory.png)

![ecological anthropology](44-ecological-anthropology.png)

![complexity sociology](49-complexity-sociology.png)

![complexity organisation](50-complexity-organisation.png)

![commons polycentric governance](52-commons-polycentric-governance.png)

## Recommendation: fix A, judged years only

It removes the cause rather than a symptom: every leak in the list above is a verdict applied to a year nobody judged,
and A stops exactly that. It needs no requests, is a one-line change, and moves few dates, each by a year, one of
them (Catastrophe Theory's emergence) onto the record's start. It also makes the fragility of a single verdict harmless
without a three-verdict rule, since in a decade judged in full a single verdict is the exact share of its own years.

```python
def early_decade(pid, y):
    e = early.get(str(pid), {})
    if e and y > e["window_end"]:  # a decade's verdicts correct only the years its sample judged
        return None
    d = e.get("decades", {}).get(str(y // 10 * 10))
    ...
```

Trade-offs:

- **The unjudged years take the era's shares**, which are coarser and, for U, still carry L1 (excluded works in the
  precision samples). Where the era's two samples disagree on tiny counts, T stays near U: Resilience Thinking's core
  remains wide over 1983–94 and the method page will still have an artefact to name (Resilience Thinking about 1992,
  Cybernetics 1944). The answer there is judging, not a rule.
- **A step where the window ends** replaces the step at the decade's end; the ±4-year smoothing softens both.
- **B adds nothing today** (A + B is identical to A); it could be added as a guard against a future decade judged
  all off-topic whose top works have no verdicts, but A alone already confines such a decade to its own years.

Adopting A means, in one change: the edit to `composite.py`; `composite.py`, `trajectories.py`, `pnpm river-index`,
`pnpm river-solve` (about five CPU-minutes) and a look at the river before `vitest -u`; then the docs that its numbers
falsify:

- `src/pages/method.astro`: the artefact years in the River paragraph (now Resilience Thinking 1983–93, Commons and
  Second-order Cybernetics 1974–76); “For 28 of the 40 programmes” becomes 29 (`tests/river/importance.test.ts` fails
  until then); the Operations Research sentence in the early-tail bullet (`tests/method.test.ts`) and the “Early-tail
  noise” entry, which should say that a decade's verdicts correct only the years judged. The median T/U figure
  (0.101 → 0.096, square root 0.32 → 0.31) and System Dynamics' 0.57 and 0.10 still read “a tenth”, “about a third”,
  “more than half”.
- `docs/data-review.md`: Catastrophe Theory “G holds a tenth from 1971” (table, line 93), Bayesian Brain “last at a
  quarter in 2023” (89), Self-Organisation Theory “in 1991” (90), Cybernetics' bullet (133–135) and its peak row (78,
  which says 1947–1972 against the current measurement's 1947–1973 already). Cybernetics' record peak, 1947–1972, was
  set from the 70 % window; whether to follow it to 1947–1954 is a judgement, and the plateau argues against.
- `WORK/importance/composite/README.md` (L2), `WORK/small-multiples/precursors.md` (“Open for Wolfgang”),
  `WORK/river/uptake-generativity-consistency.md` (the artefact years), the comments on `worksTop` in
  `src/lib/lifecycles.ts` and `coreShare` in `src/lib/river/heights.ts`, and `operationalisation.md`.
