"""The language round's query bumps, run once (Wolfgang, 2026-10-22): Social Systems Theory adds its German terms and
the autopoietic social and legal terms; Second-order Cybernetics adds its German terms. Calls bump_query.py --add."""
import pathlib, subprocess, sys
B = pathlib.Path(__file__).resolve().parents[2] / "biblio"
sys.path.insert(0, str(B / "scripts"))
from languages import SST_DE, PROBES  # noqa: E402

AUTOPOIETIC = ('"autopoietic social" OR "social autopoiesis" OR "autopoiesis of social" OR "autopoietic law" OR '
               '"legal autopoiesis" OR "autopoiesis of law" OR "autopoietic theory of law" OR '
               '"autopoietic system of communication" OR "autopoietic communication"')
BUMPS = {
    "14": (f"({SST_DE}) OR ({AUTOPOIETIC})",
           "the language round (2026-10-22): the German school's terms (de.wikipedia, Systemtheorie (Luhmann)) and the "
           "autopoietic social and legal terms (Luhmann 1986, Teubner's autopoietic law; Rogowski 2007, p. 2677), German a "
           "school of real size (WORK/importance/languages/README.md)"),
    "13": (PROBES[("13", "de")][0],
           "the language round (2026-10-22): the German terms of radical constructivism and second-order cybernetics "
           "(de.wikipedia, Radikaler Konstruktivismus; Kybernetik zweiter Ordnung), German a school of real size "
           "(WORK/importance/languages/README.md)"),
}
for pid in sys.argv[1:]:
    clause, reason = BUMPS[pid]
    subprocess.run([sys.executable, "-I", str(B / "scripts/bump_query.py"), pid, "--add", clause, reason], check=True, cwd=B)
