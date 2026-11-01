"""After a query bump: writes the new version's early-tail judgement file from verdicts already given to the same
works under earlier versions, and lists the works still to judge ('?' lines, which early.py refuses).

Usage: python3 -I scripts/early_carry.py <id>
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, query_key, ROOT, terms_regex, abstract

pid = sys.argv[1]
e = load("queries.json")[pid]
v = e["version"]
samples = json.loads((ROOT / "early" / "samples" / f"{pid}.json").read_text())
keys = {h["version"]: h["query"] + (" || " + h["filter"] if h.get("filter") else "") for h in e["history"]}
known = {}
for path in sorted((ROOT / "early" / "judgements").glob(f"{pid}.v*.txt")):
    ver = int(path.stem.split(".v")[1])
    if ver == v or keys.get(ver) not in samples:
        continue
    doc = samples[keys[ver]]
    for l in path.read_text().splitlines():
        if not l.strip() or l.startswith("#"):
            continue
        d, i, verdict, reason = l.split(" ", 3)
        if verdict == "?":
            continue
        w = doc["decades"][d]["works"][int(i)]
        known[w["id"]] = (verdict, reason.split(" (carried from")[0], ver)
cur = samples[query_key(e)]
rx = terms_regex(e["query"])
out, todo = [], []
for d, s in cur["decades"].items():
    for i, w in enumerate(s["works"]):
        if w["id"] in known:
            verdict, reason, ver = known[w["id"]]
            out.append(f"{d} {i} {verdict} {reason} (carried from v{ver})")
        else:
            out.append(f"{d} {i} ? TO JUDGE")
            todo.append((d, i, w))
target = ROOT / "early" / "judgements" / f"{pid}.v{v}.txt"
target.write_text(f"# {pid} {e['name']}, query v{v}, early tail; carried verdicts reuse the earlier version's line for the same work\n" + "\n".join(out) + "\n")
print(f"== {target.name}: {len(out) - len(todo)} carried, {len(todo)} to judge")
for d, i, w in todo:
    txt = abstract(w["id"])
    m = rx.search(txt)
    snip = txt[max(0, m.start() - 120):m.end() + 100] if m else (txt[:200] + " [no term]" if txt else "[no abstract]")
    print(f"  {d} {i} {w['year']} {'*' if w.get('top10') else ' '}{(w['title'] or '')[:120]} | {w.get('subfield')}\n      » {snip}")
