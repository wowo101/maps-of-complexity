"""top_bar.json: the pipeline's own top-decile flag for the judged top-decile works (Wolfgang, 2026-10-22, option a).

A work is top-decile when its citations reach the 90th percentile of its publication year and OpenAlex subfield, taken
over the articles of that year and subfield that carry a reference list in OpenAlex (`referenced_works_count:>0`). Where
a subfield-year has too few such articles for a stable percentile (THIN), the bar is its field's over articles with
references, scaled by the subfield's own ratio to its field in the calibration years (step 1); where the field is thin
too, the subfield's bar over all articles times its ratio of the with-references bar to the all-articles bar in the
calibration years (step 2). The method, the thresholds and the validation are in ../top-decile/README.md.

A book chapter or conference paper takes the bar of the works of its own type with references in its subfield and year;
where they are fewer than TYPE_MIN, or the work is read in another language, its articles' bar times the type's median
ratio to it (Wolfgang, 2026-10-22; the
check behind it is ../bar-check/README.md). A work read in a language other than English (lang_title.py) takes the bar
of the articles with references in its own language, subfield and year; where they are thin, its language's field bar times the subfield's ratio to its field;
where that is thin too, its all-language bar times the language's measured ratio to it (Wolfgang, 2026-10-22; the
method and its validation are in ../languages/README.md).

Usage, from WORK/importance/biblio:
  python3 -I scripts/top_bar.py works     fetch citations, type and primary topic of every judged top-decile work
                                          (noise.json, and early.json's top-decile works), 100 ids a request (1 credit)
  python3 -I scripts/top_bar.py bars      fetch the subfields' citation distributions (group_by subfield, two pages,
                                          1 credit each): totals and counts at or above each threshold, per measured year
                                          and reference class, coarse grid first, then the finer grid inside the brackets
                                          the bars of the relevant subfields and fields fall in
  python3 -I scripts/top_bar.py typebars  fetch the full citation distribution of each judged chapter's and conference paper's
                                          type, subfield and year (group_by cited_by_count, 1 credit a page)
  python3 -I scripts/top_bar.py langbars  fetch the judged works' languages (1 credit a hundred) and the full citation
                                          distributions the language bar reads (group_by cited_by_count, 1 credit a page)
  python3 -I scripts/top_bar.py           compile top_bar.json (bars, sources, validation, each work's pass weight)
                                          from the cache (the judged works' records are fetched where not cached, as
                                          `works` does) and apply it to noise.json and early.json
  python3 -I scripts/top_bar.py --apply   apply an existing top_bar.json only
Every request is cached (net.py), so a rerun costs nothing. Run the apply after noise.py, early.py and case_tags.py,
which rewrite noise.json and early.json without these fields. It adds, touching no other field:
  noise.json  each work's `bar_pass` (0-1, null where OpenAlex no longer has the work); per era `top_pass`, the mean
              pass weight of its sampled works (excluded works out, unclear and canon works in: P's top-decile term is
              scaled by it), and `t_core_bar`, the case-weighted core share with each work weighted by its pass, over
              core + application + off-topic, canon works out (T's factor; canon_top.py); per programme `t_core_bar`
              and `top_pass` by era.
  early.json  each top-decile work's `bar_pass`; per decade's `top10`: `top_pass` and `core_share_bar` (canon works
              out of the latter).
"""
import json, math, pathlib, statistics, sys
from collections import Counter
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from common import load, save, net, ROOT

SELECT = "id,publication_year,type,cited_by_count,referenced_works_count,primary_topic"
# the reference classes: articles that carry a reference list (the bar), and all articles (step 2's scale)
CLASSES = {"ref": "type:article,referenced_works_count:>0", "all": "type:article"}
# the years whose distributions are measured; a work's bar is interpolated in log between the two around its year
# (before 1950 the 1950 distribution stands in: 27 judged works, and both classes are thin there)
YEARS = {"ref": [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010, 2015, 2018, 2020, 2022,
                 2023, 2024],
         "all": [1950, 1955, 1960, 1965, 1970, 1975, 1980, 1985, 1990, 1995, 2000, 2005, 2010]}
CAL = [1990, 1995, 2000, 2005]  # the calibration years of the ratios steps 1 and 2 scale by
HOLDOUT = [1990, 1995, 2000]    # the years the validation estimates as if thin, from VAL_CAL's ratios
VAL_CAL = [2005, 2010]
COARSE = [2, 8, 32, 128, 512]  # the thresholds every year and class is measured at first
# the thresholds a bar is bracketed by in the end: every integer to 10, then steps of about a quarter
FINE = list(range(1, 11)) + [12, 14, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128, 160, 192, 256, 320, 384, 512, 640, 768, 1024,
                             1536, 2048, 3072, 4096]
REFINE_MIN = 50   # a distribution of fewer articles is not refined (five works above its bar)
CREDIT_CAP = 1500  # the credits one run may spend (the brief allows 2 000 in all)
Q = 0.1           # the share of the reference class at or above the bar
OFFLINE = False   # the compile reads the cache only


def subfield_map():
    """OpenAlex's 252 subfields: id -> (name, field id, field name)."""
    out, cur = {}, "*"
    while cur:
        b = net.openalex("/subfields", {"per_page": 200, "select": "id,display_name,field", "cursor": cur},
                         label=f"top bar subfields {len(out) // 200 + 1}")
        for s in b["results"]:
            out[s["id"].rsplit("/", 1)[-1]] = (s["display_name"], s["field"]["id"].rsplit("/", 1)[-1], s["field"]["display_name"])
        cur = b["meta"].get("next_cursor") if b["results"] else None
    return out


