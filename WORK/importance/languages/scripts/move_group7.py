"""Throwaway: append group-7.json's entries to the group file that already holds each programme (canon_resolve.py merges
group files by programme key, so a programme may live in one file only), then remove group-7.json."""
import json, pathlib
G = pathlib.Path(__file__).resolve().parents[2] / "biblio/canon_research"
new = json.loads((G / "group-7.json").read_text())
for pid, ws in new.items():
    home = next(f for f in sorted(G.glob("group-[1-6].json")) if pid in json.loads(f.read_text()))
    d = json.loads(home.read_text())
    have = {w["title"] for w in d[pid]}
    d[pid] += [w for w in ws if w["title"] not in have]
    home.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n")
    print(pid, "->", home.name, len(d[pid]))
(G / "group-7.json").unlink()
