"""Within the to1979 era's judged top-decile sample (biblio/noise.json), the share that is core and passes the bar
(t_core_bar's definition: core x pass over core + application + off-topic, canon works out), split at a year.
Tests whether one flat era share, held before the era's midpoint 1968, misstates the 1950s-60s."""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[2]
noise = json.loads((ROOT / "WORK/importance/biblio/noise.json").read_text())["programmes"]
cases = json.loads((ROOT / "WORK/importance/biblio/case_tags.json").read_text())
par = {p["id"]: p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
SPLIT = int(sys.argv[1]) if len(sys.argv) > 1 else 1966
def share(ws):
    ws = [w for w in ws if w["verdict"] in ("core", "application", "offtopic") and not w.get("canon")]
    if not ws: return None, 0
    return sum(w["bar_pass"] for w in ws if w["verdict"] == "core") / len(ws), len(ws)
tot = {"early": [0, 0.0], "late": [0, 0.0]}
print(f"programme (start) | era t_core_bar | <= {SPLIT}: share (n) | > {SPLIT}: share (n) | era top_pass early/late")
for pid in sorted(par, key=lambda p: par[p]["start_year"]):
    if par[pid]["start_year"] > 1972: continue
    e = noise[str(pid)]["eras"].get("to1979"); ws = noise[str(pid)]["works"].get("to1979", [])
    a = [w for w in ws if w["year"] <= SPLIT]; b = [w for w in ws if w["year"] > SPLIT]
    sa, na = share(a); sb, nb = share(b)
    pa = sum(w["bar_pass"] for w in a) / len(a) if a else None; pb = sum(w["bar_pass"] for w in b) / len(b) if b else None
    for k, s, n in (("early", sa, na), ("late", sb, nb)):
        if s is not None: tot[k][0] += n; tot[k][1] += s * n
    f = lambda x: "  –  " if x is None else f"{x:.3f}"
    print(f"{pid:>3} {par[pid]['name'][:34]:34} ({par[pid]['start_year']}) | {f(e.get("t_core_bar"))} ({e["mode"]}, {e["count"]} flagged) | {f(sa)} ({na}) | {f(sb)} ({nb}) | {f(pa)}/{f(pb)}")
print("pooled:", {k: (n, round(s / n, 3) if n else None) for k, (n, s) in tot.items()})