def counts(cls, year, t=None):
    """{subfield id: articles} of the class and year, those cited t times or more where t is given (two cursor pages)."""
    filt = f"publication_year:{year},{CLASSES[cls]}" + (f",cited_by_count:>{t - 1}" if t else "")
    out, cur, page = {}, "*", 0
    while cur:
        page += 1
        params = {"filter": filt, "group_by": "primary_topic.subfield.id", "per_page": 200, "cursor": cur}
        if OFFLINE and net.cached("openalex", net.build_url(net.OA + "/works", params)) is None:
            raise LookupError(f"not cached: {cls} {year} >={t or 0}; run top_bar.py bars")
        b = net.openalex("/works", params, label=f"top bar {cls} {year} >={t or 0} p{page}")
        for g in b["group_by"]:
            out[g["key"].rsplit("/", 1)[-1]] = g["count"]
        cur = b["meta"].get("next_cursor") if len(b["group_by"]) == 200 else None
    return out


def interpolate(pts, q=Q):
    """The continuous bar where the share at or above it is q, from (threshold, share) points with (0, 1) among them:
    citations taken as spread evenly over [c, c + 1), so between consecutive integers linear, over wider gaps
    log-linear in both. None where no measured point lies at or below q."""
    pts = sorted(pts)
    for (a, sa), (b, sb) in zip(pts, pts[1:]):
        if sa >= q >= sb:
            if sa == sb:
                return float(a)
            if b - a == 1 or a == 0 or sb == 0:
                return b - (b - a) * (q - sb) / (sa - sb)
            return a * (b / a) ** ((math.log(sa) - math.log(q)) / (math.log(sa) - math.log(sb)))
    return None


def curve(dist, key):
    """(n, [(threshold, share)]) of one subfield (or a field's summed subfields) in one measured distribution."""
    n = dist["n"].get(key, 0)
    if not n:
        return 0, []
    return n, [(0, 1.0)] + [(t, dist["ge"][t].get(key, 0) / n) for t in sorted(dist["ge"])]


def field_dist(dist, smap):
    """A distribution summed from subfields to fields."""
    out = {"n": {}, "ge": {t: {} for t in dist["ge"]}}
    for s, n in dist["n"].items():
        f = smap[s][1]
        out["n"][f] = out["n"].get(f, 0) + n
        for t in dist["ge"]:
            out["ge"][t][f] = out["ge"][t].get(f, 0) + dist["ge"][t].get(s, 0)
    return out


def neighbours(years, y):
    """The measured years a work of year y is interpolated between (one where y is measured or outside the span)."""
    if y <= years[0]:
        return [years[0]]
    if y >= years[-1]:
        return [years[-1]]
    lo = max(z for z in years if z <= y)
    hi = min(z for z in years if z >= y)
    return [lo] if lo == hi else [lo, hi]


def relevant(works, cls, smap):
    """Per measured year of the class, the subfields and the fields whose bars are refined: the subfields of the works
    whose bar reads the year; in the calibration years every subfield of a work to 2005, and in the validation's
    calibration years every subfield of a work the holdout reads; the fields (class ref) to 2005 only, where steps 1
    and 2 and the validation read them."""
    years = YEARS[cls]
    out = {y: (set(), set()) for y in years}
    def add(y, w):
        out[y][0].add(w["subfield"])
        if cls == "ref" and y <= 2005:
            out[y][1].add(smap[w["subfield"]][1])
    for w in works.values():
        for z in neighbours(years, w["year"]):
            add(z, w)
        for z in years:
            if z in CAL and w["year"] <= 2005 or z in VAL_CAL and HOLDOUT[0] - 5 < w["year"] < HOLDOUT[-1] + 5:
                add(z, w)
    return out


def measure(cls, year, subs, fields, smap, spent):
    """The class's distribution in one year, refined until every relevant bar of REFINE_MIN articles or more lies
    between two neighbouring thresholds of FINE."""
    dist = {"n": counts(cls, year), "ge": {}}
    todo = list(COARSE)
    while todo:
        for t in todo:
            if net.state()["credits"] - spent >= CREDIT_CAP:
                raise net.BudgetStop(f"this run's cap of {CREDIT_CAP} credits")
            dist["ge"][t] = counts(cls, year, t)
        fd = field_dist(dist, smap)
        todo = set()
        for d, keys in ((dist, subs), (fd, fields)):
            for k in keys:
                n, pts = curve(d, k)
                if n < REFINE_MIN:
                    continue
                b = interpolate(pts)
                if b is None:  # beyond the largest threshold measured
                    big = max(dist["ge"])
                    todo.add(next((t for t in FINE if t > big), None)); continue
                lo = max([t for t in FINE if t <= b] or [0]); hi = next((t for t in FINE if t > b), None)
                todo.update(t for t in (lo, hi) if t and t not in dist["ge"])
        todo = sorted(t for t in todo if t)
    return dist


def judged_ids():
    """Every judged top-decile work: noise.json's samples and early.json's top-decile works."""
    ids = set()
    for p in load("noise.json")["programmes"].values():
        for ws in p["works"].values():
            ids.update(w["id"] for w in ws)
    for p in load("early.json")["programmes"].values():
        for ws in p["works"].values():
            ids.update(w["id"] for w in ws if w.get("top10"))
    return sorted(ids)


def fetch_works(ids):
    out = {}
    for i in range(0, len(ids), 100):
        chunk = ids[i:i + 100]
        body = net.openalex("/works", {"filter": "ids.openalex:" + "|".join(chunk), "select": SELECT, "per_page": 100},
                            label=f"top bar works {i // 100}")
        for w in body["results"]:
            t = w.get("primary_topic") or {}
            sid = lambda x: (x or {}).get("id", "").rsplit("/", 1)[-1] or None
            out[w["id"].rsplit("/", 1)[-1]] = {
                "year": w.get("publication_year"), "type": w.get("type"), "cites": w.get("cited_by_count") or 0,
                "refs": w.get("referenced_works_count") or 0, "subfield": sid(t.get("subfield")),
                "subfield_name": (t.get("subfield") or {}).get("display_name"), "field": sid(t.get("field")),
                "field_name": (t.get("field") or {}).get("display_name")}
    return out


