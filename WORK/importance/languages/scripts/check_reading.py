"""Throwaway: the language reading (biblio/scripts/lang_title.py) on every judged work OpenAlex labels non-English."""
import collections, json, pathlib, sys
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
sys.path.insert(0, str(B / "scripts"))
import net, lang_title  # noqa: E402
from common import abstract  # noqa: E402

t = json.loads((B / "top_bar.json").read_text())
ids = sorted(t["works"])
L = {}
for i in range(0, len(ids), 100):
    b = net.openalex("/works", {"filter": "ids.openalex:" + "|".join(ids[i:i + 100]), "select": "id,language,type,primary_location",
                                "per_page": 100}, label="top bar lang")
    for w in b["results"]:
        L[w["id"].rsplit("/", 1)[-1]] = w.get("language")
title = {}
for p in json.loads((B / "noise.json").read_text())["programmes"].values():
    for ws in p["works"].values():
        for w in ws:
            title[w["id"]] = w["title"]
for p in json.loads((B / "early.json").read_text())["programmes"].values():
    for ws in p["works"].values():
        for w in ws:
            if w.get("top10"):
                title.setdefault(w["id"], w["title"])
c = collections.Counter()
for i, l in sorted(L.items(), key=lambda x: str(x[1])):
    if l in (None, "en"):
        continue
    r1 = lang_title.reading(title[i], l)
    ab = abstract(i)
    r = lang_title.reading(title[i], l, ab)
    c[(l, r)] += 1
    print(l, "->", r, "" if r1 == r else f"(title alone {r1})", title[i][:90], "| abs" if ab else "")
print(c, net.state())
