"""Static sketches of the surviving overview charts, as SVG converted to PNG by rsvg-convert.
Run from the repository root after candidates.py and checks.py:
    python3 -I WORK/small-multiples/overview/scripts/plot.py
Writes lifecycle.png, persistence.png and attention.png (with their .svg) in WORK/small-multiples/overview/."""
import sys, json, pathlib, subprocess, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from common import *

CHK = json.loads((OUT / "scripts/checks.json").read_text())
CAN = json.loads((OUT / "scripts/candidates.json").read_text())
COL = {"Cybernetics & Systems": "#b55e58", "Dynamics & Self-Organisation": "#a18a00", "Complex Systems": "#0f6abc",
       "Computational Modelling": "#a53290", "Mind & Cognition": "#8c74e5", "Living & Earth Systems": "#387b05",
       "Social & Relational Complexity": "#009d91"}
SURF, INK, INK2, MUTED, GRID = "#fcfcfb", "#0b0b0b", "#52514e", "#898781", "#e1e0d9"
S_I, S_G = "#2a78d6", "#eb6834"
FONT = "font-family='Inter, system-ui, DejaVu Sans, sans-serif'"
esc = html.escape


def doc(w, h, body, title, sub):
    return (f"<svg xmlns='http://www.w3.org/2000/svg' width='{w}' height='{h}' viewBox='0 0 {w} {h}' {FONT}>"
            f"<rect width='{w}' height='{h}' fill='{SURF}'/>"
            f"<text x='40' y='38' font-size='19' font-weight='600' fill='{INK}'>{esc(title)}</text>"
            + "".join(f"<text x='40' y='{62 + 18 * i}' font-size='13' fill='{INK2}'>{esc(s)}</text>" for i, s in enumerate(sub))
            + body + "</svg>")


def save(name, svg):
    p = OUT / f"{name}.svg"; p.write_text(svg)
    subprocess.run(["rsvg-convert", "-z", "2", "-o", str(OUT / f"{name}.png"), str(p)], check=True)
    print("wrote", OUT / f"{name}.png")


