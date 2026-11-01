"""Insert one-object-per-line JSON entries into a data file without re-dumping it.

insert_lines.py works  NEW.jsonl   each work after the last line of the same or an earlier year
insert_lines.py people NEW.jsonl   each person in alphabetical order of name (the file's order)
The new lines keep the file's indentation and comma style; the result is checked to parse.
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
kind, new = sys.argv[1], [l for l in pathlib.Path(sys.argv[2]).read_text().splitlines() if l.strip()]
path = ROOT / "src/data" / f"{kind}.json"
lines = path.read_text().splitlines()
assert lines[0] == "[" and lines[-1] == "]"
body = [l.rstrip(",") for l in lines[1:-1]]
indent = body[0][: len(body[0]) - len(body[0].lstrip())]
objs = [json.loads(l) for l in body]


def key(o):
    if kind == "works":
        return o["year"]
    import unicodedata
    return "".join(c for c in unicodedata.normalize("NFD", o["name"]) if not unicodedata.combining(c)).casefold()


for l in new:
    o = json.loads(l)
    # before the first entry that sorts after it (the files' tails hold a few out-of-order entries)
    pos = next((i for i, x in enumerate(objs) if key(x) > key(o)), len(objs))
    objs.insert(pos, o)
    body.insert(pos, indent + l)
out = "[\n" + ",\n".join(body) + "\n]\n"
json.loads(out)
path.write_text(out)
print("inserted", len(new), "into", path.name)