THIN = 400  # articles with references below which a subfield-year's own bar is not used (README, "Thin")


# ---- the language bar (Wolfgang, 2026-10-22; ../languages/README.md) ------------------------------------------------
# A judged work read in a language other than English (lang_title.py) is top-decile when its citations reach the 90th
# percentile of the articles with a reference list in its own language, subfield and year. Where that class is thin,
# the language's field bar times the subfield's ratio to its field (step 1, as for every bar); where the language's
# field is thin too, the work's all-language bar times the language's measured ratio to it (step 2).
LANG_SELECT = "id,language,type,primary_location"  # the select of the first fetch of the languages, whose cache answers
LANG_CAL = [2010, 2020]  # measured besides the years a work reads, for the language's ratio to the all-language bar


# ---- the type bar (Wolfgang, 2026-10-22; ../bar-check/README.md) ----------------------------------------------------
# A judged book chapter or conference paper read in English is top-decile when its citations reach the 90th percentile of
# the works of its type with a reference list in its subfield and year, measured in that year; where those are fewer than
# TYPE_MIN, or read in another language, its (language's) articles' bar times the type's median ratio to the articles'
# bar over the judged typed works whose class has THIN or more. The scaled bar misses the measured one by a median 41 %
# (classes of 400 or more), against a quantile error of 0.15-0.17 for classes of 100-399, so those read their own.
# Books and every other type keep the articles' bar (95 % of the books' own classes are thin).
TYPED = ("book-chapter", "conference-paper")
TYPE_MIN = 100


def type_dist(typ, sub, year):
    """{citations: works} of the works of one type with references in one subfield and year (the URL of
    ../bar-check/type_bars.py, whose cache answers)."""
    filt = f"publication_year:{year},type:{typ},referenced_works_count:>0,primary_topic.subfield.id:{sub}"
    out, cur, page = {}, "*", 0
    while cur:
        page += 1
        params = {"filter": filt, "group_by": "cited_by_count", "per_page": 200, "cursor": cur}
        if OFFLINE and net.cached("openalex", net.build_url(net.OA + "/works", params)) is None:
            raise LookupError(f"not cached: {typ} {sub} {year}; run top_bar.py typebars")
        b = net.openalex("/works", params, label=f"top bar typebar {typ} {sub} {year} p{page}")
        for g in b["group_by"]:
            out[int(g["key"])] = g["count"]
        cur = b["meta"].get("next_cursor") if len(b["group_by"]) == 200 else None
    return out


def type_needs(works):
    return sorted({(w["type"], w["subfield"], w["year"]) for w in works.values() if w["type"] in TYPED and w["subfield"] and w["year"]})


def fetch_langs(ids):
    """OpenAlex's language label of each work, 100 ids a request (1 credit)."""
    out = {}
    for i in range(0, len(ids), 100):
        body = net.openalex("/works", {"filter": "ids.openalex:" + "|".join(ids[i:i + 100]), "select": LANG_SELECT, "per_page": 100},
                            label=f"top bar lang {i // 100}")
        for w in body["results"]:
            out[w["id"].rsplit("/", 1)[-1]] = w.get("language")
    return out


def judged_titles():
    out = {}
    for p in load("noise.json")["programmes"].values():
        for ws in p["works"].values():
            for w in ws:
                out[w["id"]] = w["title"]
    for p in load("early.json")["programmes"].values():
        for ws in p["works"].values():
            for w in ws:
                if w.get("top10"):
                    out.setdefault(w["id"], w["title"])
    return out


def readings(ids):
    """{id: (language read, OpenAlex's label)} for every judged work; the abstract (a free lookup) only where the title
    cannot decide."""
    from lang_title import reading
    from common import abstract
    labels, titles = fetch_langs(ids), judged_titles()
    out = {}
    for i in ids:
        l = labels.get(i)
        # the abstract is read only for a work the title alone leaves in its label's language
        r = reading(titles.get(i), l)
        out[i] = (reading(titles.get(i), l, abstract(i)) if r != "en" else r, l)
    return out


def lang_dist(lang, level, key, year):
    """{citations: articles} of the articles with references in one language, subfield or field and year: the full
    distribution (group_by cited_by_count, 200 values a page, 1 credit a page)."""
    filt = f"publication_year:{year},{CLASSES['ref']},primary_topic.{level}.id:{key},language:{lang}"
    out, cur, page = {}, "*", 0
    while cur:
        page += 1
        params = {"filter": filt, "group_by": "cited_by_count", "per_page": 200, "cursor": cur}
        if OFFLINE and net.cached("openalex", net.build_url(net.OA + "/works", params)) is None:
            raise LookupError(f"not cached: {lang} {level} {key} {year}; run top_bar.py langbars")
        b = net.openalex("/works", params, label=f"top bar langbar {lang} {level} {key} {year} p{page}")
        for g in b["group_by"]:
            out[int(g["key"])] = g["count"]
        cur = b["meta"].get("next_cursor") if len(b["group_by"]) == 200 else None
    return out


def dist_bar(d):
    """(articles, bar, relative standard error) of a full distribution, citations read as spread over [c, c + 1)."""
    n = sum(d.values())
    if not n:
        return 0, None, None
    need, acc = Q * n, 0
    for c in sorted(d, reverse=True):
        if acc + d[c] >= need:
            b = c + 1 - (need - acc) / d[c]
            se = math.sqrt(Q * (1 - Q) / n) / (d[c] / n * b) if b > 0 else None
            return n, b, se
        acc += d[c]
    return n, 0.0, None


def lang_needs(works, read, smap):
    """The distributions the language bar reads: per work read in another language, its language's subfield and field
    in the measured years around its year, and the subfield in the calibration years LANG_CAL."""
    need = set()
    for i, w in works.items():
        L = read.get(i, ("en",))[0]
        if L == "en" or not w["subfield"]:
            continue
        for z in neighbours(YEARS["ref"], w["year"]):
            need.add((L, "subfield", w["subfield"], z))
            need.add((L, "field", smap[w["subfield"]][1], z))
        for z in LANG_CAL:
            need.add((L, "subfield", w["subfield"], z))
    return sorted(need)


