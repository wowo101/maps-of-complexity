"""Open-access full text from Europe PMC by DOI, as plain text, with the passages matching a regex.

epmc.py DOI [regex] [context-chars]
The text is cached under phase4/texts/ (downloaded data, read only). Requests carry no personal data.
"""
import json
import pathlib
import re
import sys
import urllib.parse
import urllib.request

UA = "complexity-maps-research/1.0"
OUT = pathlib.Path(__file__).resolve().parent / "texts"
OUT.mkdir(exist_ok=True)


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()


doi = sys.argv[1]
f = OUT / (re.sub(r"[^A-Za-z0-9.]+", "_", doi) + ".txt")
if not f.exists():
    q = urllib.parse.quote(f'DOI:"{doi}"')
    s = json.loads(get(f"https://www.ebi.ac.uk/europepmc/webservices/rest/search?query={q}&format=json&resultType=lite"))
    hits = s.get("resultList", {}).get("result", [])
    pmcid = next((h.get("pmcid") for h in hits if h.get("pmcid")), None)
    if not pmcid:
        sys.exit(f"no PMC full text for {doi}: {[(h.get('id'), h.get('title')) for h in hits]}")
    xml = get(f"https://www.ebi.ac.uk/europepmc/webservices/rest/{pmcid}/fullTextXML").decode("utf-8", "replace")
    text = re.sub(r"<xref[^>]*>([^<]*)</xref>", r"[\1]", xml)
    text = re.sub(r"</(p|title|sec|ref)>", "\n", text)
    text = re.sub(r"<[^>]+>", "", text)
    f.write_text(pmcid + "\n" + text)
text = f.read_text()
print(text.split("\n", 1)[0], len(text), "chars")
if len(sys.argv) > 2:
    ctx = int(sys.argv[3]) if len(sys.argv) > 3 else 500
    for m in re.finditer(sys.argv[2], text, re.I):
        print("----", m.start())
        print(text[max(0, m.start() - ctx): m.end() + ctx])
