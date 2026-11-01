"""Full run of the reach measure: every programme -> programme relationship plus matched unconnected pairs.

Usage (from WORK/importance/strength): python3 -I scripts/full.py [--fetch] [--robust] [--run remeasure]
Without --fetch it assembles from the cache only. --robust adds, per direction with at least
ROBUST_MIN citing works, the flow without the source canon's most-cited work (10 credits each).
--run names the budget new requests are charged to (RUNS: ledger label prefix and cap).
Writes nulls.json (once; the unconnected pairs, seeded) and raw/full_pairs.json.

Per pair A -> B (canons stripped of IDs the other holds):
  flow      works matching B's query citing A's canon, per year        10 credits
  reverse   works matching A's query citing B's canon, per year        10 (relationships only)
  b_not_a   works matching B's query and not A's, per year (overlap)   10
  cites_b, cocite  works citing B's canon; citing both canons          1 + 1
"""
import json
import pathlib
import random
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import sq  # noqa: E402

# the full run of 2026-10-14, the re-measurement of the blind spots of 2026-10-15 (blind-spots.md), and the five
# programmes added in phase 2b (2026-10-19, WORK/landscape/phase2b.md), and the second tier of phase 3 (2026-10-20,
# WORK/landscape/phase3.md), and the three programmes of phase 4 (2026-10-21, WORK/landscape/phase4.md)
RUNS = {"full": ("strength full", 4900), "remeasure": ("strength remeasure", 2000), "phase2b": ("strength phase2b", 1000),
        "phase3": ("strength phase3", 1000), "phase4": ("strength phase4", 800)}
sq.PREFIX, sq.CAP = RUNS[sys.argv[sys.argv.index("--run") + 1] if "--run" in sys.argv else "full"]
FETCH = "--fetch" in sys.argv
ROBUST = "--robust" in sys.argv
ROBUST_MIN = 5
N_NULL, NULL_SEED = 30, 20261014
REPO = sq.BIBLIO.parents[2]
# Works that carried an influence but sit in the target's canon count for the source as well in that
# relationship (blind spot 1, Wolfgang 2026-10-15): relationship id -> (canon holding them, title prefixes).
BRIDGE = {44: ("7", ["More Is Different"]), 4: ("5", ["The Fifth Discipline", "Thinking in Systems"])}

queries = sq.load("queries.json")
canon = sq.load("canon.json")
pars = {p["id"]: p for p in json.loads((REPO / "src/data/paradigms.json").read_text())}
rels = json.loads((REPO / "src/data/relationships.json").read_text())
prog = {p["id"] for p in pars.values() if p["kind"] == "programme"}
missing = []


def get(params, label):
    url = sq.net.build_url(sq.net.OA + "/works", params)
    hit = sq.net.cached("openalex", url)
    if hit is not None:
        return hit["body"]
    if not FETCH:
        missing.append(label)
        return None
    return sq.get("/works", params, label)


def years(body):
    return sq.by_year(body) if body else None


def excl_ids(x, y):
    other = set(canon[y]["cites_ids"])
    return [i for i in canon[x]["cites_ids"] if i not in other]


def top_work(ids):
    """The canon work (primary record and aliases) with the most OpenAlex citations among ids."""
    best = None
    for w in canon_works:
        oa = w.get("openalex") or {}
        rec = [i for i in [oa.get("id")] + w.get("aliases", []) if i in ids]
        if rec and (best is None or (oa.get("cited_by") or 0) > best[0]):
            best = ((oa.get("cited_by") or 0), rec, w["title"])
    return best


def nulls():
    """Unconnected ordered pairs matched to the relationships on same-category and start-year gap."""
    path = sq.STRENGTH / "nulls.json"
    if path.exists():
        return json.loads(path.read_text())
    real = [r for r in rels if r["source_id"] in prog and r["target_id"] in prog]
    linked = {(r["source_id"], r["target_id"]) for r in rels} | {(r["target_id"], r["source_id"]) for r in rels}
    cand = [(a, b) for a in prog for b in prog if a != b and (a, b) not in linked]
    rng = random.Random(NULL_SEED)
    out, used = [], set()
    while len(out) < N_NULL:
        t = rng.choice(real)
        same = pars[t["source_id"]]["category"] == pars[t["target_id"]]["category"]
        gap = pars[t["target_id"]]["start_year"] - pars[t["source_id"]]["start_year"]
        pool = [(a, b) for a, b in cand if (a, b) not in used and (a, b) != (24, 33)
                and (pars[a]["category"] == pars[b]["category"]) == same
                and abs(pars[b]["start_year"] - pars[a]["start_year"] - gap) <= 5]
        if not pool:
            continue
        a, b = rng.choice(sorted(pool))
        used.add((a, b))
        out.append({"a": str(a), "b": str(b), "template": t["id"], "same_category": same})
    path.write_text(json.dumps({"seed": NULL_SEED, "method": "for each draw, a random relationship as template; an unconnected ordered pair with the same same-category status and a start-year gap within 5 years of it", "pairs": out}, indent=1))
    return json.loads(path.read_text())


