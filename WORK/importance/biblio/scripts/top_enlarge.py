"""Enlarges a top-decile sample from 25 to 50 works (or --target N), keeping the first 25 and their verdicts.

Usage: python3 -I scripts/top_enlarge.py [--ids 70,71]   every era of noise.json with 100+ top-decile works and a 95 % interval wider than 0.35 (of these programmes)
       python3 -I scripts/top_enlarge.py --era <id> <era> [--target N]   that era alone, to N works (100 for Agent-Based Modelling's 2012-2024, 2026-10-22)
       python3 -I scripts/top_enlarge.py --view <id> <era>   print the added works for judging (abstracts where the title has no query term)
A second seeded sample (seed 20261013, TARGET works, 10 credits) of the same era is drawn; works already in the sample are
dropped and the first 25 of the rest, in a seeded shuffle, are appended as indices 25-49. The judgement file gets a
'? TO JUDGE' line for each, which noise.py refuses until scripts/fill_judgements.py has filled them.
"""
import json, pathlib, random, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, query_filter, query_key, ROOT, terms_regex, abstract

# the same definitions as scripts/top_sample.py (which runs on import, so it is not imported)
TOP = "citation_normalized_percentile.is_in_top_10_percent:true"
ERAS = {"to1979": (1925, 1979), "1980-1999": (1980, 1999), "2000-2011": (2000, 2011), "2012-2024": (2012, 2024)}
SELECT = "id,title,publication_year,primary_topic,keywords"


def slim(w):
    t = w.get("primary_topic") or {}
    return {"id": w["id"].rsplit("/", 1)[-1], "year": w.get("publication_year"), "title": w.get("title"),
            "topic": t.get("display_name"), "subfield": (t.get("subfield") or {}).get("display_name"),
            "field": (t.get("field") or {}).get("display_name"),
            "keywords": [k.get("display_name") for k in (w.get("keywords") or [])][:5]}


def yr(a, b):
    return f"<{b + 1}" if a == 1925 else f"{a}-{b}"

SEED2, TARGET = 20261013, 50
queries = load("queries.json")

if "--view" in sys.argv:
    i = sys.argv.index("--view")
    pid, era = sys.argv[i + 1], sys.argv[i + 2]
    e = queries[pid]
    rx = terms_regex(e["query"])
    s = json.loads((ROOT / "top" / "samples" / f"{pid}.json").read_text())[query_key(e)][era]
    print(f"#### {pid} {e['name']} {era}: top-decile {s['count']}, added works")
    for k, w in enumerate(s["works"]):
        if k < 25:
            continue
        t = w["title"] or ""
        flag = " " if rx.search(t) else "!"
        print(f"{k:2d}{flag}{w['year']} {t[:150]} | {w.get('subfield')} | {'; '.join(w.get('keywords') or [])[:70]}")
        if flag == "!":
            txt = abstract(w["id"])
            m = rx.search(txt)
            print("      » " + (txt[:240] if txt else "[no abstract]"))
            if m:
                print("      » match: " + txt[max(0, m.start() - 100):m.end() + 80])
    sys.exit(0)

noise = load("noise.json")
todo = [(pid, era) for pid, r in noise["programmes"].items() for era, x in r["eras"].items()
        if x["count"] >= 100 and x.get("t_core_ci95") and x["t_core_ci95"][1] - x["t_core_ci95"][0] > 0.35]
if "--target" in sys.argv:
    TARGET = int(sys.argv[sys.argv.index("--target") + 1])
if "--era" in sys.argv:
    i = sys.argv.index("--era")
    todo = [(sys.argv[i + 1], sys.argv[i + 2])]
if "--ids" in sys.argv:  # only these programmes (Ecological Economics' two v2 eras qualify and are left as they are)
    keep = sys.argv[sys.argv.index("--ids") + 1].split(",")
    todo = [(pid, era) for pid, era in todo if pid in keep]
try:
    for pid, era in todo:
        e = queries[pid]
        path = ROOT / "top" / "samples" / f"{pid}.json"
        doc = json.loads(path.read_text())
        s = doc[query_key(e)][era]
        if s["n"] >= TARGET:
            continue
        a, b = ERAS[era]
        body = net.openalex("/works", {"filter": f"{query_filter(e)},{TOP},publication_year:{yr(a, b)}", "per_page": TARGET,
                                       "sample": TARGET, "seed": SEED2, "select": SELECT}, label=f"top enlarge {pid} {era}")
        have = {w["id"] for w in s["works"]}
        new = [slim(w) for w in body["results"] if w["id"].rsplit("/", 1)[-1] not in have]
        random.Random(SEED2).shuffle(new)
        add = new[:TARGET - s["n"]]
        assert len(add) == TARGET - s["n"], f"{pid} {era}: {len(add)} new works for {TARGET - s['n']} places"
        s["works"] += add
        s["n"] = len(s["works"])
        s["seed2"] = SEED2
        s["enlarged"] = f"second seeded sample (seed 20261013) minus works already sampled, seeded shuffle, first to make {TARGET}"
        path.write_text(json.dumps(doc, indent=1, ensure_ascii=False) + "\n")
        jp = ROOT / "top" / "judgements" / f"{pid}.v{e['version']}.txt"
        lines = jp.read_text().rstrip("\n").splitlines()
        lines += [f"{era} {k} ? TO JUDGE" for k in range(s["n"] - len(add), s["n"])]
        jp.write_text("\n".join(lines) + "\n")
        print(pid, era, "added", len(add), "now", s["n"], "remaining", net.state()["remaining"], flush=True)
except net.BudgetStop as ex:
    print("STOP:", ex)
print("state", net.state())
