"""Families from the evidence graph: signals, community detection, stability, comparison.

Run: python3 -I WORK/landscape/categories/families.py [section ...]
Reads src/data/ and, read-only, WORK/importance/ (biblio samples and judgements, canon,
the OpenAlex cache's work records, strength measurements). No network.
"""
import collections, csv, glob, json, pathlib, sys, urllib.parse
import numpy as np
from scipy.cluster.hierarchy import linkage, fcluster
from scipy.spatial.distance import squareform

ROOT = str(pathlib.Path(__file__).resolve().parents[3])
BIB = f'{ROOT}/WORK/importance/biblio'
STR = f'{ROOT}/WORK/importance/strength'
OUT = f'{ROOT}/WORK/landscape/categories'

P = json.load(open(f'{ROOT}/src/data/paradigms.json'))
R = json.load(open(f'{ROOT}/src/data/relationships.json'))
WK = json.load(open(f'{ROOT}/src/data/works.json'))
PE = json.load(open(f'{ROOT}/src/data/people.json'))
for p in P:  # Wolfgang, 2026-10-19
    if p['id'] == 62: p['category'] = 'Relational Ontologies'
IDS = [p['id'] for p in P]
N = len(IDS)
IX = {i: k for k, i in enumerate(IDS)}
NAME = {p['id']: p['name'] for p in P}
KIND = {p['id']: p['kind'] for p in P}
CAT = {p['id']: p['category'] for p in P}
PROG = [i for i in IDS if KIND[i] == 'programme']
DISC = [i for i in IDS if KIND[i] == 'discipline']
LAYOUT_TYPES = {'Evolution': 1.5, 'Foundation': 1, 'Synthesis': 0.9, 'Application': 0.6, 'Critique': 0.3}
SHORT = {
    'Cybernetics & Systems': 'CybSys', 'Mind & Cognition': 'Mind', 'Dynamics & Self-Organisation': 'Dyn',
    'Complex Systems': 'CS', 'Social & Organisational Complexity': 'Soc', 'Relational Ontologies': 'Rel',
    'Living & Earth Systems': 'Life'}


def sym(M):
    M = M + M.T
    np.fill_diagonal(M, 0)
    return M


# ---------- signals ----------

def width(s):  # src/lib/influence-width.ts: 0 at strength 3, 1 at 10, power 1.5
    return max(0.0, (s - 3) / 7) ** 1.5


def influences(types=LAYOUT_TYPES, curve=False):
    M = np.zeros((N, N))
    for r in R:
        w = (width(r['strength']) if curve else r['strength'] / 10) * types[r['type']]
        M[IX[r['source_id']], IX[r['target_id']]] += w
    return sym(M)


def works(touch_touch=0.5, anchor=1.0):
    M = np.zeros((N, N))
    for w in WK:
        for t in w['touches']: M[IX[w['paradigm_id']], IX[t]] += anchor
        ts = w['touches']
        for a in range(len(ts)):
            for b in range(a + 1, len(ts)): M[IX[ts[a]], IX[ts[b]]] += touch_touch
    return sym(M)


def audit_works():  # the audit's measure: 0.5 per anchor-touch link
    return works(0, 0.5)


def people(key=1.0, other=0.5):
    M = np.zeros((N, N))
    for p in PE:
        aff = {}
        for a in p['affiliations']:
            aff[a['paradigm_id']] = max(aff.get(a['paradigm_id'], 0), key if a['key'] else other)
        ks = list(aff)
        if len(ks) < 2: continue
        for x in range(len(ks)):
            for y in range(x + 1, len(ks)):
                M[IX[ks[x]], IX[ks[y]]] += np.sqrt(aff[ks[x]] * aff[ks[y]]) / (len(ks) - 1)
    return sym(M)


def _verdicts(path):
    out = {}
    try:
        for line in open(path):
            f = line.split()
            if len(f) >= 3 and not line.startswith('#') and f[1].isdigit(): out[(f[0], int(f[1]))] = f[2]
    except FileNotFoundError:
        return {}
    return out


def sampled_works():
    """On-topic sampled works of each programme's final query: precision samples judged y,
    top-decile samples judged core or application."""
    Q = json.load(open(f'{BIB}/queries.json'))
    out = {}
    for i in PROG:
        q = Q[str(i)]
        seen = {}
        for sub, ok in (('', {'y'}), ('top/', {'c', 'a'})):
            s = json.load(open(f'{BIB}/{sub}samples/{i}.json'))
            j = _verdicts(f'{BIB}/{sub}judgements/{i}.v{q["version"]}.txt')
            ks = [k for k in s if k.startswith(q['query'])]
            if not ks: continue
            for era, x in s[ks[-1]].items():
                for k, w in enumerate(x['works']):
                    if j.get((era, k)) in ok: seen[w['id']] = w
        out[i] = list(seen.values())
    return out


