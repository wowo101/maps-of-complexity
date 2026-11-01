"""Fetch a public web page (anonymous User-Agent, no personal data), cache it as text, print passages.

page.py URL [regex] [context-chars]
"""
import hashlib
import html
import pathlib
import re
import sys
import urllib.request

UA = "complexity-maps-research/1.0"
OUT = pathlib.Path(__file__).resolve().parent / "texts"
OUT.mkdir(exist_ok=True)
url = sys.argv[1]
f = OUT / ("page_" + hashlib.sha1(url.encode()).hexdigest()[:16] + ".txt")
if not f.exists():
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,application/xhtml+xml,application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        body = r.read()
        final = r.geturl()
        ctype = r.headers.get("Content-Type", "")
    if body[:5] == b"%PDF-" or "pdf" in ctype:
        import subprocess
        pdf = f.with_suffix(".pdf")
        pdf.write_bytes(body)
        t = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout
    else:
        raw = body.decode("utf-8", "replace")
        t = re.sub(r"(?s)<(script|style)[^>]*>.*?</\1>", " ", raw)
        t = re.sub(r"</(p|h\d|li|div|tr|title)>", "\n", t)
        t = html.unescape(re.sub(r"<[^>]+>", " ", t))
        t = re.sub(r"[ \t]+", " ", t)
        t = re.sub(r"\n\s*\n+", "\n", t)
    f.write_text(final + "\n" + t)
text = f.read_text()
print(text.split("\n", 1)[0], len(text), "chars")
if len(sys.argv) > 2:
    ctx = int(sys.argv[3]) if len(sys.argv) > 3 else 400
    for m in re.finditer(sys.argv[2], text, re.I):
        print("----", m.start())
        print(text[max(0, m.start() - ctx): m.end() + ctx])
else:
    print(text[:3000])
