"""What the review page plotted against what the Lifecycles view's Absolute scale plots, and whether
the composite changed between them. Read-only; run from the repository root:
    python3 -I WORK/small-multiples/generativity-check/versions.py
Reads review.html's embedded cards, WORK/importance/composite/index.json at every commit that
touched it (git show), and src/data/importance.json now."""
import json, re, subprocess, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3]
IDX = "WORK/importance/composite/index.json"
FOCUS = [51, 49, 50, 16, 53, 8, 37]


def show(rev, path):
    return subprocess.run(["git", "-C", str(ROOT), "show", f"{rev}:{path}"], capture_output=True, text=True, check=True).stdout


def peak(xs, y0, last):
    vals = [(y0 + i, v) for i, v in enumerate(xs) if v is not None and y0 + i <= last]
    y, v = max(vals, key=lambda t: t[1])
    return v, y


# the review page's cards: U and T rounded to two decimals, from the index of its own commit
html = (ROOT / "WORK/importance/composite/review.html").read_text()
start = html.index("CARDS=") + len("CARDS=")
cards = {c["pid"]: c for c in json.JSONDecoder().raw_decode(html, start)[0]}
print(f"review.html: {len(cards)} cards; plots c.U (blue) and c.T (orange), one axis from 0 to max(U)")

revs = subprocess.run(["git", "-C", str(ROOT), "log", "--format=%h %ad", "--date=short", "--", IDX], capture_output=True, text=True, check=True).stdout.split("\n")
revs = [r.split() for r in revs if r]
first_rev = revs[-1][0]
idx_by_rev = {r: json.loads(show(r, IDX)) for r, _ in revs}
now = json.loads((ROOT / IDX).read_text())

# 1. the review cards reproduce from the first committed index (the page has not been rebuilt since)
old = idx_by_rev[first_rev]
y0 = old["years"][0]
dev = 0.0
for pid, c in cards.items():
    for key in ("U", "T"):
        a = c[key]; b = old["programmes"][str(pid)][key][: len(a)]
        dev = max(dev, max(abs((x or 0) - round(y or 0, 2)) for x, y in zip(a, b)))
print(f"largest |review card - index.json@{first_rev}| over U and T: {dev:.3g}")
devnow = 0.0
for pid, c in cards.items():
    for key in ("U", "T"):
        a = c[key]; b = now["programmes"][str(pid)][key][: len(a)]
        devnow = max(devnow, max(abs((x or 0) - (y or 0)) / max(1e-9, abs(y or 0) + 1) for x, y in zip(a, b)))
print(f"largest relative |review card - index.json now| over U and T: {devnow:.3g}")

# 2. the composite across its commits: scales, and the focus programmes' maxima of I, G, U, T
print("\nscale per commit (each indicator's mean over active programme-years 1970-2015)")
for r, d in revs[::-1]:
    s = idx_by_rev[r]["scale"]
    print(f"  {r} {d}  " + "  ".join(f"{k} {v:.4g}" for k, v in s.items()))

print("\nmaxima per commit: I, G (index units) and U, T (works per million of home fields); G/I, T/U")
for pid in FOCUS:
    print(f"  {pid} {now['programmes'][str(pid)]['name']}")
    for r, d in revs[::-1]:
        p = idx_by_rev[r]["programmes"][str(pid)]
        last = idx_by_rev[r].get("last", 2024)
        I, Iy = peak(p["I"], y0, last); G, Gy = peak(p["G"], y0, last)
        U, _ = peak(p["U"], y0, last); T, _ = peak(p["T"], y0, last)
        print(f"    {r} {d}  I {I:6.2f} ({Iy})  G {G:6.2f} ({Gy})  G/I {G / I:5.2f}   U {U:8.1f}  T {T:7.1f}  T/U {T / U:5.3f}")

# 3. the view's data equal the composite now
imp = json.loads((ROOT / "src/data/importance.json").read_text())
d = 0.0
for k, p in imp["programmes"].items():
    for key in ("I", "G"):
        d = max(d, max(abs((a or 0) - (b or 0)) for a, b in zip(p[key], now["programmes"][k][key])))
print(f"\nlargest |importance.json - index.json| over I and G: {d:.3g}")

# 4. how many programmes have G above I at their maxima, then and now
for label, src in (("first", old), ("now", now)):
    n = sum(1 for k, p in src["programmes"].items() if peak(p["G"], y0, 2024)[0] > peak(p["I"], y0, 2024)[0])
    m2 = sum(1 for k, p in src["programmes"].items() if peak(p["T"], y0, 2024)[0] > peak(p["U"], y0, 2024)[0])
    print(f"{label}: max G > max I for {n} of 40; max T > max U for {m2} of 40")
