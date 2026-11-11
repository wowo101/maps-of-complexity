"""Each measured paradigm's most-cited matched works with their authors, from OpenAlex, anonymously.

One search a page (200 works, 10 credits) on the paradigm's final query in queries.json, sorted by
citations; every response is cached under cache/ by URL and never fetched again. Stops when fewer than
MIN_REMAINING credits are left for the day. No API key, no contact details: the User-Agent is the
pipeline's generic one.

    python3 -I WORK/people/fetch.py --pages 1 [--ids 39,61]
"""
import argparse
import gzip
import hashlib
import json
import pathlib
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[1]
QUERIES = REPO / "WORK/importance/biblio/queries.json"
CACHE = HERE / "cache"
UA = "complexity-paradigms-biblio/0.1"
MIN_REMAINING = 15
SELECT = "id,publication_year,cited_by_count,authorships"


def url_for(entry, page):
    assert "," not in entry["query"], "a comma would split the OpenAlex filter"
    f = "title_and_abstract.search:" + entry["query"] + ("," + entry["filter"] if entry.get("filter") else "")
    params = sorted({"filter": f, "sort": "cited_by_count:desc", "per_page": 200, "page": page, "select": SELECT}.items())
    return "https://api.openalex.org/works?" + urllib.parse.urlencode(params, quote_via=urllib.parse.quote, safe=":,|()*")


def path_for(url):
    return CACHE / (hashlib.sha1(url.encode()).hexdigest() + ".json.gz")


def get(url):
    p = path_for(url)
    if p.exists():
        return json.loads(gzip.decompress(p.read_bytes())), None
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Encoding": "gzip"})
    # a 429 with credits left is the pace limit, a 5xx a heavy search timing out: wait as asked and try again
    for attempt in range(8):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                raw = r.read()
                if r.headers.get("Content-Encoding") == "gzip":
                    raw = gzip.decompress(raw)
                remaining = int(r.headers.get("X-RateLimit-Remaining", "-1"))
            break
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503, 504) or attempt == 7:
                raise
            wait = max(int(e.headers.get("Retry-After") or 0), 15 * (attempt + 1))
            print(f"{e.code}, waiting {wait} s", flush=True)
            time.sleep(wait)
    body = json.loads(raw)
    assert "results" in body, f"no results in the response to {url}"
    CACHE.mkdir(exist_ok=True)
    p.write_bytes(gzip.compress(json.dumps(body).encode()))
    return body, remaining


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pages", type=int, default=1)
    ap.add_argument("--ids", default="")
    a = ap.parse_args()
    queries = json.loads(QUERIES.read_text())
    ids = [i for i in a.ids.split(",") if i] or sorted(queries, key=int)
    for page in range(1, a.pages + 1):
        for pid in ids:
            url = url_for(queries[pid], page)
            body, remaining = get(url)
            n = len(body["results"])
            print(f"{pid:>3} page {page}: {n} works of {body['meta']['count']}" + ("" if remaining is None else f", {remaining} credits left"), flush=True)
            if remaining is not None:
                if remaining < MIN_REMAINING:
                    print("stopping: the day's credits are nearly spent")
                    return
                time.sleep(1.0)


if __name__ == "__main__":
    main()
