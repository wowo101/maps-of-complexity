"""Shared pieces for the canon-size runs: canon perturbations as harness hooks, and the outputs read off an index.

A perturbation is, per programme, the list of canon works kept (indices into canon.json's `works`) and the works
added (copies of existing ones). C for the perturbed canon is estimated from c_by_work.json: the union count C scaled
by kept citers over all citers, year by year (mode "est"; within 0.1-4.4 % of the exact union for 1-7 works dropped,
validate_union.py), or its upper bound min(C, kept citers) (mode "hi"), or an exact cached union (mode "exact")."""
import json, math, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import harness

ROOT = harness.ROOT
B = ROOT / "WORK/importance/biblio"
CANON = json.loads((B / "canon.json").read_text())
CBW = json.loads((B / "c_by_work.json").read_text())
SERIES = json.loads((B / "series.json").read_text())
PAR = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
PIDS = sorted(str(p) for p in PAR)
assert SERIES["years"][0] == 1925 and len(SERIES["programmes"]["1"]["C"]) == 102
NY = 102


def work_entry(pid, w):
    """The c_by_work entry of a canon work (by its primary record), or None for an unresolved one."""
    if not w.get("openalex"):
        return None
    for e in CBW.get(pid, []):
        if e["ids"][0] == w["openalex"]["id"]:
            return e
    return None


ENTRY = {pid: [work_entry(pid, w) for w in CANON[pid]["works"]] for pid in PIDS}
for pid in PIDS:  # every resolved canon work has its own citers
    assert all(e is not None for e, w in zip(ENTRY[pid], CANON[pid]["works"]) if w.get("openalex")), pid


def make_hook(spec, mode="est", exact=None):
    """spec: {pid: (kept indices, added indices)}; exact: {pid: yearly union list} for mode "exact"."""
    def hook(canon, by_work, series):
        canon, by_work = dict(canon), dict(by_work)
        series = dict(series, programmes=dict(series["programmes"]))
        for pid, (kept, added) in spec.items():
            works = CANON[pid]["works"]
            canon[pid] = dict(canon[pid], works=[works[i] for i in kept] + [dict(works[i]) for i in added])
            ents = [ENTRY[pid][i] for i in kept if ENTRY[pid][i]] + [dict(ENTRY[pid][i], title=ENTRY[pid][i]["title"] + " (copy)") for i in added if ENTRY[pid][i]]
            by_work[pid] = ents
            s = dict(series["programmes"][pid]); C = s["C"]
            allw = [sum(e["C"][y] for e in CBW[pid]) for y in range(NY)]
            keptw = [sum(e["C"][y] for e in ents) for y in range(NY)]
            addw = [sum(ENTRY[pid][i]["C"][y] for i in added if ENTRY[pid][i]) for y in range(NY)]
            if mode == "exact":
                s["C"] = exact[pid]
            elif mode == "hi":
                s["C"] = [None if c is None else (c + a if a else min(c, k)) for c, k, a in zip(C, keptw, addw)]
            else:
                s["C"] = [None if c is None else (c * k / a0 if a0 else c) for c, k, a0 in zip(C, keptw, allw)]
            series["programmes"][pid] = s
        return canon, by_work, series
    return hook


# ---- outputs ---------------------------------------------------------------------------------------------
LAST, Y0 = 2024, 1925
RECORD_SIG = sorted((PAR[int(p)]["peak_significance"] for p in PIDS), reverse=True)


def sig_rule(pid, rank):
    rec = PAR[int(pid)]["peak_significance"]; v = RECORD_SIG[rank - 1]
    return rec if abs(rec - v) < 0.8 else v


def s_curve(maxima):
    allm = max(maxima.values()); logs = sorted(math.log10(v / allm) for v in maxima.values() if v > 0)
    z0 = logs[len(logs) // 2]; L = lambda u: 1 / (1 + math.exp(-u)); top = L(-z0 / 0.45)
    return lambda v: 0 if v <= 0 else 10 * L((math.log10(v / allm) - z0) / 0.45) / top


def outputs(index, base=None):
    """Per programme: I max, G max, the uptake rank among the others' baseline maxima, the rule's significance,
    emergence, the 70 % peak window, the river height at the maximum, and the curves relative to their maxima."""
    P = index["programmes"]
    out = {}
    ref = {pid: (base or index)["programmes"][pid]["derived"]["max"] for pid in PIDS}
    curve = s_curve(ref)
    for pid in PIDS:
        v = P[pid]; d = v["derived"]; life = d["lifecycle"]
        imax = d["max"]
        rank = 1 + sum(1 for q in PIDS if q != pid and ref[q] > imax)
        G = [g for g in v["G"][: LAST - Y0 + 1]]; gmax = max(G)
        I = v["I"][: LAST - Y0 + 1]
        out[pid] = {"Imax": imax, "Gmax": gmax, "rank": rank, "sig": sig_rule(pid, rank), "emergence": life["emergence"],
                    "precursor_from": life["precursor_from"], "peak": life["peak"], "height": curve(imax), "I_peak_year": d["peak_year"],
                    "Irel": [x / imax for x in I], "Grel": [g / gmax for g in G], "end": life["end"]}
    return out
