"""Throwaway: the leaf paths that differ between two JSON files, grouped by their last key.
    python3 -I json_diff.py <a.json> <b.json> [max lines]"""
import collections, json, sys


def leaves(x, p=()):
    if isinstance(x, dict):
        for k, v in x.items():
            yield from leaves(v, p + (k,))
    elif isinstance(x, list) and x and isinstance(x[0], (dict, list)):
        for i, v in enumerate(x):
            yield from leaves(v, p + (i,))
    else:
        yield p, x


a = dict(leaves(json.load(open(sys.argv[1]))))
b = dict(leaves(json.load(open(sys.argv[2]))))
by = collections.Counter()
lines = []
for k in sorted(set(a) | set(b), key=str):
    if a.get(k, "<absent>") != b.get(k, "<absent>"):
        by[str(k[-1])] += 1
        lines.append(f"{'/'.join(map(str, k))}: {a.get(k, '<absent>')!r} -> {b.get(k, '<absent>')!r}")
print(dict(by))
for l in lines[: int(sys.argv[3]) if len(sys.argv) > 3 else 40]:
    print(l[:220])
