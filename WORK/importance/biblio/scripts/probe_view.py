"""Prints a term probe's samples with venue and abstract, for judging (abstracts are free requests).

Usage: python3 -I scripts/probe_view.py <id> <name>
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import net, ROOT

pid, name = sys.argv[1:3]
d = json.loads((ROOT / "probes" / f"{pid}-{name}.json").read_text())


def abstract(inv):
    if not inv:
        return ""
    return " ".join(w for _, w in sorted((i, w) for w, ii in inv.items() for i in ii))


for k, v in d.get("samples", {}).items():
    print("==", k)
    for i, w in enumerate(v):
        b = net.openalex(f"/works/{w['id']}", {"select": "id,title,abstract_inverted_index,primary_location"}, label=f"abstract probe {pid}")
        src = ((b.get("primary_location") or {}).get("source") or {}).get("display_name")
        print(i, w["id"], w["year"], (w["title"] or "")[:110], "|", src, "|", abstract(b.get("abstract_inverted_index"))[:400])
print(net.state())
