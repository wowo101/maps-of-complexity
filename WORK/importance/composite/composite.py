"""Composite importance index I(p, t) per programme and year, 1925-2026, and the discrepancy
report against src/data/paradigms.json. Method: ../operationalisation.md (with the approved
institutions amendment). Run from the repository root:
    python3 -I WORK/importance/composite/composite.py [--no-cap] [--live | --pin] [--check] [--scale=FILE]
Writes WORK/importance/composite/index.json and report.md. Each programme's end of its generative phase is
measured by ends.py on its core top-decile rate alone (derived.lifecycle.decline and .end), and its emergence and
peak, with their ranges, by dates.py on G (derived.lifecycle.dating); ends.py and dates.py run on their own then
check or set the end, start and peak years in src/data/paradigms.json.

The common scales of the seven indicators are pinned in scale.json, fixed on a reference set of
programmes, so adding or removing a programme moves no other programme's dates (the abstract-drift
factor reads the programme's own title matches, and where they are few the pooled curve of that same
reference set, so no programme outside it enters another's either). The
live values (computed over the programmes now in the set) are compared with the pin on every run, and
a warning is printed when one departs by more than 10 %. --live runs on the live values instead of the
pin; --pin writes the live values to scale.json (a deliberate re-pin) and runs on them; --check prints
the comparison as JSON, writes nothing and exits 1 on a departure; --scale reads another pin file.

Approved 2026-10-12: P as a share of the programme's home-field literature (fields.json); C with
any one canon work capped at a quarter of the programme's citations; events and institutional
stock raise the index by at most half where measured activity exists, and create none; the
index smoothed over +-4 years; significance compared by rank; a generative index G (top-decile
new work and the canon's own publication years) beside the uptake index I."""
import json, math, sys, pathlib, time

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ends  # noqa: E402  the end rule (ends.py)
import dates  # noqa: E402  the start and peak rule (dates.py)

ROOT = pathlib.Path(__file__).resolve().parents[3]
W = ROOT / "WORK/importance"
Y0, Y1 = 1925, 2026
LAST = 2024  # the last year with settled counts; later years carry no value
YEARS = list(range(Y0, Y1 + 1))
CAP = "--no-cap" not in sys.argv
LIVE = "--live" in sys.argv
REPIN = "--pin" in sys.argv
CHECK = "--check" in sys.argv
PIN = next((pathlib.Path(a.split("=", 1)[1]) for a in sys.argv if a.startswith("--scale=")), W / "composite/scale.json")
TRIPWIRE = 0.10  # the largest departure of a live constant from the pin before the run warns
ref_pin = json.loads(PIN.read_text()) if PIN.exists() else None
pin = None if LIVE or REPIN else ref_pin
if pin is None and not (LIVE or REPIN):
    sys.exit(f"no pin at {PIN}: run with --pin to fix the scales on the present programmes")

paradigms = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
series = json.loads((W / "biblio/series.json").read_text())
sy0 = series["years"][0]
ngram = json.loads((W / "biblio/ngram.json").read_text())
queries = json.loads((W / "biblio/queries.json").read_text())
denom = {int(k): v for k, v in json.loads((W / "biblio/denominator.json").read_text())["works_per_year"].items()}
by_work = json.loads((W / "biblio/c_by_work.json").read_text())
inst = []
events = []
for part in ("part-1", "part-2", "part-3", "part-4", "part-5"):
    d = json.loads((W / f"institutions/{part}.json").read_text())
    inst += d["institutions"]
    events += d["events"]
