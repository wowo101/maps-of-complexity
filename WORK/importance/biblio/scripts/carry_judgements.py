"""After a query bump: writes the new version's judgement files from verdicts already given to the same
works under earlier versions, and lists the works that still need a verdict.

Usage: python3 -I scripts/carry_judgements.py <id>
Writes judgements/<id>.v<N>.txt (precision, y/n/u) and top/judgements/<id>.v<N>.txt (c/a/o/u) with
carried lines marked '(carried from v<M>)' and a '?' verdict line for every work still to judge;
noise.py and precision.py refuse a '?' line, so the files cannot be compiled until each is judged.
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, query_key, ROOT, terms_regex, abstract

pid = sys.argv[1]
e = load("queries.json")[pid]
v = e["version"]
rx = terms_regex(e["query"])


def old_lines(paths_by_version, samples):
    """id -> (verdict, reason, version) from earlier versions' judgement files."""
    out = {}
    for ver, path in sorted(paths_by_version.items()):
        if ver == v or not path.exists():
            continue
        key = next((k for k, s in samples.items() if k.startswith("__v%d" % ver)), None)
        lines = [l.split(" ", 3) for l in path.read_text().splitlines() if l.strip() and not l.startswith("#")]
        hist = {h["version"]: h for h in e["history"]}
        h = hist.get(ver)
        if not h:
            continue
        k = h["query"] + (" || " + h["filter"] if h.get("filter") else "")
        if k not in samples:
            continue
        for l in lines:
            era, i, verdict = l[0], int(l[1]), l[2]
            reason = l[3] if len(l) > 3 else ""
            w = samples[k][era]["works"][i]
            if verdict != "?":  # a work an earlier version left open has no verdict to carry
                out[w["id"]] = (verdict, reason.split(" (carried from")[0], ver)
    return out


for kind, sdir, jdir in (("precision", ROOT / "samples", ROOT / "judgements"), ("top", ROOT / "top" / "samples", ROOT / "top" / "judgements")):
    samples = json.loads((sdir / f"{pid}.json").read_text())
    known = old_lines({int(p.stem.split(".v")[1]): p for p in jdir.glob(f"{pid}.v*.txt")}, samples)
    cur = samples[query_key(e)]
    out, todo = [], []
    for era, s in cur.items():
        for i, w in enumerate(s["works"]):
            if w["id"] in known:
                verdict, reason, ver = known[w["id"]]
                out.append(f"{era} {i} {verdict} {reason} (carried from v{ver})")
            else:
                out.append(f"{era} {i} ? TO JUDGE")
                todo.append((era, i, w))
    target = jdir / f"{pid}.v{v}.txt"
    if target.exists() and "?" not in [l.split(" ")[2] for l in target.read_text().splitlines() if l.strip() and not l.startswith("#")]:
        print(kind, target.name, "exists and is complete; left alone")
        continue
    target.write_text(f"# {kind} judgements for query v{v}; carried verdicts reuse the earlier version's line for the same work\n" + "\n".join(out) + "\n")
    print(f"== {kind} {target.name}: {len(out) - len(todo)} carried, {len(todo)} to judge")
    for era, i, w in todo:
        txt = abstract(w["id"])
        m = rx.search(txt)
        snip = txt[max(0, m.start() - 120):m.end() + 100] if m else (txt[:200] + " [no term]" if txt else "[no abstract]")
        print(f"  {era} {i} {w['year']} {(w['title'] or '')[:120]} | {w.get('topic')}\n      » {snip}")
