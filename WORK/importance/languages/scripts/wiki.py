"""Throwaway: fetch Wikipedia articles' wikitext (action=raw) into work/wiki/, with a generic User-Agent that names no
person or site. python3 -I wiki.py <lang>:<Title> [...]"""
import pathlib, sys, urllib.parse, urllib.request
OUT = pathlib.Path(__file__).resolve().parents[1] / "work/wiki"
OUT.mkdir(parents=True, exist_ok=True)
for arg in sys.argv[1:]:
    lang, title = arg.split(":", 1)
    url = f"https://{lang}.wikipedia.org/w/index.php?title={urllib.parse.quote(title.replace(' ', '_'))}&action=raw"
    req = urllib.request.Request(url, headers={"User-Agent": "research-script/0.1"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            text = r.read().decode("utf-8")
    except Exception as e:  # noqa: BLE001
        print(arg, "->", e); continue
    name = f"{lang}_{title.replace(' ', '_').replace('/', '_')}.txt"
    (OUT / name).write_text(text)
    print(arg, len(text), text[:90].replace("\n", " "))
