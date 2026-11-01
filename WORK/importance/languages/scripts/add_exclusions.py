"""Throwaway: append to exclusions/<id>.txt every early-tail work of the current version dated 1925 to the year before
the start that is judged off-topic or precursor and not yet listed (the exclusion rule of biblio/README.md).
    python3 -I add_exclusions.py <id>"""
import json, pathlib, sys
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
sys.path.insert(0, str(B / "scripts"))
from common import load, query_key  # noqa: E402
pid = sys.argv[1]
e = load("queries.json")[pid]
doc = json.loads((B / "early/samples" / f"{pid}.json").read_text())[query_key(e)]
lines = [l.split(" ", 3) for l in (B / "early/judgements" / f"{pid}.v{e['version']}.txt").read_text().splitlines()
         if l.strip() and not l.startswith("#")]
xp = B / "exclusions" / f"{pid}.txt"
have = {l.split(" ")[0] for l in xp.read_text().splitlines() if l.strip() and not l.startswith("#")}
add = []
for d, i, v, *r in lines:
    w = doc["decades"][d]["works"][int(i)]
    if v in ("o", "p") and 1925 <= w["year"] < doc["start"] and w["id"] not in have:
        reason = (r[0] if r else "").split(" (carried from")[0]
        add.append(f"{w['id']} {v} {reason}")
if add:
    xp.write_text(xp.read_text().rstrip("\n") + "\n" + f"# added with query v{e['version']} (the language round, 2026-10-22)\n"
                  + "\n".join(add) + "\n")
print(pid, len(add), "added")
for a in add:
    print("  ", a)
