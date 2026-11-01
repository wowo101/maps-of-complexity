"""Leave-one-out, random halves and added copies of each programme's canon, every programme at once (under the pinned
scales a programme's canon moves only its own I and G; ranks are taken against the others' baseline maxima).
Writes sensitivity.json (scratch) beside this script."""
import json, pathlib, random, sys, time
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import harness, canonlib as cl

H = pathlib.Path(__file__).parent
t0 = time.time()
base_index = harness.run(None, harness.end_stub)
base = cl.outputs(base_index)
N = {pid: len(cl.CANON[pid]["works"]) for pid in cl.PIDS}
runs = {"loo": [], "half_est": [], "half_hi": [], "dup": []}
for j in range(max(N.values())):
    spec = {pid: ([i for i in range(N[pid]) if i != j], []) for pid in cl.PIDS if j < N[pid]}
    o = cl.outputs(harness.run(cl.make_hook(spec), harness.end_stub), base_index)
    runs["loo"].append({pid: dict(o[pid], work=j) for pid in spec})
    spec = {pid: (list(range(N[pid])), [j]) for pid in cl.PIDS if j < N[pid]}
    o = cl.outputs(harness.run(cl.make_hook(spec), harness.end_stub), base_index)
    runs["dup"].append({pid: dict(o[pid], work=j) for pid in spec})
rng = random.Random(20261021)
for k in range(10):
    spec = {pid: (sorted(rng.sample(range(N[pid]), (N[pid] + 1) // 2)), []) for pid in cl.PIDS}
    for mode in ("est", "hi"):
        o = cl.outputs(harness.run(cl.make_hook(spec, mode), harness.end_stub), base_index)
        runs["half_" + mode].append({pid: dict(o[pid], kept=spec[pid][0]) for pid in cl.PIDS})
strip = lambda o: {k: v for k, v in o.items() if k not in ("Irel", "Grel")}
# curves relative to their maxima: the largest change in any year, kept per run
def curve_dev(o, pid):
    b = base[pid]
    return {"dIrel": max(abs(a - c) for a, c in zip(o["Irel"], b["Irel"])), "dGrel": max(abs(a - c) for a, c in zip(o["Grel"], b["Grel"]))}
res = {"base": {pid: strip(v) for pid, v in base.items()}, "N": N}
for k, lst in runs.items():
    res[k] = [{pid: dict(strip(o), **curve_dev(o, pid)) for pid, o in r.items()} for r in lst]
(H / "sensitivity.json").write_text(json.dumps(res))
print(f"done in {time.time() - t0:.0f} s; runs: " + ", ".join(f"{k} {len(v)}" for k, v in runs.items()))
