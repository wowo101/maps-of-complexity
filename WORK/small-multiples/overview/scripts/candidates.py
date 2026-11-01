"""Candidate overview measures across the 40 programmes, each with rank correlations, bootstrap
intervals, drop-one ranges and censoring checks. Run from the repository root:
    python3 -I WORK/small-multiples/overview/scripts/candidates.py
Writes scripts/candidates.json (per-programme values and the statistics)."""
import sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *
from scipy.stats import kruskal, wilcoxon, binomtest

OUT_J = {}
def stat_line(name, a, b, store=True):
    a, b = np.asarray(a, float), np.asarray(b, float)
    r, pv, n = spearman(a, b)
    lo, hi = boot_ci(rho, a, b)
    ok = ~(np.isnan(a) | np.isnan(b))
    d1 = drop_one(rho, a[ok], b[ok])
    print(f"  {name:62s} rho {r:+.2f} [{lo:+.2f}, {hi:+.2f}] drop-one [{d1[0]:+.2f}, {d1[1]:+.2f}] p {pv:.3g} n {n}")
    if store: OUT_J[name] = dict(rho=round(r, 2), ci=[round(lo, 2), round(hi, 2)], drop_one=[round(d1[0], 2), round(d1[1], 2)], p=round(pv, 4), n=n)

def median_ci(x):
    x = np.asarray([v for v in x if not np.isnan(v)], float)
    lo, hi = boot_ci(lambda v: np.median(v), x)
    return float(np.median(x)), lo, hi, len(x)

start = np.array([PAR[p]["start_year"] for p in IDS], float)
cat = np.array([PAR[p]["category"] for p in IDS])
name = [PAR[p]["name"] for p in IDS]
S = {k: {p: arr(p, k) for p in IDS} for k in ("I", "G", "U", "T", "P", "C", "B", "Gt", "Gc", "I_share", "G_share")}
EDGE = LAST - 4  # a peak within the smoothing half-width of the last year may still be rising
per = {p: {"name": PAR[p]["name"], "cat": PAR[p]["category"], "start": PAR[p]["start_year"]} for p in IDS}

# ---------------------------------------------------------------- 1. lag: generative peak to uptake peak
print("\n1. Lag from the generative peak to the uptake peak (years; positive = generativity first)")
pairs = {"I-G (argmax)": ("I", "G", peak_year), "I-G (centroid above 50 %)": ("I", "G", centroid),
         "U-T (all matched vs core top-decile works, argmax)": ("U", "T", peak_year),
         "U-T (centroid above 50 %)": ("U", "T", centroid),
         "P-Gt (publication parts only, argmax)": ("P", "Gt", peak_year),
         "C-Gc (canon citations vs canon years, argmax)": ("C", "Gc", peak_year)}
lags = {}
for lab, (a, b, f) in pairs.items():
    la = np.array([f(S[a][p]) - f(S[b][p]) for p in IDS], float)
    cens = np.array([peak_year(S[a][p]) >= EDGE for p in IDS])
    lags[lab] = (la, cens)
    m, lo, hi, n = median_ci(la)
    m2, lo2, hi2, n2 = median_ci(la[~cens])
    pos = np.sum(la > 0); neg = np.sum(la < 0)
    bt = binomtest(int(pos), int(pos + neg)).pvalue if pos + neg else np.nan
    print(f"  {lab:52s} median {m:+.1f} [{lo:+.1f}, {hi:+.1f}] (n {n}); uncensored {m2:+.1f} [{lo2:+.1f}, {hi2:+.1f}] (n {n2}); G first in {pos}, I first in {neg}, sign test p {bt:.3g}")
    OUT_J["lag " + lab] = dict(median=m, ci=[lo, hi], n=n, median_uncensored=m2, ci_uncensored=[lo2, hi2], n_uncensored=n2, g_first=int(pos), i_first=int(neg), sign_p=bt)
la, cens = lags["I-G (argmax)"]
lc, _ = lags["I-G (centroid above 50 %)"]
for i, p in enumerate(IDS):
    per[p].update(lag=float(la[i]), lag_centroid=float(lc[i]), censored=bool(cens[i]), g_peak=peak_year(S["G"][p]), i_peak=peak_year(S["I"][p]),
                  g_centroid=centroid(S["G"][p]), i_centroid=centroid(S["I"][p]))
