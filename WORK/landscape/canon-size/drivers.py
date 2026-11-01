"""The single canon works that move a programme's outputs most when dropped (sensitivity.json, leave-one-out):
every programme where one work moves G's 70 % window or the emergence by 3 years or more, or the uptake rank by 3
places or more. Prints Markdown."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import canonlib as cl
R = json.loads((pathlib.Path(__file__).parent / "sensitivity.json").read_text())
base = R["base"]
print("| programme | work dropped | year | I max | uptake rank | G 70 % window | emergence |")
print("|---|---|---|---|---|---|---|")
for pid in sorted(cl.PIDS, key=lambda p: -base[p]["Imax"]):
    b = base[pid]
    for r in R["loo"]:
        o = r.get(pid)
        if not o:
            continue
        pk = max(abs(o["peak"][0] - b["peak"][0]), abs(o["peak"][1] - b["peak"][1]))
        em = abs((o["emergence"] or 0) - (b["emergence"] or 0))
        rk = abs(o["rank"] - b["rank"])
        if pk >= 3 or em >= 3 or rk >= 3:
            w = cl.CANON[pid]["works"][o["work"]]
            print(f"| {cl.PAR[int(pid)]['name']} | {w['title'][:60]} | {w['year']} | {o['Imax'] / b['Imax'] - 1:+.0%} | {b['rank']} → {o['rank']} | "
                  f"{b['peak'][0]}–{b['peak'][1]} → {o['peak'][0]}–{o['peak'][1]} | {b['emergence']} → {o['emergence']} |")
