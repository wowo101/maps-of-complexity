"""The start and the peak of a programme's generative phase, read off its generativity G with a measured range
(docs/data-review.md, section 1). composite.py calls `measure` for every programme and stores the result under
derived.lifecycle.dating in index.json; `choose_start` and `choose_peak` give the years a record takes.

Run from the repository root after composite.py:
    python3 -I WORK/importance/composite/dates.py [--write] [--table] [--json] [--paradigms=file]
compares every programme's start_year, peak_start and peak_end in src/data/paradigms.json (or the given file) with
the rule and exits 1 where one departs without its note (start_note, peak_note); --write sets each departing year
to the rule's choice, in place (a year with its note is left alone and listed); --table prints the measurement as
Markdown; --json prints, for every programme, its years, the rule's choices and which notes it carries, and nothing
else (tests/start-peak-years.test.ts reads it, so the rule lives here alone).

The readings, on G over its own maximum up to the last settled year:
  emergence   the first year G is at a tenth of its maximum and stays there for five years, never before the
              start (works older than the start are judged and kept out of the counts, so G before it is the
              smoothing reaching back);
  peak        the years around G's maximum in which it stays at 70 % of it.
The ranges, per programme, using nothing measured on any other programme:
  canon       each canon work of the programme's own years left out in turn (its year leaves the canon years; C,
              which G does not read, is untouched): the span of every reading met;
  sampling    200 resamples, drawn as ends.py's: each era's core share drawn from its Jeffreys posterior
              Beta(k + 0.5, n - k + 0.5) (ends.posterior_shift; Wolfgang, 2026-10-22: a bootstrap never moves an era
              of 0 of n), each year's top-decile count redrawn as Poisson, seeded per programme: the 10th-90th
              percentile of each reading;
  range       the two spans together, widened by two years either side, as for the end.
The record: a peak year (peak_start, peak_end) stays where it lies in its range, else it takes the year in the range
closest to it. The start stays the founding work's year while the emergence range begins no more than five years
after it (LAG: a founding work comes before its literature, which needs years to reach a tenth of its height and
hold it for five); else the rule names the latest such year, the range's first year less five. A start is also the
seed the indices were measured for, so a start the rule moves needs the composite run again on it. A start can
only move later: the emergence is clamped at the start, so a start set after its literature's rise is not caught.
"""
import json, math, pathlib, random, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ends  # noqa: E402  the end rule's resampling (Poisson counts, percentiles)

ROOT = pathlib.Path(__file__).resolve().parents[3]
B = ROOT / "WORK/importance/biblio"
EMERGE, HOLD, PEAK, TOL, LAG, DRIVES = 0.1, 5, 0.7, 2, 5, 3
REPS, SEED = 200, 20261021


def emergence(G, Y, LAST):
    """The first year G holds a tenth of its maximum for five years (to the last settled year)."""
    gv = G[: LAST - Y[0] + 1]
    gmax = max(g for g in gv if g is not None) or 1e-9
    return next((y for i, y in enumerate(Y[: LAST - Y[0] + 1])
                 if all(gv[j] is not None and gv[j] >= EMERGE * gmax for j in range(i, min(len(gv), i + HOLD)))), None)


def window(G, Y, LAST, frac):
    """The contiguous years around G's maximum (to the last settled year) at frac of it or more."""
    usable = [(y, v) for y, v in zip(Y, G) if y <= LAST]
    vmax = max(v for _, v in usable) or 1e-9
    i = Y.index(max(usable, key=lambda t: t[1])[0]); a = b = i
    while a > 0 and G[a - 1] >= frac * vmax: a -= 1
    while Y[b + 1] <= LAST and G[b + 1] >= frac * vmax: b += 1
    return [Y[a], Y[b]]


def read(G, Y, LAST, start):
    e = emergence(G, Y, LAST)
    return {"emergence": None if e is None else max(e, start), "raw": e, "peak": window(G, Y, LAST, PEAK)}


def span(xs):
    return [min(xs), max(xs)]


