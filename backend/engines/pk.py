"""First-order elimination: C(t) = C0 * exp(-ln2 * t / half_life)."""
def remaining(dose: float, half_life: float, hours: float) -> dict:
    fraction = 0.5 ** (hours / half_life)
    return {"remaining_mg": round(dose * fraction, 2), "percent": round(fraction * 100, 1)}
