"""Adds the three programmes' first queries to WORK/importance/biblio/queries.json (status draft until judged)."""
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "importance/biblio/scripts"))
from common import load, save  # noqa: E402

Q = {
    "70": ("Network Approach to Psychopathology",
           '(("symptom network" OR "symptom networks" OR "network psychometrics" OR "psychological network" OR "psychological networks" OR "network approach to psychopathology" OR "network theory of mental disorders" OR "network perspective on psychopathology" OR "bridge symptom" OR "bridge symptoms" OR ("network analysis" AND (symptom OR symptoms) AND (psychopathology OR depression OR depressive OR anxiety OR PTSD OR posttraumatic OR "post-traumatic" OR psychosis OR psychotic OR schizophrenia OR "mental disorder" OR "mental disorders" OR "mental health")) OR ("critical slowing down" AND (depression OR depressive OR mood OR psychopathology OR "mental disorder" OR "mental disorders")) OR ("Ising model" AND (symptoms OR psychopathology OR psychological))) NOT ("functional connectivity" OR fMRI OR "resting-state" OR "resting state" OR connectome OR EEG OR "brain network" OR "brain networks" OR "default mode" OR "co-expression" OR coexpression OR WGCNA OR "network pharmacology" OR "protein-protein"))',
           ["symptom networks", "network psychometrics", "network approach to psychopathology"]),
    "71": ("Dynamical Disease & Physiological Complexity",
           '"dynamical disease" OR "dynamical diseases" OR "physiological complexity" OR "physiologic complexity" OR "fractal physiology" OR "network physiology" OR ("loss of complexity" AND (aging OR ageing OR disease OR frailty OR physiological OR physiologic OR "heart rate")) OR ("heart rate variability" AND (fractal OR multifractal OR "detrended fluctuation" OR "approximate entropy" OR "sample entropy" OR "multiscale entropy" OR "nonlinear dynamics" OR chaos OR chaotic)) OR ("detrended fluctuation analysis" AND (heartbeat OR "heart rate" OR gait OR "stride interval" OR physiological OR physiologic OR EEG OR "postural sway")) OR (("multiscale entropy" OR "approximate entropy" OR "sample entropy") AND (physiological OR physiologic OR "heart rate" OR heartbeat OR gait OR "postural sway" OR "blood pressure" OR EEG)) OR ("Mackey-Glass" AND (physiological OR hematopoiesis OR haematopoiesis OR "blood cell" OR respiration OR disease))',
           ["dynamical diseases", "physiological complexity", "fractal physiology", "detrended fluctuation analysis"]),
    "72": ("Sustainability Transitions",
           '"sustainability transition" OR "sustainability transitions" OR "socio-technical transition" OR "socio-technical transitions" OR "sociotechnical transition" OR "sociotechnical transitions" OR "strategic niche management" OR "socio-technical regime" OR "socio-technical regimes" OR "sociotechnical regime" OR "sociotechnical regimes" OR ("transition management" AND (sustainability OR sustainable OR transitions OR "transition arena" OR Loorbach OR Rotmans OR "system innovation")) OR ("multi-level perspective" AND (transition OR transitions OR regime OR regimes OR niche OR niches)) OR (("technological innovation system" OR "technological innovation systems") AND (transition OR transitions OR sustainability OR sustainable OR renewable OR "system functions"))',
           ["sustainability transitions", "socio-technical transitions", "transition management", "strategic niche management", "multi-level perspective"]),
}
q = load("queries.json")
for pid, (name, query, ngram) in Q.items():
    assert pid not in q and "," not in query
    q[pid] = {"name": name, "query": query, "filter": None, "ngram": ngram, "history": [], "version": 1, "status": "draft"}
save("queries.json", q)
print("added", list(Q))