# ------------------------------------------------------------------ 1. the lifecycle, aligned on the generative peak
def lifecycle():
    c = CHK["curves"]["G"]; rel = np.array(c["rel"]); n = np.array(c["n"])
    keep = (rel >= -25) & (rel <= 35)
    W, H, L, R, T, B = 980, 620, 80, 190, 120, 125
    x = lambda r: L + (r + 25) / 60 * (W - L - R)
    y = lambda v: T + (1 - v) * (H - T - B)
    g = ""
    for v in (0, 0.25, 0.5, 0.75, 1):
        g += f"<line x1='{L}' x2='{W - R}' y1='{y(v)}' y2='{y(v)}' stroke='{GRID}'/><text x='{L - 8}' y='{y(v) + 4}' font-size='12' fill='{MUTED}' text-anchor='end'>{int(v * 100)} %</text>"
    for r in range(-20, 36, 10):
        g += f"<text x='{x(r)}' y='{H - B + 20}' font-size='12' fill='{MUTED}' text-anchor='middle'>{'+' if r > 0 else ''}{r}</text>"
    g += f"<line x1='{x(0)}' x2='{x(0)}' y1='{T}' y2='{H - B}' stroke='{INK2}' stroke-dasharray='3 3'/>"
    g += f"<text x='{x(0) + 6}' y='{H - B - 8}' font-size='12' fill='{INK2}'>generative peak</text>"
    thin = rel[keep & (n < 20)]
    if len(thin):
        g += f"<rect x='{x(thin[0] - 0.5)}' y='{T}' width='{x(35) - x(thin[0] - 0.5)}' height='{H - T - B}' fill='{SURF}' opacity='0.0'/>"
        g += f"<line x1='{x(thin[0])}' x2='{x(thin[0])}' y1='{y(0.5)}' y2='{H - B}' stroke='{GRID}'/><text x='{x(thin[0]) + 4}' y='{y(0.5) + 4}' font-size='11' fill='{MUTED}'>dashed: under 20</text><text x='{x(thin[0]) + 4}' y='{y(0.5) + 18}' font-size='11' fill='{MUTED}'>programmes</text>"
    for key, col, lab in (("G", S_G, "Generativity"), ("I", S_I, "Uptake")):
        lo, md, hi = (np.array(q) for q in c[key])
        pts = [(x(r), y(v)) for r, v, k in zip(rel, hi, keep) if k] + [(x(r), y(v)) for r, v, k in reversed(list(zip(rel, lo, keep))) if k]
        g += f"<path d='M{' L'.join(f'{a:.1f},{b:.1f}' for a, b in pts)} Z' fill='{col}' opacity='0.16'/>"
        for seg_ok, dash in ((n >= 20, ""), (n < 20, "stroke-dasharray='5 4'")):
            m = keep & seg_ok
            # include the joint so the two styles meet
            idx = np.where(m)[0]
            if not len(idx): continue
            if dash: idx = np.r_[idx[0] - 1, idx]
            g += f"<path d='M{' L'.join(f'{x(rel[i]):.1f},{y(md[i]):.1f}' for i in idx)}' fill='none' stroke='{col}' stroke-width='2.5' {dash}/>"
        j = list(rel).index(35)
        g += f"<text x='{x(35) + 8}' y='{y(md[j]) + 4}' font-size='13' font-weight='600' fill='{INK}'>{lab}</text>"
    # annotate the two readings the title rests on
    for r in (20,):
        j = list(rel).index(r)
        iI, iG = c["I"][1][j], c["G"][1][j]
        g += f"<line x1='{x(r)}' x2='{x(r)}' y1='{y(iI)}' y2='{y(iG)}' stroke='{INK2}'/>"
        g += f"<circle cx='{x(r)}' cy='{y(iI)}' r='4' fill='{S_I}' stroke='{SURF}' stroke-width='2'/><circle cx='{x(r)}' cy='{y(iG)}' r='4' fill='{S_G}' stroke='{SURF}' stroke-width='2'/>"
        g += f"<text x='{x(r) + 8}' y='{y(iI) - 8}' font-size='12' fill='{INK}'>20 years on: uptake {iI:.0%}</text><text x='{x(r) + 8}' y='{y(iG) + 16}' font-size='12' fill='{INK}'>generativity {iG:.0%}</text>"
    j = list(rel).index(CHK["aligned_G_other_peak"])
    g += f"<circle cx='{x(rel[j])}' cy='{y(c['I'][1][j])}' r='4' fill='{S_I}' stroke='{SURF}' stroke-width='2'/>"
    g += f"<text x='{x(rel[j]) + 8}' y='{y(c['I'][1][j]) - 10}' font-size='12' fill='{INK}'>uptake peaks +{rel[j]} years</text>"
    g += f"<text x='{(L + W - R) / 2}' y='{H - B + 44}' font-size='13' fill='{INK2}' text-anchor='middle'>years from the programme’s generative peak (its year of highest generativity)</text>"
    g += f"<text transform='translate({L - 54},{(T + H - B) / 2}) rotate(-90)' font-size='13' fill='{INK2}' text-anchor='middle'>share of the programme’s own maximum</text>"
    # programmes contributing
    for r in (-20, 0, 10, 20, 30):
        j = list(rel).index(r)
        g += f"<text x='{x(r)}' y='{H - B + 66}' font-size='11' fill='{MUTED}' text-anchor='middle'>n {n[j]}</text>"
    g += f"<text x='{L}' y='{H - 30}' font-size='11' fill='{MUTED}'>Lines: median of the programmes observed at that offset (n below the axis); bands: their middle half. Indices as in index.json, smoothed ±4 years, 1925–2024.</text>"
    g += f"<text x='{L}' y='{H - 14}' font-size='11' fill='{MUTED}'>Generativity reaches 100 % at 0 by construction. The control, aligned on the uptake peak instead, puts generativity’s peak 4 years before it.</text>"
    save("lifecycle", doc(W, H, g, "Uptake peaks about four years after generativity and fades at half its pace",
                          ["The 40 programmes laid over one another, aligned on the year each was most generative;",
                           "each index is a share of that programme’s own maximum, as in the small multiples."]))


