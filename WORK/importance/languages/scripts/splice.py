"""Throwaway: replace lines [a, b] (1-based, inclusive) of a file with the contents of another file.
    python3 -I splice.py <target> <a> <b> <replacement>"""
import pathlib, sys

t, a, b, r = pathlib.Path(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), pathlib.Path(sys.argv[4])
lines = t.read_text().splitlines(keepends=True)
new = r.read_text()
if not new.endswith("\n"):
    new += "\n"
t.write_text("".join(lines[:a - 1]) + new + "".join(lines[b:]))
print(f"replaced lines {a}-{b} of {t.name} ({b - a + 1} lines) with {len(new.splitlines())}")
