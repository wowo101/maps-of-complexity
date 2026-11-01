"""languages.json: the language audit of every programme (Wolfgang, 2026-10-22; ../languages/README.md).

Per programme, readings of how much of its literature is in each language other than English:
  matches     the works its final query matches, 1925-2024, by OpenAlex's language label (group_by language, 10 credits);
  citers      the works citing its canon, 1925-2024, by language (group_by language on cites:, 1 credit);
  judged      its judged top-decile works from 1980 (noise.json, early.json's top-decile works) by the language they are
              read in (top_bar.json: OpenAlex's label where the title agrees, lang_title.py);
  with_probe  for the schools named as likely and those the readings come near (PROBES): the language's established
              terms for the programme, from a cited article, matched outside the present query (10 credits), counted in
              that language and scaled by the precision of a reading of 20 of their titles (languages/probes.txt; 10
              credits), added to the language's matches.
A language is a school of real size for a programme where it holds at least SCHOOL (a tenth) in one reading, on at
least MIN_WORKS works (MIN_JUDGED judged works) (../languages/README.md, "The threshold").

Usage, from WORK/importance/biblio: python3 -I scripts/languages.py [--fetch]   (without --fetch, the cache only)
"""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import data, load, net, query_filter, query_key, save

SCHOOL = 0.10     # the share of a programme's literature in one reading a language must hold to be a school of real size
MIN_WORKS = 200   # and the works it must hold in that reading (matches, citers, matches with the probe)
MIN_JUDGED = 10   # or, in the judged top-decile works from 1980, the works
SEED = 20261022
FETCH = "--fetch" in sys.argv
PROBE_SAMPLE = 20  # a probe's works in its language, sampled for a reading of their titles
# Social Systems Theory's German terms (de.wikipedia, Systemtheorie (Luhmann): soziale Systeme, Funktionssysteme,
# funktionale (Aus)differenzierung, systemtheoretisch; Beobachtung zweiter Ordnung and Weltgesellschaft from its
# Luhmann sources), the generic Systemtheorie and Weltgesellschaft gated to the theory's sense
SST_DE = ('"soziale Systeme" OR "sozialer Systeme" OR "sozialen Systemen" OR "sozialen Systeme" OR Funktionssystem OR '
          'Funktionssysteme OR Funktionssystems OR Funktionssystemen OR "funktionale Differenzierung" OR '
          '"funktionaler Differenzierung" OR "funktional differenzierte" OR "funktional differenzierten" OR '
          '"funktional differenzierter" OR "Beobachtung zweiter Ordnung" OR "Beobachter zweiter Ordnung" OR '
          'systemtheoretisch OR systemtheoretische OR systemtheoretischen OR systemtheoretischer OR systemtheoretisches OR '
          '(Systemtheorie AND (Gesellschaft OR Kommunikation OR Soziologie OR soziologische OR Organisation OR Recht OR '
          'Politik OR Autopoiesis)) OR (Weltgesellschaft AND (Funktionssysteme OR Differenzierung OR Kommunikation OR '
          'Systemtheorie OR systemtheoretisch))')
# The schools named as likely (Wolfgang, 2026-10-22) and those the audit comes near: each language's own established
# terms for the programme, from the cited article, probed outside the present query: (terms) NOT (query), by language.
PROBES = {
    ("1", "ru"): ('кибернетика OR кибернетики OR кибернетике OR кибернетику OR кибернетикой OR кибернетический OR '
                  'кибернетическая OR кибернетические OR кибернетических', "https://ru.wikipedia.org/wiki/Кибернетика"),
    ("13", "de"): ('"radikaler Konstruktivismus" OR "radikale Konstruktivismus" OR "radikalen Konstruktivismus" OR '
                   '"Kybernetik zweiter Ordnung"', "https://de.wikipedia.org/wiki/Radikaler_Konstruktivismus; "
                   "https://de.wikipedia.org/wiki/Kybernetik_zweiter_Ordnung"),
    ("14", "de"): (SST_DE, "https://de.wikipedia.org/wiki/Systemtheorie_(Luhmann)"),
    ("14", "es"): ('"teoría de sistemas sociales" OR "teoría de los sistemas sociales" OR "sistemas sociales autopoiéticos" OR '
                   '"teoria de sistemas sociales" OR "teoria de los sistemas sociales"', "https://es.wikipedia.org/wiki/Niklas_Luhmann"),
    ("14", "pt"): ('"teoria dos sistemas sociais" OR "teoria de sistemas sociais" OR "teoria geral dos sistemas sociais" OR '
                   '"sistemas sociais autopoiéticos"', "https://pt.wikipedia.org/wiki/Niklas_Luhmann"),
    ("29", "es"): ('autopoiético OR autopoiética OR autopoiéticos OR autopoiéticas OR autopoietico OR autopoietica OR enacción OR '
                   'enactivismo OR "biología del conocer" OR "biología del conocimiento" OR "biología del amor"',
                   "https://es.wikipedia.org/wiki/Autopoiesis; https://es.wikipedia.org/wiki/Enacción"),
    ("29", "pt"): ('autopoiese OR autopoiético OR autopoiética OR autopoiéticos OR autopoiéticas OR enação OR enativismo OR '
                   '"biologia do conhecer" OR "biologia do conhecimento" OR "biologia do amor"', "https://pt.wikipedia.org/wiki/Autopoiese"),
    ("45", "fr"): ('"acteur-réseau" OR "acteur réseau" OR "sociologie de la traduction"',
                   "https://fr.wikipedia.org/wiki/Théorie_de_l'acteur-réseau"),
    ("47", "fr"): ('agencement AND (Deleuze OR Guattari)', "https://fr.wikipedia.org/wiki/Agencement_(philosophie)"),
}


