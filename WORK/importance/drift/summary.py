"""Throwaway (drift review, 2026-10-21): one line per variant from variants/compare.json (compare.py), and, for the
programmes any coverage-based variant moves, their measured peak, D and verdict under each variant. Run from the
repository root after compare.py: python3 -I WORK/importance/drift/summary.py [suffix]"""
import json, pathlib, statistics, sys

HERE = pathlib.Path(__file__).resolve().parent
SUF = sys.argv[1] if len(sys.argv) > 1 else ""
C = json.loads((HERE / "variants" / f"compare{SUF}.json").read_text())
moved = lambda rows, k: sorted(r["name"] for r in rows.values() if r[k][0] != r[k][1])
print("| variant | records moved: start / peak / end | verdicts changed | measured peak moved 3+ years | D moved 3+ years | dG median / max |")
print("|---|---|---|---|---|---|")
for n, rows in C.items():
    pk3 = sum(1 for r in rows.values() if max(abs(r["peak"][1][0] - r["peak"][0][0]), abs(r["peak"][1][1] - r["peak"][0][1])) >= 3)
    d3 = sum(1 for r in rows.values() if r["D"][0] and r["D"][1] and abs(r["D"][1] - r["D"][0]) >= 3 or (r["D"][0] is None) != (r["D"][1] is None))
    dg = [r["dG"] for r in rows.values()]
    print(f"| {n} | {len(moved(rows, 'start_rule'))} / {len(moved(rows, 'peak_rule'))} / {len(moved(rows, 'end_rule'))} | {len(moved(rows, 'verdict'))} | "
          f"{pk3} | {d3} | {statistics.median(dg):.3f} / {max(dg):.3f} |")
COV = [n for n in ("fieldq", "fieldb", "fieldcov", "share", "calendar", "coverage") if n in C]
keys = sorted({pid for n in COV for pid, r in C[n].items()
               if r["peak_rule"][0] != r["peak_rule"][1] or r["end_rule"][0] != r["end_rule"][1] or r["verdict"][0] != r["verdict"][1]
               or max(abs(r["peak"][1][0] - r["peak"][0][0]), abs(r["peak"][1][1] - r["peak"][0][1])) >= 3},
              key=lambda p: C[COV[0]][p]["name"])
pk = lambda x: f"{x[0]}–{x[1]}"
print("\n| programme | now: peak, D, verdict | " + " | ".join(COV) + " |")
print("|---|---|" + "---|" * len(COV))
for pid in keys:
    r0 = C[COV[0]][pid]
    cells = [f"{pk(C[n][pid]['peak'][1])}, {C[n][pid]['D'][1] or '–'}, {C[n][pid]['verdict'][1]}" for n in COV]
    print(f"| {r0['name']} | {pk(r0['peak'][0])}, {r0['D'][0] or '–'}, {r0['verdict'][0]} | " + " | ".join(cells) + " |")
print("\n| programme | record moves (rule now → under variant) | " + " | ".join(COV) + " |")
print("|---|---|" + "---|" * len(COV))
for pid in keys:
    r0 = C[COV[0]][pid]
    cell = lambda r: "; ".join(x for x in (
        f"peak {pk(r['peak_rule'][1])}" if r["peak_rule"][0] != r["peak_rule"][1] else "",
        f"end {r['end_rule'][1] or 'ongoing'}" if r["end_rule"][0] != r["end_rule"][1] else "") if x) or "–"
    print(f"| {r0['name']} | peak {pk(r0['peak_rule'][0])}, end {r0['end_rule'][0] or 'ongoing'} | " + " | ".join(cell(C[n][pid]) for n in COV) + " |")
