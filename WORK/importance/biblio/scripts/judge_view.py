"""Prints a programme's current samples for judging: title, topic and the abstract text around the query's terms.

Abstracts come from OpenAlex work singletons (free of credits), cached like every other response.
Usage: python3 -I scripts/judge_view.py <id> [era]
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, query_key, ROOT, terms_regex, abstract


pid = sys.argv[1]
eras = sys.argv[2:]
queries = load("queries.json")
rx = terms_regex(queries[pid]["query"])
doc = json.loads((ROOT / "samples" / f"{pid}.json").read_text())[query_key(queries[pid])]
print(f"#### {pid} {queries[pid]['name']}")
for era, s in doc.items():
    if eras and era not in eras:
        continue
    print(f"--- {era} n={s['n']}")
    for i, w in enumerate(s["works"]):
        title = w["title"] or ""
        line = f"{i:2d} {w['year']} {title[:130]} | {w['topic']}"
        if True:  # always show the abstract context: qualifier words in a title do not prove a match
            txt = abstract(w["id"])
            snips = [txt[max(0, m.start() - 70):m.end() + 50].replace("\n", " ") for m in list(rx.finditer(txt))[:2]]
            line += "\n      » " + (" … ".join(snips) if snips else f"[no term in abstract; {len(txt)} chars]")
        print(line)
