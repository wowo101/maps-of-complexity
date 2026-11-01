"""The options for taking canon size out of the measurement, each run on the data: what it changes against the method
in force (ranks, significance by the rule, G's 70 % window and emergence against the record, river heights), and how
stable it is under the same leave-one-out and random halves as sensitivity.py. Writes options.json and prints Markdown."""
import json, math, pathlib, random, statistics as st, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import harness, canonlib as cl
H = pathlib.Path(__file__).parent
PIDS, N = cl.PIDS, {p: len(cl.CANON[p]["works"]) for p in cl.PIDS}
TOT = {p: [e["total"] if e else -1 for e in cl.ENTRY[p]] for p in PIDS}

def live_mean(index, key):
    vals = [v for p in PIDS for v in index["programmes"][p][key][1970 - 1925: 2016 - 1925] if v and v > 0]
    return sum(vals) / len(vals)

def top_n(pid, pool, n=8):
    return sorted(sorted((i for i in pool if TOT[pid][i] >= 0), key=lambda i: -TOT[pid][i])[:n])

cur = harness.run(None, harness.end_stub)
OPTS = {"current": {}}
# O1: C per resolved canon work; O2: the canon years as a fixed mass (each own-year work weighs K/n). K keeps the mean.
probe = harness.run(None, harness.end_stub, {"__CW__": lambda p, w: 1.0 / max(1, len(w))})
KC = live_mean(cur, "C") / live_mean(probe, "C")
probe = harness.run(None, harness.end_stub, {"__GCW__": lambda p, cy: 1.0 / max(1, len(cy))})
KG = live_mean(cur, "Gc") / live_mean(probe, "Gc")
OPTS["O1 C per canon work"] = {"__CW__": lambda p, w: KC / max(1, len(w))}
OPTS["O2 canon years a fixed mass"] = {"__GCW__": lambda p, cy: KG / max(1, len(cy))}
OPTS["O1+O2"] = {**OPTS["O1 C per canon work"], **OPTS["O2 canon years a fixed mass"]}
OPTS["O3 G from core top-decile only"] = {"__GMIX__": (0.7, 0.0)}
OPTS["O4 I without C"] = {"__IW__": {"P": 0.35, "C": 0.0, "B": 0.15}}
OPTS["O3+O4 no canon term"] = {**OPTS["O3 G from core top-decile only"], **OPTS["O4 I without C"]}
OPTS["O5 eight most cited works"] = {"rule": True}

def run(env, spec=None, rule=False):
    if rule:  # the fixed-size rule applied to whatever pool the perturbation leaves
        pools = spec or {p: (list(range(N[p])), []) for p in PIDS}
        spec = {p: (top_n(p, pools.get(p, (list(range(N[p])), []))[0]), []) for p in PIDS}
    return harness.run(cl.make_hook(spec) if spec else None, harness.end_stub, {k: v for k, v in env.items() if k != "rule"})

REC = {p: cl.PAR[int(p)] for p in PIDS}
def compare(o, c):
    ranks = [(c[p]["rank"], o[p]["rank"]) for p in PIDS]
    n = len(ranks); d2 = sum((a - b) ** 2 for a, b in ranks); rho = 1 - 6 * d2 / (n * (n * n - 1))
    mv = [abs(a - b) for a, b in ranks]
    sig = sum(1 for p in PIDS if abs(o[p]["sig"] - c[p]["sig"]) > 1e-9)
    pk = [max(abs(o[p]["peak"][0] - c[p]["peak"][0]), abs(o[p]["peak"][1] - c[p]["peak"][1])) for p in PIDS]
    off_peak = lambda x: sum(1 for p in PIDS if abs(x[p]["peak"][0] - REC[p]["peak_start"]) > 5 or abs(x[p]["peak"][1] - REC[p]["peak_end"]) > 5)
    off_start = lambda x: sum(1 for p in PIDS if x[p]["emergence"] is None or abs(x[p]["emergence"] - REC[p]["start_year"]) > 5)
    h = [abs(o[p]["height"] / c[p]["height"] - 1) for p in PIDS]
    return {"rho": rho, "rank_moves_3": sum(1 for m in mv if m >= 3), "rank_max": max(mv), "sig_changed": sig,
            "peak_shift_3": sum(1 for x in pk if x >= 3), "peak_off_record": off_peak(o), "start_off_record": off_start(o),
            "height_med": st.median(h), "height_max": max(h)}

