"""The refined clauses tried in the language round (printed for refine_check.py)."""
import sys

AUTOPOIETIC = ('"autopoietic social" OR "social autopoiesis" OR "autopoiesis of social" OR "autopoietic law" OR '
               '"legal autopoiesis" OR "autopoiesis of law" OR "autopoietic theory of law" OR '
               '"autopoietic system of communication" OR "autopoietic communication"')
SOCIAL = ('(Gesellschaft OR gesellschaftlichen OR Kommunikation OR Soziologie OR soziologische OR soziologischen OR '
          'Luhmann OR Autopoiesis OR autopoietisch OR autopoietische OR autopoietischen OR Funktionssysteme OR Differenzierung)')
SST_DE2 = ('"soziale Systeme" OR "sozialer Systeme" OR "sozialen Systemen" OR "sozialen Systeme" OR '
           '"funktionale Differenzierung" OR "funktionaler Differenzierung" OR "funktional differenzierte" OR '
           '"funktional differenzierten" OR "funktional differenzierter" OR "Beobachtung zweiter Ordnung" OR '
           '"Beobachter zweiter Ordnung" OR ((Funktionssystem OR Funktionssysteme OR Funktionssystems OR Funktionssystemen OR '
           'systemtheoretisch OR systemtheoretische OR systemtheoretischen OR systemtheoretischer OR systemtheoretisches OR '
           f'Systemtheorie OR Weltgesellschaft) AND {SOCIAL})')
CLAUSES = {"sst2": f"({SST_DE2}) OR ({AUTOPOIETIC})"}
if __name__ == "__main__":
    print(CLAUSES[sys.argv[1]])