activity = json.loads((W / "biblio/institutions/activity.json").read_text())
fields = json.loads((W / "composite/fields.json").read_text())
canon = json.loads((W / "biblio/canon.json").read_text())
canon_top = json.loads((W / "biblio/canon_top.json").read_text())["programmes"]
noise = json.loads((W / "biblio/noise.json").read_text())
early = json.loads((W / "biblio/early.json").read_text())["programmes"]
drawn_ancestors = json.loads((W / "biblio/ancestors.json").read_text())["programmes"]
# The early tail (biblio/early.json): per decade before and just after the seed, the share of
# matched works that are off-topic, and among top-decile works the share that are core or
# precursor. Where a decade has at least three judged works (one in a decade judged in full) these
# replace the era-wide precision and core share, in the decade's years up to the sample's window_end.
def early_decade(pid, y):
    e = early.get(str(pid), {})
    if e and y > e["window_end"]:  # a decade's verdicts correct only the years its sample judged
        return None
    d = e.get("decades", {}).get(str(y // 10 * 10))
    # a decade judged in full is exact however small; a sample needs three judgements
    return d if d and (d.get("mode") == "all" and d.get("judged", 0) >= 1 or d.get("judged", 0) >= 3) else None
def early_prec(pid, y):
    d = early_decade(pid, y)
    return None if d is None or d.get("offtopic_share") is None else 1.0 - d["offtopic_share"]
def early_top10(pid, y):
    d = early_decade(pid, y)
    t = d and d.get("top10")
    return t if t and t.get("judged", 0) >= (1 if d.get("mode") == "all" else 3) else None
def early_core(pid, y):
    # the decade's top-decile works that are core and pass the pipeline's own bar (biblio/top_bar.json)
    t = early_top10(pid, y)
    return None if t is None else t["core_share_bar"] or 0.0  # a decade judged only unclear counts no core
def early_pass(pid, y):
    t = early_top10(pid, y)
    return None if t is None else t["top_pass"]
# The top-decile flag is the pipeline's own (biblio/scripts/top_bar.py, WORK/importance/top-decile/README.md;
# Wolfgang, 2026-10-22): a judged work counts by the weight with which its citations reach the 90th percentile of
# its year and subfield over articles with a reference list. Applied to the judged samples per era: T's factor is
# the share of them that is core and passes, P's top-decile term is scaled by the share that passes.
_lacking_bar = sorted((p for p in paradigms if any("t_core_bar" not in x for x in noise["programmes"][str(p)]["eras"].values())), key=int)
if _lacking_bar:
    sys.exit(f"biblio/noise.json lacks the own top-decile bar for programmes {_lacking_bar}: run python3 -I scripts/top_bar.py in WORK/importance/biblio")
# The share of a programme's top-decile works that are core and pass (biblio/noise.json): applications count as
# uptake, not as generative work; off-topic counts as neither. Linear between era midpoints, flat
# beyond the first and the last.
ERA_MID = {"to1979": 1968, "1980-1999": 1990, "2000-2011": 2006, "2012-2024": 2018}
def era_curve(pid, y, key, shift=None):
    # shift moves an era's share (dates.py's resamples), kept within 0 and 1
    mv = lambda e, v: min(1.0, max(0.0, v + shift.get(e, 0.0))) if shift else v
    pts = sorted((ERA_MID[e], mv(e, x[key])) for e, x in noise["programmes"][str(pid)]["eras"].items() if x.get(key) is not None and e in ERA_MID)
    if not pts:
        return 1.0
    if y <= pts[0][0]: return pts[0][1]
    if y >= pts[-1][0]: return pts[-1][1]
    for (a, va), (b, vb) in zip(pts, pts[1:]):
        if a <= y <= b: return va + (vb - va) * (y - a) / (b - a)
def t_core(pid, y, shift=None):
    # case studies count at half weight (biblio/case_tags.json, Wolfgang 2026-10-13), each work by its pass weight
    return era_curve(pid, y, "t_core_bar", shift)
def top_pass(pid, y):
    # the share of the sampled top-decile works that pass the bar, whatever their verdict
    return early_pass(pid, y) if early_pass(pid, y) is not None else era_curve(pid, y, "top_pass")

def field_mix(pid, y):
    """The programme's home fields and their shares in the era of year y (the nearest era measured where it has none)."""
    mixes = fields["mix"][str(pid)]
    return mixes.get(era(y)) or next((m for m in (mixes.get(e) for e in ("2000-2026", "1980-1999", "to1979")) if m), {})

def expected(pid, y):
    """Works per year in the programme's home fields, weighted by its field mix in that era."""
    return sum(share * fields["size"].get(f, {}).get(str(y), 0) for f, share in field_mix(pid, y).items())

# dedicated journals' output per programme (share applied), a floor under the matched works
journal = {pid: [0.0] * len(YEARS) for pid in paradigms}
institute = {pid: [0.0] * len(YEARS) for pid in paradigms}
for x in activity["institutions"]:
    for k, v in (x.get("programmes") or {}).items():
        if int(k) not in paradigms:
            continue
        tgt = journal if x["kind"] == "journal" or x.get("method") == "source" else institute
        for i, val in enumerate(v["series"][:len(YEARS)]):
            tgt[int(k)][i] += val or 0.0

def at(lst, start, y):
    i = y - start
    return lst[i] if 0 <= i < len(lst) and lst[i] is not None else 0.0

def smooth(xs, half=2):
    """Triangular kernel over +-half years; None marks a year without data, skipped by the kernel
    and kept as None."""
    out = []
    for i in range(len(xs)):
        if xs[i] is None:
            out.append(None); continue
        num = den = 0.0
        for d in range(-half, half + 1):
            j = i + d
            if 0 <= j < len(xs) and xs[j] is not None:
                w = half + 1 - abs(d)
                num += w * xs[j]; den += w
        out.append(num / den)
    return out

def ramp(y, a, b):
    """0 at a, 1 at b, linear between (a > b ramps down)."""
    if a < b:
        return 0.0 if y <= a else 1.0 if y >= b else (y - a) / (b - a)
    return 1.0 if y <= b else 0.0 if y >= a else (a - y) / (a - b)

def era(y):
    return "to1979" if y <= 1979 else "1980-1999" if y <= 1999 else "2000-2026"

# ---- drift corrections (WORK/importance/drift/README.md and own-coverage.md) ------------------
# Abstracts: a match in title and abstract grows likelier as more records carry an abstract, but only
# for the matches outside the title, since a title match needs no abstract (Wolfgang, 2026-10-21). c(y),
# the share of the works the programme's query matches in the title that carry an abstract in OpenAlex
# (drift/owncoverage.json), measures its coverage year by year to LAST; a year's share is shrunk towards
# the programme's level times the pooled curve of the pin's reference set, with the weight of DRIFT_PRIOR
# title matches, so a year with few matches follows the pool and one with many its own count. With tau
# the programme's title matches over its title-and-abstract matches in 2000-2020 (drift.json), read once,
# the factor is 1 / (tau + (1 - tau) c(y) / c_ref), c_ref c's 2000-2020 mean: the matches outside the title
# are scaled to the coverage of 2000-2020, the title matches are not, and the level of 2000-2020 is kept.
# After LAST the factor holds LAST's.
DRIFT_PRIOR = 50  # the title matches' weight the pooled curve carries in a year's share
POOL_MIN = 200    # the title matches the pooled curve gathers for a year, its window widening (never past LAST) until it does
drift = json.loads((W / "drift/drift.json").read_text())
own_cov = json.loads((W / "drift/owncoverage.json").read_text())["programmes"]
_pool_set = [str(p) for p in (sorted(paradigms) if LIVE or REPIN or not ref_pin else ref_pin["programmes"])]
_lacking = sorted(({str(p) for p in paradigms} | set(_pool_set)) - set(own_cov), key=int)
if _lacking:
    sys.exit(f"drift/owncoverage.json lacks programmes {_lacking}: run python3 -I WORK/importance/drift/owncoverage.py (10 credits a programme)")
_CY = range(Y0, LAST + 1)
_cnt = {pid: ({y: v["with_abstract"].get(str(y), 0) for y in _CY}, {y: v["title"].get(str(y), 0) for y in _CY}) for pid, v in own_cov.items()}
def own_level(pid, g):
    """The programme's coverage over the pooled curve's: its title matches with an abstract over those the curve expects."""
    A, T = _cnt[pid]
    return sum(A.values()) / sum(g[y] * T[y] for y in _CY) if sum(A.values()) else 1.0
def pool_curve(pids, rounds=30):
    """The calendar curve g(y) the programmes' coverage shares, c_p(y) ~ k_p g(y), by alternating indirect standardisation."""
    span = {}
    for y in _CY:
        for h in range(len(_CY)):
            zs = [z for z in range(y - h, y + h + 1) if Y0 <= z <= LAST]
            if sum(_cnt[p][1][z] for p in pids for z in zs) >= POOL_MIN: break
        span[y] = zs
    k = {p: 1.0 for p in pids}
    for _ in range(rounds):
        g = {y: sum(_cnt[p][0][z] for p in pids for z in zs) / sum(k[p] * _cnt[p][1][z] for p in pids for z in zs) for y, zs in span.items()}
        k = {p: own_level(p, g) for p in pids}
    return g
_pool = pool_curve(_pool_set)
def own_coverage(pid):
    """c(y) to LAST: the year's title matches with an abstract over all of them, shrunk towards the level times the pooled curve."""
    A, T = _cnt[pid]; k = own_level(pid, _pool)
    return {y: (A[y] + DRIFT_PRIOR * k * _pool[y]) / (T[y] + DRIFT_PRIOR) for y in _CY}
TAU_MIN = 10  # the title matches in 2000-2020 below which tau is the reference set's pooled share
def _title_ta(pids):
    v = [drift["title_vs_ta"][p] for p in pids]
    return (sum(x["title"].get(str(z), 0) for x in v for z in range(2000, 2021)),
            sum(x["title_abstract"].get(str(z), 0) for x in v for z in range(2000, 2021)))
_tau_pool = (lambda t, ta: t / ta)(*_title_ta(_pool_set))
def title_share(pid):
    """tau: the programme's matches in the title over its matches in title and abstract, 2000-2020."""
    t, ta = _title_ta([pid])
    return t / ta if t >= TAU_MIN else _tau_pool
_drift = {}
def drift_factor(pid, y):
    if pid not in _drift:
        c = own_coverage(str(pid)); tau = title_share(str(pid))
        ref = sum(c[z] for z in range(2000, 2021)) / 21
        _drift[pid] = {z: 1 / (tau + (1 - tau) * c[min(z, LAST)] / ref) for z in YEARS}
    return _drift[pid][y]
# References: canon uptake counts citing works, which rises with the length of reference lists.
# Divide by mean references per article (seeded samples every five years, interpolated), 1990 = 1.
_refs = {int(k): max(1.0, v["mean"]) for k, v in drift["references"].items()}
_rk = sorted(_refs)
def refs_at(y):
    if y <= _rk[0]: return _refs[_rk[0]]
    if y >= _rk[-1]: return _refs[_rk[-1]]
    for a, b in zip(_rk, _rk[1:]):
        if a <= y <= b: return _refs[a] + (_refs[b] - _refs[a]) * (y - a) / (b - a)
_ref1990 = refs_at(1990)

# ---- raw indicators per programme --------------------------------------------------------
def gen_top(top, core, drift_f, ex):
    """Gt before smoothing: top-decile works x core share x abstract-drift factor, per million works of the home fields."""
    return [top[i] * core[i] * drift_f[i] / ex[i] * 1e6 for i in range(len(YEARS))]
def gen_canon(cy):
    """Gc: a canon work counts from its own year on, fading over about six years; never before it."""
    return [sum(math.exp(-((y - c) ** 2) / 18) for c in cy if y >= c) for y in YEARS]
def gen_index(gt, gc):
    """G from the smoothed Gt and Gc on the common scales, smoothed over +-4 years; no value after LAST."""
    return smooth([0.7 * gt[i] / scale["Gt"] + 0.3 * gc[i] / scale["Gc"] if y <= LAST else None for i, y in enumerate(YEARS)], 4)
raw = {}
ancestors = {}
gen_inputs = {}  # per programme: what dates.py redraws G from
for pid, p in paradigms.items():
    s = series["programmes"][str(pid)]
    prec = s["precision"]
    _pr = lambda y: early_prec(pid, y) if early_prec(pid, y) is not None else (prec.get(era(y)) if prec.get(era(y)) is not None else 1.0)
    # precision, and the abstract drift taken out of the level
    pr = lambda y: _pr(y) * drift_factor(pid, y)
    tc = lambda y: early_core(pid, y) if early_core(pid, y) is not None else t_core(pid, y)
    ex = [expected(pid, y) or denom[y] for y in YEARS]
    # a canon work among the flagged top-decile matches counts in the canon only (biblio/canon_top.json; Wolfgang,
    # 2026-10-22): out of the count T, the end rule and the dates read, kept in P's top-decile term
    in_canon = canon_top.get(str(pid), {}).get("by_year", {})
    top = [at(s["P_top10"], sy0, y) - in_canon.get(str(y), 0) for y in YEARS]
    assert min(top) >= 0, f"programme {pid}: more canon works than flagged matches in a year (biblio/canon_top.json)"
    drift_f = [drift_factor(pid, y) for y in YEARS]
    P = [((max(at(s["P_all"], sy0, y) * pr(y), journal[pid][i]) + 9 * at(s["P_top10"], sy0, y) * top_pass(pid, y) * pr(y))) / ex[i] * 1e6 for i, y in enumerate(YEARS)]
    # generative: top-decile new work as a share of the home fields, plus the canon's own years
    Gt = gen_top(top, [tc(y) for y in YEARS], drift_f, ex)
    # canon works older than the seed are ancestors: drawn as marks tied to the programme by a
    # thread, and kept out of the generative index (Wolfgang, 2026-10-13)
    cw = [w for w in canon.get(str(pid), {}).get("works", []) if w.get("year")]
    cy = [w["year"] for w in cw if w["year"] >= p["start_year"]]
    # the drawn ancestors (biblio/ancestors.json, scripts/ancestors.py): these canon works and the few judged
    # precursors the programme cites, at most four; every judged precursor stays out of the counts either way
    anc = drawn_ancestors.get(str(pid))
    canon_anc = sorted((w["year"], w["title"]) for w in cw if w["year"] < p["start_year"])
    if anc is None or anc["start"] != p["start_year"] or sorted((a["year"], a["title"]) for a in anc["ancestors"] if a["source"] == "canon") != canon_anc:
        sys.exit(f"biblio/ancestors.json is stale for programme {pid}: run python3 -I WORK/importance/biblio/scripts/ancestors.py")
    ancestors[pid] = [{"year": a["year"], "title": a["title"], "authors": a["authors"]} for a in anc["ancestors"]]
    Gc = gen_canon(cy)
    gen_inputs[pid] = {"top": top, "drift": drift_f, "ex": ex, "canon": [(w["year"], w["title"]) for w in cw if w["year"] >= p["start_year"]]}
    C = [at(s["C"], sy0, y) / denom[y] * 1e6 / (refs_at(y) / _ref1990) for y in YEARS]
    if CAP:
        works = by_work.get(str(pid), [])
        tot = sum(w["total"] for w in works) or 1
        factors = []
        for w in works:
            share = w["total"] / tot
            # scale a work holding more than a quarter of the canon's citations down to a quarter
            f = (0.25 * (tot - w["total"]) / 0.75) / w["total"] if share > 0.25 and tot > w["total"] else 1.0
            factors.append(f)
        sumw = [sum(at(w["C"], sy0, y) for w in works) for y in YEARS]
        capped = [sum(f * at(w["C"], sy0, y) for w, f in zip(works, factors)) for y in YEARS]
        C = [c * (cp / sw if sw else 1.0) for c, cp, sw in zip(C, capped, sumw)]
    ny0 = ngram["years"][0]
    B = [sum(at(ngram["phrases"].get(ph, []), ny0, y) for ph in queries[str(pid)]["ngram"]) * 1e6 for y in YEARS]
    # the common unit: works per million works of the home fields, all matched (U) and top-decile (T)
    U = [at(s["P_all"], sy0, y) * pr(y) / ex[i] * 1e6 if y <= LAST else None for i, y in enumerate(YEARS)]
    T = [Gt[i] if y <= LAST else None for i, y in enumerate(YEARS)]
    raw[pid] = {"P": smooth(P), "C": smooth(C), "B": smooth(B), "Gt": smooth(Gt), "Gc": Gc, "U": smooth(U, 4), "T": smooth(T, 4), "canon_years": cy}

# ---- events: constitutive 3, other 1, plus foundings; Gaussian sigma 2 years -------------
FOUND = {"institute": 2, "society": 2, "journal": 2, "conference_series": 1, "programme": 1}
pulses = {pid: [0.0] * len(YEARS) for pid in paradigms}
def pulse(pid, year, w):
    if pid not in pulses or year is None:
        return
    for i, y in enumerate(YEARS):
        pulses[pid][i] += w * math.exp(-((y - year) ** 2) / 8)
for e in events:
    ids = [i for i in e["programmes"] if i in paradigms]
    for i in ids:
        pulse(i, e["year"], (3 if e.get("constitutive") else 1) / max(1, len(ids)))
for x in inst:
    for pr in x["programmes"]:
        pulse(pr["id"], x.get("founded"), FOUND.get(x["kind"], 1) * pr["share"])
for pid in paradigms:
    raw[pid]["E"] = pulses[pid]

# ---- institutional stock before 1990: full 15 years, then half-life 10 -------------------
STOCK = {"institute": 3, "society": 2, "journal": 2, "conference_series": 2, "programme": 1}
for pid in paradigms:
    raw[pid]["N"] = [0.0] * len(YEARS)
for x in inst:
    f, c = x.get("founded"), x.get("closed")
    if f is None:
        continue
    for pr in x["programmes"]:
        if pr["id"] not in paradigms:
            continue
        for i, y in enumerate(YEARS):
            if y < f or (c is not None and y > c):
                continue
            age = y - f
            raw[pr["id"]]["N"][i] += STOCK.get(x["kind"], 1) * pr["share"] * (1.0 if age <= 15 else 0.5 ** ((age - 15) / 10))

# ---- scale: each indicator by its mean over active programme-years, 1970-2015, on the pinned set ----
KEYS = ["P", "C", "B", "E", "N", "Gt", "Gc"]  # U and T stay in their own unit
live = {}
for k in KEYS:
    vals = [raw[pid][k][YEARS.index(y)] for pid in paradigms for y in range(1970, 2016)]
    act = [v for v in vals if v > 0]
    live[k] = sum(act) / len(act) if act else 1.0
if REPIN:
    fixed = time.strftime("%Y-%m-%d")
    note = (f"The common scales of the seven indicators, fixed on {fixed} over the {len(paradigms)} programmes listed; "
            "composite.py reads them instead of computing them, so the programme set no longer moves any programme's dates. "
            "Re-pin deliberately with composite.py --pin and re-read every programme's dates.")
    PIN.write_text("{\n" + f' "note": {json.dumps(note)},\n "fixed": "{fixed}",\n'
                   f' "programmes": {json.dumps(sorted(paradigms))},\n "scale": {json.dumps(live)}\n' + "}\n")
    ref_pin = json.loads(PIN.read_text())
scale = {k: pin["scale"][k] for k in KEYS} if pin else live

# the tripwire: how far the live constants have moved from the pin
def departures(ref):
    d = {k: live[k] / ref["scale"][k] - 1 for k in KEYS}
    d["Gt/Gc"] = (live["Gt"] / live["Gc"]) / (ref["scale"]["Gt"] / ref["scale"]["Gc"]) - 1
    return d
if ref_pin:
    dep = departures(ref_pin)
    over = {k: v for k, v in dep.items() if abs(v) > TRIPWIRE}
    added = sorted(set(paradigms) - set(ref_pin["programmes"])); removed = sorted(set(ref_pin["programmes"]) - set(paradigms))
    if CHECK:
        print(json.dumps({"pin": str(PIN), "fixed": ref_pin["fixed"], "threshold": TRIPWIRE, "ok": not over,
                          "departures": dep, "live": live, "pinned": ref_pin["scale"],
                          "programmes_added": added, "programmes_removed": removed}))
        sys.exit(1 if over else 0)
    if over:
        print(f"WARNING: the live scale constants depart more than {TRIPWIRE:.0%} from the pin ({PIN.name}, fixed "
              f"{ref_pin['fixed']} over {len(ref_pin['programmes'])} programmes; added {added or 'none'}, removed {removed or 'none'}): "
              + "; ".join(f"{k} {v:+.1%}" for k, v in over.items())
              + (". The run used the pin, so no programme's dates moved" if pin else ". This run used the live values (--live)")
              + ". To re-pin deliberately: "
              "python3 -I WORK/importance/composite/composite.py --pin, then re-read every programme's dates in report.md, "
              "record the decision in docs/data-review.md (section 1), and run pnpm river-index.", file=sys.stderr)
elif CHECK:
    sys.exit(f"no pin at {PIN} to check against")
WEIGHT = {"P": 0.35, "C": 0.30, "B": 0.15}

def reliability(k, y):
    if k in ("P", "C"):
        r = 0.3 + 0.3 * ramp(y, 1955, 1965) + 0.4 * ramp(y, 1975, 1985)
        return 0.0 if y >= 2025 else r
    if k == "B":
        return 1.0 if y <= 2022 else 0.0
    if k == "N":
        return ramp(y, 1995, 1985)  # the stock counts fully until 1985, not at all from 1995
    return 1.0

index = {}
for pid, p in paradigms.items():
    M, lo, hi, boost = [], [], [], []
    for i, y in enumerate(YEARS):
        num = den = 0.0
        vals = []
        for k in WEIGHT:
            r = reliability(k, y)
            if r <= 0:
                continue
            x = raw[pid][k][i] / scale[k]
            num += WEIGHT[k] * r * x; den += WEIGHT[k] * r
            vals.append(x)
        M.append(num / den if den else 0.0)
        lo.append(min(vals) if vals else 0.0); hi.append(max(vals) if vals else 0.0)
        e = raw[pid]["E"][i] / scale["E"] + reliability("N", y) * raw[pid]["N"][i] / scale["N"]
        boost.append(0.5 * (1 - math.exp(-e / 2)))
    # 2025-26 have no settled data: no value, so the smoothing does not drag 2021-24 down
    I = smooth([m * (1 + b) if y <= LAST else None for m, b, y in zip(M, boost, YEARS)], 4)
    G = gen_index(raw[pid]["Gt"], raw[pid]["Gc"])
    us = [u for u, y in zip(raw[pid]["U"], YEARS) if u is not None and y >= 1960]
    ts = [t for t, y in zip(raw[pid]["T"], YEARS) if t is not None and y >= 1960]
    index[pid] = {"name": p["name"], "I": I, "G": G, "lo": lo, "hi": hi, "U": raw[pid]["U"], "T": raw[pid]["T"], "ancestors": ancestors[pid],
                  "canon_years": raw[pid]["canon_years"], "top_share": (sum(ts) / sum(us)) if sum(us) else None, "boost": boost,
                  "institute_activity": institute[pid], **{k: [v / scale[k] for v in raw[pid][k]] for k in KEYS}}

# ---- within-field shares: each programme's part of all the programmes' index that year
# A programme counts from its seed on; a year with fewer than eight programmes alive has no share
# (with a handful alive, one programme would hold most of the field)
alive = lambda pid, y: y >= paradigms[pid]["start_year"]
for k in ("I", "G"):
    vals = {pid: [(index[pid][k][i] or 0) if alive(pid, y) else 0 for i, y in enumerate(YEARS)] for pid in index}
    tot = [sum(vals[pid][i] for pid in index) for i in range(len(YEARS))]
    n = [sum(1 for pid in index if alive(pid, y)) for y in YEARS]
    for pid in index:
        index[pid][k + "_share"] = [None if index[pid][k][i] is None or not tot[i] or n[i] < 8 or not alive(pid, y) else vals[pid][i] / tot[i] for i, y in enumerate(YEARS)]

# ---- derived dates and the discrepancy report --------------------------------------------
def derive(I):
    usable = [(y, v) for y, v in zip(YEARS, I) if y <= LAST]
    vmax = max(v for _, v in usable) or 1e-9
    ymax = max(usable, key=lambda t: t[1])[0]
    emerge = next((y for y, v in usable if all(I[YEARS.index(z)] >= 0.1 * vmax for z in range(y, min(LAST, y + 4) + 1))), None)
    i = YEARS.index(ymax); a = b = i
    while a > 0 and I[a - 1] >= 0.8 * vmax: a -= 1
    while YEARS[b + 1] <= LAST and I[b + 1] >= 0.8 * vmax: b += 1
    above = [y for y, v in usable if v >= 0.2 * vmax]
    ongoing = I[YEARS.index(LAST)] >= 0.2 * vmax
    return {"max": vmax, "peak_year": ymax, "peak": [YEARS[a], YEARS[b]], "emerge": emerge, "end": None if ongoing else max(above), "share_last": I[YEARS.index(LAST)] / vmax}

window = lambda G, frac: dates.window(G, YEARS, LAST, frac)

maxima = {pid: derive(v["I"])["max"] for pid, v in index.items()}
rank_measured = {pid: r + 1 for r, pid in enumerate(sorted(maxima, key=lambda k: -maxima[k]))}
rank_stated = {pid: r + 1 for r, pid in enumerate(sorted(paradigms, key=lambda k: -paradigms[k]["peak_significance"]))}
# a range as the panel prints it: within the years a reading can fall in, from the start to the last settled year
printed = lambda r, start: r and [min(max(y, start), LAST) for y in r]
rows = []
for pid, v in index.items():
    d = derive(v["I"]); p = paradigms[pid]
    gw = window(v["G"], 0.5)
    sig = rank_measured[pid]
    # lifecycle: seed (the record's start), emergence and generative peak (on G), and the end of the
    # generative phase on the core top-decile rate alone (ends.py: decline, status, confidence, range).
    # The site's build compares seed with paradigms.json (checkPinned in src/lib/river/pinned.ts);
    # the start year is the only paradigm field the indices read, and another would need a record too
    # (the ranges read end_year as well, outside the pin; tests/end-years.test.ts checks them)
    gv = [g for g in v["G"][: LAST - Y0 + 1]]
    gmax = max(g for g in gv if g is not None) or 1e-9
    base = dates.read(v["G"], YEARS, LAST, p["start_year"])
    emergence, gp = base["raw"], base["peak"]
    gi = gen_inputs[pid]
    tc_of = lambda shift, pid=pid: [early_core(pid, y) if early_core(pid, y) is not None else t_core(pid, y, shift) for y in YEARS]
    dating = dates.measure(str(pid), YEARS, LAST, p["start_year"],
                           lambda top, core, cy, gi=gi: gen_index(smooth(gen_top(top, core, gi["drift"], gi["ex"])), gen_canon(cy)),
                           gi["top"], tc_of, gi["canon"])
    end = ends.measure(str(pid), YEARS, LAST, p["start_year"], gi["top"], tc_of, gi["drift"], gi["ex"])
    decline = end["D"]
    v["gen_rel"] = [None if g is None else round(g / gmax, 4) for g in v["G"]]
    # emergence cannot precede the seed (the smoothing leaks a few years backwards); a crossing
    # more than five years before it is kept as precursor activity, to be checked
    precursor = emergence if emergence is not None and emergence < p["start_year"] - 5 else None
    emergence = None if emergence is None else max(emergence, p["start_year"])
    v["derived"] = {**d, "rank": sig, "generative": gw,
                    "lifecycle": {"seed": p["start_year"], "emergence": emergence, "peak": gp, "decline": decline, "precursor_from": precursor, "end": end, "dating": dating,
                                  # the measured ranges the site prints beside the record, clipped to [start, LAST] (the rules read
                                  # them unclipped, widened by TOL); an end range only where the end rule ends the record
                                  "ranges": {k: printed(r, p["start_year"]) for k, r in (
                                      ("emergence", dating["emergence"]["range"]), ("peak_start", dating["peak_start"]["range"]),
                                      ("peak_end", dating["peak_end"]["range"]),
                                      ("end", end["range"] if ends.choose(end, p["end_year"]) is not None else None))}}}
    flags = []
    if d["emerge"] is not None and abs(d["emerge"] - p["start_year"]) > 5: flags.append(f"emerges {d['emerge']} (start {p['start_year']})")
    pk = (p["peak_start"], p["peak_end"])
    if d["peak"][1] < pk[0] - 5 or d["peak"][0] > pk[1] + 5: flags.append(f"peak {d['peak'][0]}-{d['peak'][1]} (stated {pk[0]}-{pk[1]})")
    if abs(rank_measured[pid] - rank_stated[pid]) >= 10: flags.append(f"rank {rank_measured[pid]} (stated rank {rank_stated[pid]})")
    if gw[1] < pk[0] - 5 or gw[0] > pk[1] + 5: flags.append(f"generative {gw[0]}-{gw[1]} outside the stated peak")
    if p["end_year"] is not None and d["end"] is None: flags.append(f"still at {d['share_last']:.0%} of peak in {LAST} (end {p['end_year']})")
    elif p["end_year"] is not None and d["end"] is not None and abs(d["end"] - p["end_year"]) > 10: flags.append(f"ends {d['end']} (end {p['end_year']})")
    rows.append((pid, p, d, sig, flags))

out = {"years": [Y0, Y1], "last": LAST, "weights": WEIGHT, "scale": scale, "cap_canon": CAP, "field_normalised": True,
       "programmes": {str(k): v for k, v in index.items()}}
(W / "composite/index.json").write_text(json.dumps(out))
lines = ["# Composite importance: discrepancy report", "",
         "**Status: computed with the approved method (operationalisation.md and its amendments). "
         "Nothing in paradigms.json is changed; each flag is a lead to read, not a verdict.**", "",
         f"Uptake index I: P (share of the home fields' literature) {WEIGHT['P']}, C (canon uptake, one work capped at 25 %) {WEIGHT['C']}, "
         f"B (books) {WEIGHT['B']}, raised by at most half by events and pre-1990 institutional stock, smoothed over +-4 years. "
         "Generative index G: top-decile new work as a share of the home fields (0.7) and the canon's own publication years (0.3). "
         "Uptake peak: contiguous years at 80 % of the maximum; generative window: at 50 %; emergence: first year at 10 % held five years; "
         "end: last year at 20 %; rank: by the maximum of I among the programmes against the rank of the stated significance. "
         "Years 2025-26 are excluded.", "",
         "| id | programme | stated start / peak / end / sig. (rank) | uptake: emergence / peak / end / rank | generative window | flags |", "|---|---|---|---|---|---|"]
for pid, p, d, sig, flags in sorted(rows, key=lambda r: -len(r[4])):
    lines.append(f"| {pid} | {p['name']} | {p['start_year']} / {p['peak_start']}-{p['peak_end']} / {p['end_year'] or 'ongoing'} / {p['peak_significance']} ({rank_stated[pid]}) | "
                 f"{d['emerge']} / {d['peak'][0]}-{d['peak'][1]} / {d['end'] or 'ongoing'} / {sig} | {index[pid]['derived']['generative'][0]}-{index[pid]['derived']['generative'][1]} | {'; '.join(flags) or '–'} |")
(W / "composite/report.md").write_text("\n".join(lines) + "\n")
print(f"{len(rows)} programmes; flagged {sum(1 for r in rows if r[4])}; scale ({'live' if not pin else 'pinned ' + pin['fixed']}) "
      f"{', '.join(f'{k} {v:.3g}' for k, v in scale.items())}, Gt/Gc {scale['Gt'] / scale['Gc']:.1f}; live Gt/Gc {live['Gt'] / live['Gc']:.1f}")
