"""The families recomputed after the corrections and proposed ties of families-revisited.md.

Run: python3 -I WORK/landscape/families-revisited/recompute.py > WORK/landscape/families-revisited/recompute.txt
Builds on WORK/landscape/categories/families.py (imported, its data patched in memory; nothing
is written to src/data/). Variants:
  as is       today's data, the proposal's evidence graph
  corrected   C1 Luhmann's affiliation with Autopoiesis & Enactivism dropped, C2 work 64 no longer
              touches Social Systems Theory, C3 the Cybernetics / Second-order Cybernetics
              overlap (query nesting) zeroed
  + ties      corrected, with the proposed influences A1-A4
  + left-out  + ties, with the documented influences the record left out at strength 4 or less
  + critique  + ties, critique binding at 0.3 (the layout's weight) instead of 0
No network.
"""
import collections, copy, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'categories'))
sys.path.insert(0, str(HERE))
import families as F  # noqa: E402
import old_clustering as O  # noqa: E402
import numpy as np  # noqa: E402

R0, PE0, WK0 = copy.deepcopy(F.R), copy.deepcopy(F.PE), copy.deepcopy(F.WK)

# Proposed influences, sourced in families-revisited.md section 3 (ids are placeholders)
PROPOSED = [
    dict(id=901, source_id=1, target_id=14, strength=5, type='Foundation', year=1967),        # A1 Buckley 1967 p. vii; Parsons 1966
    dict(id=902, source_id=1, target_id=4, strength=5, type='Synthesis', year=1956),         # A2 Boulding 1956, the cybernetic level
    dict(id=903, source_id=20, target_id=57, strength=6, type='Application', year=1998),     # A3 Borisuk & Tyson 1998; Kitano 2002
    dict(id=904, source_id=57, target_id=39, strength=5, type='Application', year=2021),     # A4 Biswas, Manicka, Hoel & Levin 2021
]
# Documented, left out at strength 4 or less (docs/data-review.md section 5, "Documented at strength 4 or less")
LEFT_OUT = [(38, 41), (41, 27), (26, 41), (1, 45), (22, 32), (28, 48), (14, 48), (17, 51), (24, 51), (7, 51), (7, 50),
            (10, 49), (8, 46)]


def patch(corrected=False, ties=False, left_out=False):
    R, PE, WK = copy.deepcopy(R0), copy.deepcopy(PE0), copy.deepcopy(WK0)
    if corrected:
        for p in PE:
            if p['name'] == 'Niklas Luhmann':
                p['affiliations'] = [a for a in p['affiliations'] if a['paradigm_id'] != 29]
        for w in WK:
            if w['id'] == 64: w['touches'] = [t for t in w['touches'] if t != 14]
    if ties: R += copy.deepcopy(PROPOSED)
    if left_out:
        R += [dict(id=950 + k, source_id=a, target_id=b, strength=4, type='Foundation', year=2000) for k, (a, b) in enumerate(LEFT_OUT)]
    F.R, F.PE, F.WK = R, PE, WK


def graph(corrected=False, ties=False, left_out=False, critique=0.0):
    patch(corrected, ties, left_out)
    sig = F.signals(types={**F.BINDING, 'Critique': critique})
    if corrected:  # C3: Second-order Cybernetics' query is nested in Cybernetics' (relationship 11: vocabulary overlap 50 %)
        a, b = F.IX[1], F.IX[13]
        sig['overlap'][a, b] = sig['overlap'][b, a] = 0
    return F.combine(sig), sig


VARIANTS = {
    'as is': dict(),
    'corrected': dict(corrected=True),
    '+ ties': dict(corrected=True, ties=True),
    '+ left-out': dict(corrected=True, ties=True, left_out=True),
    '+ critique 0.3': dict(corrected=True, ties=True, critique=0.3),
}

FOCUS = [14, 1, 13, 29, 53, 16, 18, 12, 39, 2, 3, 59, 34, 57, 55, 58]


