"""The end of the generative phase reads no canon: with every programme's canon halved (and C rescaled) the real end
rule gives every programme the same end as index.json; the known-bad control, one programme's top-decile counts
halved, must move that programme's end measurement. Exits 1 if either fails."""
import json, pathlib, random, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import harness, canonlib as cl
tracked = json.loads((cl.ROOT / "WORK/importance/composite/index.json").read_text())["programmes"]
rng = random.Random(1)
spec = {pid: (sorted(rng.sample(range(len(cl.CANON[pid]["works"])), (len(cl.CANON[pid]["works"]) + 1) // 2)), []) for pid in cl.PIDS}
idx = harness.run(cl.make_hook(spec))["programmes"]
moved = [p for p in cl.PIDS if idx[p]["derived"]["lifecycle"]["end"] != tracked[p]["derived"]["lifecycle"]["end"]]
gmoved = sum(1 for p in cl.PIDS if idx[p]["G"] != tracked[p]["G"])
print(f"canons halved: G moved for {gmoved} programmes, the end for {len(moved)}: {moved or 'none'}")
def bad(c, bw, s):
    s = dict(s, programmes=dict(s["programmes"])); r = dict(s["programmes"]["8"])
    r["P_top10"] = [None if x is None else x * (0.5 if i > 70 else 1) for i, x in enumerate(r["P_top10"])]
    s["programmes"]["8"] = r; return c, bw, s
e = harness.run(bad)["programmes"]["8"]["derived"]["lifecycle"]["end"]
ctrl = e != tracked["8"]["derived"]["lifecycle"]["end"]
print(f"control (Chaos Theory's top-decile counts halved from 1996): end measurement moved: {ctrl} (D {tracked['8']['derived']['lifecycle']['end']['D']} -> {e['D']})")
sys.exit(0 if not moved and gmoved and ctrl else 1)
