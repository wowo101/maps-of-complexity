"""Phase Transitions' size under alternative readings, each a full composite run in memory (harness.py; nothing
under the repository is written but variants.json beside this script).

    python3 -I WORK/phase-transitions-size/variants.py

Variants (README.md, section 3):
  base           the method in force (pinned scales)
  pt_core        Phase Transitions' uptake counts only core critical-phenomena work: its precision per era replaced by
                 the core share of its precision sample (judged here, judgements.txt): 20/24, 13/24, 9/25
  pt_no_percolation  Phase Transitions' canon uptake without its four percolation works
  pt_ngram       its book discourse without "renormalization group" (quantum field theory's books use it too)
  pt_strict      pt_core, pt_no_percolation and pt_ngram together
  pt_noroutine   Phase Transitions' uptake without routine use of its vocabulary inside physics and materials science
                 (judgements.txt, verdict r): 22/24, 15/24, 17/25
  all_core       every programme's uptake counts only core work: each era's precision times the core share of its
                 on-topic judged top-decile works, core / (core + application), from biblio/noise.json (live scales)
  base_live      the method on live scales, the reference for the live variants
  all_works      P per million of all works, not of the home fields (live scales)
  coverage       the abstract-drift factor scaled to one common abstract coverage, 0.67, for every programme, in place
                 of each programme's own 2000-2020 level (live scales)
"""
import json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from harness import run, ROOT  # noqa: E402
import river  # noqa: E402

SERIES = "WORK/importance/biblio/series.json"
NOISE = json.loads((ROOT / "WORK/importance/biblio/noise.json").read_text())["programmes"]


def set_precision(values):
    def f(d):
        for pid, eras in values.items():
            d["programmes"][pid]["precision"].update(eras)
        return d
    return f


def core_ratio(pid):
    """core / (core + application) of the judged top-decile works per precision era (2000-2026 pools two eras)."""
    e = NOISE[pid]["eras"]
    def r(*names):
        c = sum(e[n]["core"] for n in names if n in e); a = sum(e[n]["application"] for n in names if n in e)
        return c / (c + a) if c + a else None
    return {"to1979": r("to1979"), "1980-1999": r("1980-1999"), "2000-2026": r("2000-2011", "2012-2024")}


def all_core(d):
    for pid, s in d["programmes"].items():
        if pid not in NOISE:
            continue
        ratio = core_ratio(pid)
        for era, p in list(s["precision"].items()):
            if p is not None and ratio.get(era) is not None:
                s["precision"][era] = p * ratio[era]
    return d


PERCOLATION = ("Introduction to Percolation Theory", "Scaling theory of percolation clusters", "Percolation processes I. Crystals and mazes", "Percolation Theory for Mathematicians")


def pt_no_percolation(d):
    """Phase Transitions' canon uptake C without the four percolation works: each year's citers scaled by the
    remaining works' share of the per-work citer counts (biblio/c_by_work.json; a citer of several counts in each)."""
    works = json.loads((ROOT / "WORK/importance/biblio/c_by_work.json").read_text())["22"]
    s = d["programmes"]["22"]
    for i in range(len(s["C"])):
        tot = sum((w["C"][i] or 0) for w in works)
        keep = sum((w["C"][i] or 0) for w in works if w["title"] not in PERCOLATION)
        if tot and s["C"][i] is not None:
            s["C"][i] = s["C"][i] * keep / tot
    return d


def pt_ngram(d):
    """B without "renormalization group", whose books include quantum field theory's."""
    d["22"]["ngram"] = [p for p in d["22"]["ngram"] if p != "renormalization group"]
    return d


PT_CORE = set_precision({"22": {"to1979": 20 / 24, "1980-1999": 13 / 24, "2000-2026": 9 / 25}})
VARIANTS = {
    "base": {},
    "pt_core": {"patches": {SERIES: PT_CORE}},
    "pt_no_percolation": {"patches": {SERIES: pt_no_percolation}},
    "pt_ngram": {"patches": {"WORK/importance/biblio/queries.json": pt_ngram}},
    "pt_strict": {"patches": {SERIES: lambda d: pt_no_percolation(PT_CORE(d)), "WORK/importance/biblio/queries.json": pt_ngram}},
    "pt_noroutine": {"patches": {SERIES: set_precision({"22": {"to1979": 22 / 24, "1980-1999": 15 / 24, "2000-2026": 17 / 25}})}},
    "base_live": {"argv": ["--live"]},
    "all_core": {"patches": {SERIES: all_core}, "argv": ["--live"]},
    "all_works": {"argv": ["--live"], "edits": [("ex = [expected(pid, y) or denom[y] for y in YEARS]", "ex = [denom[y] for y in YEARS]")]},
    "coverage": {"argv": ["--live"], "edits": [("ref = sum(c[z] for z in range(2000, 2021)) / 21", "ref = 0.67")]},
}


def describe(idx):
    Y0 = idx["years"][0]
    P = idx["programmes"]
    mx = {k: max(x for x in v["I"] if x is not None) for k, v in P.items()}
    order = sorted(mx, key=lambda k: -mx[k])
    rows, h = river.summary(idx, 50)
    area_rank = [r[0] for r in rows]
    share = {r[0]: r[3] for r in rows}
    pt = P["22"]; lc = pt["derived"]["lifecycle"]
    return {
        "I_max": round(mx["22"], 2), "rank": order.index("22") + 1, "next": [P[order[1 if order[0] == "22" else 0]]["name"], round(mx[order[1 if order[0] == "22" else 0]], 2)],
        "ratio_to_next": round(mx["22"] / mx[order[1 if order[0] == "22" else 0]], 2),
        "top3": [(P[k]["name"], round(mx[k], 2)) for k in order[:3]],
        "median_max": round(sorted(mx.values())[len(mx) // 2], 3),
        "I": {y: round(pt["I"][y - Y0], 2) for y in (1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024)},
        "height": {y: round(h["22"].get(y, 0), 2) for y in (1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024)},
        "area_share": round(share["22"], 4), "area_rank": area_rank.index("22") + 1,
        "area_top3": [(P[k]["name"], round(share[k], 4)) for k in area_rank[:3]],
        "emergence": lc["emergence"], "peak": lc["peak"], "decline": lc["decline"], "end_status": lc["end"].get("status"),
        "T_over_U_1980_2000_2020": [round(pt["T"][y - Y0] / pt["U"][y - Y0], 3) if pt["U"][y - Y0] else None for y in (1980, 2000, 2020)],
        "dates_all": {k: (v["derived"]["lifecycle"]["emergence"], v["derived"]["lifecycle"]["peak"], v["derived"]["lifecycle"]["decline"]) for k, v in P.items()},
        "I_max_all": {k: round(v, 3) for k, v in mx.items()},
        "I_series_22": pt["I"],
    }


if __name__ == "__main__":
    names = sys.argv[1:] or list(VARIANTS)
    out_path = HERE / "variants.json"
    out = json.loads(out_path.read_text()) if out_path.exists() else {}
    for name in names:
        g, idx = run(**VARIANTS[name])
        out[name] = describe(idx)
        d = out[name]
        print(name, "I_max", d["I_max"], "rank", d["rank"], "next", d["next"], "ratio", d["ratio_to_next"], "area", d["area_share"], "#", d["area_rank"],
              "heights", d["height"], "dates", d["emergence"], d["peak"], d["decline"], file=sys.stderr)
        out_path.write_text(json.dumps(out, indent=1))