def consensus_runs(A, seeds=200):
    pooled = []
    for r in (0.9, 1.0, 1.1, 1.2, 1.3):
        rng = np.random.default_rng(int(r * 100))
        pooled += [F.louvain(A, r, rng) for _ in range(seeds)]
    return F.coassign(pooled)


# Schemes to compare
SEP26 = {  # the seven of 2026-09-26 (spec 2026-09-26-data-expansion-design.md, section 2), today's entries placed in it
    'Cybernetics & Systems': [1, 2, 4, 5, 6, 13, 14, 37],
    'Dynamics & Self-Organisation': [3, 8, 17, 20, 21, 22, 24, 28, 65],
    'Complex Systems': [7, 9, 10, 30, 31, 33, 52, 64, 58],
    'Computational Modelling': [11, 26, 27, 34, 60],
    'Mind & Cognition': [12, 16, 18, 29, 39, 53, 59],
    'Living & Earth Systems': [32, 38, 40, 41, 42, 43, 44, 54, 55, 56, 57, 61, 63, 62],
    'Social & Relational Complexity': [45, 46, 47, 48, 49, 50, 51],
}
RECOMMENDED = {  # families-revisited.md: the proposal with Cybernetics & Systems kept, Mind apart, Systems Biology with the systems lineage
    'Cybernetics & Systems': [1, 13, 14, 4, 5, 6, 2, 3, 37, 57],
    'Mind & Cognition': [29, 53, 16, 18, 12, 39, 59, 34],
    'Dynamics & Self-Organisation': [20, 21, 8, 22, 24, 28, 17, 65],
    'Complex Systems': [7, 9, 10, 11, 26, 27, 33, 60, 64, 31, 30, 55, 58],
    'Social & Organisational Complexity': [48, 49, 50, 51],
    'Ecology & Earth Systems': [32, 38, 42, 43, 63, 52, 54, 44],
    'Symbiosis & Relational Ontologies': [40, 41, 45, 46, 47, 62, 61, 56],
}
ALT_SCHEMES = {
    'current seven': F.current(),
    'proposal': F.scheme(F.PROPOSAL),
    'proposal, Cybernetics & Systems kept, Mind apart': F.scheme(F.ALTERNATIVES['seven: Cybernetics & Systems kept, Mind apart']),
    'the seven of 2026-09-26': F.scheme(SEP26),
    'recommended': F.scheme(RECOMMENDED),
    'recommended, Information Theory in Mind': F.scheme({**RECOMMENDED,
        'Mind & Cognition': RECOMMENDED['Mind & Cognition'] + [3],
        'Cybernetics & Systems': [i for i in RECOMMENDED['Cybernetics & Systems'] if i != 3]}),
    'recommended, Systems Biology in Complex Systems': F.scheme({**RECOMMENDED,
        'Complex Systems': RECOMMENDED['Complex Systems'] + [57],
        'Cybernetics & Systems': [i for i in RECOMMENDED['Cybernetics & Systems'] if i != 57]}),
    'recommended, Population Genetics in Symbiosis & Relational': F.scheme({**RECOMMENDED,
        'Symbiosis & Relational Ontologies': RECOMMENDED['Symbiosis & Relational Ontologies'] + [55],
        'Complex Systems': [i for i in RECOMMENDED['Complex Systems'] if i != 55]}),
    'recommended, Autopoiesis with Cybernetics': F.scheme({**RECOMMENDED,
        'Cybernetics & Systems': RECOMMENDED['Cybernetics & Systems'] + [29],
        'Mind & Cognition': [i for i in RECOMMENDED['Mind & Cognition'] if i != 29]}),
}


def density(A, members):
    """Share of member pairs with any direct tie, and the mean shortest path in hops."""
    ix = [F.IX[i] for i in members]
    sub = A[np.ix_(ix, ix)] > 0
    n = len(ix)
    pairs = n * (n - 1) / 2
    d = np.full((n, n), np.inf)
    for s in range(n):
        d[s, s] = 0
        frontier = [s]
        while frontier:
            nxt = []
            for u in frontier:
                for v in np.nonzero(sub[u])[0]:
                    if d[s, v] == np.inf: d[s, v] = d[s, u] + 1; nxt.append(v)
            frontier = nxt
    iu = np.triu_indices(n, 1)
    return sub[iu].sum() / pairs, float(np.mean(d[iu][np.isfinite(d[iu])])), int(np.isinf(d[iu]).sum())