def lang_table(works, read, smap):
    """Every distribution the language bar reads, as (articles, bar, relative error)."""
    return {k: dist_bar(lang_dist(*k)) for k in lang_needs(works, read, smap)}


def lang_ratios(LT, T, k1, k2, smap, leave=None):
    """Per (language, subfield), the median over the measured years where both have THIN articles of the language's bar
    over the all-language bar; a subfield without such a year takes its language's median in its field, then its
    language's, then every language's. leave drops one (language, subfield, year) for the validation."""
    pts = {}
    for (L, lev, key, z), x in LT.items():
        if lev != "subfield" or (L, key, z) == leave or x[0] < THIN or x[1] is None:
            continue
        r = T.get(key, {}).get(z, {}).get("ref")
        if ok(r):
            pts.setdefault((L, key), []).append(x[1] / r[1])
    med = {k: statistics.median(v) for k, v in pts.items()}
    allm = statistics.median(med.values()) if med else 1.0
    def ratio(L, s):
        if (L, s) in med:
            return med[(L, s)], "subfield"
        same = [v for (l2, s2), v in med.items() if l2 == L and smap[s2][1] == smap[s][1]]
        if same:
            return statistics.median(same), "field"
        lang = [v for (l2, _), v in med.items() if l2 == L]
        if lang:
            return statistics.median(lang), "language"
        return allm, "all"
    return ratio, med


def lang_estimate(LT, T, L, s, y, k1, k2, smap, ratio, steps=("own", "field", "scaled")):
    """The bar of a work read in language L, subfield s, measured year y: its language's own where it has THIN articles
    with references; else its language's field times the subfield's ratio to its field (step 1); else the all-language
    bar times the language's ratio to it (step 2). (bar, source)."""
    own = LT.get((L, "subfield", s, y))
    if "own" in steps and own and own[0] >= THIN and own[1] is not None:
        return own[1], "lang-subfield"
    fld = LT.get((L, "field", smap[s][1], y))
    if "field" in steps and fld and fld[0] >= THIN and fld[1] is not None:
        return fld[1] * k1[s], "lang-field"
    b, _ = estimate(T, s, y, k1, k2)
    return (None, None) if b is None else (b * ratio(L, s)[0], "lang-scaled")


def lang_work_bar(LT, T, w, L, k1, k2, smap, ratio):
    ys = neighbours(YEARS["ref"], w["year"])
    got = [(y, *lang_estimate(LT, T, L, w["subfield"], y, k1, k2, smap, ratio)) for y in ys]
    got = [g for g in got if g[1] is not None]
    if not got:
        return None, None
    if len(got) == 1:
        return got[0][1], got[0][2]
    (y0, b0, s0), (y1, b1, s1) = got
    f = (w["year"] - y0) / (y1 - y0)
    return math.exp((1 - f) * math.log(b0) + f * math.log(b1)), s0 if s0 == s1 else f"{s0}/{s1}"


def lang_validate(LT, T, works, read, k1, k2, smap):
    """Steps 1 and 2 of the language bar against the language bars measured with THIN articles or more, each estimated
    as if thin (step 2 with the ratio calibrated without that subfield-year), as work-weighted log errors; and the pass
    weights of the works that read them, measured against estimated."""
    rd = {}
    for i, w in works.items():
        L = read.get(i, ("en",))[0]
        if L != "en":
            for z in neighbours(YEARS["ref"], w["year"]):
                rd[(L, w["subfield"], z)] = rd.get((L, w["subfield"], z), 0) + 1
    rows = {"step1": [], "step2": [], "all_language": []}
    by_year = {}
    for (L, lev, s, z), x in LT.items():
        if lev != "subfield" or x[0] < THIN or x[1] is None:
            continue
        wgt = rd.get((L, s, z), 0) or 0.5  # a calibration year no work reads counts at half a work
        m = x[1]
        fld = LT.get((L, "field", smap[s][1], z))
        if fld and fld[0] >= THIN and fld[1]:
            rows["step1"].append((math.log(fld[1] * k1[s] / m), wgt))
        ratio, _ = lang_ratios(LT, T, k1, k2, smap, leave=(L, s, z))
        b, _ = estimate(T, s, z, k1, k2)
        if b:
            rows["step2"].append((math.log(b * ratio(L, s)[0] / m), wgt))
            rows["all_language"].append((math.log(b / m), wgt))
            by_year.setdefault(z, []).append(round(b / m, 2))
    out = {k: wstats(v) for k, v in rows.items()}
    out["measured_subfield_years"] = sorted(f"{L} {s} {z}" for (L, lev, s, z), x in LT.items() if lev == "subfield" and x[0] >= THIN)
    # the pass weights of the works whose own language bar is measured in both their years, against the steps
    ratio, _ = lang_ratios(LT, T, k1, k2, smap)
    res = {"measured": [], "step1": [], "step2": []}
    for i, w in works.items():
        L = read.get(i, ("en",))[0]
        if L == "en":
            continue
        ys = neighbours(YEARS["ref"], w["year"])
        if not all(LT.get((L, "subfield", w["subfield"], y), (0,))[0] >= THIN for y in ys):
            continue
        got = {}
        for name, steps in (("measured", ("own",)), ("step1", ("field", "scaled")), ("step2", ("scaled",))):
            bs = [lang_estimate(LT, T, L, w["subfield"], y, k1, k2, smap, ratio, steps)[0] for y in ys]
            if any(b is None for b in bs):
                break
            b = bs[0] if len(bs) == 1 else math.exp((1 - (w["year"] - ys[0]) / (ys[1] - ys[0])) * math.log(bs[0])
                                                     + (w["year"] - ys[0]) / (ys[1] - ys[0]) * math.log(bs[1]))
            got[name] = pass_weight(w["cites"], b)
        if len(got) == 3:
            for k in got:
                res[k].append(got[k])
    n = len(res["measured"])
    out["pass"] = {"works": n, **({k: round(sum(v) / n, 3) for k, v in res.items()} if n else {}),
                   **({f"{k}_mean_abs_change": round(sum(abs(a - b) for a, b in zip(res[k], res["measured"])) / n, 3)
                       for k in ("step1", "step2")} if n else {})}
    return out


