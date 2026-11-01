"""Canon edits that happened, or a stripped canon the strength runs fetched, recomputed with their exact cached citing
works (validate_union.json): what one real edit does to each output. Exact unions are raw counts; the works the
exclusions take out of the full union are taken out of these too. Prints Markdown."""
import json, pathlib, sys, urllib.parse
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import harness, canonlib as cl
H = pathlib.Path(__file__).parent
Y = list(range(1925, 2027))
recs = []
for r in json.loads((H / "cache_cites.json").read_text()):
    if r["group_by"] != "publication_year" or r["other_filters"]:
        continue
    d = json.loads((cl.ROOT / r["file"]).read_text())
    if urllib.parse.parse_qs(urllib.parse.urlparse(d["url"]).query)["filter"][0].count("cites:") != 1:
        continue
    recs.append((frozenset(r["ids"]), [r["by_year"].get(str(y), r["by_year"].get(y, 0)) for y in Y], d["fetched"]))
def union(ids):
    hits = sorted((f, by) for s, by, f in recs if s == frozenset(ids))
    return hits[-1][1] if hits else None
base_index = harness.run(None, harness.end_stub); base = cl.outputs(base_index)
cases = []
for x in json.loads((H / "validate_union.json").read_text()):
    if x["n_kept"] < 2 or x["label"].startswith("C work"):
        continue
    key = (x["pid"], tuple(x["dropped"]))
    if key not in [c[:2] for c in cases]:
        cases.append((x["pid"], tuple(x["dropped"]), x["label"]))
rows = []
for pid, dropped, label in cases:
    works = cl.CANON[pid]["works"]
    kept = [i for i, w in enumerate(works) if not any(w["title"].startswith(t) for t in dropped)]
    ids = sorted({i for k in kept if cl.ENTRY[pid][k] for i in cl.ENTRY[pid][k]["ids"]})
    ex, full = union(ids), union(cl.CANON[pid]["cites_ids"])
    C = cl.SERIES["programmes"][pid]["C"]
    adj = [None if c is None else max(0, e - (f - c)) for c, e, f in zip(C, ex, full)]
    for mode, kw in (("exact", {"exact": {pid: adj}}), ("est", {})):
        o = cl.outputs(harness.run(cl.make_hook({pid: (kept, [])}, mode, **kw), harness.end_stub), base_index)[pid]
        rows.append((pid, dropped, label, mode, o))
# Second-order Cybernetics with the two Autopoiesis works it lost on 2026-10-15 (exact: its canon's IDs plus theirs)
pid = "13"; extra = [e for e in cl.CBW["29"] if e["title"].startswith(("Autopoiesis and Cognition", "Autopoiesis: the organization"))]
ids = sorted(set(cl.CANON[pid]["cites_ids"]) | {i for e in extra for i in e["ids"]})
ex, full = union(ids), union(cl.CANON[pid]["cites_ids"])
if ex and full:
    C = cl.SERIES["programmes"][pid]["C"]
    adj = [None if c is None else max(0, e - (f - c)) for c, e, f in zip(C, ex, full)]
    w29 = [w for w in cl.CANON["29"]["works"] if w["title"].startswith(("Autopoiesis and Cognition", "Autopoiesis: the organization"))]
    def hook(canon, bw, s):
        canon = dict(canon); canon[pid] = dict(canon[pid], works=canon[pid]["works"] + w29)
        bw = dict(bw); bw[pid] = bw[pid] + extra
        s = dict(s, programmes=dict(s["programmes"])); s["programmes"][pid] = dict(s["programmes"][pid], C=adj)
        return canon, bw, s
    o = cl.outputs(harness.run(hook, harness.end_stub), base_index)[pid]
    rows.append((pid, ("+ Autopoiesis and Cognition", "+ Autopoiesis 1974"), "C 13 (2026-10-12)", "exact", o))
print("| programme | edit | C from | I max | G max | rank | sig. | G 70 % window | emergence |")
print("|---|---|---|---|---|---|---|---|---|")
for pid, dropped, label, mode, o in rows:
    b = base[pid]; n = cl.PAR[int(pid)]["name"]
    edit = "; ".join(d if d.startswith("+") else "– " + d for d in dropped)
    print(f"| {n} | {edit} | {mode} | {o['Imax'] / b['Imax'] - 1:+.1%} | {o['Gmax'] / b['Gmax'] - 1:+.1%} | {b['rank']} → {o['rank']} | {b['sig']:.1f} → {o['sig']:.1f} | "
          f"{b['peak'][0]}–{b['peak'][1]} → {o['peak'][0]}–{o['peak'][1]} | {b['emergence']} → {o['emergence']} |")
