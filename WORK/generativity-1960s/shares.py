"""The judged samples' era and early-decade shares (top_pass, t_core_bar, core_share_bar), rebuilt as
biblio/scripts/top_bar.py's apply() builds them, from given pass weights and given noise.json and early.json objects."""
import json, pathlib
B = pathlib.Path(__file__).resolve().parents[2] / "WORK/importance/biblio"
_cases = json.loads((B / "case_tags.json").read_text())
PAIRS = {(v["programme"], w) for w, v in _cases["tags"].items()}


def weight(pid, w):
    if (pid, w["id"]) in PAIRS and w["verdict"] in ("core", "application"): return 0.5
    return 1.0 if w["verdict"] == "core" else 0.0


def rebuild(passes, noise=None, early=None):
    noise = noise or json.loads((B / "noise.json").read_text()); early = early or json.loads((B / "early.json").read_text())
    get = lambda w: passes.get(w["id"]) if passes.get(w["id"]) is not None else 1.0
    for pid, p in noise["programmes"].items():
        for era, ws in p["works"].items():
            for w in ws: w["bar_pass"] = passes.get(w["id"])
        for era, x in p["eras"].items():
            ws = [w for w in p["works"].get(era, []) if not w.get("excluded")]
            j = [w for w in ws if w["verdict"] in ("core", "application", "offtopic") and not w.get("canon")]
            x["top_pass"] = round(sum(get(w) for w in ws) / len(ws), 3) if ws else None
            x["t_core_bar"] = round(sum(weight(pid, w) * get(w) for w in j) / len(j), 3) if j else None
    for pid, p in early["programmes"].items():
        for dec, d in p["decades"].items():
            ws = [w for w in p["works"].get(dec, []) if w.get("top10")]
            for w in ws: w["bar_pass"] = passes.get(w["id"])
            t = d.get("top10")
            if t is None: continue
            live = [w for w in ws if not w.get("excluded")]
            j = [w for w in live if w["verdict"] in ("precursor", "core", "application", "offtopic") and not w.get("canon")]
            t["top_pass"] = round(sum(get(w) for w in live) / len(live), 3) if live else None
            t["core_share_bar"] = round(sum(weight(pid, w) * get(w) for w in j) / len(j), 3) if j else None
    return noise, early
