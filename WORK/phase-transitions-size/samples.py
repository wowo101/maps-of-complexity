"""Phase Transitions' judged samples, query v3: each work's era, verdict, subfield and title, from the samples,
their judgement files and the cached OpenAlex responses (the predecessor repository's cache, read only).

    python3 -I WORK/phase-transitions-size/samples.py [--dump]

Prints the subfield mix and the verdicts per sample and era; --dump lists every work."""
import collections, hashlib, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
B = ROOT / "WORK/importance/biblio"
CACHE = pathlib.Path.home() / "Repositories/complexity-paradigms/WORK/importance/biblio/cache"
q = json.loads((B / "queries.json").read_text())["22"]["query"]


def verdicts(path):
    out = {}
    for line in path.read_text().splitlines():
        if line.startswith("#") or not line.strip():
            continue
        era, i, v, note = line.split(" ", 3)
        out[(era, int(i))] = (v, note)
    return out


def raw_subfields():
    """Every cached work's subfield, from the responses of the ledger's sample requests for programme 22."""
    sub = {}
    for line in (CACHE / "ledger.jsonl").read_text().splitlines():
        d = json.loads(line)
        if "22" not in d.get("label", "").split():
            continue
        h = hashlib.sha1(d["url"].encode()).hexdigest()
        p = CACHE / "openalex" / h[:2] / f"{h}.json"
        if not p.exists():
            continue
        body = json.loads(p.read_text()).get("body", {})
        for w in body.get("results", []) if isinstance(body, dict) else []:
            t = w.get("primary_topic") or {}
            if isinstance(t, dict) and t.get("subfield"):
                sub[w["id"].rsplit("/", 1)[-1]] = t["subfield"]["display_name"]
    return sub


def load_samples():
    sub = raw_subfields()
    prec = json.loads((B / "samples/22.json").read_text())[q]
    top = json.loads((B / "top/samples/22.json").read_text())[q]
    pv = verdicts(B / "judgements/22.v3.txt")
    tv = verdicts(B / "top/judgements/22.v3.txt")
    rows = []
    for kind, s, v in (("precision", prec, pv), ("top", top, tv)):
        for era, e in s.items():
            for i, w in enumerate(e["works"]):
                verdict, note = v.get((era, i), ("?", ""))
                rows.append({"sample": kind, "era": era, "i": i, "id": w["id"], "year": w["year"], "title": w["title"],
                             "topic": w.get("topic"), "subfield": w.get("subfield") or sub.get(w["id"]) or "?",
                             "field": w.get("field"), "verdict": verdict, "note": note})
    return rows


if __name__ == "__main__":
    rows = load_samples()
    if "--dump" in sys.argv:
        for r in rows:
            print(f"{r['sample'][:4]} {r['era']:9} {r['i']:2} {r['verdict']} {r['year']} [{r['subfield']}] {r['title'][:90]} | {r['note'][:80]}")
        sys.exit()
    for kind in ("precision", "top"):
        rs = [r for r in rows if r["sample"] == kind]
        print(f"\n{kind}: {len(rs)} works")
        c = collections.Counter(r["subfield"] for r in rs)
        for k, n in c.most_common():
            vs = collections.Counter(r["verdict"] for r in rs if r["subfield"] == k)
            print(f"  {n:3} {k:45} {dict(vs)}")
        for era in dict.fromkeys(r["era"] for r in rs):
            print("  ", era, dict(collections.Counter(r["verdict"] for r in rs if r["era"] == era)))