# ------------------------------------------------------------------ 2. persistence: kept in 2024
def persistence():
    P = CAN["programmes"]
    W, H, L, R, T, B = 1000, 740, 90, 280, 110, 100
    side = min(W - L - R, H - T - B)
    # square-root scales on both axes: the diagonal stays straight and the crowd near zero opens up
    x = lambda v: L + np.sqrt(max(v, 0)) * side
    y = lambda v: T + (1 - np.sqrt(max(v, 0))) * side
    g = ""
    for v in (0, 0.05, 0.25, 0.5, 1):
        g += f"<line x1='{x(0)}' x2='{x(1)}' y1='{y(v)}' y2='{y(v)}' stroke='{GRID}'/><line x1='{x(v)}' x2='{x(v)}' y1='{y(0)}' y2='{y(1)}' stroke='{GRID}'/>"
        g += f"<text x='{x(0) - 8}' y='{y(v) + 4}' font-size='12' fill='{MUTED}' text-anchor='end'>{v:.0%}</text><text x='{x(v)}' y='{y(0) + 20}' font-size='12' fill='{MUTED}' text-anchor='middle'>{v:.0%}</text>"
    g += f"<line x1='{x(0)}' y1='{y(0)}' x2='{x(1)}' y2='{y(1)}' stroke='{INK2}' stroke-dasharray='4 4'/>"
    g += f"<text x='{x(0.3) + 40}' y='{y(0.3) + 40}' font-size='12' fill='{INK2}' transform='rotate(-45 {x(0.3) + 40} {y(0.3) + 40})'>kept as much uptake as generativity</text>"
    label = {"System Dynamics", "Operations Research & Systems Analysis", "Cybernetics", "Chaos Theory", "Catastrophe Theory",
             "Network Science", "Systems Thinking", "Active Inference", "General & Critical Complexity", "Phase Transitions & Critical Phenomena"}
    label.discard("Catastrophe Theory")
    nudge = {"Chaos Theory": (9, 20, "start"), "Active Inference": (-10, 4, "end"), "Network Science": (9, 4, "start")}
    for pid, v in sorted(P.items(), key=lambda t: t[1]["g_peak"] > 2009):
        old = v["g_peak"] <= 2009
        cx, cy, col = x(v["g_kept"]), y(min(1, v["i_kept"])), COL[v["cat"]]
        if old:
            g += f"<circle cx='{cx:.1f}' cy='{cy:.1f}' r='6' fill='{col}' stroke='{SURF}' stroke-width='2'><title>{esc(v['name'])}</title></circle>"
        else:
            g += f"<circle cx='{cx:.1f}' cy='{cy:.1f}' r='5' fill='{SURF}' stroke='{col}' stroke-width='2'><title>{esc(v['name'])}</title></circle>"
        if v["name"] in label:
            nm = v["name"].replace("Operations Research & Systems Analysis", "Operations Research").replace("Phase Transitions & Critical Phenomena", "Phase Transitions")
            dx, dy, anc = nudge.get(v["name"], (9, 4, "start"))
            g += f"<text x='{cx + dx:.1f}' y='{cy + dy:.1f}' font-size='11' fill='{INK2}' text-anchor='{anc}'>{esc(nm)}</text>"
    ly = T
    for c in CATS:
        g += f"<circle cx='{x(1) + 50}' cy='{ly}' r='6' fill='{COL[c]}'/><text x='{x(1) + 62}' y='{ly + 4}' font-size='12' fill='{INK2}'>{esc(c)}</text>"; ly += 22
    ly += 10
    g += f"<circle cx='{x(1) + 50}' cy='{ly}' r='5' fill='{SURF}' stroke='{INK2}' stroke-width='2'/><text x='{x(1) + 62}' y='{ly + 4}' font-size='12' fill='{INK2}'>generative peak after 2009:</text>"
    g += f"<text x='{x(1) + 62}' y='{ly + 20}' font-size='12' fill='{INK2}'>too recent to judge</text>"
    st = CAN["stats"]["persistence I-G"]
    g += f"<text x='{x(1) + 50}' y='{ly + 60}' font-size='12' fill='{INK}'>Peak at least 15 years back:</text>"
    g += f"<text x='{x(1) + 50}' y='{ly + 78}' font-size='12' fill='{INK}'>{st['higher']} of {st['n']} above the line;</text>"
    g += f"<text x='{x(1) + 50}' y='{ly + 96}' font-size='12' fill='{INK}'>median uptake kept {st['median_a']:.0%},</text>"
    g += f"<text x='{x(1) + 50}' y='{ly + 114}' font-size='12' fill='{INK}'>generativity kept {st['median_b']:.0%}</text>"
    g += f"<text x='{(x(0) + x(1)) / 2}' y='{y(0) + 46}' font-size='13' fill='{INK2}' text-anchor='middle'>generativity in 2024, share of its own maximum (square-root scale)</text>"
    g += f"<text transform='translate({x(0) - 56},{(y(0) + y(1)) / 2}) rotate(-90)' font-size='13' fill='{INK2}' text-anchor='middle'>uptake in 2024, share of its own maximum (square-root scale)</text>"
    save("persistence", doc(W, H, g, "Every programme past its generative peak is still used more than it still produces",
                            ["Each dot is a programme: how much of its peak uptake and of its peak generativity it kept in 2024."]))


