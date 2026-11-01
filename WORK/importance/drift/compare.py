"""Throwaway (drift review, 2026-10-21): compares the variant indices of variants.py with the current one, per
programme: the measured emergence, peak and end (D, verdict), the years the rules give a record (dates.choose_start,
dates.choose_peak, ends.choose, against src/data/paradigms.json), and the shape of I, G and U. Run from the
repository root after variants.py:
    python3 -I WORK/importance/drift/compare.py [suffix]        (suffix "-rescaled" reads variants/<name>-rescaled/)
Prints Markdown and writes variants/compare<suffix>.json."""
import json, pathlib, statistics, sys

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(HERE.parent / "composite"))
import dates, ends  # noqa: E402

SUF = sys.argv[1] if len(sys.argv) > 1 else ""
NAMES = ["fieldq", "fieldb", "calendar", "share", "fieldcov", "off", "h2", "h8", "min10", "min30", "cal9010", "cal0524", "global", "shrink", "coverage", "titlecap", "proposal"]
Y0, LAST = 1925, 2024
par = {str(p["id"]): p for p in json.loads((ROOT / "src/data/paradigms.json").read_text()) if p.get("kind", "programme") == "programme"}
load = lambda n: json.loads((HERE / "variants" / n / "index.json").read_text())["programmes"]
base = load("cur" + SUF) if (HERE / "variants" / ("cur" + SUF)).exists() else load("cur")


def reading(v, pid):
    p = par[pid]
    lc = v["derived"]["lifecycle"]
    m, e = lc["dating"], lc["end"]
    rel = lambda s: [None if x is None else x / max(z for z in s[: LAST - Y0 + 1] if z is not None) for x in s[: LAST - Y0 + 1]]
    U = v["U"][: LAST - Y0 + 1]
    us = [(Y0 + i, u) for i, u in enumerate(U) if u is not None and Y0 + i >= max(1960, p["start_year"])]
    umax = max(us, key=lambda t: t[1])
    return {
        "emergence": m["emergence"]["measured"], "peak": [m["peak_start"]["measured"], m["peak_end"]["measured"]],
        "D": e["D"], "verdict": e["verdict"], "status": e["status"],
        "start_rule": dates.choose_start(m, p["start_year"]), "peak_rule": dates.choose_peak(m, (p["peak_start"], p["peak_end"])),
        "end_rule": ends.choose(e, p["end_year"]),
        "Irel": rel(v["I"]), "Grel": rel(v["G"]), "U_peak": umax[0], "U_last": U[-1] / umax[1],
    }


def gap(a, b, y0=1950):
    return max(abs(x - y) for x, y in zip(a[y0 - Y0:], b[y0 - Y0:]) if x is not None and y is not None)


