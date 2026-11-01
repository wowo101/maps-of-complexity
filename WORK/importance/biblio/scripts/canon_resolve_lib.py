"""Title and author matching shared by canon_resolve.py and canon.py."""
import difflib, re, unicodedata


def norm(s):
    s = unicodedata.normalize("NFKD", s or "").encode("ascii", "ignore").decode().lower()
    s = s.replace("&", " and ")
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9 ]", " ", s)).strip()


def main_title(t):
    return re.split(r"[:?]\s|\s[–—-]\s", t)[0]


def surname(name):
    parts = norm(name).split()
    return parts[-1] if parts else ""


def score(work, cand):
    t1, t2 = norm(work["title"]), norm(cand.get("display_name") or "")
    m1 = norm(main_title(work["title"]))
    ts = max(difflib.SequenceMatcher(None, t1, t2).ratio(), difflib.SequenceMatcher(None, m1, t2).ratio())
    names = [norm(a.get("author", {}).get("display_name", "")) for a in cand.get("authorships", [])]
    wanted = {surname(a) for a in work.get("authors", []) if a}
    latin = [n for n in names if n]  # norm() drops non-Latin scripts, so Cyrillic-only names come out empty
    if not wanted:
        au = 1.0
    elif any(any(s and s in n.split() for n in latin) for s in wanted):
        au = 1.0
    elif not latin:
        au = 0.5  # no authors, or only names in another script: unknown
    else:
        au = 0.0
    y = cand.get("publication_year")
    dy = abs(y - work["year"]) if (y and work.get("year")) else 99
    return ts, au, dy