def stability(env, base_index, rule=False):
    base = cl.outputs(base_index)
    worst = {p: {"dI": 0, "dG": 0, "peak": 0, "emer": 0, "rank": 0} for p in PIDS}
    def take(idx, kind):
        o = cl.outputs(idx, base_index)
        for p in PIDS:
            w = worst[p]
            w["dI"] = max(w["dI"], abs(o[p]["Imax"] / base[p]["Imax"] - 1)); w["dG"] = max(w["dG"], abs(o[p]["Gmax"] / base[p]["Gmax"] - 1))
            w["peak"] = max(w["peak"], abs(o[p]["peak"][0] - base[p]["peak"][0]), abs(o[p]["peak"][1] - base[p]["peak"][1]))
            w["emer"] = max(w["emer"], abs((o[p]["emergence"] or 0) - (base[p]["emergence"] or 0)))
            w["rank"] = max(w["rank"], abs(o[p]["rank"] - base[p]["rank"]))
    for j in range(max(N.values())):
        spec = {p: ([i for i in range(N[p]) if i != j], []) for p in PIDS if j < N[p]}
        take(run(env, spec, rule), "loo")
    loo = json.loads(json.dumps(worst))
    if not rule:
        rng = random.Random(20261021)
        for k in range(10):
            spec = {p: (sorted(rng.sample(range(N[p]), (N[p] + 1) // 2)), []) for p in PIDS}
            take(run(env, spec), "half")
    return loo, (None if rule else worst)

def summary(w):
    if w is None:
        return None
    col = lambda k: [w[p][k] for p in PIDS]
    return {"dI_med": st.median(col("dI")), "dI_max": max(col("dI")), "dG_med": st.median(col("dG")), "dG_max": max(col("dG")),
            "peak_3": sum(1 for x in col("peak") if x >= 3), "emer_3": sum(1 for x in col("emer") if x >= 3), "rank_med": st.median(col("rank")), "rank_max": max(col("rank"))}

c_out = cl.outputs(cur)
res = {"KC": KC, "KG": KG}
for name, env in OPTS.items():
    idx = run(env, rule=env.get("rule", False))
    o = cl.outputs(idx)
    loo, half = stability(env, idx, env.get("rule", False))
    res[name] = {"vs_current": compare(o, c_out), "loo": summary(loo), "half": summary(half), "loo_worst": loo,
                 "per": {p: {k: o[p][k] for k in ("Imax", "Gmax", "rank", "sig", "peak", "emergence", "height")} for p in PIDS}}
    print(name, "done", flush=True)
(H / "options.json").write_text(json.dumps(res))
f = lambda x: f"{x:.0%}"
print(f"\nK_C {KC:.2f}, K_G {KG:.2f}\n")
print("| option | Spearman of the uptake rank with today's | ranks moving 3+ (max) | significance changed by the rule | G window moved 3+ y | peak off the record by 5+ | start off the emergence by 5+ | river height at the maximum, median (max) change |")
print("|---|---|---|---|---|---|---|---|")
for name in OPTS:
    v = res[name]["vs_current"]
    print(f"| {name} | {v['rho']:.3f} | {v['rank_moves_3']} ({v['rank_max']}) | {v['sig_changed']} | {v['peak_shift_3']} | {v['peak_off_record']} | {v['start_off_record']} | {f(v['height_med'])} ({f(v['height_max'])}) |")
print("\n| option | LOO: I max worst, median (max) | LOO: G max | LOO: rank places, median (max) | LOO: G window 3+ y / emergence 3+ y | halves: I max | halves: G max | halves: rank places | halves: window 3+ / emergence 3+ |")
print("|---|---|---|---|---|---|---|---|---|")
for name in OPTS:
    l, h = res[name]["loo"], res[name]["half"]
    hs = f"{f(h['dI_med'])} ({f(h['dI_max'])}) | {f(h['dG_med'])} ({f(h['dG_max'])}) | {h['rank_med']} ({h['rank_max']}) | {h['peak_3']} / {h['emer_3']}" if h else "– | – | – | –"
    print(f"| {name} | {f(l['dI_med'])} ({f(l['dI_max'])}) | {f(l['dG_med'])} ({f(l['dG_max'])}) | {l['rank_med']} ({l['rank_max']}) | {l['peak_3']} / {l['emer_3']} | {hs} |")
