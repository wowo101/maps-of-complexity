"""The two displays side by side for three programmes, written as SVG. Read-only on the data; run
from the repository root:
    python3 -I WORK/small-multiples/generativity-check/sketch.py
Top row: what the review page drew (U and T, works per million of the home fields). Bottom row:
what the Absolute scale draws (I and G, index units), with G split into its two parts."""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3]
idx = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
Y0, LAST = idx["years"][0], idx["last"]
X0 = 1960
SHOW = [(51, "Cynefin & Anthro-complexity"), (16, "Bayesian Brain"), (8, "Chaos Theory")]
BLUE, ORANGE, GREY, INK, INK2, GRID = "#2a78d6", "#eb6834", "#b9b8b2", "#0b0b0b", "#52514e", "#e4e3df"
PW, PH, ML, MT, GAPX, GAPY = 300, 150, 40, 54, 36, 78
W = ML + 3 * PW + 2 * GAPX + 20
H = MT + 2 * PH + GAPY + 90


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


def fmt(v):
    if v == 0:
        return "0"
    return f"{v:.0f}" if v >= 10 else f"{v:.1f}" if v >= 1 else f"{v:.2f}"


out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Inter, Helvetica, Arial, sans-serif">',
       f'<rect width="{W}" height="{H}" fill="#fcfcfb"/>']
rows = [("Review page: all matched works (U) and core top-decile works (T), works per million of the home fields", "works"),
        ("Absolute scale: uptake I and generativity G, each indicator over its own mean (1 = average programme-year); G split into its parts", "index")]
for r, (title, kind) in enumerate(rows):
    top = MT + r * (PH + GAPY)
    out.append(f'<text x="{ML - 30}" y="{top - 30}" font-size="13" font-weight="600" fill="{INK}">{title}</text>')
    for c, (pid, name) in enumerate(SHOW):
        v = idx["programmes"][str(pid)]
        left = ML + c * (PW + GAPX)
        yrs = list(range(X0, LAST + 1))
        x = lambda y: left + (y - X0) / (LAST - X0) * PW
        if kind == "works":
            a, b = [v["U"][y - Y0] or 0 for y in yrs], [v["T"][y - Y0] or 0 for y in yrs]
        else:
            a = [v["I"][y - Y0] or 0 for y in yrs]
            gt = smooth([0.7 * v["Gt"][i] if Y0 + i <= LAST else None for i in range(len(v["Gt"]))])
            gc = smooth([0.3 * v["Gc"][i] if Y0 + i <= LAST else None for i in range(len(v["Gc"]))])
            gt = [gt[y - Y0] for y in yrs]; gc = [gc[y - Y0] for y in yrs]
            b = [p + q for p, q in zip(gt, gc)]
        top_v = max(max(a), max(b)) or 1
        y = lambda val: top + PH - val / top_v * PH
        out.append(f'<text x="{left}" y="{top - 10}" font-size="12" fill="{INK}">{name}</text>')
        for t in (0, 0.5, 1):
            yy = y(t * top_v)
            out.append(f'<line x1="{left}" x2="{left + PW}" y1="{yy:.1f}" y2="{yy:.1f}" stroke="{GRID}"/>')
            out.append(f'<text x="{left - 4}" y="{yy + 3:.1f}" font-size="9.5" fill="{INK2}" text-anchor="end">{fmt(t * top_v)}</text>')
        for t in (1960, 1980, 2000, 2020):
            out.append(f'<text x="{x(t):.1f}" y="{top + PH + 13}" font-size="9.5" fill="{INK2}" text-anchor="middle">{t}</text>')
        pts = lambda s: " ".join(f"{x(t):.1f},{y(val):.1f}" for t, val in zip(yrs, s))
        if kind == "index":
            # stacked: the top-decile part on the baseline, the canon years over it
            base = f"{x(yrs[-1]):.1f},{y(0):.1f} {x(yrs[0]):.1f},{y(0):.1f}"
            out.append(f'<polygon points="{pts(gt)} {base}" fill="{ORANGE}" fill-opacity="0.55"/>')
            back = " ".join(f"{x(t):.1f},{y(val):.1f}" for t, val in reversed(list(zip(yrs, gt))))
            out.append(f'<polygon points="{pts(b)} {back}" fill="{GREY}" fill-opacity="0.75"/>')
            out.append(f'<polyline points="{pts(b)}" fill="none" stroke="{ORANGE}" stroke-width="2" stroke-dasharray="5 3"/>')
        else:
            out.append(f'<polyline points="{pts(b)}" fill="none" stroke="{ORANGE}" stroke-width="2" stroke-dasharray="5 3"/>')
        out.append(f'<polyline points="{pts(a)}" fill="none" stroke="{BLUE}" stroke-width="2"/>')
        out.append(f'<line x1="{left}" x2="{left + PW}" y1="{y(0):.1f}" y2="{y(0):.1f}" stroke="{INK2}"/>')
# legend
ly = H - 42
items = [(f'<line x1="0" x2="18" y1="0" y2="0" stroke="{BLUE}" stroke-width="2"/>', "uptake (U above, I below)"),
         (f'<line x1="0" x2="18" y1="0" y2="0" stroke="{ORANGE}" stroke-width="2" stroke-dasharray="5 3"/>', "generativity (T above, G below)"),
         (f'<rect x="0" y="-6" width="18" height="12" fill="{ORANGE}" fill-opacity="0.55"/>', "G's part from top-decile core works (0.7 Gt)"),
         (f'<rect x="0" y="-6" width="18" height="12" fill="{GREY}" fill-opacity="0.75"/>', "G's part from the canon's publication years (0.3 Gc)")]
lx = ML
for mark, label in items:
    if lx + 30 + 6.2 * len(label) > W:
        lx, ly = ML, ly + 20
    out.append(f'<g transform="translate({lx},{ly})">{mark}<text x="24" y="4" font-size="11" fill="{INK}">{label}</text></g>')
    lx += 30 + 6.2 * len(label)
out.append("</svg>")
dest = ROOT / "WORK/small-multiples/generativity-check.svg"
dest.write_text("\n".join(out))
print(f"wrote {dest.relative_to(ROOT)}")
