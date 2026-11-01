"""Decompose the uptake index I and the generativity index G into their parts, for the programmes
whose G runs far above I in the Lifecycles view's Absolute scale and for two where I runs above G.
Read-only; run from the repository root:
    python3 -I WORK/small-multiples/generativity-check/decompose.py
Reads WORK/importance/composite/index.json (the scaled indicators it stores), the biblio series,
canon and core judgements, and recomputes I and G from the stored parts to check the reading."""
import json, math, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3]
W = ROOT / "WORK/importance"
idx = json.loads((W / "composite/index.json").read_text())
series = json.loads((W / "biblio/series.json").read_text())
canon = json.loads((W / "biblio/canon.json").read_text())
noise = json.loads((W / "biblio/noise.json").read_text())
paradigms = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
Y0, LAST = idx["years"][0], idx["last"]
YEARS = list(range(Y0, idx["years"][1] + 1))
S, WT = idx["scale"], idx["weights"]
FOCUS = [51, 49, 50, 16, 53, 8, 37]


def smooth(xs, half=4):
    # composite.py's triangular kernel, None skipped and kept
    out = []
    for i in range(len(xs)):
        if xs[i] is None:
            out.append(None); continue
        num = den = 0.0
        for d in range(-half, half + 1):
            j = i + d
            if 0 <= j < len(xs) and xs[j] is not None:
                w = half + 1 - abs(d); num += w * xs[j]; den += w
        out.append(num / den)
    return out


def ramp(y, a, b):
    if a < b:
        return 0.0 if y <= a else 1.0 if y >= b else (y - a) / (b - a)
    return 1.0 if y <= b else 0.0 if y >= a else (a - y) / (a - b)


def rel(k, y):
    if k in ("P", "C"):
        return 0.0 if y >= 2025 else 0.3 + 0.3 * ramp(y, 1955, 1965) + 0.4 * ramp(y, 1975, 1985)
    return 1.0 if y <= 2022 else 0.0


def parts(pid):
    """Each year's contributions to I (P, C, B, and the events' and institutions' boost) and to G
    (top-decile core works Gt, canon years Gc), each smoothed as composite.py smooths their sum."""
    v = idx["programmes"][str(pid)]
    contrib = {k: [] for k in ("P", "C", "B", "boost")}
    for i, y in enumerate(YEARS):
        if y > LAST:
            for k in contrib: contrib[k].append(None)
            continue
        den = sum(WT[k] * rel(k, y) for k in WT if rel(k, y) > 0)
        b = v["boost"][i]
        m = 0.0
        for k in WT:
            c = WT[k] * rel(k, y) * v[k][i] / den if rel(k, y) > 0 else 0.0
            contrib[k].append(c); m += c
        contrib["boost"].append(m * b)
    I = {k: smooth(x) for k, x in contrib.items()}
    G = {"Gt": smooth([0.7 * v["Gt"][i] if y <= LAST else None for i, y in enumerate(YEARS)]),
         "Gc": smooth([0.3 * v["Gc"][i] if y <= LAST else None for i, y in enumerate(YEARS)])}
    return v, I, G


def at(xs, y):
    return xs[y - Y0]


