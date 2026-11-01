"""Early-tail samples: every work matching a programme's current query published before its stated
start year or in its first ten years (all of them where the window holds 60 or fewer, otherwise per
calendar decade: a seeded sample of 40, or all where the decade holds 40 or fewer).

Usage: python3 -I scripts/early_sample.py [programme ids...]   (default: all, in queries.json order)
Counts come from the current query's publication_year group_by (cached by series.py, or fetched: 10
credits). Small decades are fetched whole in one request; each request costs 10 credits.
Writes early/samples/<id>.json keyed by query version (query_key): start, window end, per decade the
matched count, mode and the works. A programme in WINDOW_END has its window run to that year instead; a complete
sample with a shorter window is extended by appending the further years' works to their decades, so the indices
already judged keep their works.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import SEED, load, net, programmes, query_filter, query_key, ROOT

ALL_MAX, PER_DECADE = 60, 40
SELECT = "id,title,publication_year,primary_topic,keywords,citation_normalized_percentile"
DIR = ROOT / "early" / "samples"
# windows run to the end of the decade the early-decade correction applies to, every year of it judged:
# Operations Research's 1940s, whose one judged top-decile work had set the decade's core share (Wolfgang, 2026-10-18)
WINDOW_END = {"37": 1949}


def slim(w):
    t = w.get("primary_topic") or {}
    cnp = w.get("citation_normalized_percentile") or {}
    return {"id": w["id"].rsplit("/", 1)[-1], "year": w.get("publication_year"), "title": w.get("title"),
            "topic": t.get("display_name"), "subfield": (t.get("subfield") or {}).get("display_name"),
            "field": (t.get("field") or {}).get("display_name"), "top10": bool(cnp.get("is_in_top_10_percent")),
            "keywords": [k.get("display_name") for k in (w.get("keywords") or [])][:5]}


def year_counts(e):
    body = net.openalex("/works", {"filter": query_filter(e), "group_by": "publication_year"}, label="P_all")
    return {int(g["key"]): g["count"] for g in body["group_by"] if str(g["key"]).isdigit()}


def yr(a, b, first):
    return f"<{b + 1}" if first else f"{a}-{b}"


def extend(e, entry, end, pid):
    """Append the works of the years after the window's end, up to end, to their decades (all of them; at most 200).
    A decade's count stays the cached group_by's, the one series.json holds; a work counted there that the listing
    no longer returns leaves n below the count."""
    a = entry["window_end"] + 1
    works = fetch_all(e, a, end, False, f"early extend {pid} {a}")
    counts = {y: c for y, c in year_counts(e).items() if a <= y <= end}
    assert len(works) <= 200, f"{pid}: {len(works)} works listed for {a}-{end}"
    if len(works) != sum(counts.values()):
        print(f"{pid}: {len(works)} works listed for {a}-{end}, {sum(counts.values())} counted", flush=True)
    for d in sorted({w["year"] // 10 * 10 for w in works}):
        x = entry["decades"].setdefault(str(d), {"count": 0, "mode": "all", "n": 0, "works": []})
        assert x["mode"] == "all", f"{pid} {d}: a sampled decade cannot be extended"
        ws = sorted((w for w in works if w["year"] // 10 * 10 == d), key=lambda w: (w["year"], w["id"]))
        x["works"] += ws
        x["n"] += len(ws)
        x["count"] += sum(c for y, c in counts.items() if y // 10 * 10 == d)
    entry["decades"] = dict(sorted(entry["decades"].items(), key=lambda t: int(t[0])))
    entry["matched"] += sum(counts.values())
    entry["window_end"] = end


def fetch_all(e, a, b, first, label):
    out, page = [], 1
    while True:
        body = net.openalex("/works", {"filter": f"{query_filter(e)},publication_year:{yr(a, b, first)}", "per_page": 200,
                                       "page": page, "select": SELECT}, label=label)
        out += [slim(w) for w in body["results"]]
        if len(out) >= body["meta"]["count"] or not body["results"]:
            return out
        page += 1


if __name__ == "__main__":
    queries = load("queries.json")
    starts = {str(p["id"]): p["start_year"] for p in programmes()}
    ids = sys.argv[1:] or list(queries)
    DIR.mkdir(parents=True, exist_ok=True)
    try:
        for pid in ids:
            e = queries[pid]
            qk = query_key(e)
            S = starts[pid]
            end = WINDOW_END.get(pid, S + 9)
            path = DIR / f"{pid}.json"
            doc = json.loads(path.read_text()) if path.exists() else {}
            if qk in doc and doc[qk].get("complete"):
                if doc[qk]["window_end"] < end:
                    extend(e, doc[qk], end, pid)
                    path.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
                    print(pid, e["name"][:28].ljust(28), "window extended to", end, "remaining", net.state()["remaining"], flush=True)
                continue
            counts = {y: c for y, c in year_counts(e).items() if y <= end}
            decs = {}
            for y, c in counts.items():
                decs[y // 10 * 10] = decs.get(y // 10 * 10, 0) + c
            decs = dict(sorted(decs.items()))
            total = sum(decs.values())
            entry = {"start": S, "window_end": end, "matched": total, "decades": {}}
            first_dec = min(decs) if decs else None
            if total <= ALL_MAX:
                works = fetch_all(e, None, end, True, f"early all {pid}") if total else []
                for d, c in decs.items():
                    ws = [w for w in works if w["year"] is not None and w["year"] // 10 * 10 == d]
                    entry["decades"][str(d)] = {"count": c, "mode": "all", "n": len(ws), "works": ws}
            else:
                # runs of consecutive small decades, fetched whole
                runs, cur = [], []
                for d, c in decs.items():
                    if c <= PER_DECADE:
                        cur.append(d)
                        if sum(decs[x] for x in cur) > 150:
                            runs.append(cur); cur = []
                    else:
                        if cur:
                            runs.append(cur); cur = []
                        runs.append([d])
                if cur:
                    runs.append(cur)
                for run in runs:
                    a, b = run[0], min(run[-1] + 9, end)
                    first = run[0] == first_dec
                    if len(run) == 1 and decs[run[0]] > PER_DECADE:
                        body = net.openalex("/works", {"filter": f"{query_filter(e)},publication_year:{yr(a, b, first)}",
                                                       "sample": PER_DECADE, "seed": SEED, "per_page": PER_DECADE, "select": SELECT},
                                            label=f"early sample {pid} {a}")
                        ws = [slim(w) for w in body["results"]]
                        entry["decades"][str(a)] = {"count": decs[a], "mode": "sample", "seed": SEED, "n": len(ws), "works": ws}
                    else:
                        works = fetch_all(e, a, b, first, f"early all {pid} {a}")
                        for d in run:
                            ws = [w for w in works if w["year"] is not None and (w["year"] // 10 * 10 == d or (first and d == run[0] and w["year"] < d))]
                            entry["decades"][str(d)] = {"count": decs[d], "mode": "all", "n": len(ws), "works": ws}
            entry["complete"] = True
            doc[qk] = entry
            path.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
            print(pid, e["name"][:28].ljust(28), "start", S, "matched", total,
                  {d: f"{x['n']}/{x['count']}" for d, x in entry["decades"].items()}, "remaining", net.state()["remaining"], flush=True)
    except net.BudgetStop as ex:
        print("STOP:", ex)
    print("state", net.state())