def read_bar(dist, key):
    """(articles, bar, relative standard error of the bar) of one distribution; the error is the quantile's,
    sqrt(q (1 - q) / n) over the density at the bar times the bar, the density read off the bracketing thresholds."""
    n, pts = curve(dist, key)
    b = interpolate(pts) if n else None
    if b is None:
        return n, None, None
    (a, sa), (c, sc) = next(((x, y) for x, y in zip(pts, pts[1:]) if x[1] >= Q >= y[1]))
    f = (sa - sc) / (c - a) if c > a else 0
    se = math.sqrt(Q * (1 - Q) / n) / (f * b) if f > 0 and b > 0 else None
    return n, b, se


def load_all(works, smap):
    """Every measured distribution, from the cache only: {(class, year): (subfields, fields)}."""
    global OFFLINE
    OFFLINE = True
    D = {}
    for cls, years in YEARS.items():
        rel = relevant(works, cls, smap)
        for y in years:
            d = measure(cls, y, *rel[y], smap, net.state()["credits"])
            D[(cls, y)] = (d, field_dist(d, smap))
    return D


def table(D, smap, subs):
    """Per subfield and measured year: its bar over articles with references (ref), its field's (field), its bar over
    all articles (all), each with its articles and relative error."""
    out = {}
    for s in subs:
        f = smap[s][1]
        for y in sorted(set(YEARS["ref"]) | set(YEARS["all"])):
            r = {}
            if ("ref", y) in D:
                d, fd = D[("ref", y)]
                r["ref"] = read_bar(d, s)
                r["field"] = read_bar(fd, f)
            if ("all", y) in D:
                r["all"] = read_bar(D[("all", y)][0], s)
            out.setdefault(s, {})[y] = r
    return out


def ok(x, thin=None):
    """A measured bar with enough articles."""
    return x is not None and x[1] is not None and x[0] >= (THIN if thin is None else thin)


def ratios(T, smap, years, thin=None):
    """Per subfield, the median over the given years of its bar over its field's (step 1) and of its bar over its
    all-articles bar (step 2), where both are measured with enough articles; a subfield with none takes its field's
    median, then the median of all."""
    k1, k2 = {}, {}
    for s, row in T.items():
        a = [row[y]["ref"][1] / row[y]["field"][1] for y in years if y in row and ok(row[y].get("ref"), thin) and ok(row[y].get("field"), thin)]
        b = [row[y]["ref"][1] / row[y]["all"][1] for y in years if y in row and ok(row[y].get("ref"), thin) and ok(row[y].get("all"), thin)]
        if a: k1[s] = statistics.median(a)
        if b: k2[s] = statistics.median(b)
    for k in (k1, k2):
        allm = statistics.median(k.values()) if k else 1.0
        byf = {}
        for s, v in k.items():
            byf.setdefault(smap[s][1], []).append(v)
        for s in T:
            if s not in k:
                k[s] = statistics.median(byf[smap[s][1]]) if smap[s][1] in byf else allm
    return k1, k2


def trend(T, s, years, thin=None):
    """The step-2 ratio's log-linear trend in year over the given years, or None with fewer than three."""
    pts = [(y, math.log(T[s][y]["ref"][1] / T[s][y]["all"][1])) for y in years
           if y in T[s] and ok(T[s][y].get("ref"), thin) and ok(T[s][y].get("all"), thin)]
    if len(pts) < 3:
        return None
    my = sum(y for y, _ in pts) / len(pts); mv = sum(v for _, v in pts) / len(pts)
    sxx = sum((y - my) ** 2 for y, _ in pts)
    b = sum((y - my) * (v - mv) for y, v in pts) / sxx
    return lambda y: math.exp(mv + b * (y - my))


# Step 1 runs low before 1990: the early check's work-weighted median of estimate over measured bar (validation, early,
# field_scaled), whose inverse the bars a work reads take there (Wolfgang, 2026-10-23; ../bar-check/README.md)
EARLY_LEAN = 1.0


def estimate(T, s, y, k1, k2, steps=("ref", "field", "all"), thin=None, lean=False):
    """The bar of a subfield-year by the rule: its own where it has enough articles with references; else its
    field's times k1 (before 1990, with lean, divided by EARLY_LEAN); else its all-articles bar times k2; else, all
    three thin, the one on most articles. (bar, source), or (None, None) where none can be had."""
    r = T[s].get(y, {})
    if "ref" in steps and ok(r.get("ref"), thin):
        return r["ref"][1], "subfield"
    if "field" in steps and ok(r.get("field"), thin):
        return r["field"][1] * k1[s] / (EARLY_LEAN if lean and y < 1990 else 1.0), "field"
    if "all" in steps and ok(r.get("all"), thin):
        return r["all"][1] * k2[s], "scaled"
    # all three thin: the estimate resting on the most articles, of REFINE_MIN at least
    got = [(r[k][0], k) for k in steps if ok(r.get(k), REFINE_MIN)]
    if got:
        k = max(got)[1]
        return r[k][1] * {"ref": 1.0, "field": k1[s], "all": k2[s]}[k], "sparse"
    return None, None


def pass_weight(c, bar):
    return min(1.0, max(0.0, c + 1 - bar))


