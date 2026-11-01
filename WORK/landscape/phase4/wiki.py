"""English Wikipedia lookups, anonymous (User-Agent names no person or account).

wiki.py title "Name|Name|..."   resolves up to 20 titles in one request (redirects followed): description, lead
wiki.py search "words"          the first search hits with their descriptions
wiki.py sections "Title"        the article's section headings
wiki.py text "Title" [regex]    the plain-text extract, or passages matching regex
"""
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

UA = "complexity-maps-research/1.0"
API = "https://en.wikipedia.org/w/api.php"


def _call(**p):
    p.update(format="json", formatversion="2", maxlag="5")
    url = API + "?" + urllib.parse.urlencode(p)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read())


def call(**p):
    for i in range(6):
        time.sleep(1.0)
        try:
            return _call(**p)
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            time.sleep(30 * (i + 1))
    raise SystemExit("429 throughout")


cmd, arg = sys.argv[1], sys.argv[2]
if cmd == "title":
    d = call(action="query", titles=arg, redirects=1, prop="description|pageprops")
    for r in d["query"].get("redirects", []):
        print("  redirect:", r["from"], "->", r["to"] + ("#" + r["tofragment"] if r.get("tofragment") else ""))
    for r in d["query"].get("normalized", []):
        print("  normalized:", r["from"], "->", r["to"])
    for p in d["query"]["pages"]:
        if p.get("missing"):
            print("MISSING", p["title"])
        else:
            dis = "disambiguation" in (p.get("pageprops") or {})
            print(p["title"], "|", p.get("description"), "| DISAMBIG" if dis else "")
elif cmd == "search":
    d = call(action="query", list="search", srsearch=arg, srlimit=6, srprop="snippet")
    for h in d["query"]["search"]:
        print(h["title"], "|", re.sub("<[^>]+>", "", h["snippet"])[:160])
elif cmd == "sections":
    d = call(action="parse", page=arg, prop="sections", redirects=1)
    for s in d["parse"]["sections"]:
        print(s["number"], s["line"], "#" + s["anchor"])
elif cmd == "text":
    d = call(action="query", titles=arg, redirects=1, prop="extracts", explaintext=1)
    t = d["query"]["pages"][0].get("extract", "")
    if len(sys.argv) > 3:
        for m in re.finditer(sys.argv[3], t, re.I):
            print("----")
            print(t[max(0, m.start() - 300): m.end() + 300])
    else:
        print(t[:5000])
