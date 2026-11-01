"""Citation reach of five unconnected pairs over the target programme's own dated life, for
cycles-and-reversals.md. Anonymous OpenAlex count requests (no key, no contact address), about
20 in all. Run from the repository root: python3 -I WORK/importance/strength/scripts/lifetime_reach.py
Prints one JSON line per measurement: pair, window, citing works, target works, reach, its 90 %
Wilson lower bound and that bound on the renormalised 1-10 scale."""
import json, math, pathlib, time, urllib.error, urllib.parse, urllib.request
ROOT = pathlib.Path(__file__).resolve().parents[4]
B = ROOT / "WORK/importance/biblio"
canon = json.loads((B / "canon.json").read_text())
queries = json.loads((B / "queries.json").read_text())
dist = json.loads((ROOT / "WORK/importance/strength/background.json").read_text())["distribution"]["chosen"]
R0, R1, R2, Z = dist["median"], dist["p90"], 0.39731589634615544, 1.2816  # R2: renormalised.json anchors.max


def scale(r):
    if r <= R0 / 10:
        return 1.0
    if r < R0:
        return round(1 + math.log(r / (R0 / 10)) / math.log(10), 1)
    if r < R1:
        return round(2 + 3 * math.log(r / R0) / math.log(R1 / R0), 1)
    return round(min(10, 5 + 5 * math.log(r / R1) / math.log(R2 / R1)), 1)


def wilson_low(f, n):
    p = f / n
    d = 1 + Z * Z / n
    return max(0.0, (p + Z * Z / (2 * n) - Z * math.sqrt(p * (1 - p) / n + Z * Z / (4 * n * n))) / d)


def count(flt):
    url = "https://api.openalex.org/works?" + urllib.parse.urlencode({"filter": flt, "per_page": "1", "select": "id"})
    req = urllib.request.Request(url, headers={"User-Agent": "python-urllib"})
    for wait in (2, 10, 30):
        time.sleep(wait)
        try:
            return json.load(urllib.request.urlopen(req, timeout=60))["meta"]["count"]
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
    raise SystemExit("OpenAlex keeps refusing (429)")


def measure(a, b, y0, y1, drop=(), note=""):
    ca = [i for i in canon[a]["cites_ids"] if i not in set(canon[b]["cites_ids"]) and i not in drop]
    q = queries[b]
    base = f"title_and_abstract.search:{q['query']}" + ("," + q["filter"] if q.get("filter") else "") + f",publication_year:{y0}-{y1}"
    n, k = count(base), count(base + ",cites:" + "|".join(ca))
    low = wilson_low(k, n)
    print(json.dumps({"a": a, "b": b, "window": [y0, y1], "drop": list(drop), "note": note, "citing": k, "n": n,
                      "reach": round(k / n, 4), "low": round(low, 4), "measured": scale(low)}))


HM, ELF = "W1506660233", "W1575989700"  # Holland & Miller 1991; Arthur 1994 El Farol: in both the economics and ABM canons
import sys
if "--all" in sys.argv:
    measure("33", "9", 1986, 2010, note="CAS's life")
    measure("33", "9", 1986, 2010, (HM, ELF), "without the two works the economics canon shares with ABM")
measure("11", "7", 1990, 2010, note="Complexity Science's life from ABM's start")
measure("11", "7", 1990, 2010, (HM, ELF), "without the two shared works")
measure("52", "9", 1986, 2010, note="CAS's life")
measure("52", "9", 1986, 2010, ("W2226396244", "W2755650610"), "without Hardin 1968")
measure("46", "41", 2000, 2024, note="from More-than-Human Anthropology's start")
measure("7", "53", 1987, 2010, note="DSA's life")
