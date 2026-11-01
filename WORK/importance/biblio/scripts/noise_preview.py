"""Preview of what noise.json does to the generative series T: the composite's current T (index.json,
precision-corrected) against T with each era's t_core in place of precision, same unit and smoothing.

Usage: python3 -I scripts/noise_preview.py   (reads ../composite/index.json and fields.json; writes nothing)
Prints per programme: peak year, the 50 % window and the late level (mean 2015-24 as a share of the
series maximum) before and after.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, ROOT

COMP = ROOT.parent / "composite"
index = json.loads((COMP / "index.json").read_text())
fields = json.loads((COMP / "fields.json").read_text())
series = load("series.json")["programmes"]
noise = load("noise.json")["programmes"]
Y0 = series["1"].get("y0", 1925)
YEARS = index["years"] if isinstance(index["years"], list) and len(index["years"]) > 2 else list(range(index["years"][0], index["years"][1] + 1))


def era(y):
    return "to1979" if y <= 1979 else "1980-1999" if y <= 1999 else "2000-2026"


def expected(pid, y):
    mixes = fields["mix"][pid]
    mix = mixes.get(era(y)) or next((m for m in (mixes.get(e) for e in ("2000-2026", "1980-1999", "to1979")) if m), {})
    return sum(share * fields["size"].get(f, {}).get(str(y), 0) for f, share in mix.items())


def smooth(xs, half=4):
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


def describe(ts):
    pts = [(y, t) for y, t in zip(YEARS, ts) if t is not None and 1925 <= y <= 2024]
    m = max(t for _, t in pts) or 1
    py = max(pts, key=lambda p: p[1])[0]
    above = [y for y, t in pts if t >= 0.5 * m]
    late = sum(t for y, t in pts if y >= 2015) / max(1, len([1 for y, _ in pts if y >= 2015])) / m
    return py, (min(above), max(above)), round(late, 2)


rows = []
for pid, s in series.items():
    if pid not in noise or str(pid) not in index["programmes"]:
        continue
    tc = noise[pid]["t_core_yearly"]
    raw = []
    for y in YEARS:
        if y > 2024 or y < 1925:
            raw.append(None); continue
        ex = expected(pid, y)
        f = tc[y - 1925]
        raw.append(s["P_top10"][y - 1925] * (f if f is not None else 0.0) / ex * 1e6 if ex else 0.0)
    new = smooth(raw)
    old = index["programmes"][str(pid)]["T"]
    a, b = describe(old), describe(new)
    rows.append((pid, s["name"], a, b))
    print(f"{pid:>2} {s['name'][:34]:34} old peak {a[0]} window {a[1][0]}-{a[1][1]} late {a[2]:.2f} | new peak {b[0]} window {b[1][0]}-{b[1][1]} late {b[2]:.2f}")