def topic_cosine(field='topic'):
    sw = sampled_works()
    vocab, rows = {}, {}
    for i, ws in sw.items():
        c = collections.Counter()
        for w in ws:
            v = w.get(field)
            if v is None: continue
            v = [v] if isinstance(v, str) else v
            for t in v: c[t] += 1 / len(v)
        rows[i] = c
        for t in c: vocab.setdefault(t, len(vocab))
    X = np.zeros((len(PROG), len(vocab)))
    for a, i in enumerate(PROG):
        for t, n in rows[i].items(): X[a, vocab[t]] = n
    X /= np.linalg.norm(X, axis=1, keepdims=True)
    C = X @ X.T
    M = np.zeros((N, N))
    for a, i in enumerate(PROG):
        for b, j in enumerate(PROG):
            if a != b: M[IX[i], IX[j]] = C[a, b]
    return M, {i: len(v) for i, v in sw.items()}


def topics(q=90):
    """Topic cosine in excess of its q-th percentile over all programme pairs."""
    C, n = topic_cosine()
    v = C[np.ix_([IX[i] for i in PROG], [IX[i] for i in PROG])][np.triu_indices(len(PROG), 1)]
    cut = np.percentile(v, q)
    return np.where(C > cut, C - cut, 0.0), cut


def measured_pairs():
    """Reach both ways and query overlap for every measured pair: the programme-to-programme
    influences (results_full.csv) and the unconnected background pairs (background.json)."""
    rows = []
    for x in csv.DictReader(open(f'{STR}/results_full.csv')):
        r = next(r for r in R if r['id'] == int(x['rel']))
        rows.append((r['source_id'], r['target_id'], float(x['sustained_reach'] or 0), float(x['reverse_sustained'] or 0),
                     float(x['overlap'] or 0)))
    bg = json.load(open(f'{STR}/background.json'))
    for x in bg['pairs']:
        rows.append((int(x['a']), int(x['b']), x['sustained']['reach'], 0.0, x['overlap'] or 0))
    return rows, bg['distribution']


def citations():
    rows, dist = measured_pairs()
    base = dist['chosen']['median']
    M = np.zeros((N, N))
    for a, b, reach, rev, ov in rows:
        if a in IX and b in IX: M[IX[a], IX[b]] = max(M[IX[a], IX[b]], max(0.0, max(reach, rev) - base))
    return sym(np.maximum(M, M.T)) / 2, base


def overlap():
    rows, dist = measured_pairs()
    cut = dist['overlap']['p90']
    M = np.zeros((N, N))
    for a, b, reach, rev, ov in rows:
        if a in IX and b in IX: M[IX[a], IX[b]] = max(M[IX[a], IX[b]], max(0.0, ov - cut))
    return sym(np.maximum(M, M.T)) / 2, cut


def canon():
    """Canon works citing another programme's canon (work records cached with their references),
    as a rate per citing canon work whose references are cached, plus shared canon works."""
    can = json.load(open(f'{BIB}/canon.json'))
    refs = {}
    for f in glob.glob(f'{BIB}/cache/openalex/*/*.json'):
        s = open(f).read()
        if '"referenced_works"' not in s: continue
        d = json.loads(s)
        if not urllib.parse.urlparse(d['url']).path.startswith('/works/W'): continue
        body = d['body'] if isinstance(d['body'], dict) else json.loads(d['body'])
        refs[body['id'].rsplit('/', 1)[-1]] = {r.rsplit('/', 1)[-1] for r in body.get('referenced_works') or []}
    ids_of = {}
    for pid, c in can.items():
        s = {}
        for w in c['works']:
            oa = w.get('openalex') or {}
            if oa.get('id'):
                for x in [oa['id']] + w.get('aliases', []): s[x] = oa['id']
        ids_of[int(pid)] = s
    M = np.zeros((N, N))
    covered = total = 0
    for a, sa in ids_of.items():
        if a not in IX: continue
        prims = set(sa.values())
        withrefs = 0
        links = collections.Counter()
        for prim in prims:
            r = set().union(*[refs.get(x, set()) for x, k in sa.items() if k == prim])
            total += 1
            if r: withrefs += 1; covered += 1
            for b, sb in ids_of.items():
                if b != a and b in IX: links[b] += len({sb[x] for x in r if x in sb})
        for b, n in links.items():
            if n: M[IX[a], IX[b]] += n / withrefs
        for b, sb in ids_of.items():
            if b != a and b in IX: M[IX[a], IX[b]] += 0.5 * len(prims & set(sb.values()))
    return sym(M) / 2, (covered, total)


