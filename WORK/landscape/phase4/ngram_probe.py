"""Decade maxima of candidate Ngram phrases (one cached request): ngram_probe.py 'phrase' ['phrase' ...]"""
import pathlib
import sys
import urllib.parse

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/scripts"))
import net  # noqa: E402

Y0, Y1 = 1920, 2022
batch = sys.argv[1:9]
url = "https://books.google.com/ngrams/json?" + urllib.parse.urlencode(
    {"content": ",".join(batch), "year_start": Y0, "year_end": Y1, "corpus": "en", "smoothing": 0, "case_insensitive": "true"})
body = net.plain("ngram", url, label="ngram phase4 probe", delay=2.0)
for ph in batch:
    want = ph.lower().replace("-", " - ")
    hit = [e for e in body if e["ngram"].lower() == want + " (all)"] or [e for e in body if e["ngram"].lower() == want]
    if not hit:
        print(ph, "NO SERIES")
        continue
    dec = {}
    for k, v in enumerate(hit[0]["timeseries"]):
        dec[(Y0 + k) // 10 * 10] = max(dec.get((Y0 + k) // 10 * 10, 0), v)
    print(f"{ph!r}: " + " ".join(f"{d}:{v:.1e}" for d, v in sorted(dec.items())))