check = 0.0
print(f"scales: " + ", ".join(f"{k} {S[k]:.4g}" for k in S))
print(f"weights: {WT}; G = 0.7 Gt/{S['Gt']:.4g} + 0.3 Gc/{S['Gc']:.4g}, smoothed +-4\n")
for pid in FOCUS:
    v, I, G = parts(pid)
    p = paradigms[pid]
    Isum = [None if y > LAST else sum(I[k][i] for k in I) for i, y in enumerate(YEARS)]
    Gsum = [None if y > LAST else G["Gt"][i] + G["Gc"][i] for i, y in enumerate(YEARS)]
    check = max(check, max(abs(a - b) for a, b in zip(Isum[: LAST - Y0 + 1], v["I"][: LAST - Y0 + 1])),
                max(abs(a - b) for a, b in zip(Gsum[: LAST - Y0 + 1], v["G"][: LAST - Y0 + 1])))
    yI = max(range(Y0, LAST + 1), key=lambda y: at(v["I"], y))
    yG = max(range(Y0, LAST + 1), key=lambda y: at(v["G"], y))
    cy = v["canon_years"]
    print(f"== {pid} {p['name']} (start {p['start_year']}, stated peak {p['peak_start']}-{p['peak_end']}, significance {p['peak_significance']})")
    print(f"   canon works counted in Gc (year >= start): {len(cy)}: {sorted(cy)}")
    for label, y in (("G peak", yG), ("I peak", yI)):
        gi, gg = at(v["I"], y), at(v["G"], y)
        print(f"   {label} {y}: I {gi:.3f} = P {at(I['P'], y):.3f} + C {at(I['C'], y):.3f} + B {at(I['B'], y):.3f} + boost {at(I['boost'], y):.3f}"
              f" | G {gg:.3f} = Gt {at(G['Gt'], y):.3f} + Gc {at(G['Gc'], y):.3f} (Gc share {at(G['Gc'], y) / gg:.0%}) | G/I {gg / gi:.1f}")
    # what G would be without the canon years
    gt_only = max(at(G["Gt"], y) for y in range(Y0, LAST + 1))
    print(f"   max G {at(v['G'], yG):.3f}; max of the Gt part alone {gt_only:.3f}; max I {at(v['I'], yI):.3f}")
    # raw counts: matched and top-decile works per year, with the core share
    s = series["programmes"][str(pid)]
    sy0 = series["years"][0]
    rows = []
    for y in range(max(p["start_year"] - 2, 1950), LAST + 1, 1):
        a = s["P_all"][y - sy0] or 0; t = s["P_top10"][y - sy0] or 0
        rows.append((y, a, t))
    tot_a = sum(r[1] for r in rows); tot_t = sum(r[2] for r in rows)
    print(f"   raw OpenAlex matches {rows[0][0]}-{LAST}: {tot_a} works, {tot_t} top-decile ({tot_t / max(1, tot_a):.1%})")
    if pid in (51, 49):
        print("   per year (all / top-decile): " + ", ".join(f"{y} {a}/{t}" for y, a, t in rows if a))
    eras = noise["programmes"][str(pid)]["eras"]
    print("   core judgements (noise.json) per era: " + "; ".join(
        f"{e}: n={x['count']} {x['mode']} judged {x['sampled']} core {x['core']} app {x['application']} off {x['offtopic']} t_core_case {x.get('t_core_case')}"
        for e, x in eras.items() if x["count"]))
    print(f"   U (all matched, per million of home fields) max {max(u for u in v['U'] if u is not None):.1f}; T (core top-decile, same unit) max {max(t for t in v['T'] if t is not None):.2f}\n")
print(f"largest |recomposed - stored| over I and G: {check:.2g}")

# every programme: the G/I ratio at the maxima against size, and the canon's part of max G
print("\nall 40: max I, max G, G/I, Gc share at G's peak, U max, number of canon years")
rows = []
for k, v in idx["programmes"].items():
    pid = int(k)
    _, I, G = parts(pid)
    yG = max(range(Y0, LAST + 1), key=lambda y: at(v["G"], y))
    mi = max(at(v["I"], y) for y in range(Y0, LAST + 1)); mg = at(v["G"], yG)
    rows.append((v["name"], mi, mg, mg / mi, at(G["Gc"], yG) / mg, max(u for u in v["U"] if u is not None), len(v["canon_years"]),
                 max(at(G["Gt"], y) for y in range(Y0, LAST + 1))))
rows.sort(key=lambda r: -r[3])
for r in rows:
    print(f"   {r[0][:40]:40s} I {r[1]:6.2f}  G {r[2]:6.2f}  G/I {r[3]:5.2f}  Gc share {r[4]:4.0%}  Gt-part max {r[7]:5.2f}  U max {r[5]:8.1f}  canon {r[6]}")


def spearman(a, b):
    ra = {x: i for i, x in enumerate(sorted(range(len(a)), key=lambda i: a[i]))}
    rb = {x: i for i, x in enumerate(sorted(range(len(b)), key=lambda i: b[i]))}
    n = len(a)
    return 1 - 6 * sum((ra[i] - rb[i]) ** 2 for i in range(n)) / (n * (n * n - 1))


print(f"\nSpearman(G/I, max I) = {spearman([r[3] for r in rows], [r[1] for r in rows]):.2f}; "
      f"Spearman(Gc share at G peak, max I) = {spearman([r[4] for r in rows], [r[1] for r in rows]):.2f}")
n_gc = sum(1 for r in rows if r[4] > 0.5)
print(f"programmes whose G maximum is more than half canon years: {n_gc} of 40; of those with G/I > 1: {sum(1 for r in rows if r[4] > 0.5 and r[3] > 1)} of {sum(1 for r in rows if r[3] > 1)}")
# Gc's scale: its mean over active programme-years against the peak a few canon works make
print(f"Gc scale {S['Gc']:.3f}: one canon work alone peaks at Gc = 1, i.e. {0.3 / S['Gc']:.3f} of G before smoothing")