def main():
    print('# Recomputed families\n')
    focus_rows = collections.defaultdict(dict)
    for vname, kw in VARIANTS.items():
        E, sig = graph(**kw)
        C = consensus_runs(E)
        print(f'\n## {vname}\n')
        for k in (6, 7, 8):
            lab, _ = F.consensus(C, k)
            print(f'consensus k={k}, Q {F.modularity(E, lab):.3f}:')
            for c, ms in sorted(F.describe(lab).items(), key=lambda x: -len(x[1])):
                sub = [F.IX[i] for i in ms]
                coh = C[np.ix_(sub, sub)][np.triu_indices(len(sub), 1)].mean() if len(sub) > 1 else 1
                print(f'- ({coh:.2f}) ' + ', '.join(F.NAME[i] + ('*' if F.KIND[i] == 'discipline' else '') for i in ms))
            print()
        mind = [F.IX[i] for i in (16, 18, 12, 39)]
        for i in FOCUS:
            a = F.IX[i]
            focus_rows[i][vname] = (C[a, F.IX[1]], C[a, F.IX[14]], C[a, F.IX[29]], C[a, mind].mean(), C[a, F.IX[4]], C[a, F.IX[10]], C[a, F.IX[7]])
        print('| scheme | Q evidence | entries under 0.25 inside | lowest internal share |')
        print('|---|---|---|---|')
        for sn, s in ALT_SCHEMES.items():
            e = F.evaluate(s, {'evidence': E})['evidence']
            low = min(e['internal'].items(), key=lambda x: x[1])
            print(f'| {sn} | {e["Q"]:.3f} | {len(e["low"])} ({", ".join(f"{n} {v}" for n, v in e["low"])}) | {low[0]} {low[1]:.2f} |')
        if vname in ('as is', '+ ties'):
            print('\nfamily cohesion: share of member pairs tied directly, mean hops between members, pairs unconnected inside')
            for sn in ('proposal', 'recommended'):
                s = ALT_SCHEMES[sn]
                for fam in sorted(set(s.values())):
                    ms = [i for i in F.IDS if s[i] == fam]
                    dn, hops, unc = density(E, ms)
                    print(f'  {sn} | {fam} | {len(ms)} | {dn:.2f} | {hops:.2f} | {unc}')
    print('\n## Co-assignment of the focus entries (with Cybernetics, Social Systems Theory, Autopoiesis, the Mind core of BB/PP/FEP/DI, GST, Network Science, Complexity Science)\n')
    print('| entry | variant | Cyb | SST | Autop. | Mind core | GST | NetSci | CompSci |')
    print('|---|---|---|---|---|---|---|---|---|')
    for i in FOCUS:
        for vname, row in focus_rows[i].items():
            print(f'| {F.NAME[i]} | {vname} | ' + ' | '.join(f'{x:.2f}' for x in row) + ' |')

    print('\n## The older logic: the timeline\'s deterministic Louvain (layout affinities: influences by type, works 0.5)\n')
    for vname, kw in (('as is', {}), ('+ ties', dict(corrected=True, ties=True)), ('+ left-out', dict(corrected=True, ties=True, left_out=True))):
        patch(kw.get('corrected', False), kw.get('ties', False), kw.get('left_out', False))
        for res in (1.0, 1.2):
            com = O.communities(F.IDS, O.affinities(F.P, F.R, F.WK), res)
            g = collections.defaultdict(list)
            for x, c in com.items(): g[c].append(x)
            print(f'### {vname}, resolution {res}')
            for c, ms in sorted(g.items()):
                print(f'- ' + ', '.join(F.NAME[x] + ('*' if F.KIND[x] == 'discipline' else '') for x in ms))
            print()


if __name__ == '__main__':
    main()
