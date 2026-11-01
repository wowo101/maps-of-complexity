"""The canon jackknife the recommendation proposes, from the leave-one-out runs (sensitivity.json): per programme the
jackknife standard error of I max (per cent), the uptake rank (places), and of each end of G's 70 % window and the
emergence (years); and the programmes whose dates the canon decides (a single work moves the window or the emergence
by three years or more). Prints Markdown."""
import json, math, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import canonlib as cl
R = json.loads((pathlib.Path(__file__).parent / "sensitivity.json").read_text())
base = R["base"]
def jse(xs):
    n = len(xs); m = sum(xs) / n
    return math.sqrt((n - 1) / n * sum((x - m) ** 2 for x in xs))
rows, decided = [], []
for p in cl.PIDS:
    L = [r[p] for r in R["loo"] if p in r]
    b = base[p]
    sI = jse([math.log(o["Imax"] / b["Imax"]) for o in L]) * 100
    sR = jse([o["rank"] for o in L])
    sW = max(jse([o["peak"][0] for o in L]), jse([o["peak"][1] for o in L]))
    sE = jse([o["emergence"] or 0 for o in L])
    wmax = max(max(abs(o["peak"][0] - b["peak"][0]), abs(o["peak"][1] - b["peak"][1])) for o in L)
    emax = max(abs((o["emergence"] or 0) - (b["emergence"] or 0)) for o in L)
    rows.append((p, sI, sR, sW, sE, wmax, emax))
    if wmax >= 3 or emax >= 3:
        decided.append(cl.PAR[int(p)]["name"] + (" (window)" if wmax >= 3 else "") + (" (emergence)" if emax >= 3 else ""))
srt = lambda i: sorted(r[i] for r in rows)
med = lambda i: srt(i)[len(rows) // 2]
print(f"jackknife SE over {len(rows)} programmes – I max: median {med(1):.1f} %, max {max(srt(1)):.1f} %; rank: median {med(2):.1f}, max {max(srt(2)):.1f} places; "
      f"G window end: median {med(3):.1f}, max {max(srt(3)):.1f} y; emergence: median {med(4):.1f}, max {max(srt(4)):.1f} y; SE of the window above 2 y: {sum(1 for r in rows if r[3] > 2)}")
print(f"dates the canon decides ({len(decided)}): " + "; ".join(decided))
print("\n| programme | I max SE (%) | rank SE | window SE (y) | emergence SE (y) |\n|---|---|---|---|---|")
for p, sI, sR, sW, sE, *_ in sorted(rows, key=lambda r: -r[3]):
    if sW > 1 or sE > 1 or sR > 1:
        print(f"| {cl.PAR[int(p)]['name']} | {sI:.1f} | {sR:.1f} | {sW:.1f} | {sE:.1f} |")
