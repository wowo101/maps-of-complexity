"""B: Google Books Ngram (English 2022 corpus, smoothing 0, case-insensitive) for each programme's phrases.

Writes ngram.json: per phrase its yearly share 1920-2022, per programme the sum of its phrases.
"""
import json, pathlib, sys, urllib.parse
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, net

Y0, Y1 = 1920, 2022
queries = load("queries.json")
phrases = sorted({p for e in queries.values() for p in e["ngram"]})
series = {}
BATCH = 8
for i in range(0, len(phrases), BATCH):
    batch = phrases[i:i + BATCH]
    url = "https://books.google.com/ngrams/json?" + urllib.parse.urlencode(
        {"content": ",".join(batch), "year_start": Y0, "year_end": Y1, "corpus": "en", "smoothing": 0, "case_insensitive": "true"})
    body = net.plain("ngram", url, label="ngram batch", delay=2.0)
    for ph in batch:
        # the case-insensitive sum is reported as '<phrase as tokenised> (All)'; hyphens come back spaced
        want = ph.lower().replace("-", " - ")
        hit = [e for e in body if e["ngram"].lower() == want + " (all)"]
        if not hit:
            hit = [e for e in body if e["ngram"].lower() == want]
        series[ph] = hit[0]["timeseries"] if hit else None
        if not hit:
            print("no series for", repr(ph))
out = {"source": "Google Books Ngram Viewer JSON, corpus en (2022), smoothing 0, case-insensitive",
       "years": [Y0, Y1], "phrases": series, "programmes": {}}
for pid, e in queries.items():
    got = [series[p] for p in e["ngram"] if series.get(p)]
    out["programmes"][pid] = {"phrases": e["ngram"], "missing": [p for p in e["ngram"] if not series.get(p)],
                              "share": [sum(v) for v in zip(*got)] if got else None}
save("ngram.json", out)
print(len(phrases), "phrases;", net.state())