def unit(M):
    return M / M.sum() if M.sum() else M


# The combination: the method page's “who learnt from whom, in which setting and on which topics”
WEIGHTS = {'influences': 0.40, 'citations': 0.10, 'people': 0.20, 'works': 0.10, 'topics': 0.15, 'overlap': 0.02, 'canon': 0.03}
BINDING = {'Evolution': 1.5, 'Foundation': 1, 'Synthesis': 1, 'Application': 0.6, 'Critique': 0}


def signals(types=BINDING, curve=False, topic_q=90):
    return {
        'influences': influences(types, curve),
        'citations': citations()[0],
        'people': people(),
        'works': works(),
        'topics': topics(topic_q)[0],
        'overlap': overlap()[0],
        'canon': canon()[0],
    }


def combine(sig, weights=WEIGHTS):
    return sum(weights[k] * unit(sig[k]) for k in weights if weights[k])


# ---------- partitions ----------

def modularity(A, lab, res=1.0):
    m2 = A.sum(); k = A.sum(1); q = 0.0
    lab = np.asarray(lab)
    for c in set(lab.tolist()):
        s = lab == c
        q += A[np.ix_(s, s)].sum() / m2 - res * (k[s].sum() / m2) ** 2
    return q


def louvain(A, res=1.0, rng=None):
    """Louvain with nodes visited in random order; after each level, communities that are not
    connected are split into their components (the defect Leiden repairs)."""
    rng = rng or np.random.default_rng(0)
    n0 = A.shape[0]
    member = np.arange(n0)
    G = A.copy()
    m2 = A.sum()
    while True:
        n = G.shape[0]
        k = G.sum(1)
        com = np.arange(n)
        tot = k.copy()
        moved = False
        improved = True
        while improved:
            improved = False
            for i in rng.permutation(n):
                own = com[i]
                tot[own] -= k[i]
                links = collections.defaultdict(float)
                for j in np.nonzero(G[i])[0]:
                    if j != i: links[com[j]] += G[i, j]
                best, bg = own, links.get(own, 0.0) - res * k[i] * tot[own] / m2
                for c, l in links.items():
                    g = l - res * k[i] * tot[c] / m2
                    if g > bg + 1e-12: best, bg = c, g
                tot[best] += k[i]
                if best != own:
                    com[i] = best; improved = True; moved = True
        # split disconnected communities
        com = _split(G, com)
        if not moved: break
        u, com = np.unique(com, return_inverse=True)
        if len(u) == n: break
        member = com[member]
        S = np.zeros((n, len(u)))
        S[np.arange(n), com] = 1
        G = S.T @ G @ S
    lab = member
    return _renumber(_split(A, lab))


def _split(G, com):
    out = com.copy()
    nxt = com.max() + 1
    for c in np.unique(com):
        nodes = list(np.nonzero(com == c)[0])
        if len(nodes) < 2: continue
        seen = set(); parts = []
        for s in nodes:
            if s in seen: continue
            stack = [s]; part = []
            seen.add(s)
            while stack:
                x = stack.pop(); part.append(x)
                for y in nodes:
                    if y not in seen and (G[x, y] > 0 or G[y, x] > 0): seen.add(y); stack.append(y)
            parts.append(part)
        for part in parts[1:]:
            out[part] = nxt; nxt += 1
    return out


def _renumber(lab):
    order = {}
    for x in lab:
        if x not in order: order[x] = len(order)
    return np.array([order[x] for x in lab])


def ari(a, b):
    from math import comb
    ct = collections.Counter(zip(a, b))
    sa = sum(comb(v, 2) for v in collections.Counter(a).values())
    sb = sum(comb(v, 2) for v in collections.Counter(b).values())
    s = sum(comb(v, 2) for v in ct.values())
    e = sa * sb / comb(len(a), 2)
    mx = (sa + sb) / 2
    return (s - e) / (mx - e) if mx != e else 1.0


def runs(A, resolutions, seeds=100):
    out = {}
    for r in resolutions:
        rng = np.random.default_rng(int(r * 1000))
        parts = [louvain(A, r, rng) for _ in range(seeds)]
        out[r] = parts
    return out


