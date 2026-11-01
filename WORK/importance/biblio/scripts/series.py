"""Yearly series per programme from OpenAlex, assembled into series.json from whatever is cached or fetchable.

Usage: python3 -I scripts/series.py <phase> [<phase> ...] [--ids 1,4,...] [--draft]
Phases, cheapest first: C (1 credit each), P_all (10), P_top10 (10), A (10 per bin, 16 bins).
P and A use a programme's current query only when queries.json marks it "final" (or with --draft).
Assembly alone (no phase) rebuilds series.json from the cache without new paid requests. Works listed in
exclusions.json (scripts/exclusions.py) are subtracted from P_all, P_top10 and C by year.
"""
import pathlib, sys, time
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, net, query_filter, query_key, ROOT

Y0, Y1 = 1925, 2026
YEARS = list(range(Y0, Y1 + 1))
A_BINS = [(y, y + 4) for y in range(1950, 2025, 5)] + [(2025, 2026)]
args = sys.argv[1:]
draft = "--draft" in args
ids = None
if "--ids" in args:
    ids = args[args.index("--ids") + 1].split(",")
phases = [a for a in args if a in ("C", "P_all", "P_top10", "A")]
if "A" in phases:
    chk = load("a_check.json") if (ROOT / "a_check.json").exists() else {}
    if chk.get("verdict") != "groups_count is the full distinct count":
        sys.exit("A needs a_check.json to verify groups_count first (python3 -I scripts/a_check.py)")
queries = load("queries.json")
canon = load("canon.json")
prec = load("precision.json") if (ROOT / "precision.json").exists() else {}
# works judged off-topic or precursor by id (exclusions.json, scripts/exclusions.py), taken out of the counts
excl = load("exclusions.json")["programmes"] if (ROOT / "exclusions.json").exists() else {}


def exclude(pid, rec):
    """Subtracts a programme's excluded works from P_all, P_top10 and C, and records what was taken."""
    by = (excl.get(pid) or {}).get("by_year")
    if not by:
        return
    for k, ys in by.items():
        if rec.get(k) is None:
            continue
        for y, n in ys.items():
            i = int(y) - Y0
            assert 0 <= i < len(YEARS) and rec[k][i] >= n, f"{pid} {k} {y}: {n} excluded of {rec[k][i] if 0 <= i < len(YEARS) else '?'}"
            rec[k][i] -= n
    rec["excluded"] = {k: {y: n for y, n in ys.items()} for k, ys in by.items() if ys}


def by_year(body):
    d = {int(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}
    return [d.get(y, 0) for y in YEARS]


def get(pid, kind, fetch):
    """Fetch only if the phase is requested; otherwise use the cache or return None."""
    try:
        if kind in phases and (ids is None or pid in ids):
            return fetch(True)
        return fetch(False)
    except net.BudgetStop as e:
        print("STOP:", e)
        raise


def oa(path, params, label, allow):
    url = net.build_url(net.OA + path, params)
    hit = net.cached("openalex", url)
    if hit is not None:
        return hit["body"]
    return net.openalex(path, params, label=label) if allow else None


out = {"years": [Y0, Y1], "a_bins": [f"{a}-{b}" for a, b in A_BINS],
       "notes": "Counts as fetched less the works excluded by id (exclusions.json; each programme's `excluded` gives them per year); otherwise uncorrected; arrays index 0 = 1925. precision: share of sampled matched works judged relevant per era of the final query; apply downstream. A is null: OpenAlex groups_count is capped at 200 (a_check.json). 2025-26 denominators are anomalous (README).",
       "programmes": {}}
stopped = None
for pid, e in queries.items():
    final = e.get("status") == "final" or draft
    qf, qk = query_filter(e), query_key(e)
    rec = {"name": e["name"], "query": qk, "query_version": e["version"], "query_status": e.get("status", "draft"),
           "precision": (prec.get(pid) or {}).get("final")}
    try:
        cid = canon.get(pid, {}).get("cites_ids") or []
        rec["C_canon_ids"] = cid
        if cid:
            assert len(cid) <= 100
            b = get(pid, "C", lambda allow: oa("/works", {"filter": "cites:" + "|".join(cid), "group_by": "publication_year"}, f"C {pid}", allow))
            rec["C"] = by_year(b) if b else None
        if final:
            b = get(pid, "P_all", lambda allow: oa("/works", {"filter": qf, "group_by": "publication_year"}, f"P_all {pid}", allow))
            rec["P_all"] = by_year(b) if b else None
            b = get(pid, "P_top10", lambda allow: oa("/works", {"filter": qf + ",citation_normalized_percentile.is_in_top_10_percent:true", "group_by": "publication_year"}, f"P_top10 {pid}", allow))
            rec["P_top10"] = by_year(b) if b else None
            A = {}
            for a, z in A_BINS:
                b = get(pid, "A", lambda allow: oa("/works", {"filter": f"{qf},publication_year:{a}-{z}", "group_by": "authorships.author.id"}, f"A {pid} {a}", allow))
                A[f"{a}-{z}"] = b["meta"].get("groups_count") if b else None
            rec["A"] = A if any(v is not None for v in A.values()) else None
        exclude(pid, rec)
    except net.BudgetStop as ex:
        stopped = f"stopped at programme {pid}: {ex}"
    out["programmes"][pid] = rec
    if stopped:
        break
out["stopped"] = stopped
out["assembled"] = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
old = load("series.json") if (ROOT / "series.json").exists() else {"programmes": {}}
for pid, rec in old.get("programmes", {}).items():
    out["programmes"].setdefault(pid, rec)
save("series.json", out)
print(stopped or "complete", net.state())
