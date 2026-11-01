"""Second look at top_share: does the top-decile share depend on the era in which the work was
measured (which would make it an age effect), and how much of its spread do category and start
year explain? Run from the repository root."""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *

ERAS = [(1960, 1979), (1980, 1999), (2000, 2011), (2012, 2024)]
tab = {}
for pid in IDS:
    U, T = np.nan_to_num(arr(pid, "U")), np.nan_to_num(arr(pid, "T"))
    tab[pid] = []
    for a, b in ERAS:
        m = (YEARS >= a) & (YEARS <= b)
        tab[pid].append(T[m].sum() / U[m].sum() if U[m].sum() > 0 and U[m].mean() > 1 else np.nan)
M = np.array([tab[p] for p in IDS])
print("median top share by era of measurement, across programmes alive (U>1):")
for (a, b), col in zip(ERAS, M.T):
    print(f"  {a}-{b}: median {np.nanmedian(col):.3f}  n {np.sum(~np.isnan(col))}")
# within-programme change: later era minus earlier era, paired
d = []
for row in M:
    ok = [x for x in row if not np.isnan(x)]
    if len(ok) >= 2: d.append(np.log(ok[-1] / ok[0]) if ok[0] > 0 and ok[-1] > 0 else np.nan)
d = np.array([x for x in d if not np.isnan(x)])
print(f"within programme, log(last era / first era): median {np.median(d):+.2f}, rising in {np.mean(d > 0):.0%} of {len(d)}")
# the share in a common era only (2000-2024), for all alive then: does the start-year effect survive?
common_share = []
for pid in IDS:
    U, T = np.nan_to_num(arr(pid, "U")), np.nan_to_num(arr(pid, "T"))
    m = YEARS >= 2000
    common_share.append(T[m].sum() / U[m].sum())
common_share = np.array(common_share)
start = np.array([PAR[p]["start_year"] for p in IDS], float)
top = np.array([PROG[p]["top_share"] for p in IDS], float)
r, pv, n = spearman(common_share, start)
print(f"top share 2000-2024 only ~ start year: rho {r:+.2f} p {pv:.3f} n {n}; boot {boot_ci(rho, common_share, start)}")
r, pv, n = spearman(common_share, top)
print(f"top share 2000-2024 vs top_share from 1960: rho {r:+.2f}")
# variance explained by category and start year (OLS on ranks)
cats = np.array([CATS.index(PAR[p]["category"]) for p in IDS])
X = np.column_stack([np.ones(len(IDS))] + [(cats == k).astype(float) for k in range(1, len(CATS))])
def r2(X, y):
    b, *_ = np.linalg.lstsq(X, y, rcond=None); e = y - X @ b
    return 1 - e.var() / y.var()
yl = np.log(top)
print(f"R2 of log top_share on category: {r2(X, yl):.2f}; + start year: {r2(np.column_stack([X, start]), yl):.2f}; start year alone: {r2(np.column_stack([np.ones(len(IDS)), start]), yl):.2f}")
# a permutation baseline for the category R2 (7 groups on 40 points inflate R2)
rng = np.random.default_rng(3)
perm = [r2(X, rng.permutation(yl)) for _ in range(2000)]
print(f"  category R2 under permutation: median {np.median(perm):.2f}, 95th {np.percentile(perm, 95):.2f}")
# the core judgement: how much of top_share is t_core (the core share among top-decile works)?
# T already carries t_core, so compare with the raw top-decile share implied by Gt before t_core: not stored;
# instead show the spread of the noise judgements per programme
import json
noise = json.loads((ROOT / "WORK/importance/biblio/noise.json").read_text())
tc = []
for pid in IDS:
    eras = noise["programmes"][str(pid)]["eras"]
    vals = [x.get("t_core_case", x.get("t_core")) for x in eras.values() if x.get("t_core_case", x.get("t_core")) is not None]
    tc.append(np.mean(vals) if vals else np.nan)
tc = np.array(tc)
r, pv, n = spearman(top, tc)
print(f"top_share ~ mean judged core share of top-decile works: rho {r:+.2f} p {pv:.3g} n {n}; boot {boot_ci(rho, top, tc)}")
r, pv, n = spearman(top / np.where(tc > 0, tc, np.nan), start)
print(f"top_share / core share (raw top-decile share) ~ start: rho {r:+.2f} p {pv:.3f}")
