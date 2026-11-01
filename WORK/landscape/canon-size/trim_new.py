"""What trimming the three new programmes' works (seven each in works.json, all in their canons) to four would do to
their measurement, if canon_resolve.py were rerun on the trimmed works.json: every way of keeping four of the seven,
the historians' works kept. Prints the range of each output."""
import itertools, json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import harness, canonlib as cl
base_index = harness.run(None, harness.end_stub); base = cl.outputs(base_index)
new = ["66", "67", "68"]
wj = {p: [i for i, w in enumerate(cl.CANON[p]["works"]) if w["source"] == "works.json"] for p in new}
other = {p: [i for i, w in enumerate(cl.CANON[p]["works"]) if w["source"] != "works.json"] for p in new}
combos = list(itertools.combinations(range(7), 4))
res = {p: [] for p in new}
for c in combos:
    spec = {p: (sorted(other[p] + [wj[p][k] for k in c]), []) for p in new}
    o = cl.outputs(harness.run(cl.make_hook(spec), harness.end_stub), base_index)
    for p in new:
        res[p].append(o[p])
for p in new:
    b = base[p]; R = res[p]
    dI = [x["Imax"] / b["Imax"] - 1 for x in R]; dG = [x["Gmax"] / b["Gmax"] - 1 for x in R]
    ws = sorted({tuple(x["peak"]) for x in R}); em = sorted({x["emergence"] for x in R}); rk = [x["rank"] for x in R]; sg = sorted({x["sig"] for x in R})
    print(f"| {cl.PAR[int(p)]['name']} | {len(combos)} | {min(dI):+.0%} to {max(dI):+.0%} | {min(dG):+.0%} to {max(dG):+.0%} | {b['rank']} → {min(rk)}–{max(rk)} | "
          f"{b['sig']:.1f} → {', '.join(f'{s:.1f}' for s in sg)} | {b['peak'][0]}–{b['peak'][1]} → {min(w[0] for w in ws)}–{max(w[0] for w in ws)} to {min(w[1] for w in ws)}–{max(w[1] for w in ws)} ({len(ws)} windows) | {b['emergence']} → {min(em)}–{max(em)} |")