print(f"  censored (uptake peak in {EDGE}-{LAST}): {cens.sum()}")
gpk = np.array([per[p]["g_peak"] for p in IDS], float)
stat_line("lag (argmax) ~ start year, uncensored", np.where(cens, np.nan, la), start)
stat_line("lag (centroid) ~ start year, all", lc, start)
stat_line("lag (centroid) ~ generative peak year, all", lc, gpk)
# censoring check: a lag can be at most LAST - g_peak; restrict to G peaks before 1995 (30 years observable)
old = gpk <= 1994
stat_line("lag (argmax) ~ start year, G peak <= 1994", np.where(old, la, np.nan), start)
stat_line("lag (centroid) ~ start year, G peak <= 1994", np.where(old, lc, np.nan), start)
g = {c: lc[cat == c] for c in CATS}
H, pk = kruskal(*g.values())
print("  centroid lag by category, median:", {c: float(np.median(v)) for c, v in g.items()}, f"KW H {H:.1f} p {pk:.3f}")
OUT_J["lag by category"] = dict(medians={c: float(np.median(v)) for c, v in g.items()}, H=H, p=pk)

# ---------------------------------------------------------------- 2. persistence: uptake kept vs generativity kept
print("\n2. Persistence in 2024: share of the own maximum kept")
def ret(k, p): x = S[k][p]; return x[-1] / np.nanmax(x)
for a, b in [("I", "G"), ("U", "T"), ("P", "Gt")]:
    ra = np.array([ret(a, p) for p in IDS]); rb = np.array([ret(b, p) for p in IDS])
    past = np.array([peak_year(S[b][p]) <= 2009 for p in IDS])  # generative peak at least 15 years back
    d = ra[past] - rb[past]
    w = wilcoxon(ra[past], rb[past])
    m, lo, hi, n = median_ci(d)
    print(f"  {a} kept minus {b} kept, generative peak <= 2009: median {m:+.2f} [{lo:+.2f}, {hi:+.2f}] n {n}; {a} higher in {np.sum(d > 0)}/{n}; Wilcoxon p {w.pvalue:.3g}")
    OUT_J[f"persistence {a}-{b}"] = dict(median=m, ci=[lo, hi], n=n, higher=int(np.sum(d > 0)), p=w.pvalue,
                                        median_a=float(np.median(ra[past])), median_b=float(np.median(rb[past])))
    print(f"     median {a} kept {np.median(ra[past]):.2f}, {b} kept {np.median(rb[past]):.2f}")
    if a == "I":
        for i, p in enumerate(IDS): per[p].update(i_kept=float(ra[i]), g_kept=float(rb[i]))
ik = np.array([per[p]["i_kept"] for p in IDS]); gk = np.array([per[p]["g_kept"] for p in IDS])
since = np.array([LAST - per[p]["g_peak"] for p in IDS], float)
since_i = np.array([LAST - per[p]["i_peak"] for p in IDS], float)
stat_line("uptake kept ~ years since generative peak", ik, since)
stat_line("generativity kept ~ years since generative peak", gk, since)
stat_line("uptake kept ~ years since uptake peak", ik, since_i)
# decay rate per decade after the peak, for peaks >= 15 years back (log ratio per decade)
dec_i = np.where(since_i >= 15, np.log(np.maximum(ik, 1e-3)) / since_i * 10, np.nan)
dec_g = np.where(since >= 15, np.log(np.maximum(gk, 1e-3)) / since * 10, np.nan)
m, lo, hi, n = median_ci(dec_i); print(f"  uptake: log kept per decade since its peak, peak >= 15 y back: median {m:.2f} [{lo:.2f}, {hi:.2f}] n {n} -> factor {np.exp(m):.2f} per decade")
OUT_J["uptake decay per decade"] = dict(median=m, ci=[lo, hi], n=n)
m, lo, hi, n = median_ci(dec_g); print(f"  generativity: log kept per decade since its peak: median {m:.2f} [{lo:.2f}, {hi:.2f}] n {n} -> factor {np.exp(m):.2f} per decade")
OUT_J["generativity decay per decade"] = dict(median=m, ci=[lo, hi], n=n)
stat_line("uptake decay per decade ~ uptake peak year", dec_i, LAST - since_i)

# ---------------------------------------------------------------- 3. rise time
print("\n3. Rise: emergence to peak")
emI = np.array([first_cross(S["I"][p], 0.1) or np.nan for p in IDS], float)
emG = np.array([max(first_cross(S["G"][p], 0.1) or np.nan, PAR[p]["start_year"]) for p in IDS], float)
riseI = np.array([per[p]["i_peak"] for p in IDS]) - emI
riseG = gpk - emG
for i, p in enumerate(IDS): per[p].update(rise_g=float(riseG[i]), rise_i=float(riseI[i]), emerge_g=float(emG[i]))
stat_line("generative rise (emergence at 10 % to peak) ~ start year", riseG, start)
stat_line("generative rise ~ start year, start <= 1990", np.where(start <= 1990, riseG, np.nan), start)
stat_line("uptake rise ~ start year, uncensored", np.where(cens, np.nan, riseI), start)
# a measure needing only the first 15 years: years from the seed until G reaches half of its value at seed+15
# instead use an absolute pace: log growth of I between seed+3 and seed+13 (per decade)
gro = []
for p in IDS:
    s0 = PAR[p]["start_year"]; x = S["I"][p]
    if s0 + 13 > LAST or s0 + 3 < Y0: gro.append(np.nan); continue
    a, b = x[s0 + 3 - Y0], x[s0 + 13 - Y0]
    gro.append(np.log(b / a) if a > 0 and b > 0 else np.nan)
