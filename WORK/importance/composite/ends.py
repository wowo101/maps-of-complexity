"""The end of a programme's generative phase, measured from its own notable core work (docs/data-review.md,
section 1; the analysis behind it is WORK/landscape/dating.md). composite.py calls `measure` for every programme
and stores the result under derived.lifecycle.end in index.json; `choose` gives the end year a record takes.

Run from the repository root after composite.py:
    python3 -I WORK/importance/composite/ends.py [--write] [--table] [--json] [--paradigms=file]
compares every programme's end_year in src/data/paradigms.json (or the given file) with the rule and exits 1 where
one departs without an end_note; --write sets each departing end_year to the rule's choice, in place (an end with an
end_note is left alone and listed); --table prints the measurement as Markdown; --json prints, for every programme,
its end_year, the rule's choice and whether it carries an end_note, and nothing else (tests/end-years.test.ts reads
it, so the rule lives here alone).

The rule, per programme, using nothing measured on any other programme:
  rate X(y)   core top-decile works per million works of the programme's home fields: OpenAlex top-decile matches
              (less the canon works among them, which count in the canon only) x the share judged core and passing
              the pipeline's own top-decile bar (biblio/top_bar.json) x the abstract-drift factor / home-field size,
              smoothed +-4 years; the share is the composite's own, the line T draws: each era's judged share
              (`t_core_bar`, case studies at half weight, each work by its pass weight) at the era's midpoint, linear
              between, and the early-tail decades' shares where they apply (Wolfgang, 2026-10-22, variant C of
              WORK/importance/ends-variant/README.md);
  height H    the highest mean of X over ten consecutive years;
  decline D   the last year X is at a third of H or more (none while it is so in the last settled year);
  status      ongoing while X's mean over the last five settled years is at H/3 or more; ended once X has stayed
              below H/3 for five settled years; declining in between;
  confidence  the same rule on 200 resamples (each era's share drawn from its Jeffreys posterior Beta(k + 0.5,
              n - k + 0.5), k the summed weights of its n judged works, the shares before the start's tenth year held;
              each year's count redrawn as Poisson; seeded per programme): the status's share, and the 10th-90th
              percentile of D among the resamples that end; the range a record may take is that span widened by two
              years either side;
  verdict     the status, or unsettled where fewer than 80 % of the resamples agree with it, or thin where fewer than
              1.05 core top-decile works a year stand behind H (2.5 on OpenAlex's flag; the pipeline's own bar
              keeps a median 0.42 of the works at a programme's height, so the floor scales with it; Wolfgang,
              2026-10-22).
The record (`choose`): ongoing where the verdict is ongoing; where it is ended, the record's year if it lies in the
range, else the nearest five years to D (kept in the range). Where the verdict is declining, unsettled or thin, the
measurement leads: the year in the range closest to the record, and ongoing only where the status is ongoing or
declining (an ongoing record whose status is ended takes the range's last year).
"""
import json, math, pathlib, random, re, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
B = ROOT / "WORK/importance/biblio"
F, WIN, SETTLE, TAIL, THIN, SMOOTH, TOL = 1 / 3, 10, 5, 5, 1.05, 4, 2
CONF, REPS, SEED = 0.8, 200, 20261020


def passes(pid):
    """Each judged top-decile work's weight under the pipeline's own bar (biblio/scripts/top_bar.py); a work OpenAlex
    no longer holds keeps its flag."""
    works = json.loads((B / "noise.json").read_text())["programmes"][pid]["works"]
    return {w["id"]: 1.0 if w.get("bar_pass") is None else w["bar_pass"] for ws in works.values() for w in ws}


def era_weights(pid):
    """Per era of biblio/noise.json, the weight of every judged top-decile work its core share counts: core 1, a case
    study 0.5, application and off-topic 0, each times its pass weight under the pipeline's own bar. Works excluded by
    id and canon works (counted in the canon only) are left out, as the era's share `t_core_bar` leaves them out."""
    p = json.loads((B / "noise.json").read_text())["programmes"][pid]
    case = {w for w, v in json.loads((B / "case_tags.json").read_text())["tags"].items() if v["programme"] == pid}
    value = {"core": 1.0, "application": 0.0, "offtopic": 0.0}
    out = {}
    for era, ws in p["works"].items():
        w = [(0.5 if x["id"] in case and x["verdict"] != "offtopic" else value[x["verdict"]])
             * (1.0 if x.get("bar_pass") is None else x["bar_pass"])
             for x in ws if x["verdict"] in value and not x.get("excluded") and not x.get("canon")]
        if w:
            out[era] = w
    return out