def probe_verdicts():
    """{(programme, language): {sample index: y|n|u}} from languages/probes.txt ('<id> <lang> <index> <y|n|u> <reason>'):
    a reading of the probe sample's titles (abstracts where a title cannot decide), in the precision samples' sense."""
    p = net.ROOT.parent / "languages" / "probes.txt"
    out = {}
    if p.exists():
        for l in p.read_text().splitlines():
            if l.strip() and not l.startswith("#"):
                pid, lang, i, v = l.split(" ", 4)[:4]
                assert v in "ynu", l
                out.setdefault((pid, lang), {})[int(i)] = v
    return out


def get(params, label):
    url = net.build_url(net.OA + "/works", params)
    hit = net.cached("openalex", url)
    if hit is not None:
        return hit["body"]
    if not FETCH:
        raise LookupError(f"not cached: {label}; run with --fetch")
    return net.openalex("/works", params, label=label)


def by_language(body):
    return {(g["key"].rsplit("/", 1)[-1] if g["key"] else "none"): g["count"] for g in body["group_by"]}


def shares(d):
    tot = sum(d.values())
    return tot, {k: round(v / tot, 4) for k, v in sorted(d.items(), key=lambda kv: -kv[1])} if tot else {}


def main():
    queries, canon = load("queries.json"), load("canon.json")
    tb = load("top_bar.json")["works"]
    noise, early = load("noise.json")["programmes"], load("early.json")["programmes"]
    progs = {str(p["id"]): p for p in data("paradigms.json") if p.get("kind", "programme") == "programme"}
    out = {}
    for pid, p in sorted(progs.items(), key=lambda kv: int(kv[0])):
        e = queries[pid]
        m = by_language(get({"filter": query_filter(e) + ",publication_year:<2025", "group_by": "language"}, f"lang audit matches {pid}"))
        ids = canon.get(pid, {}).get("cites_ids") or []
        c = by_language(get({"filter": "cites:" + "|".join(ids) + ",publication_year:<2025", "group_by": "language"},
                            f"lang audit citers {pid}")) if ids else {}
        judged = {}
        seen = set()
        for era, ws in noise[pid]["works"].items():
            for w in ws:
                if w["year"] >= 1980 and not w.get("excluded") and w["id"] not in seen:
                    seen.add(w["id"])
                    lang = tb.get(w["id"], {}).get("lang", "en")
                    j = judged.setdefault(lang, {"judged": 0, "core": 0})
                    j["judged"] += 1
                    j["core"] += w["verdict"] == "core"
        for d, ws in early.get(pid, {}).get("works", {}).items():
            for w in ws:
                if w.get("top10") and w["year"] >= 1980 and not w.get("excluded") and w["id"] not in seen:
                    seen.add(w["id"])
                    lang = tb.get(w["id"], {}).get("lang", "en")
                    j = judged.setdefault(lang, {"judged": 0, "core": 0})
                    j["judged"] += 1
                    j["core"] += w["verdict"] == "core"
        nm, ms = shares(m)
        nc, cs = shares(c)
        nj = sum(v["judged"] for v in judged.values())
        probes = {}
        for (ppid, L), (terms, source) in PROBES.items():
            if ppid != pid:
                continue
            f = f"title_and_abstract.search:({terms}) NOT ({e['query']})" + ("," + e["filter"] if e.get("filter") else "")
            assert "," not in terms
            got = by_language(get({"filter": f + ",publication_year:<2025", "group_by": "language"}, f"lang probe {pid} {L}"))
            sample = get({"filter": f + f",publication_year:<2025,language:{L}", "sample": PROBE_SAMPLE, "seed": SEED,
                          "per_page": PROBE_SAMPLE, "select": "id,title,publication_year"}, f"lang probe sample {pid} {L}")
            read = probe_verdicts().get((pid, L), {})
            ys = sum(v == "y" for v in read.values()); ns = sum(v == "n" for v in read.values())
            prec = ys / (ys + ns) if ys + ns else None
            q = got.get(L, 0)
            est = q * (prec if prec is not None else 1.0)
            probes[L] = {"terms": terms, "source": source, "matches_outside_query": sum(got.values()), "in_language": q,
                         "title_precision": None if prec is None else round(prec, 3), "read": ys + ns, "estimated": est,
                         "sample": [{"id": w["id"].rsplit("/", 1)[-1], "year": w.get("publication_year"), "title": w.get("title")}
                                    for w in sample["results"]]}
        # a language's share of the programme's literature with every probed language's estimated works added
        extra = sum(pr["estimated"] for pr in probes.values())
        for L, pr in probes.items():
            pr["share_with_probe"] = round((m.get(L, 0) + pr["estimated"]) / (nm + extra), 4) if nm + extra else None
            pr["estimated"] = round(pr["estimated"])
        readings = {}
        for l in (set(m) | set(c) | set(judged) | set(probes)) - {"en", "none"}:
            pr = probes.get(l)
            r = {"matches": ms.get(l, 0) if m.get(l, 0) >= MIN_WORKS else None,
                 "citers": cs.get(l, 0) if c.get(l, 0) >= MIN_WORKS else None,
                 "judged": judged[l]["judged"] / nj if nj and judged.get(l, {}).get("judged", 0) >= MIN_JUDGED else None,
                 "with_probe": pr["share_with_probe"] if pr and m.get(l, 0) + pr["in_language"] * (pr["title_precision"] or 1) >= MIN_WORKS else None}
            if any(v is not None for v in r.values()):
                readings[l] = {k: None if v is None else round(v, 4) for k, v in r.items()}
        schools = sorted(l for l, r in readings.items() if max(v or 0 for v in r.values()) >= SCHOOL)
        out[pid] = {"name": p["name"], "query": query_key(e),
                    "matches": {"total": nm, "not_english": round(1 - ms.get("en", 0), 4), "by_language": {k: m[k] for k in ms}},
                    "citers": {"total": nc, "not_english": round(1 - cs.get("en", 0), 4) if nc else None,
                               "by_language": {k: c[k] for k in cs}},
                    "judged_from_1980": {"total": nj, "not_english": round(sum(v["judged"] for l, v in judged.items() if l != "en") / nj, 4) if nj else None,
                                         "by_language": dict(sorted(judged.items(), key=lambda kv: -kv[1]["judged"]))},
                    "probes": probes, "readings": readings, "schools": schools}
    save("languages.json", {"method": __doc__.split("\n\n")[1].replace("\n", " "), "school": SCHOOL, "min_works": MIN_WORKS,
                            "programmes": out})
    for pid, x in out.items():
        top = [f"{k} {v / x['matches']['total']:.1%}" for k, v in list(x["matches"]["by_language"].items())[:4] if k != "en"]
        print(pid.rjust(2), x["name"][:36].ljust(36), x["matches"]["total"], f"non-en {x['matches']['not_english']:.1%}", top,
              "| citers", f"{x['citers']['not_english']:.1%}" if x["citers"]["not_english"] is not None else "-",
              "| judged", x["judged_from_1980"]["total"], x["judged_from_1980"]["not_english"], "| schools", x["schools"])
        for L, pr in x["probes"].items():
            print("     probe", L, pr["matches_outside_query"], "outside the query,", pr["in_language"], "in", L,
                  "title precision", pr["title_precision"], "share with probe", pr["share_with_probe"])
        near = {l: r for l, r in x["readings"].items() if max(v or 0 for v in r.values()) >= 0.05}
        if near:
            print("     readings at 5 % or more:", near)
    print(net.state())


if __name__ == "__main__":
    main()
