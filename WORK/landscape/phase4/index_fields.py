"""Which fields of the existing programmes' records in index.json differ from the last commit (recursively)."""
import json
import pathlib
import subprocess
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[3]
f = "WORK/importance/composite/index.json"
old = json.loads(subprocess.run(["git", "-C", str(ROOT), "show", f"HEAD:{f}"], capture_output=True, text=True, check=True).stdout)
new = json.loads((ROOT / f).read_text())
po, pn = old.get("programmes", old), new.get("programmes", new)
paths = Counter()


def walk(a, b, p):
    if isinstance(a, dict) and isinstance(b, dict):
        for k in set(a) | set(b):
            if a.get(k) != b.get(k):
                walk(a.get(k), b.get(k), p + "/" + str(k))
    elif isinstance(a, list) and isinstance(b, list) and len(a) == len(b) and a and isinstance(a[0], (dict, list)):
        for x, y in zip(a, b):
            if x != y:
                walk(x, y, p + "[]")
    else:
        paths[p] += 1


for k in po:
    if k in ("70", "71", "72"):
        continue
    if po[k] != pn.get(k):
        walk(po[k], pn.get(k), "")
for p, n in sorted(paths.items()):
    print(n, p)
print("top-level keys changed:", [k for k in old if k != "programmes" and old[k] != new.get(k)])
