"""Recall: share of a programme's indexed canon works (primary IDs) that its own query matches.

  python3 -I scripts/recall.py --local   approximate, free: evaluates the query on each work's title and abstract
                                         (OpenAlex singletons) with a crude stemmer
  python3 -I scripts/recall.py           authoritative: one OpenAlex request per programme (10 credits),
                                         filter openalex:<ids> plus the query; needs credits
Writes the result into canon.json under each programme's "recall".
"""
import pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, net, query_filter, query_key

STOP = {"a", "an", "and", "the", "of", "in", "on", "to", "for", "by", "with", "as", "at", "from", "or", "is", "be"}


def stem(w):
    w = w.lower()
    for suf in ("izations", "ization", "isations", "isation", "ational", "ations", "ation", "ities", "ity", "ings", "ing",
                "ically", "ical", "ally", "ies", "ers", "er", "ed", "es", "al", "ic", "s", "y", "e"):
        if w.endswith(suf) and len(w) - len(suf) >= 4:
            return w[: -len(suf)]
    return w


def toks(text):
    return re.findall(r"\w+", text.lower())


def parse(q):
    tokens = re.findall(r'"[^"]+"|\(|\)|AND|OR|NOT|[^\s()"]+', q)
    pos = 0

    def expr():
        nonlocal pos
        node = term()
        while pos < len(tokens) and tokens[pos] in ("OR", "AND", "NOT"):
            op = tokens[pos]; pos += 1
            node = (op, node, term())
        return node

    def term():
        nonlocal pos
        t = tokens[pos]; pos += 1
        if t == "(":
            n = expr(); pos += 1
            return n
        if t.startswith('"'):
            return ("PHRASE", [stem(x) for x in toks(t[1:-1]) if x not in STOP])
        return ("WORD", t.lower())
    return expr()


def match(node, words, stems):
    k = node[0]
    if k == "WORD":
        return node[1] in words
    if k == "PHRASE":
        p = node[1]; n = len(p)
        return any(stems[i:i + n] == p for i in range(len(stems) - n + 1))
    a, b = match(node[1], words, stems), match(node[2], words, stems)
    return a or b if k == "OR" else (a and b if k == "AND" else a and not b)


def text_of(wid):
    w = net.openalex("/works/" + wid, {"select": "id,display_name,abstract_inverted_index"}, label="recall text")
    inv = w.get("abstract_inverted_index") or {}
    return (w.get("display_name") or "") + " " + " ".join(t for p, t in sorted((p, t) for t, ps in inv.items() for p in ps))


queries = load("queries.json")
canon = load("canon.json")
local = "--local" in sys.argv
for pid, c in canon.items():
    ids = sorted({w["openalex"]["id"] for w in c["works"] if w["openalex"]})
    if not ids:
        continue
    e = queries[pid]
    if not local and e.get("status") != "final":
        continue  # the paid check runs on final queries only
    if local:
        tree = parse(e["query"])
        hits = []
        for wid in ids:
            t = toks(text_of(wid))
            if match(tree, set(t), [stem(x) for x in t if x not in STOP]):
                hits.append(wid)
        c["recall_local"] = {"query": query_key(e), "indexed": len(ids), "matched": len(hits), "recall": round(len(hits) / len(ids), 3),
                             "missed": [w["title"] for w in c["works"] if w["openalex"] and w["openalex"]["id"] not in hits],
                             "method": "local approximation, not OpenAlex's matcher"}
        print(pid, e["name"][:30].ljust(30), c["recall_local"]["recall"], f"{len(hits)}/{len(ids)}")
    else:
        try:
            b = net.openalex("/works", {"filter": query_filter(e) + ",openalex:" + "|".join(ids), "per_page": 100, "select": "id"}, label=f"recall {pid}")
        except net.BudgetStop as ex:
            print("STOP:", ex); break
        hits = {r["id"].rsplit("/", 1)[-1] for r in b["results"]}
        c["recall"] = {"query": query_key(e), "indexed": len(ids), "matched": len(hits), "recall": round(len(hits) / len(ids), 3),
                       "missed": [w["title"] for w in c["works"] if w["openalex"] and w["openalex"]["id"] not in hits]}
        print(pid, e["name"][:30].ljust(30), c["recall"]["recall"], f"{len(hits)}/{len(ids)}")
save("canon.json", canon)
