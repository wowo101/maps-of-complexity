"""Prints a programme's top-decile samples for judging core / application / off-topic.

Usage: python3 -I scripts/top_view.py <id> [era ...] [--abs <era>:<i>,<i> ...] [--all-abs]
Each line: index, year, title, subfield, keywords; '!' marks a title without any query term
(the match is in the abstract: look at it before judging). --abs prints the abstract's opening and
the text around the query's terms for the listed works; --all-abs does so for every '!' work.
Abstracts come from free OpenAlex work singletons, cached.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, query_key, ROOT, terms_regex, abstract

args = sys.argv[1:]
pid = args.pop(0)
want = {}
all_abs = "--all-abs" in args
if "--abs" in args:
    i = args.index("--abs")
    specs = []
    for a in args[i + 1:]:
        if a.startswith("--"):
            break
        specs.append(a)
    for sp in specs:
        era, idx = sp.split(":")
        want.setdefault(era, set()).update(int(x) for x in idx.split(","))
    args = args[:i] + args[i + 1 + len(specs):]
eras = [a for a in args if not a.startswith("--")]
queries = load("queries.json")
e = queries[pid]
rx = terms_regex(e["query"])
doc = json.loads((ROOT / "top" / "samples" / f"{pid}.json").read_text())[query_key(e)]
print(f"#### {pid} {e['name']}  query v{e['version']}: {query_key(e)}")
for era, s in doc.items():
    if eras and era not in eras:
        continue
    print(f"--- {era}  top-decile works {s['count']}, {s['mode']} n={s['n']}")
    for i, w in enumerate(s["works"]):
        title = w["title"] or ""
        flag = " " if rx.search(title) else "!"
        kw = "; ".join(w.get("keywords") or [])[:80]
        print(f"{i:2d}{flag}{w['year']} {title[:160]} | {w.get('subfield')} | {kw}")
        if i in want.get(era, ()) or (all_abs and flag == "!"):
            txt = abstract(w["id"])
            snips = [txt[max(0, m.start() - 90):m.end() + 70] for m in list(rx.finditer(txt))[:2]]
            print("      » " + (txt[:450] if txt else "[no abstract]"))
            if snips:
                print("      » match: " + " … ".join(snips))
            elif txt:
                print("      » match: [no query term in the abstract]")
