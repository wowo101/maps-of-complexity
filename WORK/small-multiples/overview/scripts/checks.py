"""Robustness checks for the surviving candidates. Run from the repository root.
a) lag and persistence on raw OpenAlex counts (top-decile works vs all matched, no core judgement,
   no canon years, smoothed as U and T are);
b) the superposed curves: I and G on their own maximum, aligned on the generative peak, and the
   control aligned on the uptake peak;
c) the shared-scale shares against shares of raw matched works;
d) lifecycle states per year, from the site's own lifecycle (index.json derived.lifecycle)."""
import sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *
from common import _rank
from scipy.stats import wilcoxon, binomtest

S = json.loads((ROOT / "WORK/importance/biblio/series.json").read_text())
sy0 = S["years"][0]
def raw(pid, key):
    v = S["programmes"][str(pid)][key]
    return np.array([(v[y - sy0] or 0) if 0 <= y - sy0 < len(v) else 0 for y in YEARS], float)
def smooth(x, half=4):
    k = np.array([half + 1 - abs(d) for d in range(-half, half + 1)], float)
    num = np.convolve(x, k, "same"); den = np.convolve(np.ones_like(x), k, "same")
    return num / den
start = np.array([PAR[p]["start_year"] for p in IDS], float)
cat = np.array([PAR[p]["category"] for p in IDS])
res = {}

print("a) raw counts: all matched (A) vs top-decile (T10), both smoothed +-4, years from 1960")
lag, kept_a, kept_t, past = [], [], [], []
for p in IDS:
    A = smooth(raw(p, "P_all")); T10 = smooth(raw(p, "P_top10"))
    # per million of the home fields, so the growth of the literature does not make every peak 2024
    ex = np.array([home_size(p, y) or 1 for y in YEARS])
    A, T10 = A / ex, T10 / ex
    A[YEARS < 1960] = 0; T10[YEARS < 1960] = 0
    lag.append(centroid(A) - centroid(T10))
    kept_a.append(A[-1] / A.max()); kept_t.append(T10[-1] / T10.max())
    past.append(peak_year(T10) <= 2009)
lag, kept_a, kept_t, past = map(np.array, (lag, kept_a, kept_t, past))
print(f"  centroid lag all - top-decile: median {np.median(lag):+.1f} {boot_ci(np.median, lag)}; top-decile first in {np.sum(lag > 0)}/40")
d = kept_a[past] - kept_t[past]
print(f"  kept in 2024, top-decile peak <= 2009 (n {past.sum()}): all {np.median(kept_a[past]):.2f}, top-decile {np.median(kept_t[past]):.2f}; all higher in {np.sum(d > 0)}; Wilcoxon p {wilcoxon(d).pvalue:.2g}")
res["raw_lag"] = dict(median=float(np.median(lag)), ci=boot_ci(np.median, lag), first=int(np.sum(lag > 0)))
res["raw_kept"] = dict(n=int(past.sum()), all=float(np.median(kept_a[past])), top=float(np.median(kept_t[past])), higher=int(np.sum(d > 0)))

print("\nb) superposed curves on own maximum")
REL_Y = np.arange(-30, 41)
def aligned(anchor_key):
    out = {"I": [], "G": []}
    for p in IDS:
        I = arr(p, "I"); G = arr(p, "G")
        a = peak_year(arr(p, anchor_key))
        for k, x in (("I", I / np.nanmax(I)), ("G", G / np.nanmax(G))):
            row = np.full(len(REL_Y), np.nan)
            for j, r in enumerate(REL_Y):
                y = a + r
                if Y0 <= y <= LAST: row[j] = x[y - Y0]
            out[k].append(row)
    return {k: np.array(v) for k, v in out.items()}
curves = {}
for anchor in ("G", "I"):
    A = aligned(anchor)
    n = np.sum(~np.isnan(A["I"]), 0)
    medI, medG = np.nanmedian(A["I"], 0), np.nanmedian(A["G"], 0)
    # the curve peak of the non-anchored series and the levels at +10, +20
    other = "I" if anchor == "G" else "G"
    med_o = medI if anchor == "G" else medG
    ok = n >= 20
    pk = REL_Y[ok][np.nanargmax(med_o[ok])]
    print(f"  aligned on the {anchor} peak: median {other} curve peaks at {pk:+d} y; n >= 20 from {REL_Y[ok][0]:+d} to {REL_Y[ok][-1]:+d}")
    for r in (-10, -5, 0, 5, 10, 20, 30):
        j = list(REL_Y).index(r)
        print(f"    {r:+3d}: n {n[j]:2d}  I {medI[j]:.2f}  G {medG[j]:.2f}")
    curves[anchor] = dict(rel=REL_Y.tolist(), n=n.tolist(),
                          I=[np.nanpercentile(A["I"], q, 0).tolist() for q in (25, 50, 75)],
                          G=[np.nanpercentile(A["G"], q, 0).tolist() for q in (25, 50, 75)])
    res[f"aligned_{anchor}_other_peak"] = int(pk)