def coassign(parts):
    n = len(parts[0])
    C = np.zeros((n, n))
    for p in parts: C += (p[:, None] == p[None, :])
    return C / len(parts)


def consensus(C, k):
    D = 1 - C
    np.fill_diagonal(D, 0)
    Z = linkage(squareform(D, checks=False), 'average')
    return _renumber(fcluster(Z, k, 'maxclust')), Z


def internal(A, lab):
    lab = np.asarray(lab)
    out = {}
    for c in sorted(set(lab.tolist()), key=str):
        s = lab == c
        out[c] = A[np.ix_(s, s)].sum() / A[s].sum() if A[s].sum() else float('nan')
    return out


def node_share(A, lab):
    lab = np.asarray(lab)
    return np.array([A[i, lab == lab[i]].sum() / A[i].sum() if A[i].sum() else np.nan for i in range(len(lab))])


def describe(lab, nodes=IDS):
    g = collections.defaultdict(list)
    for i, l in zip(nodes, lab): g[l].append(i)
    return g




# ---------- schemes ----------

def current():
    return {i: CAT[i] for i in IDS}


def scheme(groups):
    out = {}
    for fam, ms in groups.items():
        for i in ms:
            assert i not in out, (i, fam)
            out[i] = fam
    missing = [NAME[i] for i in IDS if i not in out]
    assert not missing, missing
    return out


# The proposal: seven families, the data's consensus reconciled with the narrative
PROPOSAL = {
    'Cybernetics & Mind': [1, 2, 3, 13, 14, 29, 12, 16, 18, 39, 53, 34, 59],
    'Systems Science & Practice': [4, 5, 6, 37],
    'Dynamics & Self-Organisation': [20, 21, 8, 22, 24, 28, 17, 65],
    'Complex Systems': [7, 9, 10, 11, 26, 27, 33, 60, 64, 31, 30, 55, 58, 57],
    'Social & Organisational Complexity': [48, 49, 50, 51],
    'Ecology & Earth Systems': [32, 38, 42, 43, 63, 52, 54, 44],
    'Symbiosis & Relational Ontologies': [40, 41, 45, 46, 47, 62, 61, 56],
}
# Which current family each proposed one continues, and so keeps the colour of
PREDECESSOR = {
    'Cybernetics & Mind': 'Mind & Cognition', 'Systems Science & Practice': 'Cybernetics & Systems',
    'Dynamics & Self-Organisation': 'Dynamics & Self-Organisation', 'Complex Systems': 'Complex Systems',
    'Social & Organisational Complexity': 'Social & Organisational Complexity',
    'Ecology & Earth Systems': 'Living & Earth Systems', 'Symbiosis & Relational Ontologies': 'Relational Ontologies',
}


def labels(s, nodes=IDS):
    return [s[i] for i in nodes]


def evaluate(s, graphs, nodes=IDS):
    sel = [IX[i] for i in nodes]
    lab = np.array(labels(s, nodes))
    out = {}
    for g, M in graphs.items():
        A = M[np.ix_(sel, sel)]
        ns = node_share(A, lab)
        out[g] = {'Q': modularity(A, lab), 'internal': internal(A, lab),
                  'low': [(NAME[nodes[k]], round(float(ns[k]), 2)) for k in np.argsort(ns) if ns[k] < 0.25]}
    return out


ALTERNATIVES = {
    # the data's own seventh cut: society inside Complexity Science, six families
    'six: Society within Complex Systems': {**{k: v for k, v in PROPOSAL.items() if k not in ('Complex Systems', 'Social & Organisational Complexity')},
                                            'Complex Systems': PROPOSAL['Complex Systems'] + PROPOSAL['Social & Organisational Complexity']},
    # the first merge in the hierarchy: the systems lineage and social complexity as one practice family
    'six: Systems & Social Complexity': {**{k: v for k, v in PROPOSAL.items() if k not in ('Systems Science & Practice', 'Social & Organisational Complexity')},
                                         'Systems & Social Complexity': PROPOSAL['Systems Science & Practice'] + PROPOSAL['Social & Organisational Complexity']},
    # nearest to the current seven: Cybernetics stays with the systems lineage, Mind on its own
    'seven: Cybernetics & Systems kept, Mind apart': {**{k: v for k, v in PROPOSAL.items() if k not in ('Cybernetics & Mind', 'Systems Science & Practice')},
                                                      'Cybernetics & Systems': [1, 2, 3, 13, 14, 4, 5, 6, 37],
                                                      'Mind & Cognition': [29, 12, 16, 18, 39, 53, 34, 59]},
    # the one move the data prefers against the narrative
    'proposal, CAS in Society': {**PROPOSAL, 'Complex Systems': [i for i in PROPOSAL['Complex Systems'] if i != 9],
                                 'Social & Organisational Complexity': PROPOSAL['Social & Organisational Complexity'] + [9]},
}