def work_bar(T, w, k1, k2):
    """A work's bar: the rule's bars of its subfield in the measured years around its year, interpolated in log."""
    ys = neighbours(YEARS["ref"], w["year"])
    got = [(y, *estimate(T, w["subfield"], y, k1, k2, lean=True)) for y in ys]
    got = [g for g in got if g[1] is not None]
    if not got:
        return None, None
    if len(got) == 1:
        return got[0][1], got[0][2]
    (y0, b0, s0), (y1, b1, s1) = got
    f = (w["year"] - y0) / (y1 - y0)
    return math.exp((1 - f) * math.log(b0) + f * math.log(b1)), s0 if s0 == s1 else f"{s0}/{s1}"


def wstats(rows):
    """Work-weighted summary of log errors [(error, weight)]: the median (bias), the median and the 90th percentile
    of its size, as factors; and the number of subfield-years and works behind them."""
    rows = [(e, w) for e, w in rows if w > 0]
    if not rows:
        return None
    def wq(xs, q):
        xs = sorted(xs); tot = sum(w for _, w in xs); acc = 0
        for v, w in xs:
            acc += w
            if acc >= q * tot:
                return v
        return xs[-1][0]
    return {"bias": round(math.exp(wq(rows, 0.5)), 3), "median_abs": round(math.exp(wq([(abs(e), w) for e, w in rows], 0.5)), 3),
            "p90_abs": round(math.exp(wq([(abs(e), w) for e, w in rows], 0.9)), 3), "subfield_years": len(rows),
            "works": sum(w for _, w in rows)}


def readers(works, years):
    """How many judged works read each (subfield, measured year)."""
    out = {}
    for w in works.values():
        for z in neighbours(years, w["year"]):
            out[(w["subfield"], z)] = out.get((w["subfield"], z), 0) + 1
    return out


def thin_basis(T, works):
    """The measured bars' relative standard error, and the change between measured years five apart, by the
    number of articles with references."""
    rd = readers(works, YEARS["ref"])
    bins = [50, 100, 200, 400, 800, 1600, 3200, 10 ** 9]
    out = []
    for lo, hi in zip(bins, bins[1:]):
        se = [r["ref"][2] for s, row in T.items() for y, r in row.items()
              if r.get("ref") and r["ref"][2] is not None and lo <= r["ref"][0] < hi and rd.get((s, y))]
        jump = []
        for s, row in T.items():
            for y in YEARS["ref"]:
                z = y + 5
                a, b = row.get(y, {}).get("ref"), row.get(z, {}).get("ref")
                if a and b and a[1] and b[1] and lo <= min(a[0], b[0]) < hi and z <= 2015 and (rd.get((s, y)) or rd.get((s, z))):
                    jump.append(abs(math.log(b[1] / a[1])))
        out.append({"articles": [lo, hi if hi < 10 ** 9 else None], "subfield_years": len(se),
                    "median_rel_se": round(statistics.median(se), 3) if se else None,
                    "pairs": len(jump), "median_change_5y": round(math.exp(statistics.median(jump)), 3) if jump else None})
    return out


def validate(T, works, smap):
    """Steps 1 and 2 against the measured bars: the holdout (HOLDOUT's bars estimated with ratios from VAL_CAL, as if
    thin), and the early check (the bars measured before 1990 with enough articles, estimated with the production
    ratios from CAL), as work-weighted log errors; and what the holdout's estimates do to the works' pass weights."""
    rd = readers(works, YEARS["ref"])
    out = {}
    for name, years, cal in (("holdout", HOLDOUT, VAL_CAL), ("early", [y for y in YEARS["ref"] if y < 1990], CAL)):
        k1, k2 = ratios(T, smap, cal)
        rows = {"field_raw": [], "field_scaled": [], "all_median": [], "all_trend": []}
        trends = {}
        for s in T:
            for y in years:
                r = T[s].get(y, {})
                if not ok(r.get("ref")):
                    continue
                m, w = r["ref"][1], rd.get((s, y), 0)
                if ok(r.get("field")):
                    rows["field_raw"].append((math.log(r["field"][1] / m), w))
                    rows["field_scaled"].append((math.log(r["field"][1] * k1[s] / m), w))
                if ok(r.get("all")):
                    rows["all_median"].append((math.log(r["all"][1] * k2[s] / m), w))
                    if s not in trends:
                        trends[s] = trend(T, s, cal)
                    if trends[s]:
                        rows["all_trend"].append((math.log(r["all"][1] * trends[s](y) / m), w))
        out[name] = {"years": years, "calibration": cal, **{k: wstats(v) for k, v in rows.items()}}
    # the pass weights of the works whose bars read the holdout years, measured against estimated
    k1, k2 = ratios(T, smap, VAL_CAL)
    hw = {i: w for i, w in works.items() if any(z in HOLDOUT for z in neighbours(YEARS["ref"], w["year"]))}
    def passes(steps):
        def est(s, y):
            return estimate(T, s, y, k1, k2, steps=steps) if y in HOLDOUT else estimate(T, s, y, k1, k2)
        res = {}
        for i, w in hw.items():
            got = [(z, est(w["subfield"], z)[0]) for z in neighbours(YEARS["ref"], w["year"])]
            got = [(z, b) for z, b in got if b is not None]
            if not got:
                continue
            if len(got) == 1:
                b = got[0][1]
            else:
                (y0, b0), (y1, b1) = got; f = (w["year"] - y0) / (y1 - y0)
                b = math.exp((1 - f) * math.log(b0) + f * math.log(b1))
            res[i] = pass_weight(w["cites"], b)
        return res
    base = passes(("ref", "field", "all"))
    out["holdout_pass"] = {"works": len(base), "measured": round(sum(base.values()) / len(base), 3)}
    for name, steps in (("step1", ("field", "all")), ("step2", ("all",))):
        p = passes(steps)
        common = [i for i in base if i in p]
        out["holdout_pass"][name] = {"works": len(common), "mean": round(sum(p[i] for i in common) / len(common), 3),
                                     "measured_mean": round(sum(base[i] for i in common) / len(common), 3),
                                     "mean_abs_change": round(sum(abs(p[i] - base[i]) for i in common) / len(common), 3)}
    return out