gro = np.array(gro)
for i, p in enumerate(IDS): per[p]["growth_i_first_decade"] = float(gro[i])
stat_line("uptake growth, seed+3 to seed+13 (log) ~ start year", gro, start)

# ---------------------------------------------------------------- 4. attention shares over time
print("\n4. Attention shares among the 40")
Ish = np.array([np.nan_to_num(S["I_share"][p]) for p in IDS]); Gsh = np.array([np.nan_to_num(S["G_share"][p]) for p in IDS])
alive = np.array([[y >= PAR[p]["start_year"] for y in YEARS] for p in IDS])
eff = {}
for lab, M in (("I", Ish), ("G", Gsh)):
    tot = M.sum(0)
    e = np.where(tot > 0, 1 / np.maximum((M ** 2).sum(0), 1e-12), np.nan)
    eff[lab] = e
for y in (1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024):
    i = y - Y0
    catI = {c: float(Ish[cat == c, i].sum()) for c in CATS}
    top = sorted(((Ish[k, i], name[k]) for k in range(len(IDS))), reverse=True)[:3]
    print(f"  {y}: alive {alive[:, i].sum():2d}  effective number I {eff['I'][i]:5.1f}  G {eff['G'][i]:5.1f}  evenness I {eff['I'][i] / alive[:, i].sum():.2f}  top: " + ", ".join(f"{n[:22]} {v:.0%}" for v, n in top))
    print("        by category: " + ", ".join(f"{c.split()[0]} {v:.0%}" for c, v in catI.items()))
OUT_J["effective_number"] = {str(y): dict(alive=int(alive[:, y - Y0].sum()), I=float(eff["I"][y - Y0]), G=float(eff["G"][y - Y0])) for y in range(1960, LAST + 1)}
# which programmes held the most attention in each decade
lead = {}
for d0 in range(1960, 2030, 10):
    m = (YEARS >= d0) & (YEARS < d0 + 10)
    k = np.argmax(Ish[:, m].mean(1)); lead[d0] = (name[k], float(Ish[k, m].mean()))
print("  leader by decade:", lead)
OUT_J["leader by decade"] = lead
# robustness: shares count from the record's start (alive); is the I share a stable ranking across lens choices?
# compare the category shares under the shares of max-normalised I (each programme at its own peak = 1)
# no: shares are only meaningful in a common unit; report the dependence on the common scale instead
for i, p in enumerate(IDS): per[p]["i_share_peak"] = float(np.nanmax(S["I_share"][p])) if np.any(~np.isnan(S["I_share"][p])) else None

# ---------------------------------------------------------------- 5. strong influences received
print("\n5. Influences received")
inc = {p: [r for r in REL if r["target_id"] == p] for p in IDS}
n_strong = np.array([sum(1 for r in inc[p] if r["strength"] >= 7) for p in IDS], float)
s_sum = np.array([sum(r["strength"] for r in inc[p]) for p in IDS], float)
n_found = np.array([sum(1 for r in inc[p] if r["strength"] >= 7 and r["year"] <= PAR[p]["start_year"] + 3) for p in IDS], float)
n_out = np.array([sum(1 for r in REL if r["source_id"] == p and r["strength"] >= 7) for p in IDS], float)
for i, p in enumerate(IDS): per[p].update(n_strong_in=int(n_strong[i]), n_strong_out=int(n_out[i]))
imax = np.log10([np.nanmax(S["I"][p]) for p in IDS])
stat_line("strong influences in (>= 7) ~ start year", n_strong, start)
stat_line("strong influences in ~ uptake growth in first decade", n_strong, gro)
stat_line("founding strong influences ~ uptake growth in first decade", n_found, gro)
stat_line("strong influences in ~ generative rise", n_strong, riseG)
stat_line("strong influences in ~ log max I", n_strong, imax)
stat_line("strong influences out ~ log max I", n_out, imax)
stat_line("strong influences out ~ log max G", n_out, np.log10([np.nanmax(S["G"][p]) for p in IDS]))
stat_line("strong influences out ~ start year", n_out, start)
# partial: out-degree vs max I controlling start year (residual ranks)
def resid(y, x):
    ry, rx = (_r(y), _r(x))
    b = np.polyfit(rx, ry, 1); return ry - np.polyval(b, rx)
from common import _rank as _r
stat_line("out-degree ~ log max I, both rank-residualised on start year", resid(n_out, start), resid(imax, start))

(OUT / "scripts/candidates.json").write_text(json.dumps({"stats": OUT_J, "programmes": per}, indent=1, default=float))