def greedy_merges(A, lab):
    """Merge the pair of groups whose union most raises (or least lowers) modularity, until one is left."""
    lab = list(lab)
    steps = []
    while len(set(lab)) > 1:
        gs = sorted(set(lab), key=str)
        best = None
        q0 = modularity(A, lab)
        for x in range(len(gs)):
            for y in range(x + 1, len(gs)):
                new = [gs[x] if l == gs[y] else l for l in lab]
                dq = modularity(A, new) - q0
                if best is None or dq > best[0]: best = (dq, gs[x], gs[y], new)
        dq, a, b, lab = best
        lab = [f'{a} + {b}' if l == a else l for l in lab]
        steps.append((a, b, dq))
    return steps


def river_runs(s):
    perm = json.load(open(f'{ROOT}/src/lib/river/pinned.json'))['perm']
    runs = 1 + sum(1 for a, b in zip(perm, perm[1:]) if s[a] != s[b])
    per = collections.Counter()
    prev = None
    for i in perm:
        if s[i] != prev: per[s[i]] += 1
        prev = s[i]
    return runs, dict(per)


def bar_order(A, s):
    """The category bar's order: the path through the families with the most affinity between neighbours."""
    import itertools
    fams = sorted(set(s.values()))
    M = np.zeros((len(fams), len(fams)))
    for a, i in enumerate(IDS):
        for b, j in enumerate(IDS):
            M[fams.index(s[i]), fams.index(s[j])] += A[a, b]
    best = max(itertools.permutations(range(len(fams))), key=lambda p: sum(M[p[k], p[k + 1]] for k in range(len(p) - 1)) if p[0] < p[-1] else -1)
    return [fams[k] for k in best]


def fmt(x):
    return f'{x:.3f}'


