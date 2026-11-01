"""Insert new name -> article entries into src/data/wikipedia.json in its key order, line by line."""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
path = ROOT / "src/data/wikipedia.json"
new = json.loads(pathlib.Path(sys.argv[1]).read_text())
lines = path.read_text().splitlines()
assert lines[0] == "{" and lines[-1] == "}"
body = [l.rstrip(",") for l in lines[1:-1]]
keys = [json.loads("{" + l + "}").popitem()[0] for l in body]
dup = [k for k in new if k in keys]
assert not dup, dup
for k, v in new.items():
    line = "  " + json.dumps(k, ensure_ascii=False) + ": " + json.dumps(v, ensure_ascii=False)
    pos = next((i for i, x in enumerate(keys) if x > k), len(keys))
    keys.insert(pos, k)
    body.insert(pos, line)
out = "{\n" + ",\n".join(body) + "\n}\n"
assert list(json.loads(out)) == sorted(json.loads(out))
path.write_text(out)
print("inserted", len(new))