canon_works = [w for c in canon.values() for w in c["works"]]


def bridge_ids(rel):
    """The bridging works' primary records and aliases, and their titles, for a relationship."""
    if rel not in BRIDGE:
        return [], []
    pid, prefixes = BRIDGE[rel]
    ws = [w for w in canon[pid]["works"] if w.get("openalex") and any(w["title"].startswith(x) for x in prefixes)]
    assert len(ws) == len(prefixes), (rel, [w["title"] for w in ws])
    return [i for w in ws for i in [w["openalex"]["id"]] + w["aliases"]], [w["title"] for w in ws]


def measure(a, b, tag, reverse=True, rel=None):
    qa, qb = queries[a], queries[b]
    ca, cb = excl_ids(a, b), excl_ids(b, a)
    extra, titles = bridge_ids(rel)
    ca = ca + [i for i in extra if i not in ca]
    raw = {"a": a, "b": b, "canon_a": len(ca), "canon_b": len(cb)}
    if titles:
        raw["bridge"] = titles
    b_not_a = sq.search_filter(f"({qb['query']}) NOT ({qa['query']})") + ("," + qb["filter"] if qb.get("filter") else "")
    raw["flow"] = years(get({"filter": sq.query_filter(qb) + f",cites:{'|'.join(ca)}", "group_by": "publication_year"}, f"flow {tag}"))
    raw["reverse"] = years(get({"filter": sq.query_filter(qa) + f",cites:{'|'.join(cb)}", "group_by": "publication_year"}, f"reverse {tag}")) if reverse else None
    raw["b_not_a"] = years(get({"filter": b_not_a, "group_by": "publication_year"}, f"overlap {tag}"))
    raw["cites_b"] = years(get({"filter": f"cites:{'|'.join(cb)}", "group_by": "publication_year"}, f"citesB {tag}"))
    raw["cocite"] = years(get({"filter": f"cites:{'|'.join(ca)},cites:{'|'.join(cb)}", "group_by": "publication_year"}, f"cocite {tag}"))
    tw = top_work(set(ca))
    raw["top_work"] = {"title": tw[2], "cited_by": tw[0], "ids": tw[1]} if tw else None
    raw["flow_without_top"] = None
    if tw and raw["flow"] is not None:
        rest = [i for i in ca if i not in tw[1]]
        params = {"filter": sq.query_filter(qb) + f",cites:{'|'.join(rest)}", "group_by": "publication_year"}
        if rest and sum(raw["flow"].values()) >= ROBUST_MIN and ROBUST:
            raw["flow_without_top"] = years(get(params, f"robust {tag}"))
        else:
            hit = sq.net.cached("openalex", sq.net.build_url(sq.net.OA + "/works", params))
            raw["flow_without_top"] = years(hit["body"]) if hit else None
    return raw


def main():
    real = sorted((r for r in rels if r["source_id"] in prog and r["target_id"] in prog), key=lambda r: r["id"])
    out = {"relationships": [], "nulls": [], "pilot_null": None}
    try:
        for r in real:
            tag = f"r{r['id']} {r['source_id']}->{r['target_id']}"
            raw = measure(str(r["source_id"]), str(r["target_id"]), tag, rel=r["id"])
            if r["id"] in BRIDGE:  # the measurement without the bridging works, for comparison
                raw["unbridged"] = measure(str(r["source_id"]), str(r["target_id"]), tag)
            raw["rel"] = r["id"]
            out["relationships"].append(raw)
            print(f"r{r['id']}: spent {sq.spent()}", flush=True)
        for n in nulls()["pairs"]:
            raw = measure(n["a"], n["b"], f"null {n['a']}->{n['b']}", reverse=False)
            raw.update(template=n["template"], same_category=n["same_category"])
            out["nulls"].append(raw)
            print(f"null {n['a']}->{n['b']}: spent {sq.spent()}", flush=True)
        out["pilot_null"] = measure("24", "33", "null 24->33", reverse=True)
    except sq.net.BudgetStop as e:
        print("STOP:", e)
    (sq.STRENGTH / "raw" / "full_pairs.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
    if missing:
        kinds = {}
        for m in missing:
            kinds[m.split(" ")[0]] = kinds.get(m.split(" ")[0], 0) + 1
        cost = sum(n * (1 if k in ("citesB", "cocite") else 10) for k, n in kinds.items())
        print("missing (run with --fetch):", len(missing), kinds, f"about {cost} credits")
        print(" ", "; ".join(missing))
    print("full-run credits spent:", sq.spent(), "| state", sq.net.state())


main()
