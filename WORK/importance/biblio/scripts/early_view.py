"""Prints a programme's early-tail samples for judging precursor / core / application / off-topic.

Usage: python3 -I scripts/early_view.py <id> [decade ...] [--abs <decade>:<i>,<i> ...] [--all-abs] [--auth]
Each line: index, year, '*' for a top-decile work, title, subfield, keywords, and any verdict the same
work already has (precision y/n/u as P:, top-decile c/a/o/u as T:). '!' marks a title without a query
term. --all-abs prints the abstract's opening and the text around the query's terms for every '!' work;
--auth adds the authors. Abstracts and authors come from free OpenAlex work singletons, cached.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, net, query_key, ROOT, terms_regex, abstract

args = sys.argv[1:]
pid = args.pop(0)
want = {}
all_abs = "--all-abs" in args
auth = "--auth" in args
if "--abs" in args:
    i = args.index("--abs")
    specs = []
    for a in args[i + 1:]:
        if a.startswith("--"):
            break
        specs.append(a)
    for sp in specs:
        d, idx = sp.split(":")
        want.setdefault(d, set()).update(int(x) for x in idx.split(","))
    args = args[:i] + args[i + 1 + len(specs):]
decs = [a for a in args if not a.startswith("--")]
e = load("queries.json")[pid]
rx = terms_regex(e["query"])
doc = json.loads((ROOT / "early" / "samples" / f"{pid}.json").read_text())[query_key(e)]
prior = {}
for v in load("precision.json").get(pid, {}).get("versions", []):
    for x in v["eras"].values():
        for w in x["works"]:
            prior.setdefault(w["id"], []).append("P:" + w["verdict"])
for x in (load("noise.json")["programmes"].get(pid, {}).get("works") or {}).values():
    for w in x:
        prior.setdefault(w["id"], []).append("T:" + w["verdict"][0])


def authors(wid):
    w = net.openalex("/works/" + wid, {"select": "id,authorships"}, label="authors")
    return ", ".join((a.get("author") or {}).get("display_name") or "?" for a in (w.get("authorships") or [])[:4])


print(f"#### {pid} {e['name']}  query v{e['version']}  start {doc['start']}, window to {doc['window_end']}, matched {doc['matched']}")
for d, s in doc["decades"].items():
    if decs and d not in decs:
        continue
    print(f"--- {d}s  matched {s['count']}, {s['mode']} n={s['n']}")
    for i, w in enumerate(s["works"]):
        title = w["title"] or ""
        flag = " " if rx.search(title) else "!"
        kw = "; ".join(w.get("keywords") or [])[:70]
        pv = " [" + " ".join(sorted(set(prior[w["id"]]))) + "]" if w["id"] in prior else ""
        print(f"{i:2d}{flag}{'*' if w.get('top10') else ' '}{w['year']} {title[:170]} | {w.get('subfield')} | {kw}{pv}")
        if auth:
            print("      a: " + authors(w["id"]))
        if i in want.get(d, ()) or (all_abs and flag == "!"):
            txt = abstract(w["id"])
            snips = [txt[max(0, m.start() - 100):m.end() + 80] for m in list(rx.finditer(txt))[:1]]
            print("      » " + (txt[:260] if txt else "[no abstract]"))
            if snips:
                print("      » match: " + " … ".join(snips))
            elif txt:
                print("      » match: [no query term in the abstract]")