def measure(pid, Y, LAST, start, generative, top, core_of, canon):
    """generative(top, core, canon_years) gives G as composite.py builds it; top is each year's top-decile count,
    core_of(shift) each year's core share with each era's share moved by shift[era]; canon the programme's canon
    works of its own years, as (year, title)."""
    years = [y for y, _ in canon]
    core0 = core_of({})
    base = read(generative(top, core0, years), Y, LAST, start)
    loo = []
    for i, (y, title) in enumerate(canon):
        r = read(generative(top, core0, years[:i] + years[i + 1:]), Y, LAST, start)
        loo.append({"year": y, "title": title, **r})
    eras = ends.era_weights(pid)
    rng = random.Random(f"{SEED}-{pid}")  # seeded per programme, so the set of programmes moves no draw
    samples = []
    for _ in range(REPS):
        shift = ends.posterior_shift(eras, rng)
        drawn = [ends.poisson(t, rng) for t in top]
        samples.append(read(generative(drawn, core_of(shift), years), Y, LAST, start))
    out = {}
    for key, pick in (("emergence", lambda r: r["emergence"]), ("peak_start", lambda r: r["peak"][0]), ("peak_end", lambda r: r["peak"][1])):
        b = pick(base)
        c = span([b] + [pick(r) for r in loo if pick(r) is not None])
        s = [pick(r) for r in samples if pick(r) is not None]
        s = [ends.pct(s, 0.1), ends.pct(s, 0.9)] if s else [b, b]
        lo, hi = min(c[0], s[0]), max(c[1], s[1])
        drivers = [{"year": r["year"], "title": r["title"], "moves_to": pick(r)} for r in loo if pick(r) is not None and abs(pick(r) - b) >= DRIVES]
        out[key] = {"measured": b, "canon": c, "sampling": s, "range": [lo - TOL, hi + TOL], "drivers": drivers}
    out["raw_emergence"] = base["raw"]
    out["canon_works"] = len(canon)
    return out


def choose_start(m, record):
    """The start year a record takes under the rule, given its present start_year."""
    lo = m["emergence"]["range"][0]
    return record if record >= lo - LAG else lo - LAG


def choose_peak(m, record):
    """The peak a record takes under the rule, given its present (peak_start, peak_end)."""
    a, b = (min(max(v, m[k]["range"][0]), m[k]["range"][1]) for v, k in zip(record, ("peak_start", "peak_end")))
    return [a, max(a, b)]


def fmt(r):
    return f"{r[0]}–{r[1]}" if r[0] != r[1] else str(r[0])


if __name__ == "__main__":
    idx = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
    given = [a.split("=", 1)[1] for a in sys.argv if a.startswith("--paradigms=")]
    path = pathlib.Path(given[0]) if given else ROOT / "src/data/paradigms.json"
    text = path.read_text()
    records = [p for p in json.loads(text) if p.get("kind", "programme") == "programme"]
    dating = lambda p: idx["programmes"].get(str(p["id"]), {}).get("derived", {}).get("lifecycle", {}).get("dating")
    if "--json" in sys.argv:
        out = []
        for p in records:
            m = dating(p)
            out.append({"id": p["id"], "name": p["name"], "start_year": p["start_year"], "peak": [p["peak_start"], p["peak_end"]],
                        "measured": m is not None, "start_rule": choose_start(m, p["start_year"]) if m else None,
                        "peak_rule": choose_peak(m, (p["peak_start"], p["peak_end"])) if m else None,
                        "start_note": "start_note" in p, "peak_note": "peak_note" in p})
        print(json.dumps({"programmes": out}))
        sys.exit(0)
    departs, noted = [], []
    for p in records:
        m = dating(p)
        s, pk = choose_start(m, p["start_year"]), choose_peak(m, (p["peak_start"], p["peak_end"]))
        if s != p["start_year"]:
            (noted if p.get("start_note") else departs).append((p, "start_year", p["start_year"], s))
        for k, want in zip(("peak_start", "peak_end"), pk):
            if want != p[k]:
                (noted if p.get("peak_note") else departs).append((p, k, p[k], want))
    if "--table" in sys.argv:
        print("| programme | start | emergence (canon; sampling) → range | peak | measured peak | start range | end range | works that move a reading by 3+ years |")
        print("|---|---|---|---|---|---|---|---|")
        for p in sorted(records, key=lambda p: p["start_year"]):
            m = dating(p)
            e, a, b = m["emergence"], m["peak_start"], m["peak_end"]
            drv = sorted({f"{d['title']} ({d['year']})" for k in ("emergence", "peak_start", "peak_end") for d in m[k]["drivers"]})
            print(f"| {p['name']} | {p['start_year']} | {e['measured']} ({fmt(e['canon'])}; {fmt(e['sampling'])}) → {fmt(e['range'])} | "
                  f"{p['peak_start']}–{p['peak_end']} | {a['measured']}–{b['measured']} | {fmt(a['range'])} | {fmt(b['range'])} | {'; '.join(drv) or '–'} |")
    for p, k, have, want in noted:
        print(f"{p['name']}: {k} {have} kept by its {'start' if k == 'start_year' else 'peak'}_note (rule {want})")
    for p, k, have, want in departs:
        print(f"{p['name']}: {k} {have} -> {want}")
    if "--write" in sys.argv and departs:
        for p, k, have, want in departs:
            # the object's own line for the field, edited in place (one object per line elsewhere is kept)
            pat = re.compile(r'("id": %d,\n(?:[^{}]*?\n)*?\s*"%s": )(\d+)' % (p["id"], k))
            text, n = pat.subn(lambda mm: mm.group(1) + str(want), text, count=1)
            assert n == 1, f"no {k} line for {p['id']}"
        path.write_text(text)
        print(f"{len(departs)} years written")
    elif departs:
        sys.exit(1)
