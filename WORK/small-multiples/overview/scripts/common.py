"""Shared loading for the overview analyses: the index, the paradigms, the relationships and the
home-field sizes, with the years cut at the last settled one."""
import json, pathlib
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[4]
IDX = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
FIELDS = json.loads((ROOT / "WORK/importance/composite/fields.json").read_text())
Y0, LAST = IDX["years"][0], IDX["last"]
YEARS = np.arange(Y0, LAST + 1)
N = len(YEARS)
PAR = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text())}
REL = json.loads((ROOT / "src/data/relationships.json").read_text())
PROG = {int(k): v for k, v in IDX["programmes"].items()}
IDS = sorted(PROG)
CATS = ["Cybernetics & Systems", "Dynamics & Self-Organisation", "Complex Systems", "Computational Modelling",
        "Mind & Cognition", "Living & Earth Systems", "Social & Relational Complexity"]
OUT = ROOT / "WORK/small-multiples/overview"


def arr(pid, key):
    return np.array([np.nan if v is None else v for v in PROG[pid][key][:N]], dtype=float)


def era(y):
    return "to1979" if y <= 1979 else "1980-1999" if y <= 1999 else "2000-2026"


def home_size(pid, y):
    """Works per year in the programme's home fields, weighted by its field mix (as composite.py)."""
    mixes = FIELDS["mix"][str(pid)]
    mix = mixes.get(era(y)) or next((m for m in (mixes.get(e) for e in ("2000-2026", "1980-1999", "to1979")) if m), {})
    return sum(s * FIELDS["size"].get(f, {}).get(str(y), 0) for f, s in mix.items())


def total_size(y):
    return sum(v.get(str(y), 0) for v in FIELDS["size"].values())


def peak_year(x):
    return int(YEARS[np.nanargmax(x)])


def centroid(x, frac=0.5):
    """Mass-weighted mean year of the part of the curve above frac of its maximum."""
    m = np.nanmax(x)
    w = np.where(x >= frac * m, x, 0.0)
    return float((w * YEARS).sum() / w.sum())


def first_cross(x, frac, hold=5):
    m = np.nanmax(x)
    for i in range(N - hold + 1):
        if np.all(x[i:i + hold] >= frac * m):
            return int(YEARS[i])
    return None


def spearman(a, b):
    from scipy.stats import spearmanr
    a, b = np.asarray(a, float), np.asarray(b, float)
    ok = ~(np.isnan(a) | np.isnan(b))
    r, p = spearmanr(a[ok], b[ok])
    return float(r), float(p), int(ok.sum())


def boot_ci(stat, *cols, n=2000, seed=1):
    """Percentile bootstrap over programmes of stat(*cols)."""
    rng = np.random.default_rng(seed)
    cols = [np.asarray(c, float) for c in cols]
    k = len(cols[0])
    vals = []
    for _ in range(n):
        i = rng.integers(0, k, k)
        try:
            vals.append(stat(*[c[i] for c in cols]))
        except Exception:
            pass
    vals = np.array([v for v in vals if v is not None and not np.isnan(v)])
    return float(np.percentile(vals, 2.5)), float(np.percentile(vals, 97.5))


def _rank(x):
    """Average ranks (ties shared), as scipy's rankdata but without its overhead."""
    s = np.argsort(x, kind="mergesort")
    xs = x[s]
    obs = np.r_[True, xs[1:] != xs[:-1]]
    dense = obs.cumsum()[np.argsort(s, kind="mergesort")]
    count = np.r_[np.nonzero(obs)[0], len(obs)]
    return 0.5 * (count[dense] + count[dense - 1] + 1)


def rho(a, b):
    ok = ~(np.isnan(a) | np.isnan(b))
    ra, rb = _rank(a[ok]), _rank(b[ok])
    return float(np.corrcoef(ra, rb)[0, 1])


def drop_one(stat, *cols):
    cols = [np.asarray(c, float) for c in cols]
    k = len(cols[0])
    vals = [stat(*[np.delete(c, i) for c in cols]) for i in range(k)]
    return float(np.min(vals)), float(np.max(vals))