def posterior_shift(eras, rng):
    """Each era's share drawn from its Jeffreys posterior Beta(k + 0.5, n - k + 0.5), k the summed weights of its n
    judged works, as a shift from k / n (an era of 0 of n keeps the upper tail a bootstrap cannot give it)."""
    out = {}
    for e, w in eras.items():
        n, k = len(w), sum(w)
        out[e] = rng.betavariate(k + 0.5, n - k + 0.5) - k / n
    return out


def smooth(xs, h):
    out = []
    for i in range(len(xs)):
        num = den = 0.0
        for d in range(-h, h + 1):
            j = i + d
            if 0 <= j < len(xs):
                w = h + 1 - abs(d); num += w * xs[j]; den += w
        out.append(num / den)
    return out


def rule(Y, LAST, top, core, drift, ex):
    n = LAST - Y[0] + 1
    K = [top[i] * core[i] * drift[i] for i in range(n)]
    X = smooth([K[i] / ex[i] * 1e6 for i in range(n)], SMOOTH)
    means = [sum(X[i:i + WIN]) / WIN for i in range(n - WIN + 1)]
    i0 = max(range(len(means)), key=lambda i: means[i])
    H = means[i0]
    kH = sum(K[i0:i0 + WIN]) / WIN
    if H <= 0:  # no core work in any year (a resample can draw every era's share at nil): neither ongoing nor ended
        return {"status": "nil", "D": None, "height": [None, None], "kH": 0.0, "last_rel": 0.0, "run": 0}
    li = max(i for i in range(i0, n) if X[i] >= F * H)
    run = n - 1 - li
    last = sum(X[n - TAIL:n]) / TAIL
    status = "ongoing" if run == 0 or last >= F * H else "ended" if run >= SETTLE else "declining"
    return {"status": status, "D": Y[li] if run else None, "height": [Y[i0], Y[i0 + WIN - 1]], "kH": kH,
            "last_rel": last / H, "run": run}


def poisson(lam, rng):
    if lam <= 0:
        return 0
    if lam > 50:
        return max(0, round(rng.gauss(lam, math.sqrt(lam))))
    L, k, q = math.exp(-lam), 0, 1.0
    while True:
        q *= rng.random()
        if q <= L:
            return k
        k += 1


def pct(xs, q):
    xs = sorted(xs)
    return xs[min(len(xs) - 1, max(0, round(q * (len(xs) - 1))))]


def measure(pid, Y, LAST, start, top, core_of, drift, ex):
    """The rule on one programme's series (one value per year of Y), with its resampled confidence and range. core_of(shift)
    gives each year's core share as the composite reads it (the eras' judged shares, the early-tail decades' where they
    apply), each era's share moved by shift[era]; before the start's tenth year the unmoved shares stand."""
    base_core = core_of({})
    held = [y < start + 10 for y in Y]
    base = rule(Y, LAST, top, base_core, drift, ex)
    eras = era_weights(pid)
    rng = random.Random(f"{SEED}-{pid}")  # seeded per programme, so the set of programmes moves no draw
    sts, Ds = [], []
    for _ in range(REPS):
        moved = core_of(posterior_shift(eras, rng))
        core = [b if h else m for b, m, h in zip(base_core, moved, held)]
        r = rule(Y, LAST, [poisson(t, rng) for t in top], core, drift, ex)
        sts.append(r["status"])
        if r["status"] == "ended":
            Ds.append(r["D"])
    conf = sts.count(base["status"]) / REPS
    verdict = "thin" if base["kH"] < THIN else "unsettled" if conf < CONF else base["status"]
    d_range = [pct(Ds, 0.1), pct(Ds, 0.9)] if Ds else None
    rng_ = [d_range[0] - TOL, d_range[1] + TOL] if d_range else None
    D = base["D"]
    if base["status"] == "ended" or (base["status"] != "ongoing" and D is not None):
        nearest = 5 * round(D / 5)
        measured = min(max(nearest, rng_[0]), rng_[1]) if rng_ else nearest
    else:
        measured = None
    return {"status": base["status"], "verdict": verdict, "confidence": round(conf, 2), "p_ended": round(sts.count("ended") / REPS, 2),
            "D": D, "D_range": d_range, "range": rng_, "measured_end": measured, "height": base["height"],
            "works_at_height": round(base["kH"], 1), "last_rel": round(base["last_rel"], 3), "years_below": base["run"]}


