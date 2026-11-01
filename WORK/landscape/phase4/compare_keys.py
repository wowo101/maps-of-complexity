"""Keys of a top-level dict in a JSON file that changed or were added since the last commit: compare_keys.py FILE KEY"""
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
f, key = sys.argv[1], sys.argv[2]
old = json.loads(subprocess.run(["git", "-C", str(ROOT), "show", f"HEAD:{f}"], capture_output=True, text=True, check=True).stdout)[key]
new = json.loads((ROOT / f).read_text())[key]
print("changed:", [k for k in old if old[k] != new.get(k)], "| added:", [k for k in new if k not in old], "| removed:", [k for k in old if k not in new])
