"""Peak years of P and C per programme, for the README table (the composite index is computed elsewhere).

P = (P_all + 9 * P_top10) * era precision, C = citing works; both per million OpenAlex works of the year,
smoothed with a five-year triangular kernel. P peaks are taken over 1925-2024 and C peaks over 1925-2023
(2025-26 denominators are anomalous; C matures about three years after publication). The 80 % window is
the contiguous run around the peak at or above 80 % of it. C_minus_top is a sensitivity check: the per-work
series of c_by_work.json summed without the most-cited canon work (works citing two canon works count twice).
Writes peaks.json.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, data

S = load("series.json")["programmes"]
CW = load("c_by_work.json")
D = load("denominator.json")["works_per_year"]
Y = list(range(1925, 2027))
K = [1, 2, 3, 2, 1]
P = {str(p["id"]): p for p in data("paradigms.json")}


def era(y):
    return "to1979" if y < 1980 else ("1980-1999" if y < 2000 else "2000-2026")


def smooth(v):
    out = []
    for i in range(len(v)):
        num = den = 0
        for k, w in zip(range(-2, 3), K):
            if 0 <= i + k < len(v) and v[i + k] is not None:
                num += w * v[i + k]; den += w
        out.append(num / den if den else None)
    return out


def peak(v, last):
    idx = [i for i, y in enumerate(Y) if y <= last and v[i] is not None]
    if not idx or max(v[i] for i in idx) <= 0:
        return None
    i = max(idx, key=lambda i: v[i]); m = v[i]
    a = b = i
    while a - 1 in idx and v[a - 1] >= 0.8 * m: a -= 1
    while b + 1 in idx and v[b + 1] >= 0.8 * m: b += 1
    return {"year": Y[i], "window": [Y[a], Y[b]], "value": round(m, 3)}


out = {}
for pid, r in S.items():
    rec = {"name": r["name"], "stated_peak": [P[pid]["peak_start"], P[pid]["peak_end"]], "start_year": P[pid]["start_year"], "end_year": P[pid]["end_year"]}
    prec = r.get("precision") or {}
    if r.get("P_all") and r.get("P_top10") and prec:
        v = [((a + 9 * t) * (prec.get(era(y)) if prec.get(era(y)) is not None else 1.0)) / D[str(y)] * 1e6
             for y, a, t in zip(Y, r["P_all"], r["P_top10"])]
        rec["P"] = peak(smooth(v), 2024)
        raw = [a / D[str(y)] * 1e6 for y, a in zip(Y, r["P_all"])]
        rec["P_all_raw"] = peak(smooth(raw), 2024)
    if r.get("C"):
        rec["C"] = peak(smooth([c / D[str(y)] * 1e6 for y, c in zip(Y, r["C"])]), 2023)
    rows = CW.get(pid) or []
    if len(rows) > 1:
        top = rows[0]
        rest = [sum(r["C"][i] for r in rows[1:]) for i in range(len(Y))]
        rec["C_top_work"] = {"title": top["title"], "share": round(top["total"] / sum(r["total"] for r in rows), 2)}
        rec["C_minus_top"] = peak(smooth([c / D[str(y)] * 1e6 for y, c in zip(Y, rest)]), 2023)
    out[pid] = rec
save("peaks.json", out)
for pid, r in out.items():
    f = lambda x: f"{x['year']} ({x['window'][0]}-{x['window'][1]})" if x else "-"
    print(pid.rjust(2), r["name"][:30].ljust(30), "stated", r["stated_peak"], "P", f(r.get("P")), "C", f(r.get("C")))
