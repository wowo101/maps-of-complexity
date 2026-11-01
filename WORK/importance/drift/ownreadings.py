"""The measured readings the panel prints and the river draws, old (round2's title-ratio factor) against a variant's
index (ownvariants.py, default main): emergence, peak start and end, the end rule's D, status and confidence, and
the index's maxima's years, wherever one differs by three years or more or the status changes.
Run from the repository root: python3 -I WORK/importance/drift/ownreadings.py [variant]"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[3]; HERE = pathlib.Path(__file__).resolve().parent
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
name = sys.argv[1] if len(sys.argv) > 1 else "main"
O = json.loads((HERE / "ownvariants/old/index.json").read_text())["programmes"]
N = json.loads((HERE / "ownvariants" / name / "index.json").read_text())["programmes"]
Y0 = 1925
def read(v):
    lc = v["derived"]["lifecycle"]; d, e = lc["dating"], lc["end"]
    G = [g for g in v["G"][: 2024 - Y0 + 1]]
    I = [i for i in v["I"][: 2024 - Y0 + 1]]
    return {"emergence": d["emergence"]["measured"], "peak_start": d["peak_start"]["measured"], "peak_end": d["peak_end"]["measured"],
            "D": e["D"], "status": e["status"], "conf": e.get("confidence"),
            "G max": Y0 + max(range(len(G)), key=lambda i: G[i] or 0), "I max": Y0 + max(range(len(I)), key=lambda i: I[i] or 0),
            "G 2024/max": round((G[-1] or 0) / max(g or 0 for g in G), 2)}
print(f"| programme | reading | old | {name} |\n|---|---|---|---|")
for pid, p in sorted(par.items(), key=lambda t: t[1]["start_year"]):
    a, b = read(O[pid]), read(N[pid])
    for k in a:
        x, y = a[k], b[k]
        if k == "conf": continue
        if k == "status":
            if x != y: print(f"| {p['name']} | end status (confidence) | {x} ({a['conf']}) | {y} ({b['conf']}) |")
        elif k == "G 2024/max":
            if abs(x - y) >= 0.15: print(f"| {p['name']} | G in 2024 over its maximum | {x} | {y} |")
        elif (x is None) != (y is None) or (x is not None and abs(x - y) >= 3):
            print(f"| {p['name']} | {k} | {x if x is not None else 'none'} | {y if y is not None else 'none'} |")
