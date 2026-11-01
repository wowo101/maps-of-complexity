"""Full abstracts of OpenAlex works (free singletons, cached): abs.py W123 W456 ..."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/scripts"))
from common import abstract  # noqa: E402

for w in sys.argv[1:]:
    print("==", w)
    print(abstract(w)[:1500] or "[no abstract]")
