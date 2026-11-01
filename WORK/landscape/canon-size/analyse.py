"""Tables for canon-size.md from sensitivity.json: per programme, how far each output moves under leave-one-out,
random halves and an added copy of a canon work. Prints Markdown."""
import json, pathlib, sys, statistics as st
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import canonlib as cl
H = pathlib.Path(__file__).parent
R = json.loads((H / "sensitivity.json").read_text())
IDX = json.loads((cl.ROOT / "WORK/importance/composite/index.json").read_text())
base, N = R["base"], R["N"]
sc = IDX["scale"]

def smooth(xs, half=4):
    out = []
    for i in range(len(xs)):
        num = den = 0.0
        for d in range(-half, half + 1):
            j = i + d
            if 0 <= j < len(xs) and xs[j] is not None:
                w = half + 1 - abs(d); num += w * xs[j]; den += w
        out.append(num / den)
    return out

def shares(pid):
    v = IDX["programmes"][pid]; n = 2024 - 1925 + 1
    gt = smooth([0.7 * x for x in v["Gt"][:n]]); gc = smooth([0.3 * x for x in v["Gc"][:n]])
    G = [a + b for a, b in zip(gt, gc)]; i = max(range(n), key=lambda k: G[k])
    y = v["derived"]["peak_year"]; k = y - 1925
    r = lambda key: (0.3 + 0.3 * min(1, max(0, (y - 1955) / 10)) + 0.4 * min(1, max(0, (y - 1975) / 10))) if key in "PC" else (1.0 if y <= 2022 else 0)
    parts = {key: w * r(key) * v[key][k] for key, w in (("P", 0.35), ("C", 0.30), ("B", 0.15))}
    return gc[i] / G[i], parts["C"] / sum(parts.values())

def shift(a, b):
    return max(abs(a[0] - b[0]), abs(a[1] - b[1]))

def summ(runs, pid):
    rows = [r[pid] for r in runs if pid in r]
    b = base[pid]
    dI = [o["Imax"] / b["Imax"] - 1 for o in rows]; dG = [o["Gmax"] / b["Gmax"] - 1 for o in rows]
    return {"dI": dI, "dG": dG, "rank": [o["rank"] for o in rows], "sig": [o["sig"] for o in rows],
            "peak": [shift(o["peak"], b["peak"]) for o in rows], "emer": [abs((o["emergence"] or 0) - (b["emergence"] or 0)) for o in rows],
            "h": [o["height"] / b["height"] - 1 for o in rows], "dGrel": [o["dGrel"] for o in rows], "dIrel": [o["dIrel"] for o in rows]}

pct = lambda x: f"{x * 100:+.0f}" if abs(x) >= 0.005 else "0"
rng_pct = lambda xs: f"{pct(min(xs))} to {pct(max(xs))}" if pct(min(xs)) != pct(max(xs)) else pct(min(xs))
order = sorted(cl.PIDS, key=lambda p: -base[p]["Imax"])
agg = []
print("### Leave-one-out and random halves, per programme\n")
print("Programmes by uptake maximum. *Canon share of G*: the canon years' part of G at its maximum; *C share of I*: canon "
      "citations' part of the uptake mix in I's peak year. Changes in per cent of the baseline; rank and significance as "
      "the range met; peak: the largest shift, in years, of either end of G's 70 % window; emergence likewise.\n")
print("| programme | works | canon share of G | C share of I | rank (sig.) | LOO: I max | LOO: G max | LOO: rank | LOO: sig. | LOO: peak / emergence (y) | halves: I max | halves: G max | halves: rank | halves: sig. | halves: peak / emergence (y) |")
print("|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|")
for pid in order:
    b = base[pid]; gs, cs = shares(pid)
    L = summ(R["loo"], pid); Hh = summ(R["half_est"], pid); Hi = summ(R["half_hi"], pid)
    name = cl.PAR[int(pid)]["name"]
    sigs = lambda xs: f"{min(xs):.1f}–{max(xs):.1f}" if min(xs) != max(xs) else f"{xs[0]:.1f}"
    print(f"| {name} | {N[pid]} | {gs:.2f} | {cs:.2f} | {b['rank']} ({b['sig']:.1f}) | {rng_pct(L['dI'])} | {rng_pct(L['dG'])} | {min(L['rank'])}–{max(L['rank'])} | {sigs(L['sig'])} | {max(L['peak'])} / {max(L['emer'])} | "
          f"{rng_pct(Hh['dI'])} (hi {rng_pct(Hi['dI'])}) | {rng_pct(Hh['dG'])} | {min(Hh['rank'])}–{max(Hh['rank'])} | {sigs(Hh['sig'])} | {max(Hh['peak'])} / {max(Hh['emer'])} |")
    agg.append((pid, gs, cs, L, Hh, Hi, summ(R["dup"], pid)))
json.dump([(a[0], a[1], a[2]) for a in agg], open(H / "shares.json", "w"))
# aggregates
def frac(f, key, cond):
    xs = [a for a in agg if cond(a)]
    return sum(1 for a in xs if f(a)) , len(xs)
print()
small = lambda a: a[1] > 0.5
large = lambda a: a[1] <= 0.5
for lab, k in (("LOO", 3), ("halves", 4), ("added copy", 6)):
    for gl, cond in (("canon-led (canon share of G > 0.5)", small), ("top-decile-led", large)):
        xs = [a for a in agg if cond(a)]
        dI = [max(abs(x) for x in a[k]["dI"]) for a in xs]; dG = [max(abs(x) for x in a[k]["dG"]) for a in xs]
        pk = [max(a[k]["peak"]) for a in xs]; em = [max(a[k]["emer"]) for a in xs]
        rk = [max(a[k]["rank"]) - min(a[k]["rank"]) for a in xs]
        sg = [sum(1 for s in a[k]["sig"] if abs(s - base[a[0]]["sig"]) > 1e-9) / len(a[k]["sig"]) for a in xs]
        sgany = sum(1 for a in xs if any(abs(s - base[a[0]]["sig"]) > 1e-9 for s in a[k]["sig"]))
        gr = [max(a[k]["dGrel"]) for a in xs]; hh = [max(abs(x) for x in a[k]["h"]) for a in xs]
        print(f"- {lab}, {gl}, {len(xs)} programmes: worst I max change median {st.median(dI):.1%} (max {max(dI):.1%}); worst G max change median {st.median(dG):.1%} (max {max(dG):.1%}); "
              f"rank spread median {st.median(rk)} (max {max(rk)}); significance moves in {sgany} programmes; peak window worst shift median {st.median(pk)} y (max {max(pk)}), "
              f"≥ 3 y in {sum(1 for p in pk if p >= 3)}; emergence worst shift median {st.median(em)} (max {max(em)}), ≥ 3 y in {sum(1 for e in em if e >= 3)}; "
              f"relative G curve worst change median {st.median(gr):.2f} (max {max(gr):.2f}); river height at max worst {st.median(hh):.1%} (max {max(hh):.1%})")