# ------------------------------------------------------------------ 3. attention by category, stacked
def attention():
    W, H, L, R, T, B = 980, 580, 70, 250, 110, 96
    yrs = YEARS[YEARS >= 1960]
    x = lambda yr: L + (yr - 1960) / (LAST - 1960) * (W - L - R)
    y = lambda v: T + (1 - v) * (H - T - B)
    sh = {c: np.zeros(len(yrs)) for c in CATS}
    for p in IDS:
        s = arr(p, "I_share")[YEARS >= 1960]
        sh[PAR[p]["category"]] += np.nan_to_num(s)
    tot = sum(sh.values()); sh = {c: v / tot for c, v in sh.items()}
    g = ""
    base = np.zeros(len(yrs))
    for c in CATS:
        top = base + sh[c]
        pts = [(x(a), y(b)) for a, b in zip(yrs, top)] + [(x(a), y(b)) for a, b in reversed(list(zip(yrs, base)))]
        g += f"<path d='M{' L'.join(f'{a:.1f},{b:.1f}' for a, b in pts)} Z' fill='{COL[c]}' stroke='{SURF}' stroke-width='1.5'/>"
        mid = (base[-1] + top[-1]) / 2
        g += f"<text x='{W - R + 10}' y='{y(mid) + 4}' font-size='12' fill='{INK2}'>{esc(c)} {sh[c][-1]:.0%}</text>"
        base = top
    for v in (0, 0.5, 1):
        g += f"<text x='{L - 8}' y='{y(v) + 4}' font-size='12' fill='{MUTED}' text-anchor='end'>{int(v * 100)} %</text>"
    for yr in range(1960, 2025, 10):
        g += f"<text x='{x(yr)}' y='{H - B + 20}' font-size='12' fill='{MUTED}' text-anchor='middle'>{yr}</text>"
    eff = CHK and CAN["stats"]["effective_number"]
    for yr in (1960, 1980, 2000, 2020):
        e = eff[str(yr)]
        g += f"<text x='{x(yr) + (4 if yr == 1960 else 0)}' y='{H - B + 40}' font-size='11' fill='{MUTED}' text-anchor='{'start' if yr == 1960 else 'middle'}'>{e['I']:.0f} effective of {e['alive']}</text>"
    g += f"<text transform='translate({L - 50},{(T + H - B) / 2}) rotate(-90)' font-size='13' fill='{INK2}' text-anchor='middle'>share of the 40 programmes’ uptake</text>"
    g += f"<text x='{L}' y='{H - 30}' font-size='11' fill='{MUTED}'>Uptake shares (I_share, from 1960, when eight programmes were alive), summed by category. “Effective”: the number of equal programmes giving the same concentration.</text>"
    g += f"<text x='{L}' y='{H - 14}' font-size='11' fill='{MUTED}'>Each programme’s uptake is a share of its own home fields, so small-field families weigh more than in raw works (2020: Mind, Living, Social 32 % here, 19 % in raw works).</text>"
    save("attention", doc(W, H, g, "Complexity’s attention has spread from cybernetics and systems to all seven families",
                          ["Each programme’s part of the uptake of all 40 that year, by the timeline’s categories."]))


lifecycle(); persistence(); attention()
