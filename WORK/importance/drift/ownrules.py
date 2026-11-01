"""The records the start, peak and end rules would set on each variant's index (ownvariants.py), against
src/data/paradigms.json: every field that departs in any variant, with the measured value and range behind it, and the
notes that become unnecessary (a noted field the rule now agrees with). `old` is round2's index (the title-ratio factor).
Run from the repository root: python3 -I WORK/importance/drift/ownrules.py [variant...]"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[3]; HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "WORK/importance/composite"))
import dates, ends
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
ORDER = ["old", "main", "prior0", "prior200", "pool", "x1.1", "x0.9", "pow1.1", "pow0.9", "partial", "none", "repin44", "repin50"]
names = sys.argv[1:] or [n for n in ORDER if (HERE / "ownvariants" / n / "index.json").exists()]
FIELDS = (("start_year", "start_note"), ("peak_start", "peak_note"), ("peak_end", "peak_note"), ("end_year", "end_note"))

def rules(name):
    V = json.loads((HERE / "ownvariants" / name / "index.json").read_text())["programmes"]; out = {}
    for pid, p in par.items():
        lc = V[pid]["derived"]["lifecycle"]; d, e = lc["dating"], lc["end"]
        pk = dates.choose_peak(d, (p["peak_start"], p["peak_end"]))
        out[pid] = {"start_year": dates.choose_start(d, p["start_year"]), "peak_start": pk[0], "peak_end": pk[1], "end_year": ends.choose(e, p["end_year"]),
                    "m": {"start_year": (d["emergence"]["measured"], d["emergence"]["range"]), "peak_start": (d["peak_start"]["measured"], d["peak_start"]["range"]),
                          "peak_end": (d["peak_end"]["measured"], d["peak_end"]["range"]),
                          "end_year": (e["D"], e["range"], e["verdict"], e["status"], e.get("confidence"))}}
    return out

R = {n: rules(n) for n in names}
fmt = lambda v: "ongoing" if v is None else str(v)
rows = []
for pid, p in par.items():
    for f, note in FIELDS:
        rule = {n: R[n][pid][f] for n in names}
        noted = note in p
        moves = {n for n, v in rule.items() if v != p[f]}
        if moves and not (noted and all(R[n][pid][f] != p[f] for n in names)):
            rows.append((pid, f, noted, rule))
        elif noted and moves != set(names):
            rows.append((pid, f, noted, rule))
print("| programme | field | record | " + " | ".join(names) + " |")
print("|---|---|---|" + "---|" * len(names))
for pid, f, noted, rule in rows:
    p = par[pid]
    cells = [("**" + fmt(v) + "**" if v != p[f] else "=") for v in rule.values()]
    print(f"| {p['name']} | {f}{' (noted)' if noted else ''} | {fmt(p[f])} | " + " | ".join(cells) + " |")
print("\nmeasured value and range behind each row (end: D, range, verdict, status, confidence)")
for pid, f, noted, rule in rows:
    print(f"\n{par[pid]['name']} {f} (record {fmt(par[pid][f])})")
    for n in names:
        print(f"  {n:9s} rule {fmt(R[n][pid][f]):8s} {R[n][pid]['m'][f]}")
