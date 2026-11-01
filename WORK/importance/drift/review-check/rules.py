"""Review check: the records the rules would set on several indices, with the ranges behind each move.
Run from the worktree root: python3 -I WORK/importance/drift/review-check/rules.py"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[4]; HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "WORK/importance/composite"))
import dates, ends
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
SRC = {"main(cur)": ROOT / "WORK/importance/drift/variants/cur/index.json", "branch": ROOT / "WORK/importance/composite/index.json",
       "cut2024": HERE / "out/cut2024/index.json", "onemix": HERE / "out/onemix/index.json", "cutmix": HERE / "out/cutmix/index.json",
       "calendar": ROOT / "WORK/importance/drift/variants/calendar/index.json", "share": ROOT / "WORK/importance/drift/variants/share/index.json",
       "fieldq": ROOT / "WORK/importance/drift/variants/fieldq/index.json", "own4": HERE / "out/own4/index.json", "flat2010": HERE / "out/flat2010/index.json", "flat2015": HERE / "out/flat2015/index.json"}
def rules(path):
    V = json.loads(path.read_text())["programmes"]; out = {}
    for pid, p in par.items():
        lc = V[pid]["derived"]["lifecycle"]; d, e = lc["dating"], lc["end"]
        pk = dates.choose_peak(d, (p["peak_start"], p["peak_end"]))
        out[pid] = {"start": dates.choose_start(d, p["start_year"]), "peak": list(pk), "end": ends.choose(e, p["end_year"]),
                    "ps": (d["peak_start"]["measured"], d["peak_start"]["range"]), "pe": (d["peak_end"]["measured"], d["peak_end"]["range"]),
                    "em": (d["emergence"]["measured"], d["emergence"]["range"]),
                    "D": (e["D"], e["range"], e["verdict"], e["status"], e.get("confidence"))}
    return out
R = {k: rules(v) for k, v in SRC.items() if v.exists()}
print("records the rule moves (record -> rule), per index; '*' where the record carries the field's note")
for k, r in R.items():
    mv = []
    for pid, p in par.items():
        for f, have, want, note in (("start", p["start_year"], r[pid]["start"], "start_note"), ("peak_start", p["peak_start"], r[pid]["peak"][0], "peak_note"),
                                    ("peak_end", p["peak_end"], r[pid]["peak"][1], "peak_note"), ("end", p["end_year"], r[pid]["end"], "end_note")):
            if have != want: mv.append(f"{p['name'][:26]} {f} {have}->{want}{'*' if note in p else ''}")
    print(f"\n{k} ({len(mv)}):\n  " + "\n  ".join(mv))
print("\nthe moved programmes in detail: peak start (measured, range), peak end (measured, range), D (D, range, verdict, status, conf)")
for pid in ("38", "31", "24", "10", "12", "48", "50", "64", "1", "14", "13", "33", "41", "17", "44"):
    p = par[pid]; print(f"\n{p['name']} record peak {p['peak_start']}-{p['peak_end']}, end {p['end_year']}")
    for k, r in R.items():
        x = r[pid]; print(f"  {k:10s} ps {x['ps']} pe {x['pe']} D {x['D']}")