# bootstrap the offset of the median I curve's peak (aligned on G) over programmes
A = aligned("G"); rng = np.random.default_rng(5); offs = []
for _ in range(1000):
    i = rng.integers(0, 40, 40); m = np.nanmedian(A["I"][i], 0); nn = np.sum(~np.isnan(A["I"][i]), 0)
    ok = nn >= 20; offs.append(REL_Y[ok][np.nanargmax(m[ok])])
print(f"  bootstrap of the I-curve peak offset (aligned on G): median {np.median(offs):+.0f}, 95% [{np.percentile(offs, 2.5):+.0f}, {np.percentile(offs, 97.5):+.0f}]")
res["aligned_offset_ci"] = [float(np.percentile(offs, 2.5)), float(np.percentile(offs, 97.5))]
# fixed panel: only programmes whose G peak is at least 20 years before the last year (no censoring to +20)
fixed = np.array([peak_year(arr(p, "G")) <= LAST - 20 for p in IDS])
j10, j20 = list(REL_Y).index(10), list(REL_Y).index(20)
print(f"  fixed panel (G peak <= {LAST - 20}, n {fixed.sum()}): at +10 I {np.nanmedian(A['I'][fixed, j10]):.2f} G {np.nanmedian(A['G'][fixed, j10]):.2f}; at +20 I {np.nanmedian(A['I'][fixed, j20]):.2f} G {np.nanmedian(A['G'][fixed, j20]):.2f}")
res["fixed_panel"] = dict(n=int(fixed.sum()), I10=float(np.nanmedian(A['I'][fixed, j10])), G10=float(np.nanmedian(A['G'][fixed, j10])),
                          I20=float(np.nanmedian(A['I'][fixed, j20])), G20=float(np.nanmedian(A['G'][fixed, j20])))
res["curves"] = curves

print("\nc) shared-scale shares (I_share) against shares of raw matched works")
for y in (1970, 1990, 2010, 2020):
    i = y - Y0
    ish = np.array([PROG[p]["I_share"][i] or 0 for p in IDS], float)
    rawn = np.array([raw(p, "P_all")[max(0, i - 4): i + 5].mean() * (1 if y >= PAR[p]["start_year"] else 0) for p in IDS])
    rs = rawn / rawn.sum()
    r = rho(ish, rs)
    cI = {c.split()[0]: round(float(ish[cat == c].sum()), 2) for c in CATS}
    cR = {c.split()[0]: round(float(rs[cat == c].sum()), 2) for c in CATS}
    big = sorted(zip(rs, [PAR[p]["name"] for p in IDS]), reverse=True)[:3]
    print(f"  {y}: rank agreement rho {r:+.2f}; by category I_share {cI}\n        raw works {cR}; top raw: " + ", ".join(f"{n[:20]} {v:.0%}" for v, n in big))
    res[f"share_vs_raw_{y}"] = dict(rho=r, I=cI, raw=cR)

print("\nd) lifecycle states per year (the site's lifecycle: emergence, peak, decline from G)")
states = {k: np.zeros(len(YEARS), int) for k in ("before", "rising", "peak", "declining", "uptake_only", "faded")}
for p in IDS:
    lc = PROG[p]["derived"]["lifecycle"]; I = arr(p, "I"); imax = np.nanmax(I)
    em, (pa, pb), dec, seed = lc["emergence"], lc["peak"], lc["decline"], lc["seed"]
    for i, y in enumerate(YEARS):
        if y < seed: s = "before"
        elif em is None or y < pa: s = "rising"
        elif y <= pb: s = "peak"
        elif dec is None or y <= dec: s = "declining"
        elif I[i] >= 0.2 * imax: s = "uptake_only"
        else: s = "faded"
        states[s][i] += 1
for y in (1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024):
    i = y - Y0
    print(f"  {y}: " + "  ".join(f"{k} {v[i]:2d}" for k, v in states.items()))
res["states"] = {k: v.tolist() for k, v in states.items()}
peakmax = YEARS[np.argmax(states["peak"])]
print(f"  most programmes at their generative peak at once: {states['peak'].max()} in {peakmax}")
# sensitivity: decline at a fifth or a third instead of a quarter
for frac in (0.2, 0.33):
    n_after = 0
    for p in IDS:
        G = arr(p, "G"); g = G / np.nanmax(G); ip = np.nanargmax(G)
        after = [YEARS[i] for i in range(ip, N) if g[i] >= frac]
        dec = None if g[-1] >= frac else (after[-1] if after else None)
        I = arr(p, "I")
        if dec is not None and I[-1] >= 0.2 * np.nanmax(I): n_after += 1
    print(f"  decline at {frac:.0%} of the generative maximum: {n_after} programmes in uptake only in {LAST}")
    res[f"uptake_only_2024_at_{frac}"] = n_after
(OUT / "scripts/checks.json").write_text(json.dumps(res, default=float))
