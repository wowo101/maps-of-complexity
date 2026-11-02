"""Two SVG figures from variants.json and aggregate.json (run variants.py and aggregate.py first); shot.mjs renders
them to PNG. Palette: the dataviz reference palette's first three slots, light surface."""
import json, pathlib
HERE = pathlib.Path(__file__).resolve().parent
var = json.loads((HERE / "variants.json").read_text())
agg = json.loads((HERE / "aggregate.json").read_text())
S1, S2, S3, SURF, INK, INK2, GRID = "#2a78d6", "#eb6834", "#1baf7a", "#fcfcfb", "#0b0b0b", "#52514e", "#e4e3df"
W, H, L, R, T, B = 900, 420, 64, 210, 56, 48
Y0, Y1 = 1945, 1990
x = lambda y: L + (y - Y0) / (Y1 - Y0) * (W - L - R)
def frame(title, sub, ymax, yticks, fmt):
    y = lambda v: H - B - v / ymax * (H - T - B)
    s = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="system-ui, sans-serif">',
         f'<rect width="{W}" height="{H}" fill="{SURF}"/>',
         f'<text x="{L}" y="24" font-size="16" font-weight="600" fill="{INK}">{title}</text>',
         f'<text x="{L}" y="42" font-size="12" fill="{INK2}">{sub}</text>',
         f'<rect x="{x(1957.5)}" y="{T}" width="{x(1965.5) - x(1957.5)}" height="{H - T - B}" fill="#f0efec"/>',
         f'<text x="{(x(1957.5) + x(1965.5)) / 2}" y="{T + 14}" font-size="11" text-anchor="middle" fill="{INK2}">1958–65</text>']
    for v in yticks:
        s.append(f'<line x1="{L}" x2="{W - R}" y1="{y(v)}" y2="{y(v)}" stroke="{GRID}" stroke-width="1"/>')
        s.append(f'<text x="{L - 8}" y="{y(v) + 4}" font-size="11" text-anchor="end" fill="{INK2}">{fmt(v)}</text>')
    for yr in range(1945, 1991, 5):
        s.append(f'<text x="{x(yr)}" y="{H - B + 18}" font-size="11" text-anchor="middle" fill="{INK2}">{yr}</text>')
    s.append(f'<line x1="{L}" x2="{W - R}" y1="{H - B}" y2="{H - B}" stroke="{INK2}" stroke-width="1"/>')
    return s, y

# figure 1: mean genRel over the active programmes, as measured and from each part alone
s, y = frame("Mean generativity over own peak (genRel), programmes active each year",
             "src/data/importance.json and the composite run in memory (variants.py); 1958–65 shaded", 0.75,
             [0, 0.25, 0.5, 0.75], lambda v: f"{v:.2f}")
series = (("as measured", S1, "G as measured"), ("top-decile part alone (no canon years)", S2, "top-decile part alone"),
          ("canon years alone (no top-decile part)", S3, "canon years alone"))
ends = sorted(((y(var[n][str(Y1)]), n) for n, _, _ in series))
ly, prev = {}, -1e9
for yy, n in ends:  # direct labels kept 16 px apart
    prev = max(yy, prev + 16); ly[n] = prev
for name, col, label in series:
    m = var[name]; pts = " ".join(f"{x(int(k)):.1f},{y(v):.1f}" for k, v in m.items() if Y0 <= int(k) <= Y1)
    s.append(f'<polyline points="{pts}" fill="none" stroke="{col}" stroke-width="2" stroke-linejoin="round"/>')
    s.append(f'<circle cx="{x(Y1)}" cy="{y(m[str(Y1)])}" r="4" fill="{col}" stroke="{SURF}" stroke-width="2"/>')
    s.append(f'<text x="{x(Y1) + 10}" y="{ly[name] + 4}" font-size="12" fill="{INK}">{label}</text>')
s.append("</svg>")
(HERE / "genrel.svg").write_text("\n".join(s))

# figure 2: canon works by year, by where G puts them
s, y = frame("Canon works by publication year, by where the measurement puts them",
             "WORK/importance/biblio/canon.json; own years count in G, ancestors and disciplines do not", 18,
             [0, 6, 12, 18], lambda v: f"{v:.0f}")
canon = json.loads((HERE.parents[1] / "WORK/importance/biblio/canon.json").read_text())
allp = {p["id"]: p for p in json.loads((HERE.parents[1] / "src/data/paradigms.json").read_text())}
cnt = {yr: [0, 0, 0] for yr in range(Y0, Y1 + 1)}
for pid, v in canon.items():
    if not isinstance(v, dict) or int(pid) not in allp: continue
    p = allp[int(pid)]
    for w in v["works"]:
        yr = w.get("year")
        if yr in cnt:
            k = 2 if p.get("kind", "programme") != "programme" else 0 if yr >= p["start_year"] else 1
            cnt[yr][k] += 1
bw = (x(1946) - x(1945)) - 2
for yr, c in cnt.items():
    base = 0
    for k, col in enumerate((S1, S2, S3)):
        if c[k]:
            top = base + c[k]
            s.append(f'<rect x="{x(yr) - bw / 2:.1f}" y="{y(top) + (1 if base else 0):.1f}" width="{bw:.1f}" height="{max(0.5, y(base) - y(top) - (1 if base else 0)):.1f}" fill="{col}"/>')
            base = top
for i, (col, label) in enumerate(((S1, "programme's own years (in G)"), (S2, "before its programme's start (ancestor)"), (S3, "a discipline's canon"))):
    s.append(f'<rect x="{x(1974)}" y="{T + 20 + i * 22}" width="12" height="12" rx="2" fill="{col}"/>')
    s.append(f'<text x="{x(1974) + 18}" y="{T + 30 + i * 22}" font-size="12" fill="{INK}">{label}</text>')
s.append("</svg>")
(HERE / "canon.svg").write_text("\n".join(s))
