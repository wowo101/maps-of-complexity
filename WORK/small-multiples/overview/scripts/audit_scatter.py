"""What drives the axes of review.html's "Uptake against generativity" scatter: x = max U (matched
works per million of the home fields, log), y = top_share (core top-decile over all matched, from 1960).
Run from the repository root: python3 -I WORK/small-multiples/overview/scripts/audit_scatter.py"""
import sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *
from scipy.stats import kruskal

rows = []
for pid in IDS:
    p = PAR[pid]; v = PROG[pid]
    U, T, I, G = arr(pid, "U"), arr(pid, "T"), arr(pid, "I"), arr(pid, "G")
    yU = peak_year(U)
    hs = home_size(pid, yU)
    # U's mass-weighted mean year from 1960 (the era composition of top_share's denominator)
    m = YEARS >= 1960
    uyr = float((np.nan_to_num(U[m]) * YEARS[m]).sum() / np.nan_to_num(U[m]).sum())
    rows.append(dict(pid=pid, name=p["name"], cat=p["category"], start=p["start_year"], uyear=yU,
                     umax=np.nanmax(U), raw_at_peak=np.nanmax(U) * hs / 1e6, home=hs, home_share=hs / total_size(yU),
                     imax=np.nanmax(I), gmax=np.nanmax(G), top=v["top_share"], umean_year=uyr, sig=p["peak_significance"],
                     tsum=float(np.nansum(T[m])), usum=float(np.nansum(U[m]))))

col = lambda k: np.array([r[k] for r in rows], float)
lu, top = np.log10(col("umax")), col("top")
res = {}
def rep(name, a, b):
    r, pv, n = spearman(a, b)
    lo, hi = boot_ci(rho, a, b)
    d1 = drop_one(rho, a, b)
    res[name] = dict(rho=round(r, 2), p=round(pv, 4), n=n, ci=[round(lo, 2), round(hi, 2)], drop_one=[round(d1[0], 2), round(d1[1], 2)])
    print(f"{name:55s} rho {r:+.2f}  95% boot [{lo:+.2f}, {hi:+.2f}]  drop-one [{d1[0]:+.2f}, {d1[1]:+.2f}]  p {pv:.3g}")

print("x axis: log max U")
rep("log max U ~ log home-field size at its peak", lu, np.log10(col("home")))
rep("log max U ~ home fields' share of all fields", lu, np.log10(col("home_share")))
rep("log max U ~ log raw matched works at its peak", lu, np.log10(col("raw_at_peak")))
rep("log max U ~ log max I (the site's uptake index)", lu, np.log10(col("imax")))
rep("log max U ~ stated significance", lu, col("sig"))
rep("log max I ~ stated significance", np.log10(col("imax")), col("sig"))
rep("log max U ~ year of the U peak", lu, col("uyear"))
rep("log max U ~ start year", lu, col("start"))
print("y axis: top_share")
rep("top_share ~ start year", top, col("start"))
rep("top_share ~ mean year of U from 1960", top, col("umean_year"))
rep("top_share ~ log max U", top, lu)
rep("top_share ~ log home-field size", top, np.log10(col("home")))
rep("top_share ~ log max G", top, np.log10(col("gmax")))
rep("top_share ~ stated significance", top, col("sig"))
cats = col  # noqa
groups = {c: [r["top"] for r in rows if r["cat"] == c] for c in CATS}
H, pk = kruskal(*groups.values())
print("top_share by category (median):", {c: round(float(np.median(g)), 3) for c, g in groups.items()}, f"Kruskal-Wallis H {H:.1f} p {pk:.3f}")
res["top_by_category"] = {c: round(float(np.median(g)), 3) for c, g in groups.items()}; res["top_kw"] = [round(H, 1), round(pk, 4)]
groups = {c: [np.log10(r["umax"]) for r in rows if r["cat"] == c] for c in CATS}
H, pk = kruskal(*groups.values())
print(f"log max U by category Kruskal-Wallis H {H:.1f} p {pk:.3f}")
res["u_kw"] = [round(H, 1), round(pk, 4)]
# spread: how far does the home-field denominator spread versus the raw counts
print("home-field size at peak, min/median/max (works/yr):", round(col("home").min()), round(np.median(col("home"))), round(col("home").max()))
print("max U range:", round(col("umax").min(), 1), round(col("umax").max(), 1), " ratio", round(col("umax").max() / col("umax").min()))
print("top_share range:", round(top.min(), 3), round(top.max(), 3), " median", round(float(np.median(top)), 3))
# rank agreement of the scatter's x with the site's own uptake rank
res["home_range"] = [round(col("home").min()), round(float(np.median(col("home")))), round(col("home").max())]
res["umax_range"] = [round(col("umax").min(), 1), round(col("umax").max(), 1)]
res["top_range"] = [round(top.min(), 3), round(float(np.median(top)), 3), round(top.max(), 3)]
for r in sorted(rows, key=lambda r: -r["umax"])[:6] + sorted(rows, key=lambda r: -r["umax"])[-4:]:
    print(f"  {r['name'][:34]:34s} maxU {r['umax']:8.1f}  home {r['home']:9.0f}  raw {r['raw_at_peak']:7.0f}  top {r['top']:.3f}  start {r['start']}")
print("highest and lowest top_share:")
for r in sorted(rows, key=lambda r: -r["top"])[:5] + sorted(rows, key=lambda r: -r["top"])[-5:]:
    print(f"  {r['name'][:34]:34s} top {r['top']:.3f}  start {r['start']}  cat {r['cat']}")
(OUT / "scripts/audit_scatter.json").write_text(json.dumps({"stats": res, "rows": rows}, indent=1, default=float))
