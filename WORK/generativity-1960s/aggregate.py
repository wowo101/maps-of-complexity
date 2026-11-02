"""Aggregate measures across all 50 programmes, from the composite run in memory (inputs.run):
per year, the matched works, the flagged top-decile works and their share, the core top-decile works (count x core
share, canon works out), all three per million works of OpenAlex (denominator.json), the home fields' growth, the
canon's own-year works and the ancestors and judged precursors by year (which G never counts)."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import inputs

ROOT = inputs.ROOT
g = inputs.run()
YEARS, paradigms, gi, series, sy0, at, denom = g["YEARS"], g["paradigms"], g["gen_inputs"], g["series"], g["sy0"], g["at"], g["denom"]
canon = g["canon"]
excl = json.loads((ROOT / "WORK/importance/biblio/exclusions.json").read_text())["programmes"]
tc = {pid: [g["early_core"](pid, y) if g["early_core"](pid, y) is not None else g["t_core"](pid, y) for y in YEARS] for pid in paradigms}
alive = lambda pid, y: paradigms[pid]["start_year"] <= y

rows = {}
for y in range(1945, 1991):
    i = YEARS.index(y)
    ps = [p for p in paradigms if alive(p, y)]
    s = lambda k: sum(at(series["programmes"][str(p)][k], sy0, y) for p in ps)
    allm, top = s("P_all"), s("P_top10")
    core = sum(gi[p]["top"][i] * tc[p][i] for p in ps)
    own = sum(1 for p in paradigms for w in canon.get(str(p), {}).get("works", []) if w.get("year") == y and y >= paradigms[p]["start_year"])
    anc = sum(1 for p in paradigms for w in canon.get(str(p), {}).get("works", []) if w.get("year") == y and y < paradigms[p]["start_year"])
    prec = sum(1 for p in paradigms for w in excl.get(str(p), {}).get("works", []) if w["year"] == y and w["verdict"] == "precursor")
    prec_top = sum(1 for p in paradigms for w in excl.get(str(p), {}).get("works", []) if w["year"] == y and w["verdict"] == "precursor" and w.get("top10"))
    hw = sum(gi[p]["ex"][i] for p in ps)
    rows[y] = dict(n=len(ps), matched=allm, top=top, top_share=top / allm if allm else None, core=core, core_per_M=core / denom[y] * 1e6,
                   all_works=denom[y], canon_own=own, canon_ancestor=anc, precursor=prec, precursor_top=prec_top, home=hw)
if __name__ == "__main__":
    print("year  n  matched  top  top/all  core_top  core/M_all  OpenAlex_works  canon_own  ancestor  precursor(top)")
    for y, r in rows.items():
        print(f"{y} {r['n']:2} {r['matched']:7.0f} {r['top']:5.0f} {r['top_share'] or 0:7.3f} {r['core']:8.2f} {r['core_per_M']:10.3f} {r['all_works']:14.0f} "
              f"{r['canon_own']:9} {r['canon_ancestor']:9} {r['precursor']:6}({r['precursor_top']})")
    (pathlib.Path(__file__).parent / "aggregate.json").write_text(json.dumps(rows, indent=0))
