"""Fetches the Ngram series of the new programmes' phrases only and merges them into ngram.json, keeping every
earlier phrase's series as fetched (as phase 3 did). ngram_add.py PID [PID ...] [--write]
Without --write it prints each new phrase's yearly shares by decade, to look at the floor before the programme."""
import json
import pathlib
import sys
import urllib.parse

B = pathlib.Path(__file__).resolve().parents[2] / "importance/biblio"
sys.path.insert(0, str(B / "scripts"))
import net  # noqa: E402
from common import load, save  # noqa: E402

Y0, Y1 = 1920, 2022
pids = [a for a in sys.argv[1:] if not a.startswith("--")]
queries = load("queries.json")
ng = load("ngram.json")
new = [p for pid in pids for p in queries[pid]["ngram"] if p not in ng["phrases"]]
series = {}
for i in range(0, len(new), 8):
    batch = new[i:i + 8]
    url = "https://books.google.com/ngrams/json?" + urllib.parse.urlencode(
        {"content": ",".join(batch), "year_start": Y0, "year_end": Y1, "corpus": "en", "smoothing": 0, "case_insensitive": "true"})
    body = net.plain("ngram", url, label="ngram phase4", delay=2.0)
    for ph in batch:
        want = ph.lower().replace("-", " - ")
        hit = [e for e in body if e["ngram"].lower() == want + " (all)"] or [e for e in body if e["ngram"].lower() == want]
        series[ph] = hit[0]["timeseries"] if hit else None
for ph, s in series.items():
    if s is None:
        print(ph, "NO SERIES")
        continue
    dec = {}
    for k, v in enumerate(s):
        y = Y0 + k
        dec[y // 10 * 10] = max(dec.get(y // 10 * 10, 0), v)
    print(f"{ph!r}: " + " ".join(f"{d}:{v:.1e}" for d, v in sorted(dec.items())))
if "--write" in sys.argv:
    ng["phrases"].update(series)
    for pid in pids:
        e = queries[pid]
        got = [ng["phrases"][p] for p in e["ngram"] if ng["phrases"].get(p)]
        ng["programmes"][pid] = {"phrases": e["ngram"], "missing": [p for p in e["ngram"] if not ng["phrases"].get(p)],
                                 "share": [sum(v) for v in zip(*got)] if got else None}
    save("ngram.json", ng)
    print("written", pids)
