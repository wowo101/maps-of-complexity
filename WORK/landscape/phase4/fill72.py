"""Fills the 25 added top-decile verdicts of Sustainability Transitions 2012-2024 (judged by reading titles and abstracts)."""
import pathlib

V = {25: "c nature-based innovation systems, the innovation-system approach extended",
     26: "c conceptual confusion in technological innovation systems and functionalism",
     27: "a national innovation systems for climate technology transfer, development policy",
     28: "c transition intermediaries in urban experimentation",
     29: "c an urban organic-waste system analysed with socio-technical transition theory",
     30: "c sustainability transitions in the developing world",
     31: "c sustainability transitions in tourism",
     32: "c the policy realities of urban socio-technical transitions",
     33: "u no abstract; abandonment of innovations, nothing decides",
     34: "c transformative social innovation, a framework from the transitions community",
     35: "a crop residues in just circular-economy transitions for smallholders",
     36: "c Slovenia's energy transition with the multi-level perspective",
     37: "c agroecological transition and lock-in, socio-technical transitions",
     38: "c technological innovation systems and their wider context for developing countries",
     39: "a barriers to an e-waste management system in Brazil",
     40: "o multi-level sanitation governance, no transitions concept shown",
     41: "a the legitimacy of plastics-recycling technologies in a circular-economy transition",
     42: "c the material politics of socio-technical transitions in Malmö",
     43: "a no abstract; living labs for product-service systems, keywords name sustainable innovation",
     44: "c transition management for sustainable mobility in South Tyrol",
     45: "c neoliberal energy transitions in Kenya",
     46: "o financial literacy and fintech adoption, technological innovation systems named as a lens in passing",
     47: "a no abstract; public transport regimes and mobility as a service, governance research",
     48: "c the normative dimension of transition management and transformation science",
     49: "c technological diffusion as societal embedding, historical automobile transitions"}
p = pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/top/judgements/72.v4.txt"
out = []
for line in p.read_text().splitlines():
    if "TO JUDGE" in line:
        era, i, _ = line.split(" ", 2)
        line = f"{era} {i} {V[int(i)]}"
    out.append(line)
p.write_text("\n".join(out) + "\n")
print("filled")