B = {pid: reading(v, pid) for pid, v in base.items()}
out = {}
for n in NAMES:
    d = HERE / "variants" / (n + SUF)
    if not d.exists():
        continue
    V = load(n + SUF)
    rows = {}
    for pid in par:
        a, b = B[pid], reading(V[pid], pid)
        rows[pid] = {
            "name": par[pid]["name"],
            "emergence": [a["emergence"], b["emergence"]], "peak": [a["peak"], b["peak"]], "D": [a["D"], b["D"]],
            "verdict": [a["verdict"], b["verdict"]],
            "start_rule": [a["start_rule"], b["start_rule"]], "peak_rule": [a["peak_rule"], b["peak_rule"]],
            "end_rule": [a["end_rule"], b["end_rule"]],
            "dI": round(gap(a["Irel"], b["Irel"]), 3), "dG": round(gap(a["Grel"], b["Grel"]), 3),
            "U_peak": [a["U_peak"], b["U_peak"]], "U_last": [round(a["U_last"], 2), round(b["U_last"], 2)],
        }
    out[n] = rows
    moved = lambda k: [pid for pid, r in rows.items() if r[k][0] != r[k][1]]
    shift = lambda k, f: [abs(f(r[k][1]) - f(r[k][0])) for r in rows.values() if f(r[k][0]) is not None and f(r[k][1]) is not None]
    print(f"\n## {n}{SUF}\n")
    print(f"- rule moves a record: start {len(moved('start_rule'))}, peak {len(moved('peak_rule'))}, end {len(moved('end_rule'))}; "
          f"verdict changes {len(moved('verdict'))}")
    for k, f in (("emergence", lambda x: x), ("peak", lambda x: x[0]), ("D", lambda x: x)):
        s = shift(k, f)
        print(f"- measured {k}{' start' if k == 'peak' else ''}: moved in {sum(1 for x in s if x)} of {len(s)}, "
              f"3+ years in {sum(1 for x in s if x >= 3)}, largest {max(s) if s else 0}")
    for k in ("dI", "dG"):
        xs = [r[k] for r in rows.values()]
        print(f"- {k} (largest change of the series over its own maximum, 1950-2024): median {statistics.median(xs):.3f}, max {max(xs):.3f}")
    print("\n| programme | start rule | peak rule | end rule | emergence | peak | D | verdict | dI | dG | U peak | U 2024 / max |")
    print("|---|---|---|---|---|---|---|---|---|---|---|---|")
    for pid, r in sorted(rows.items(), key=lambda t: -(t[1]["dG"])):
        changed = any(r[k][0] != r[k][1] for k in ("start_rule", "peak_rule", "end_rule", "verdict"))
        big = abs((r["emergence"][1] or 0) - (r["emergence"][0] or 0)) >= 3 or abs(r["peak"][1][0] - r["peak"][0][0]) >= 3 or abs(r["peak"][1][1] - r["peak"][0][1]) >= 3
        if not (changed or big or r["dG"] >= 0.15 or r["dI"] >= 0.15):
            continue
        f = lambda k: f"{r[k][0]} → {r[k][1]}" if r[k][0] != r[k][1] else f"{r[k][0]}"
        pk = lambda x: f"{x[0]}–{x[1]}"
        print(f"| {r['name']} | {f('start_rule')} | {pk(r['peak_rule'][0])}{' → ' + pk(r['peak_rule'][1]) if r['peak_rule'][0] != r['peak_rule'][1] else ''} | "
              f"{r['end_rule'][0] or 'ongoing'}{' → ' + str(r['end_rule'][1] or 'ongoing') if r['end_rule'][0] != r['end_rule'][1] else ''} | "
              f"{f('emergence')} | {pk(r['peak'][0])}{' → ' + pk(r['peak'][1]) if r['peak'][0] != r['peak'][1] else ''} | {f('D')} | {f('verdict')} | "
              f"{r['dI']} | {r['dG']} | {f('U_peak')} | {f('U_last')} |")
(HERE / "variants" / f"compare{SUF}.json").write_text(json.dumps(out))


def departures(name):
    """What dates.py and ends.py would report on this index: a record the rule moves (with its note, if any), and a
    note whose year the rule now gives itself."""
    V = load(name)
    lines = []
    for pid, p in sorted(par.items(), key=lambda t: t[1]["start_year"]):
        lc = V[pid]["derived"]["lifecycle"]
        s, pk, e = dates.choose_start(lc["dating"], p["start_year"]), dates.choose_peak(lc["dating"], (p["peak_start"], p["peak_end"])), ends.choose(lc["end"], p["end_year"])
        for k, have, want, note in (("start_year", p["start_year"], s, "start_note"), ("peak_start", p["peak_start"], pk[0], "peak_note"),
                                    ("peak_end", p["peak_end"], pk[1], "peak_note"), ("end_year", p["end_year"], e, "end_note")):
            if have != want:
                lines.append(f"{p['name']}: {k} {have or 'ongoing'} -> {want or 'ongoing'}" + (f" (kept by its {note})" if note in p else ""))
            elif note in p and (k != "peak_start" or pk[1] == p["peak_end"]) and (k != "peak_end" or pk[0] == p["peak_start"]):
                lines.append(f"{p['name']}: {k} {have or 'ongoing'} is the rule's own choice now; its {note} is no longer needed")
    return lines


if not SUF:
    for n in ("cur", "calendar", "proposal"):
        if (HERE / "variants" / n).exists():
            print(f"\n## Departures from the records on {n}\n")
            for line in departures(n):
                print(f"- {line}")
