"""Split G into its two parts, top-decile core work (0.7 Gt) and the canon's own years (0.3 Gc), per programme
and year, from WORK/importance/composite/index.json (both already on the pinned common scales)."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
idx = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
par = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
Y0 = idx["years"][0]
P = idx["programmes"]
at = lambda s, y: s[y - Y0]
def smooth(xs, half=4):
    out = []
    for i in range(len(xs)):
        num = den = 0.0
        for d in range(-half, half + 1):
            j = i + d
            if 0 <= j < len(xs) and xs[j] is not None:
                w = half + 1 - abs(d); num += w * xs[j]; den += w
        out.append(num / den if den else None)
    return out
active = lambda pid, y: par[pid]["start_year"] <= y <= (par[pid]["end_year"] or 9999)
parts = {}
for pid in par:
    v = P[str(pid)]
    cut = lambda xs: [x if Y0 + i <= 2024 else None for i, x in enumerate(xs)]
    t = smooth(cut([0.7 * x for x in v["Gt"]])); c = smooth(cut([0.3 * x for x in v["Gc"]]))
    parts[pid] = (t, c)
    # check: t + c reproduces G
    g = v["G"]
    err = max(abs(a + b - g[i]) for i, (a, b) in enumerate(zip(t, c)) if g[i] is not None and Y0 + i <= 2024)
    assert err < 1e-6 or err / max(x for x in g if x) < 1e-3, (pid, err)
if "--per" in sys.argv:
    for pid in sorted([p for p in par if par[p]["start_year"] <= 1968 and (par[p]["end_year"] or 9999) >= 1950], key=lambda p: par[p]["start_year"]):
        t, c = parts[pid]; G = P[str(pid)]["G"]; gmax = max(x for x in G[:2024 - Y0 + 1] if x is not None)
        print(f"{pid:>3} {par[pid]['name'][:34]:34} canon_years {sorted(P[str(pid)]['canon_years'])}")
        print("    top/Gmax  ", " ".join(f"{y}:{at(t,y)/gmax:.2f}" for y in range(1947, 1981, 3)))
        print("    canon/Gmax", " ".join(f"{y}:{at(c,y)/gmax:.2f}" for y in range(1947, 1981, 3)))
print("year  n  mean_genRel  mean(top part/Gmax)  mean(canon part/Gmax)  canon share of G")
for y in range(1948, 1986):
    a = [p for p in par if active(p, y)]
    gm = {p: max(x for x in P[str(p)]["G"][:2024 - Y0 + 1] if x is not None) for p in a}
    tt = [at(parts[p][0], y) / gm[p] for p in a]; cc = [at(parts[p][1], y) / gm[p] for p in a]
    print(y, len(a), f"{sum(tt)/len(a)+sum(cc)/len(a):.3f}", f"{sum(tt)/len(a):.3f}", f"{sum(cc)/len(a):.3f}", f"{sum(cc)/(sum(tt)+sum(cc)):.2f}")
