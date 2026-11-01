"""Cached HTTP access to OpenAlex, Google Books Ngram and Crossref for the biblio pipeline.

Every response is stored under cache/<source>/ keyed by the request URL without the API key,
and a cached request is never sent again. OpenAlex calls stop with BudgetStop when the
remaining daily credits fall below MIN_REMAINING or the API answers 429.
"""
import gzip
import hashlib
import json
import pathlib
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / "cache"
LEDGER = CACHE / "ledger.jsonl"
KEYFILE = pathlib.Path.home() / ".openalex-key"
UA = "complexity-paradigms-biblio/0.1"
OA = "https://api.openalex.org"
MIN_REMAINING = 50
PAUSE = 1.0  # seconds before each OpenAlex request


class BudgetStop(Exception):
    pass


def api_key():
    """The OpenAlex key if the file exists; never printed or stored."""
    if KEYFILE.exists():
        k = KEYFILE.read_text().strip()
        return k or None
    return None


def build_url(base, params):
    items = sorted((k, str(v)) for k, v in params.items() if v is not None)
    return base + ("?" + urllib.parse.urlencode(items, quote_via=urllib.parse.quote, safe=":,|()*") if items else "")


def _path(source, url, root=None):
    h = hashlib.sha1(url.encode()).hexdigest()
    return (root or CACHE) / source / h[:2] / f"{h}.json"


def cached(source, url, root=None):
    p = _path(source, url, root)
    if p.exists():
        return json.loads(p.read_text())
    return None


def _ledger(entry):
    LEDGER.parent.mkdir(parents=True, exist_ok=True)
    with LEDGER.open("a") as f:
        f.write(json.dumps(entry) + "\n")


_state = {"remaining": None, "credits": 0, "requests": 0, "bytes": 0, "wire": 0, "last_wire": 0}  # bytes decoded; wire as sent


def state():
    return dict(_state)


def _fetch(url, headers=None, tries=4):
    last = None
    for i in range(tries):
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Encoding": "gzip", **(headers or {})})
        try:
            with urllib.request.urlopen(req, timeout=90) as r:
                raw = r.read()
                _state["wire"] += len(raw)
                _state["last_wire"] = len(raw)
                if r.headers.get("Content-Encoding") == "gzip":
                    raw = gzip.decompress(raw)
                return r.status, dict(r.headers), raw
        except urllib.error.HTTPError as e:
            body = e.read()
            _state["wire"] += len(body)
            _state["last_wire"] = len(body)
            if e.headers.get("Content-Encoding") == "gzip":
                body = gzip.decompress(body)
            if e.code == 429 or e.code < 500:
                return e.code, dict(e.headers), body
            last = e
        except (urllib.error.URLError, TimeoutError, ConnectionError) as e:
            last = e
        time.sleep(5 * (i + 1))
    raise RuntimeError(f"giving up after {tries} tries: {last}")


def openalex(path, params, label="", cache=None):
    """GET an OpenAlex endpoint, from cache when present. Returns the JSON body.
    cache: a directory to keep the response in instead of CACHE (the ledger stays the pipeline's)."""
    url = build_url(OA + path, params)
    hit = cached("openalex", url, cache)
    if hit is not None:
        return hit["body"]
    free = path.startswith("/autocomplete") or (path.startswith("/works/") and "filter" not in params)
    if not free and _state["remaining"] is not None and _state["remaining"] < MIN_REMAINING:
        raise BudgetStop(f"remaining credits {_state['remaining']} < {MIN_REMAINING}")
    key = api_key()
    send = build_url(OA + path, {**params, "api_key": key}) if key else url
    for attempt in range(5):
        time.sleep(0.12 if free else PAUSE)
        status, hdr, raw = _fetch(send)
        if status != 429:
            break
        # a 429 with credits left is a burst limit: back off and retry
        rem = {k.lower(): v for k, v in hdr.items()}.get("x-ratelimit-remaining")
        _ledger({"t": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "src": "openalex", "url": url,
                 "status": 429, "bytes": len(raw), "credits": 0, "remaining": rem, "keyed": bool(key),
                 "label": label, "body": raw[:300].decode("utf-8", "replace")})
        if rem is not None and int(float(rem)) < MIN_REMAINING:
            break
        time.sleep(30 * (attempt + 1))
    hdr = {k.lower(): v for k, v in hdr.items()}
    credits = int(hdr.get("x-ratelimit-credits-used", 0) or 0)
    remaining = hdr.get("x-ratelimit-remaining")
    if remaining is not None:
        _state["remaining"] = int(float(remaining))
    _state["credits"] += credits
    _state["requests"] += 1
    _state["bytes"] += len(raw)
    _ledger({"t": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "src": "openalex", "url": url,
             "status": status, "bytes": len(raw), "wire": _state["last_wire"], "credits": credits,
             "remaining": _state["remaining"], "keyed": bool(key), "label": label})
    if status == 429:
        raise BudgetStop(f"429 from OpenAlex; reset in {hdr.get('x-ratelimit-reset')} s")
    if status != 200:
        raise RuntimeError(f"OpenAlex {status} for {url}: {raw[:300]!r}")
    body = json.loads(raw)
    p = _path("openalex", url, cache)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps({"url": url, "label": label, "fetched": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                             "credits": credits, "keyed": bool(key), "body": body}))
    return body


def plain(source, url, label="", delay=0.0):
    """GET a keyless JSON URL (Ngram, Crossref), cached by URL."""
    hit = cached(source, url)
    if hit is not None:
        return hit["body"]
    if delay:
        time.sleep(delay)
    status, hdr, raw = _fetch(url)
    _state["bytes"] += len(raw)
    _ledger({"t": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "src": source, "url": url,
             "status": status, "bytes": len(raw), "label": label})
    if status != 200:
        raise RuntimeError(f"{source} {status} for {url}: {raw[:300]!r}")
    body = json.loads(raw)
    p = _path(source, url)
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps({"url": url, "label": label, "fetched": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "body": body}))
    return body