def choose(e, record):
    """The end year a record takes under the rule, given its present end_year (None for ongoing)."""
    r, ongoing_ok = e["range"], e["status"] in ("ongoing", "declining")
    if e["verdict"] == "ongoing":
        return None
    if e["verdict"] == "ended":
        return record if record is not None and r and r[0] <= record <= r[1] else e["measured_end"]
    # declining, unsettled or thin: the measurement leads, the record chooses within it
    if record is None:
        return None if ongoing_ok else (r[1] if r else e["measured_end"])
    if r:
        return min(max(record, r[0]), r[1])
    return None if ongoing_ok else e["measured_end"]


if __name__ == "__main__":
    idx = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
    given = [a.split("=", 1)[1] for a in sys.argv if a.startswith("--paradigms=")]
    path = pathlib.Path(given[0]) if given else ROOT / "src/data/paradigms.json"
    text = path.read_text()
    records = [p for p in json.loads(text) if p.get("kind", "programme") == "programme"]
    if "--json" in sys.argv:
        out = []
        for p in records:
            e = idx["programmes"].get(str(p["id"]), {}).get("derived", {}).get("lifecycle", {}).get("end")
            out.append({"id": p["id"], "name": p["name"], "end_year": p["end_year"], "measured": e is not None,
                        "rule": choose(e, p["end_year"]) if e else None, "end_note": "end_note" in p})
        print(json.dumps({"programmes": out}))
        sys.exit(0)
    departs, noted = [], []
    for p in records:
        e = idx["programmes"][str(p["id"])]["derived"]["lifecycle"]["end"]
        want = choose(e, p["end_year"])
        if want != p["end_year"]:
            (noted if p.get("end_note") else departs).append((p, want))
    if "--table" in sys.argv:
        print("| programme | end | verdict | status (confidence) | D (10–90 %) | height | works a year at height | last five years / height |")
        print("|---|---|---|---|---|---|---|---|")
        for p in sorted(records, key=lambda p: p["start_year"]):
            e = idx["programmes"][str(p["id"])]["derived"]["lifecycle"]["end"]
            dr = f"{e['D']} ({e['D_range'][0]}–{e['D_range'][1]})" if e["D"] and e["D_range"] else (str(e["D"]) if e["D"] else "–")
            print(f"| {p['name']} | {p['end_year'] or 'ongoing'} | {e['verdict']} | {e['status']} ({e['confidence']}) | {dr} | "
                  f"{e['height'][0]}–{e['height'][1]} | {e['works_at_height']} | {e['last_rel']:.2f} |")
    for p, want in noted:
        print(f"{p['name']}: {p['end_year'] or 'ongoing'} kept by its end_note (rule {want or 'ongoing'})")
    for p, want in departs:
        print(f"{p['name']}: {p['end_year'] or 'ongoing'} -> {want or 'ongoing'}")
    if "--write" in sys.argv and departs:
        for p, want in departs:
            # the object's own end_year line, edited in place (one object per line elsewhere is kept)
            pat = re.compile(r'("id": %d,\n(?:[^{}]*?\n)*?\s*"end_year": )(null|\d+)' % p["id"])
            text, k = pat.subn(lambda m: m.group(1) + ("null" if want is None else str(want)), text, count=1)
            assert k == 1, f"no end_year line for {p['id']}"
        path.write_text(text)
        print(f"{len(departs)} end years written")
    elif departs:
        sys.exit(1)
