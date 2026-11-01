"""Hand-built seven-family schemes against the proposal, on today's graph and the corrected one with the proposed ties.

Run: python3 -I WORK/landscape/families-revisited/schemes.py > WORK/landscape/families-revisited/schemes.txt
"""
import collections, pathlib, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import recompute as RC  # noqa: E402
F = RC.F

P = F.PROPOSAL
MIND = [29, 53, 16, 18, 12, 39]
CYB = [1, 13, 14, 2, 3, 59, 34]
rest = lambda *drop: {k: v for k, v in P.items() if k not in drop}
X = {**rest('Cybernetics & Mind', 'Systems Science & Practice', 'Social & Organisational Complexity'),
     'Cybernetics & Information': CYB, 'Mind & Cognition': MIND,
     'Systems & Social Complexity': P['Systems Science & Practice'] + P['Social & Organisational Complexity']}

K = F.ALTERNATIVES['seven: Cybernetics & Systems kept, Mind apart']


def move(s, i, to):
    s = {k: [x for x in v if x != i] for k, v in s.items()}
    s[to] = s[to] + [i]
    return s


SCHEMES = {
    'proposal': P,
    'K: proposal, Cybernetics & Systems kept, Mind apart': K,
    'X: Cybernetics & Information | Mind | Systems & Social Complexity': X,
    'X, Cognitive Science and Neural Networks in Mind': move(move(X, 59, 'Mind & Cognition'), 34, 'Mind & Cognition'),
    'X, Control Theory in Dynamics': move(X, 2, 'Dynamics & Self-Organisation'),
    'X, Autopoiesis in Cybernetics': move(X, 29, 'Cybernetics & Information'),
    'X, Systems Biology in Symbiosis & Relational': move(X, 57, 'Symbiosis & Relational Ontologies'),
    'X, Systems Biology in Cybernetics': move(X, 57, 'Cybernetics & Information'),
    'X, Systems Biology in Dynamics': move(X, 57, 'Dynamics & Self-Organisation'),
    'X, Population Genetics in Symbiosis & Relational': move(X, 55, 'Symbiosis & Relational Ontologies'),
    'X, Social Systems Theory in Systems & Social': move(X, 14, 'Systems & Social Complexity'),
    'K, Systems Biology in Cybernetics & Systems (recommended)': move(K, 57, 'Cybernetics & Systems'),
    'K, Systems Biology in Symbiosis & Relational': move(K, 57, 'Symbiosis & Relational Ontologies'),
    'K, Systems Biology in Symbiosis & Relational, Information Theory in Mind': move(move(K, 57, 'Symbiosis & Relational Ontologies'), 3, 'Mind & Cognition'),
    'K, Systems Biology and Population Genetics in Symbiosis & Relational': move(move(K, 57, 'Symbiosis & Relational Ontologies'), 55, 'Symbiosis & Relational Ontologies'),
}
RECOMMENDED = SCHEMES['K, Systems Biology in Cybernetics & Systems (recommended)']


def main():
    for vname, kw in (('as is', {}), ('+ ties', dict(corrected=True, ties=True)), ('+ critique 0.3', dict(corrected=True, ties=True, critique=0.3))):
        E, _ = RC.graph(**kw)
        G = {'evidence': E, 'audit': F.influences(F.LAYOUT_TYPES) + F.audit_works(), 'strength': F.influences({k: 1 for k in F.LAYOUT_TYPES})}
        print(f'\n## {vname}\n')
        print('| scheme | Q evidence | Q audit | Q strength | entries under 0.25 inside (evidence) |')
        print('|---|---|---|---|---|')
        for n, g in SCHEMES.items():
            e = F.evaluate(F.scheme(g), G)
            print(f'| {n} | {e["evidence"]["Q"]:.3f} | {e["audit"]["Q"]:.3f} | {e["strength"]["Q"]:.3f} | {", ".join(f"{a} {b}" for a, b in e["evidence"]["low"]) or "none"} |')
        for title, g in (('X', X), ('recommended', RECOMMENDED)):
            s = F.scheme(g)
            print(f'\n{title}: internal shares (evidence)')
            for f, v in F.evaluate(s, {'e': E})['e']['internal'].items():
                ms = [i for i in F.IDS if s[i] == f]
                dn, hops, unc = RC.density(E, ms)
                print(f'  {f}: {v:.2f}; {len(ms)} members, pairs tied {dn:.2f}, mean hops {hops:.2f}')
        s = F.scheme(RECOMMENDED)
        print('\nshares per recommended family')
        for i in (14, 1, 13, 29, 2, 3, 59, 34, 57, 55, 58, 10):
            a = F.IX[i]
            sh = collections.Counter()
            for b in range(F.N): sh[s[F.IDS[b]]] += E[a, b] / E[a].sum()
            print(f'- {F.NAME[i]} (in {s[i]}): ' + ', '.join(f'{k} {v:.2f}' for k, v in sh.most_common() if v >= 0.01))


if __name__ == '__main__':
    main()
