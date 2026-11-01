"""Throwaway: the programmes whose end measurement or rule year a variant changes against the current rule.
    python3 -I WORK/importance/ends-variant/compare.py <variant-file-suffix> [...]
"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
cur = json.loads((HERE / "out-current.json").read_text())["programmes"]


def fmt_end(e, rule, rec):
    rng = f"{e['range'][0]}–{e['range'][1]}" if e["range"] else "–"
    return (f"{e['verdict']} / {e['status']} ({e['confidence']:.2f}; p_end {e['p_ended']:.2f}) / D {e['D'] or '–'} / {rng} / "
            f"H {e['height'][0]}–{e['height'][1]} at {e['works_at_height']} / rule {rule or 'ongoing'}")


for suffix in sys.argv[1:]:
    alt = json.loads((HERE / f"out-{suffix}.json").read_text())
    print(f"\n### {suffix} (era_core mismatch {alt['era_core_mismatch']})\n")
    print("| id | programme | record | current: verdict / status (conf.; p ended) / D / range / height / rule | variant | changed |")
    print("|---|---|---|---|---|---|")
    same_dating = True
    nch = 0
    for pid, a in sorted(alt["programmes"].items(), key=lambda t: int(t[0])):
        c = cur[pid]
        if json.dumps(a["dating"], sort_keys=True) != json.dumps(c["dating"], sort_keys=True):
            same_dating = False
            print(f"<!-- dating differs for {pid} -->")
        ce, ae = c["end"], a["end"]
        ch = [k for k in ("status", "D", "range", "verdict") if ce[k] != ae[k]]
        if c["rule"] != a["rule"]:
            ch.append("rule year")
        if c["ranges"] != a["ranges"]:
            ch.append("printed range")
        if not ch:
            continue
        nch += 1
        note = " (end_note)" if a["end_note"] else ""
        print(f"| {pid} | {a['name']} | {a['end_year'] or 'ongoing'}{note} | {fmt_end(ce, c['rule'], c['end_year'])} | "
              f"{fmt_end(ae, a['rule'], a['end_year'])} | {', '.join(ch)} |")
    print(f"\n{nch} programmes change; dating identical for all: {same_dating}")