def compile_bars():
    smap = subfield_map()
    works = fetch_works(judged_ids())
    D = load_all(works, smap)
    subs = sorted({w["subfield"] for w in works.values()})
    T = table(D, smap, subs)
    k1, k2 = ratios(T, smap, CAL)
    global EARLY_LEAN
    val = validate(T, works, smap)
    EARLY_LEAN = val["early"]["field_scaled"]["bias"]
    rnd = lambda x: None if x is None else [x[0], None if x[1] is None else round(x[1], 2), None if x[2] is None else round(x[2], 3)]
    bars, wout = {}, {}
    for s in subs:
        for y, r in sorted(T[s].items()):
            if y not in YEARS["ref"]:
                continue
            b, src = estimate(T, s, y, k1, k2, lean=True)
            bars.setdefault(s, {})[str(y)] = {"bar": None if b is None else round(b, 2), "source": src,
                                              **{k: rnd(r.get(k)) for k in ("ref", "field", "all")}}
    read = readings(sorted(works))
    LT = lang_table(works, read, smap)
    lratio, lmed = lang_ratios(LT, T, k1, k2, smap)
    # the type bar: each typed work's own class, and the type's median ratio to the articles' bar over the thick classes
    TB = {k: dist_bar(type_dist(*k)) for k in type_needs(works)}
    tratio = {}
    for i, w in works.items():
        x = TB.get((w["type"], w["subfield"], w["year"]))
        ab = work_bar(T, w, k1, k2)[0]
        if x and x[0] >= THIN and x[1] and ab:
            tratio.setdefault(w["type"], []).append(x[1] / ab)
    tratio = {k: statistics.median(v) for k, v in tratio.items()}
    for i, w in sorted(works.items()):
        b, src = work_bar(T, w, k1, k2)
        lang = {}
        if read[i][0] != "en":  # the language bar: the work read against its own language's articles
            lb, lsrc = lang_work_bar(LT, T, w, read[i][0], k1, k2, smap, lratio)
            if lb is not None:
                lang = {"lang": read[i][0], "bar_all_languages": None if b is None else round(b, 2)}
                b, src = lb, lsrc
        elif read[i][1] not in ("en", None):
            lang = {"lang_label": read[i][1]}  # labelled another language by OpenAlex, read as English by its title
        typ = {}
        if w["type"] in TYPED and b is not None:
            x = TB.get((w["type"], w["subfield"], w["year"]))
            own = "lang" not in lang and x is not None and x[0] >= TYPE_MIN and x[1] is not None
            typ = {"bar_articles": round(b, 2), "type_n": x[0] if x else 0}
            # a typed work read in another language: its language's articles' bar times the type's ratio
            b, src = (x[1], "type") if own else (b * tratio[w["type"]], "type, scaled")
        oa = None  # the all-articles bar of the subfield-year (OpenAlex's reference class), where measured (to 2010)
        ys = [z for z in neighbours(YEARS["all"], w["year"]) if ok(T[w["subfield"]].get(z, {}).get("all"), REFINE_MIN)]
        if ys and w["year"] <= YEARS["all"][-1]:
            oa = math.exp(sum(math.log(T[w["subfield"]][z]["all"][1]) for z in ys) / len(ys))
        wout[i] = {"year": w["year"], "type": w["type"], "cites": w["cites"], "subfield": w["subfield"],
                   "bar": None if b is None else round(b, 2), "source": src,
                   "pass": None if b is None else round(pass_weight(w["cites"], b), 3),
                   **({"bar_all_articles": round(oa, 2)} if oa is not None else {}), **lang, **typ}
    # the works on the articles' bar against OpenAlex's article class (a typed work's own class lies 1.2-4.1 times below its
    # type bar on 40 sampled classes, ../bar-check/type_subset.json)
    on_articles = [x for x in wout.values() if x.get("bar_all_articles") is not None and "bar_articles" not in x]
    low = [x for x in on_articles if x["bar"] is not None and x["bar"] < x["bar_all_articles"]]
    return {
        "method": ("A work is top-decile when its citations reach the 90th percentile of its publication year and OpenAlex "
                   "subfield over the articles of that year and subfield with a reference list in OpenAlex (type:article, "
                   "referenced_works_count:>0); citations read as spread evenly over [c, c + 1), so a work's pass weight is "
                   "min(1, max(0, c + 1 - bar)) and a tenth of the reference class passes. A subfield-year with fewer than "
                   f"{THIN} such articles takes its field's bar times the subfield's median ratio to it in {CAL[0]}-{CAL[-1]} "
                   "(step 1); where the field has fewer too, its bar over all articles times its median ratio of the two bars "
                   f"in {CAL[0]}-{CAL[-1]} (step 2). Bars are measured in the years listed and interpolated in log between them; "
                   "before 1950 the 1950 bars stand. ../top-decile/README.md."),
        "thin": THIN, "calibration": CAL, "years": YEARS, "fine_grid": FINE,
        "thin_basis": thin_basis(T, works),
        "validation": val,
        "early_lean": round(EARLY_LEAN, 4),
        "ratios": {s: {"field": round(k1[s], 3), "all": round(k2[s], 3)} for s in subs},
        "subfields": {s: {"name": smap[s][0], "field": smap[s][1], "field_name": smap[s][2]} for s in subs},
        "bars": bars,
        "language": {
            "method": ("A judged work read in a language other than English (lang_title.py: OpenAlex's label where the title "
                       "agrees) takes the 90th percentile of the articles with a reference list in its language, subfield and "
                       f"year; where those are fewer than {THIN}, its language's field bar times the subfield's ratio to its "
                       "field (step 1); where that is thin too, its all-language bar times the language's median ratio to the "
                       "all-language bar in its subfield (else in its field, else over the language, else over all languages) "
                       f"in the measured years where both have {THIN} articles (step 2). ../languages/README.md."),
            "readings": {f"{l} read as {r}": n for (r, l), n in sorted(Counter(read.values()).items(), key=str) if l not in ("en", None)},
            "ratios": {f"{L} {s2}": round(v, 3) for (L, s2), v in sorted(lmed.items())},
            "validation": lang_validate(LT, T, works, read, k1, k2, smap),
            "sources": dict(Counter(x["source"] for x in wout.values() if "lang" in x)),
            "bars": {f"{L} {lev} {key} {z}": rnd(x) for (L, lev, key, z), x in sorted(LT.items())},
        },
        "type": {
            "method": ("A judged book chapter or conference paper read in English takes the 90th percentile of the works of its "
                       "type with a reference list in its subfield and year; where they are fewer than "
                       f"{TYPE_MIN}, or read in another language, its (language's) articles' bar times the type's median ratio "
                       f"to the articles' bar over the judged typed works whose class has {THIN} or more. Books and other types "
                       "keep the articles' bar. ../bar-check/README.md."),
            "ratios": {k: round(v, 3) for k, v in sorted(tratio.items())},
            "sources": dict(Counter(x["source"] for x in wout.values() if "bar_articles" in x)),
        },
        "below_all_articles_bar": {"works": len(low), "of": len(on_articles)},
        "works": wout,
    }


