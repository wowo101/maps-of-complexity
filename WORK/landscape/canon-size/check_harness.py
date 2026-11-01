"""The harness reproduces the tracked index.json (I, G, every derived value, the end), and a perturbed canon
does not. Exits 1 on either failure, printing what differed."""
import json, pathlib, sys, time
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import harness
ROOT = harness.ROOT
tracked = json.loads((ROOT / "WORK/importance/composite/index.json").read_text())
t = time.time(); base = harness.run(); t1 = time.time() - t
bad = []
for pid, v in tracked["programmes"].items():
    b = base["programmes"][pid]
    for k in ("I", "G", "C", "Gc", "U", "T", "derived", "gen_rel"):
        if v[k] != b[k]:
            bad.append((pid, k))
print(f"baseline run {t1:.1f} s; {len(tracked['programmes'])} programmes; differences from tracked index.json: {bad[:10] or 'none'}")
# known-bad state: drop Cybernetics' first canon work; the harness must see a difference
def drop(c, bw, s):
    c = dict(c); c["1"] = dict(c["1"], works=c["1"]["works"][1:]); return c, bw, s
t = time.time(); pert = harness.run(drop, harness.end_stub); t2 = time.time() - t
dG = max(abs((a or 0) - (b or 0)) for a, b in zip(pert["programmes"]["1"]["G"], tracked["programmes"]["1"]["G"]))
others = [p for p in tracked["programmes"] if p != "1" and pert["programmes"][p]["G"] != tracked["programmes"][p]["G"]]
print(f"perturbed run {t2:.1f} s; Cybernetics max |dG| {dG:.4f}; other programmes whose G moved: {others or 'none'}")
sys.exit(1 if bad or dG == 0 or others else 0)
