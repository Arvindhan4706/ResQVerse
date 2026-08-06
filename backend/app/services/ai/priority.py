def calculate_priority(ai_summary: dict, image_analysis: dict) -> tuple[int, str]:
    """
    Calculates Priority Score (0-100) and Level based on the Decision Tree.
    """
    score = 50 # Base Score

    # NLP Analysis factors
    if "child" in str(ai_summary.get("medical_condition", "")).lower():
        score += 20
    if "elderly" in str(ai_summary.get("medical_condition", "")).lower():
        score += 15
    if ai_summary.get("injuries"):
        score += 25
    if ai_summary.get("urgency") == "immediate":
        score += 30

    # Vision Analysis factors (Water Level)
    water_level = image_analysis.get("water_level", "low")
    if water_level == "high":
        score += 25
    elif water_level == "medium":
        score += 15
    else:
        score += 5

    # Cap at 100
    score = min(100, score)

    # Determine Level
    if score >= 80:
        level = "Critical"
    elif score >= 60:
        level = "High"
    else:
        level = "Medium"

    return score, level
