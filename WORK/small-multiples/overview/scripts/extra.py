"""Small extra checks: partial correlation on the review scatter, top_share against influence given,
evenness of raw-work shares. Run from the repository root."""
import sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *
from common import _rank
A = json.loads((OUT / "scripts/audit_scatter.json").read_text())["rows"]
C = json.loads((OUT / "scripts/candidates.json").read_text())["programmes"]
top = np.array([r["top"] for r in A]); lu = np.log10([r["umax"] for r in A]); st = np.array([r["start"] for r in A], float)
def res(y, x):
    ry, rx = _rank(y), _rank(x); b = np.polyfit(rx, ry, 1); return ry - np.polyval(b, rx)
print("top_share ~ log max U, partial on start year: rho %+.2f" % rho(res(top, st), res(lu, st)), boot_ci(rho, res(top, st), res(lu, st)))
out = np.array([C[str(r["pid"])]["n_strong_out"] for r in A], float)
print("top_share ~ strong influences out: rho %+.2f" % rho(top, out), boot_ci(rho, top, out))
gk = np.array([C[str(r["pid"])]["g_kept"] for r in A]); print("top_share ~ generativity kept: rho %+.2f" % rho(top, gk), boot_ci(rho, top, gk))
lag = np.array([C[str(r["pid"])]["lag_centroid"] for r in A]); print("top_share ~ centroid lag: rho %+.2f" % rho(top, lag), boot_ci(rho, top, lag))
# evenness of raw matched works among the alive, by decade
S = json.loads((ROOT / "WORK/importance/biblio/series.json").read_text()); sy0 = S["years"][0]
for y in (1960, 1980, 2000, 2020):
    v = np.array([sum((S["programmes"][str(p)]["P_all"][z - sy0] or 0) for z in range(y - 4, y + 5)) if y >= PAR[p]["start_year"] else 0 for p in IDS], float)
    s = v / v.sum(); alive = sum(1 for p in IDS if y >= PAR[p]["start_year"])
    print(f"  raw works {y}: effective number {1 / (s ** 2).sum():.1f} of {alive} alive, evenness {1 / (s ** 2).sum() / alive:.2f}")