def main():
    out = {}
    sig = signals()
    E = combine(sig)
    G = {'evidence': E, 'audit': influences(LAYOUT_TYPES) + audit_works(), 'strength': influences({k: 1 for k in LAYOUT_TYPES})}
    cur, prop = current(), scheme(PROPOSAL)
    print('## Signals\n')
    print('| signal | weight | pairs tied | modularity of the current seven on it alone | of the proposal |')
    print('|---|---|---|---|---|')
    for k, M in sig.items():
        nz = int((M[np.triu_indices(N, 1)] > 0).sum())
        nodes = PROG if k in ('topics', 'citations', 'overlap', 'canon') else IDS
        sel = [IX[i] for i in nodes]
        A = M[np.ix_(sel, sel)]
        print(f'| {k} | {WEIGHTS[k]} | {nz} | {fmt(modularity(A, labels(cur, nodes)))} | {fmt(modularity(A, labels(prop, nodes)))} |')
    print(f'\ncuts: topic {topics()[1]:.3f}, reach base {citations()[1]:.4f}, overlap {overlap()[1]:.4f}, canon refs cached {canon()[1]}')

    print('\n## Stability\n')
    stab = {}
    for variant, nodes in (('with disciplines', IDS), ('programmes only', PROG)):
        sel = [IX[i] for i in nodes]
        A = E[np.ix_(sel, sel)]
        print(f'### {variant}\n')
        print('| resolution | runs | families found (runs) | distinct partitions | modal share | mean ARI between runs | best Q |')
        print('|---|---|---|---|---|---|---|')
        pooled = []
        for r in (0.6, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.5, 2.0):
            rng = np.random.default_rng(int(r * 100))
            ps = [louvain(A, r, rng) for _ in range(200)]
            if 0.9 <= r <= 1.3: pooled += ps
            kd = collections.Counter(int(p.max()) + 1 for p in ps)
            keyed = collections.Counter(tuple(p) for p in ps)
            m = np.mean([ari(ps[i], ps[j]) for i in range(0, 200, 10) for j in range(i + 1, 200, 10)])
            best = max(ps, key=lambda p: modularity(A, p, r))
            print(f'| {r} | 200 | {", ".join(f"{k} ({v})" for k, v in sorted(kd.items()))} | {len(keyed)} | {keyed.most_common(1)[0][1] / 200:.2f} | {m:.2f} | {modularity(A, best, r):.3f} |')
        C = coassign(pooled)
        stab[variant] = (nodes, C)
        for k in (6, 7, 8, 10):
            lab, Z = consensus(C, k)
            print(f'\nconsensus k={k}, Q {modularity(A, lab):.3f}:')
            for c, ms in sorted(describe(lab, nodes).items(), key=lambda x: -len(x[1])):
                sub = [nodes.index(i) for i in ms]
                coh = C[np.ix_(sub, sub)][np.triu_indices(len(sub), 1)].mean() if len(sub) > 1 else 1
                print(f'- ({coh:.2f}) ' + ', '.join(NAME[i] + ('*' if KIND[i] == 'discipline' else '') for i in ms))
        print()
    # proposal's members: how often each sits with the rest of its proposed family
    nodes, C = stab['with disciplines']
    print('\n### How firmly each entry sits in its proposed family (co-assignment, with disciplines, resolutions 0.9–1.3)\n')
    rows = []
    for a, i in enumerate(nodes):
        mates = [b for b, j in enumerate(nodes) if prop[j] == prop[i] and j != i]
        best_other = max((f for f in PROPOSAL if f != prop[i]), key=lambda f: C[a, [b for b, j in enumerate(nodes) if prop[j] == f]].mean())
        rows.append((C[a, mates].mean(), NAME[i], prop[i], best_other, C[a, [b for b, j in enumerate(nodes) if prop[j] == best_other]].mean()))
    for v, n, f, o, ov in sorted(rows):
        if v < 0.8: print(f'| {n} | {f} | {v:.2f} | {o} | {ov:.2f} |')

    print('\n## Sensitivity: the consensus seven under other weightings, and the proposal against the current seven on each graph\n')
    lay_sig, uni_sig, cur_sig = signals(types=LAYOUT_TYPES), signals(types={k: 1 for k in LAYOUT_TYPES}), signals(curve=True)
    W0 = dict(WEIGHTS)
    variants = {
        'main (binding types, linear strength)': (sig, W0),
        'layout type weights (critique 0.3)': (lay_sig, W0),
        'every type 1': (uni_sig, W0),
        'strength on the width curve': (cur_sig, W0),
        'influences only': (sig, {k: (1 if k == 'influences' else 0) for k in W0}),
        'no literature': (sig, {**W0, 'citations': 0, 'topics': 0, 'overlap': 0, 'canon': 0}),
        'literature doubled': (sig, {**W0, 'citations': 0.2, 'topics': 0.3, 'overlap': 0.04, 'canon': 0.06}),
        'no people': (sig, {**W0, 'people': 0}),
        'people doubled': (sig, {**W0, 'people': 0.4}),
        'no works': (sig, {**W0, 'works': 0}),
    }
    print('| weighting | ARI of its consensus seven with the main one | ARI with the proposal | Q current | Q proposal | Q its own consensus |')
    print('|---|---|---|---|---|---|')
    main_lab = None
    for n, (sg, w) in variants.items():
        A = combine(sg, w)
        allp = []
        for r in (0.9, 1.0, 1.1, 1.2, 1.3):
            rng = np.random.default_rng(int(r * 100))
            allp += [louvain(A, r, rng) for _ in range(100)]
        lab = consensus(coassign(allp), 7)[0]
        if main_lab is None: main_lab = lab
        print(f'| {n} | {ari(lab, main_lab):.2f} | {ari(lab, labels(prop)):.2f} | {fmt(modularity(A, labels(cur)))} | {fmt(modularity(A, labels(prop)))} | {fmt(modularity(A, lab))} |')

    print('\n## Schemes\n')
    data7 = consensus(stab['with disciplines'][1], 7)[0]
    schemes = {'current seven': cur, 'proposal': prop, **{k: scheme(v) for k, v in ALTERNATIVES.items()},
               "the data's consensus seven": {i: f'c{l}' for i, l in zip(IDS, data7)}}
    print('| scheme | families | Q evidence | Q audit measure | Q strength only | entries under 0.25 inside (evidence / audit) | river colour runs |')
    print('|---|---|---|---|---|---|---|')
    for n, s in schemes.items():
        e = evaluate(s, G)
        print(f'| {n} | {len(set(s.values()))} | {fmt(e["evidence"]["Q"])} | {fmt(e["audit"]["Q"])} | {fmt(e["strength"]["Q"])} | {len(e["evidence"]["low"])} / {len(e["audit"]["low"])} | {river_runs(s)[0]} |')
    for n in ('current seven', 'proposal'):
        e = evaluate(schemes[n], G)
        print(f'\n{n}: internal shares (evidence / audit / strength) and entries under 0.25')
        for f in e['evidence']['internal']:
            print(f'| {f} | {sum(1 for i in IDS if schemes[n][i] == f)} | {sum(1 for i in PROG if schemes[n][i] == f)} | {e["evidence"]["internal"][f]:.2f} | {e["audit"]["internal"][f]:.2f} | {e["strength"]["internal"][f]:.2f} |')
        for g in G: print('  low', g, e[g]['low'])
        print('  river runs per family', river_runs(schemes[n])[1])

    print('\n## Hierarchy: which families merge first (evidence graph)\n')
    for n in ('proposal', 'current seven'):
        print(f'{n}:')
        for a, b, dq in greedy_merges(E, labels(schemes[n])):
            print(f'1. {a} + {b} ({dq:+.3f})')
    lab10 = consensus(stab['with disciplines'][1], 12)[0]
    print('\nfrom the consensus at twelve:')
    names12 = {}
    for c, ms in describe(lab10).items(): names12[c] = '{' + ', '.join(NAME[i][:14] for i in ms[:3]) + ('…' if len(ms) > 3 else '') + '}'
    for a, b, dq in greedy_merges(E, [names12[l] for l in lab10]):
        print(f'1. {a} + {b} ({dq:+.3f})')

    print('\n## Category bar order\n')
    print(' → '.join(bar_order(E, prop)))

    print('\n## Changes member by member\n')
    print('| entry | now | proposed |')
    print('|---|---|---|')
    for i in sorted(IDS, key=lambda i: (prop[i], NAME[i])):
        if cur[i] != PREDECESSOR[prop[i]]:
            print(f'| {NAME[i]}{" *" if KIND[i] == "discipline" else ""} | {cur[i]} | {prop[i]} |')
    print('\nkept in place:', sum(1 for i in IDS if cur[i] == PREDECESSOR[prop[i]]), 'of', N)
    json.dump({'proposal': PROPOSAL, 'weights': WEIGHTS, 'binding': BINDING}, open(f'{OUT}/proposal.json', 'w'), indent=1)


