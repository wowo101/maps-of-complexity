"""Fills the '? TO JUDGE' lines of a judgement file written by carry_judgements.py.

Usage: python3 -I scripts/fill_judgements.py <judgement file> < verdicts
Each stdin line: '<era> <index> <verdict> <reason>'. Fails if a line names a work that is not open,
and reports any work still open.
"""
import pathlib, sys
path = pathlib.Path(sys.argv[1])
lines = path.read_text().splitlines()
fill = {}
for l in sys.stdin.read().splitlines():
    if l.strip():
        era, i, verdict, reason = l.split(" ", 3)
        fill[(era, i)] = f"{era} {i} {verdict} {reason}"
out = []
for l in lines:
    p = l.split(" ", 3)
    if not l.startswith("#") and len(p) > 2 and p[2] == "?" and (p[0], p[1]) in fill:
        out.append(fill.pop((p[0], p[1])))
    else:
        out.append(l)
assert not fill, f"not open in {path.name}: {sorted(fill)}"
path.write_text("\n".join(out) + "\n")
left = [l for l in out if not l.startswith("#") and len(l.split(" ")) > 2 and l.split(" ")[2] == "?"]
print(path.name, "open:", len(left))
