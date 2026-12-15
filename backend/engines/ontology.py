"""Lab name and unit standardisation, with LOINC codes."""
import re

# name: (LOINC, aliases regex, alternate unit, factor to standard unit)
TESTS = {
    "LDL": ("13457-7", r"\bLDL\b(?!\s*/)", "mmol/l", 38.67),
    "ApoB": ("1884-6", r"\bapo(lipoprotein)?[\s-]*B\b", "g/l", 100),
    "HbA1c": ("4548-4", r"\bHbA1c\b|glycated ha?emoglobin", None, 1),
    "Glucose (fasting)": ("1558-6", r"fasting (blood |plasma )?(glucose|sugar)|glucose[, ]+fasting", "mmol/l", 18.02),
    "Vitamin D": ("1989-3", r"vitamin[\s-]*D(3)?\b", "nmol/l", 0.4006),
    "Vitamin B12": ("2132-9", r"vitamin[\s-]*B[\s-]*12", "pmol/l", 1.355),
    "ALT (SGPT)": ("1742-6", r"\bSGPT\b|\bALT\b|alanine aminotransferase", None, 1),
    "Creatinine": ("2160-0", r"\bcreatinine\b(?!\s*(clearance|ratio))", "µmol/l", 0.01131),
    "hs-CRP": ("30522-7", r"\bhs[\s-]*CRP\b|high sensitivity c[\s-]*reactive", None, 1),
    "TSH": ("3016-3", r"\bTSH\b|thyroid stimulating hormone", None, 1),
}

def parse(text: str) -> list[dict]:
    found = {}
    for raw in text.splitlines():
        if re.search(r"ratio|urine|[<>]\s*\d+(\.\d+)?\s+[a-zµ]", raw, re.I):
            continue
        line = re.sub(r"(?<=\d),(?=\d{3})", "", raw)
        line = re.sub(r"25[\s-]*(OH|hydroxy)", "", line, flags=re.I)
        for name, (loinc, alias, alt, factor) in TESTS.items():
            hit = re.search(alias, line, re.I)
            if not hit or name in found:
                continue
            rest = line[hit.end():]
            num = re.search(r"(?<![\w.])\d+(\.\d+)?(?![\w.])", rest)
            if not num:
                continue
            value = float(num.group())
            if alt and alt in rest.lower().replace("μ", "µ").replace("umol", "µmol"):
                value = round(value * factor, 2)
            if name == "HbA1c" and not 3 <= value <= 20:
                continue
            found[name] = {"name": name, "value": value, "loinc": loinc}
    return list(found.values())