if __name__ == '__main__':
    main()


# ---------- figure ----------

COLOURS = {  # CONFIG.colors.categories, by predecessor
    'Cybernetics & Systems': '#b55e58', 'Mind & Cognition': '#8c74e5', 'Dynamics & Self-Organisation': '#a18a00',
    'Complex Systems': '#0f6abc', 'Social & Organisational Complexity': '#a53290', 'Relational Ontologies': '#009d91',
    'Living & Earth Systems': '#387b05'}


def layout(A, seed=3, iters=3000):
    """Force layout: springs on the evidence ties, repulsion between all, cooled; deterministic."""
    rng = np.random.default_rng(seed)
    n = A.shape[0]
    X = rng.normal(size=(n, 2))
    W = A / A.max()
    for t in range(iters):
        D = X[:, None, :] - X[None, :, :]
        d = np.linalg.norm(D, axis=2) + 1e-9
        rep = (D / d[..., None] ** 3 * 0.05).sum(1)
        att = -(W[..., None] * D).sum(1) * 0.6
        cen = -X * 0.02
        step = 0.05 * (1 - t / iters) + 0.002
        F = rep + att + cen
        X += step * F / (np.linalg.norm(F, axis=1, keepdims=True) + 1e-9) * np.minimum(1, np.linalg.norm(F, axis=1, keepdims=True))
    return X


