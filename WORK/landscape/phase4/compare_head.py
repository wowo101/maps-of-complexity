"""Which existing programmes' records differ from the last commit: compare_head.py FILE [FILE ...] (paths from the repo root)"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
NEW = {"70", "71", "72"}
for f in sys.argv[1:]:
    old = json.loads(subprocess.run(["git", "-C", str(ROOT), "show", f"HEAD:{f}"], capture_output=True, text=True, check=True).stdout)
    new = json.loads((ROOT / f).read_text())
    po, pn = old.get("programmes", old), new.get("programmes", new)
    changed = [k for k in po if k not in NEW and po[k] != pn.get(k)]
    top = [k for k in old if k != "programmes" and old.get(k) != new.get(k)] if "programmes" in old else []
    print(f, "existing changed:", changed[:15], "| new:", sorted(k for k in pn if k not in po), "| other keys changed:", top)
