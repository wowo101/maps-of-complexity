"""Lists a programme's judged core and application works (top decile and early tail) with ids: judged.py <id>"""
import json
import pathlib
import sys

B = pathlib.Path(__file__).resolve().parents[2] / "importance/biblio"
sys.path.insert(0, str(B / "scripts"))
from common import load, query_key  # noqa: E402

pid = sys.argv[1]
e = load("queries.json")[pid]
seen = set()
for kind, sub in (("top", "eras"), ("early", "decades")):
    s = json.loads((B / kind / "samples" / f"{pid}.json").read_text())[query_key(e)]
    groups = s[sub] if sub in s else s
    verdicts = {}
    for line in (B / kind / "judgements" / f"{pid}.v{e['version']}.txt").read_text().splitlines():
        if line.strip() and not line.startswith("#"):
            g, i, v, r = line.split(" ", 3)
            verdicts[(g, int(i))] = v
    for g, x in groups.items():
        for i, w in enumerate(x["works"]):
            v = verdicts.get((g, i))
            if v in ("c", "a", "p") and w["id"] not in seen:
                seen.add(w["id"])
                print(f"{w['id']} {v} {w['year']} {(w['title'] or '')[:110]}")