def figure(path_svg):
    E = combine(signals())
    s = scheme(PROPOSAL)
    X = layout(E)
    W, H, pad = 1750, 1100, 70
    lo, hi = X.min(0), X.max(0)
    P_ = pad + (X - lo) / (hi - lo) * np.array([W - 2 * pad - 470, H - 2 * pad])
    col = {f: COLOURS[PREDECESSOR[f]] for f in PROPOSAL}
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Inter, Helvetica, Arial, sans-serif">',
           f'<rect width="{W}" height="{H}" fill="#f3f2ee"/>']
    iu = np.triu_indices(N, 1)
    vals = E[iu]
    cut = np.sort(vals)[-170]
    for a, b in zip(*iu):
        w = E[a, b]
        if w < cut: continue
        same = s[IDS[a]] == s[IDS[b]]
        c = col[s[IDS[a]]] if same else '#9a988f'
        out.append(f'<line x1="{P_[a,0]:.1f}" y1="{P_[a,1]:.1f}" x2="{P_[b,0]:.1f}" y2="{P_[b,1]:.1f}" stroke="{c}" stroke-opacity="{0.55 if same else 0.35}" stroke-width="{0.6 + 9 * w / vals.max():.2f}"/>')
    for a, i in enumerate(IDS):
        c = col[s[i]]
        moved = CAT[i] != PREDECESSOR[s[i]]
        r = 9 if KIND[i] == 'programme' else 7
        if KIND[i] == 'programme':
            out.append(f'<circle cx="{P_[a,0]:.1f}" cy="{P_[a,1]:.1f}" r="{r}" fill="{c}" stroke="#f3f2ee" stroke-width="2"/>')
        else:
            out.append(f'<circle cx="{P_[a,0]:.1f}" cy="{P_[a,1]:.1f}" r="{r}" fill="#f3f2ee" stroke="{c}" stroke-width="3"/>')
        if moved:
            out.append(f'<circle cx="{P_[a,0]:.1f}" cy="{P_[a,1]:.1f}" r="{r + 5}" fill="none" stroke="#1a1a2e" stroke-width="1.2" stroke-dasharray="3 2"/>')
        label = NAME[i].replace(' & ', ' & ').replace('Free Energy Principle & Active Inference', 'Free Energy Principle').replace('Basal Cognition & Diverse Intelligence', 'Basal Cognition').replace('Dynamic Systems Approach to Development', 'Dynamic Systems (development)').replace('Phase Transitions & Critical Phenomena', 'Phase Transitions').replace('Assemblage Theory & New Materialism', 'Assemblage & New Materialism').replace('Planetary Boundaries & Tipping Points', 'Planetary Boundaries').replace('Evolutionary Computation & Swarm Intelligence', 'Evolutionary Computation').replace('Complex Thought & Critical Complexity', 'Complex Thought').replace('Commons & Polycentric Governance', 'Commons').replace('Symbiogenesis & Holobiont Biology', 'Symbiogenesis').replace('Operations Research & Systems Analysis', 'Operations Research').replace('Dissipative Structures & Synergetics', 'Dissipative Structures').replace('Evolutionary Developmental Biology', 'Evo-devo')
        out.append(f'<text x="{P_[a,0] + r + 4:.1f}" y="{P_[a,1] + 4:.1f}" font-size="13" fill="#1a1a2e" paint-order="stroke" stroke="#f3f2ee" stroke-width="3">{label}</text>')
    lx, ly = W - 250, 80
    out.append(f'<text x="{lx}" y="{ly - 30}" font-size="15" font-weight="600" fill="#1a1a2e">Proposed families</text>')
    for k, f in enumerate(PROPOSAL):
        y = ly + k * 28
        out.append(f'<circle cx="{lx + 8}" cy="{y}" r="8" fill="{col[f]}"/><text x="{lx + 24}" y="{y + 5}" font-size="13" fill="#1a1a2e">{f.replace("&", "&amp;")}</text>')
    y = ly + 7 * 28 + 20
    out += [f'<circle cx="{lx + 8}" cy="{y}" r="8" fill="#5c5b55"/><text x="{lx + 24}" y="{y + 5}" font-size="13" fill="#1a1a2e">programme</text>',
            f'<circle cx="{lx + 8}" cy="{y + 26}" r="6" fill="#f3f2ee" stroke="#5c5b55" stroke-width="3"/><text x="{lx + 24}" y="{y + 31}" font-size="13" fill="#1a1a2e">discipline</text>',
            f'<circle cx="{lx + 8}" cy="{y + 52}" r="11" fill="none" stroke="#1a1a2e" stroke-width="1.2" stroke-dasharray="3 2"/><text x="{lx + 24}" y="{y + 57}" font-size="13" fill="#1a1a2e">moves family</text>',
            f'<text x="{lx}" y="{y + 92}" font-size="12" fill="#5c5b55"><tspan x="{lx}">Lines: the 170 strongest ties of the</tspan><tspan x="{lx}" dy="16">evidence graph, width by weight;</tspan><tspan x="{lx}" dy="16">grey between families.</tspan><tspan x="{lx}" dy="16">Layout: force-directed on the same graph.</tspan></text>']
    out.append('</svg>')
    svg = '\n'.join(out).replace(' & ', ' &amp; ')
    open(path_svg, 'w').write(svg)
