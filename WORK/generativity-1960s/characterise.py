"""Characterise the 1960s generativity dip from src/data/importance.json and paradigms.json."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
imp = json.loads((ROOT / "src/data/importance.json").read_text())
par = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
y0 = imp["years"][0]
P = imp["programmes"]
def v(pid, k, y):
    s = P[str(pid)][k]; i = y - y0
    return s[i] if 0 <= i < len(s) else None
active = lambda pid, y: par[pid]["start_year"] <= y <= (par[pid]["end_year"] or 9999)
print("year n_active mean_genRel sumG sumI n>=0.6")
for y in range(1945, 1986):
    a = [p for p in par if active(p, y)]
    gr = [v(p, "genRel", y) or 0 for p in a]
    print(y, len(a), round(sum(gr) / len(gr), 3) if a else None, round(sum(v(p, "G", y) or 0 for p in a), 2),
          round(sum(v(p, "I", y) or 0 for p in a), 2), sum(g >= 0.6 for g in gr))
print()
ids = sorted([p for p in par if par[p]["start_year"] <= 1972 and (par[p]["end_year"] or 9999) >= 1950], key=lambda p: par[p]["start_year"])
for p in ids:
    q = par[p]; G = P[str(p)]["G"]; I = P[str(p)]["I"]
    gmax_y = y0 + max(range(len(G)), key=lambda i: G[i] or -1)
    imax_y = y0 + max(range(len(I)), key=lambda i: I[i] or -1)
    print(f"{p:>3} {q['name'][:40]:40} start {q['start_year']} end {q['end_year']} peak {q['peak_start']}-{q['peak_end']} Gmax@{gmax_y} Imax@{imax_y}")
    print("     genRel", " ".join(f"{y}:{v(p,'genRel',y):.2f}" for y in range(1944, 1981, 3)))
    imax = max(x for x in I if x is not None)
    print("     I/max ", " ".join(f"{y}:{(v(p,'I',y) or 0)/imax:.2f}" for y in range(1944, 1981, 3)))
    print("     G     ", " ".join(f"{y}:{v(p,'G',y):.2f}" for y in range(1944, 1981, 3)))