def weight(pid, w, pairs):
    """A judged work's weight in the core share: core 1, a case study (core or application) 0.5, else 0."""
    if (pid, w["id"]) in pairs and w["verdict"] in ("core", "application"):
        return 0.5
    return 1.0 if w["verdict"] == "core" else 0.0


def apply(tb):
    from case_tags import tagged_pairs
    pairs = tagged_pairs(load("case_tags.json"))
    pw = {i: x["pass"] for i, x in tb["works"].items()}
    get = lambda w: pw.get(w["id"]) if pw.get(w["id"]) is not None else 1.0  # a work OpenAlex lost keeps its flag
    noise = load("noise.json")
    for pid, p in noise["programmes"].items():
        for era, ws in p["works"].items():
            for w in ws:
                w["bar_pass"] = pw.get(w["id"])
        for era, x in p["eras"].items():
            ws = [w for w in p["works"].get(era, []) if not w.get("excluded")]
            # a canon work counts in the canon only (canon_top.py): in the pass share P reads, not in T's core share
            j = [w for w in ws if w["verdict"] in ("core", "application", "offtopic") and not w.get("canon")]
            x["top_pass"] = round(sum(get(w) for w in ws) / len(ws), 3) if ws else None
            x["t_core_bar"] = round(sum(weight(pid, w, pairs) * get(w) for w in j) / len(j), 3) if j else None
        for b, x in p["eras_brief"].items():
            live = [p["eras"][e] for e in x.get("parts", [b]) if e in p["eras"] and p["eras"][e]["t_core_bar"] is not None and p["eras"][e]["count"]]
            tot = sum(e["count"] for e in live)
            for k in ("top_pass", "t_core_bar"):
                x[k] = round(sum(e["count"] * e[k] for e in live) / tot, 3) if tot else None
        p["top_pass"] = {era: x["top_pass"] for era, x in p["eras"].items()}
        p["t_core_bar"] = {era: x["t_core_bar"] for era, x in p["eras"].items()}
    save("noise.json", noise)
    early = load("early.json")
    for pid, p in early["programmes"].items():
        for dec, d in p["decades"].items():
            ws = [w for w in p["works"].get(dec, []) if w.get("top10")]
            for w in ws:
                w["bar_pass"] = pw.get(w["id"])
            t = d.get("top10")
            if t is None:
                continue
            live = [w for w in ws if not w.get("excluded")]
            j = [w for w in live if w["verdict"] in ("precursor", "core", "application", "offtopic") and not w.get("canon")]
            t["top_pass"] = round(sum(get(w) for w in live) / len(live), 3) if live else None
            t["core_share_bar"] = round(sum(weight(pid, w, pairs) * get(w) for w in j) / len(j), 3) if j else None
    save("early.json", early)


if __name__ == "__main__":
    cmd =sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith("--") else None
    if cmd == "works":
        ids = judged_ids()
        works = fetch_works(ids)
        print(len(ids), "judged works,", len(works), "found;", net.state())
    elif cmd == "typebars":
        need = type_needs(fetch_works(judged_ids()))
        spent = net.state()["credits"]
        for k in need:
            if net.state()["credits"] - spent >= CREDIT_CAP:
                raise net.BudgetStop(f"this run's cap of {CREDIT_CAP} credits")
            type_dist(*k)
        print(len(need), "type distributions;", net.state())
    elif cmd == "langbars":
        smap = subfield_map()
        works = fetch_works(judged_ids())
        read = readings(sorted(works))
        need = lang_needs(works, read, smap)
        spent = net.state()["credits"]
        for k in need:
            if net.state()["credits"] - spent >= CREDIT_CAP:
                raise net.BudgetStop(f"this run's cap of {CREDIT_CAP} credits")
            lang_dist(*k)
        print(len(need), "language distributions;", net.state())
    elif cmd == "bars":
        smap = subfield_map()
        works = fetch_works(judged_ids())
        spent = net.state()["credits"]
        only = [int(a) for a in sys.argv[2:] if a.isdigit()]
        for cls, years in YEARS.items():
            rel = relevant(works, cls, smap)
            for y in years:
                if only and y not in only:
                    continue
                d = measure(cls, y, *rel[y], smap, spent)
                print(cls, y, "thresholds", sorted(d["ge"]), "credits so far", net.state()["credits"] - spent, flush=True)
        print(net.state())
    else:
        if "--apply" not in sys.argv:
            save("top_bar.json", compile_bars())
        tb = load("top_bar.json")
        apply(tb)
        print(json.dumps({k: tb[k] for k in ("thin", "thin_basis", "validation", "below_all_articles_bar")}, indent=1))
