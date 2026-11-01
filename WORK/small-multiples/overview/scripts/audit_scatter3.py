"""Is the fall of the top-decile share over time a lifecycle effect or an era effect? Raw OpenAlex
top-decile fraction of matched works (P_top10 / P_all, no judgement), by programme age and by era.
Run from the repository root."""
import sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *

S = json.loads((ROOT / "WORK/importance/biblio/series.json").read_text())
sy0 = S["years"][0]
def raw(pid, key):
    v = S["programmes"][str(pid)][key]
    return np.array([(v[y - sy0] or 0) if 0 <= y - sy0 < len(v) else 0 for y in YEARS], float)

# share of works by age band (years since the start), pooled within programme
bands = [(0, 9), (10, 19), (20, 29), (30, 49)]
rows = []
for pid in IDS:
    st = PAR[pid]["start_year"]
    a, t = raw(pid, "P_all"), raw(pid, "P_top10")
    r = []
    for lo, hi in bands:
        m = (YEARS - st >= lo) & (YEARS - st <= hi) & (YEARS >= 1960)
        r.append(t[m].sum() / a[m].sum() if a[m].sum() >= 30 else np.nan)
    rows.append(r)
R = np.array(rows)
print("raw top-decile share by age since start (works from 1960, cells with >= 30 works):")
for (lo, hi), c in zip(bands, R.T):
    print(f"  age {lo}-{hi}: median {np.nanmedian(c):.3f} n {np.sum(~np.isnan(c))}")
# paired within programme: age 0-9 versus 20-29
ok = ~np.isnan(R[:, 0]) & ~np.isnan(R[:, 2])
d = np.log(R[ok, 2] / R[ok, 0])
print(f"  within programme, age 20-29 over 0-9: median ratio {np.exp(np.median(d)):.2f}, falling in {np.mean(d < 0):.0%} of {ok.sum()}")
# era effect at fixed age: share in the first 20 years against start year (start 1955-2004)
start = np.array([PAR[p]["start_year"] for p in IDS], float)
first20 = []
for pid in IDS:
    st = PAR[pid]["start_year"]
    a, t = raw(pid, "P_all"), raw(pid, "P_top10")
    m = (YEARS >= max(st, 1960)) & (YEARS <= st + 19)
    first20.append(t[m].sum() / a[m].sum() if a[m].sum() >= 30 and 1955 <= st <= 2004 else np.nan)
first20 = np.array(first20)
r, pv, n = spearman(first20, start)
print(f"raw share in the first 20 years ~ start year (1955-2004): rho {r:+.2f} p {pv:.3f} n {n}, boot {tuple(round(x, 2) for x in boot_ci(rho, first20, start))}")
# era effect for all programmes pooled: whole-set raw share by era of measurement
for a0, b0 in [(1960, 1979), (1980, 1999), (2000, 2011), (2012, 2024)]:
    m = (YEARS >= a0) & (YEARS <= b0)
    A = sum(raw(p, "P_all")[m].sum() for p in IDS); T = sum(raw(p, "P_top10")[m].sum() for p in IDS)
    print(f"  pooled raw share {a0}-{b0}: {T / A:.3f}  ({A:.0f} works)")
