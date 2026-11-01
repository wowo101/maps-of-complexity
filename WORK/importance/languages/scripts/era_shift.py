"""Throwaway: each era's t_core_bar and top_pass, and each early decade's core_share_bar, before (work/noise-before.json,
work/early-before.json) and now (biblio/noise.json, early.json); prints those that moved by 0.005 or more."""
import json, pathlib
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
W = pathlib.Path(__file__).resolve().parents[1] / "work"
a, b = (json.loads(p.read_text())["programmes"] for p in (W / "noise-before.json", B / "noise.json"))
n = 0
for pid in b:
    for era, x in b[pid]["eras"].items():
        y = a[pid]["eras"].get(era, {})
        for k in ("t_core_bar", "top_pass"):
            if x.get(k) is not None and y.get(k) is not None and abs(x[k] - y[k]) >= 0.005:
                n += 1
                print(pid.rjust(2), b[pid]["name"][:34].ljust(34), era, k, y[k], "->", x[k])
ea, eb = (json.loads(p.read_text())["programmes"] for p in (W / "early-before.json", B / "early.json"))
for pid in eb:
    for d, x in eb[pid]["decades"].items():
        t, u = x.get("top10") or {}, (ea[pid]["decades"].get(d) or {}).get("top10") or {}
        for k in ("core_share_bar", "top_pass"):
            if t.get(k) is not None and u.get(k) is not None and abs(t[k] - u[k]) >= 0.005:
                n += 1
                print(pid.rjust(2), eb[pid]["name"][:34].ljust(34), "decade", d, k, u[k], "->", t[k])
print(n, "moved")
