"""Work-level boundary check: which programme's canon the citers of each site work also cite.
Reads works-ids.json, works-citers.json and cocite.json, prints report-works.txt.

For work w and programme X, p = the share of w's sampled citers that cite X's canon, the canon less w
itself (its record and aliases). The score p / sqrt(N), N the works citing X's canon in all of OpenAlex
(cocite.json), sits between the raw share, which favours the programmes everyone cites, and the lift p / N,
which favours small canons on a few citers. A programme needs 10 citers in the sample (5 % of 200) to rank;
a work none reaches leans nowhere. The ranking by raw share is reported beside it, and every lean to another
category is recounted without the top programme's most-cited canon work.
Run: python3 -I WORK/landscape/boundaries-oa/analyse_works.py > WORK/landscape/boundaries-oa/report-works.txt
"""
import collections
import json
import pathlib
import sys

import numpy as np

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import oa  # noqa: E402

MIN = 10
W = oa.load("works-ids.json")
C = oa.load("works-citers.json")
N = {int(k): v for k, v in oa.load("cocite.json")["citers"].items()}
can = oa.canons()
prog_of = collections.defaultdict(set)
for pid, c in can.items():
    for prim in c:
        prog_of[prim].add(pid)
TITLE = {(w.get("openalex") or {}).get("id"): w["title"]
         for c in json.loads((oa.BIB / "canon.json").read_text()).values() for w in c["works"]}
P = oa.PROG


def tally(wid, drop=frozenset()):
    """Citers of the work that cite each programme's canon, less the work itself and the works in drop."""
    e = C[wid]
    skip = set(e["self"]) | drop
    cnt = collections.Counter()
    for h in e["citers"]:
        for pid in {pid for prim in h if prim not in skip for pid in prog_of[prim]}:
            cnt[pid] += 1
    return cnt


def ranking(cnt, n, by="score"):
    s = {p: cnt[p] / n / (np.sqrt(N[p]) if by == "score" else 1) for p in P if cnt[p] >= MIN}
    return sorted(s, key=lambda p: -s[p])


def verdict(w, cnt, n, r):
    home, touch = w["paradigm_id"], set(w["touches"])
    if n < 20:
        return "too few citers"
    if not r:
        return "no programme reaches 10 citers"
    if r[0] == home:
        return "home first"
    if r[0] in touch:
        return "a touched paradigm first"
    if oa.KIND[home] == "programme" and home in r[:3]:
        return "home second or third"
    if oa.CAT[r[0]] == oa.CAT[home]:
        return "same category"
    return "elsewhere"


def short(p):
    return f"{oa.NAME[p][:30]} ({oa.SHORT[oa.CAT[p]]})"


def pct(cnt, n, p):
    return f"{100 * cnt[p] / n:.0f} %"


rows = []
for wid, e in C.items():
    w, n = W[wid], e["n"]
    cnt = tally(wid)
    r = ranking(cnt, n)
    v = verdict(w, cnt, n, r)
    v_share = verdict(w, cnt, n, ranking(cnt, n, "share"))
    rank = r.index(w["paradigm_id"]) + 1 if w["paradigm_id"] in r else None
    rows.append((wid, w, e, cnt, r, v, v_share, rank))

for kind in ("programme", "discipline"):
    sel = [x for x in rows if oa.KIND[x[1]["paradigm_id"]] == kind]
    print(f"\n## Works homed in a {kind} ({len(sel)})\n")
    by_share = collections.Counter(x[6] for x in sel)
    for v, k in collections.Counter(x[5] for x in sel).most_common():
        print(f"- {v}: {k} (ranked by raw share: {by_share.pop(v, 0)})")
    for v, k in by_share.items():
        print(f"- {v}: 0 (ranked by raw share: {k})")

print("\n## Works whose citers lean to another category\n")
print("Home, then the top three by score with the share of sampled citers citing that canon; n is the sample. "
      "'Without' recounts with the top programme's most-cited canon work left out: its share then, and the top "
      "programme then.\n")
print("| work | home | touches | n | top three | first by raw share | top programme's leading canon work | without it |")
print("|---|---|---|---|---|---|---|---|")
for wid, w, e, cnt, r, v, _, rank in sorted(rows, key=lambda x: (oa.CAT[x[1]["paradigm_id"]], x[1]["year"])):
    if v != "elsewhere":
        continue
    n, top = e["n"], r[0]
    lead = collections.Counter(prim for h in e["citers"] for prim in h
                               if top in prog_of[prim] and prim not in e["self"]).most_common(1)[0]
    cnt2 = tally(wid, frozenset([lead[0]]))
    r2 = ranking(cnt2, n)
    hs = (f"rank {rank}, {pct(cnt, n, w['paradigm_id'])}" if rank else
          "discipline" if oa.KIND[w["paradigm_id"]] != "programme" else "below 10 citers")
    print(f"| {w['title'][:60]} ({w['year']}) | {oa.NAME[w['paradigm_id']]} ({hs}) | "
          f"{', '.join(oa.NAME[t][:20] for t in w['touches']) or '–'} | {n} | "
          + "; ".join(f"{short(p)} {pct(cnt, n, p)}" for p in r[:3])
          + f" | {short(ranking(cnt, n, 'share')[0])}"
          + f" | {TITLE.get(lead[0], lead[0])[:40]} ({lead[1]}) | {pct(cnt2, n, top)}; "
          f"{short(r2[0]) + ' ' + pct(cnt2, n, r2[0]) if r2 else 'none'} |")

print("\n## Works whose home ranks second or third, or that lean to another programme of their category\n")
for wid, w, e, cnt, r, v, _, rank in sorted(rows, key=lambda x: (oa.CAT[x[1]["paradigm_id"]], x[1]["year"])):
    if v in ("home second or third", "same category"):
        print(f"- {w['title'][:60]} ({w['year']}), home {oa.NAME[w['paradigm_id']]}"
              f"{f' (rank {rank})' if rank else ''}: " + "; ".join(f"{short(p)} {pct(cnt, e['n'], p)}" for p in r[:3])
              + f"; first by raw share {short(ranking(cnt, e['n'], 'share')[0])}")

print("\nUnresolved works: " + "; ".join(f"{w['title'][:40]} ({w['year']})" for w in W.values() if not w["ids"]))
for label in ("no programme reaches 10 citers", "too few citers"):
    print(f"{label[0].upper() + label[1:]}: " + "; ".join(
        f"{x[1]['title'][:40]} ({oa.NAME[x[1]['paradigm_id']][:20]}, n {x[2]['n']})" for x in rows if x[5] == label))
