import json

async def transcribe_audio_mock(audio_url: str) -> str:
    # Stub for OpenAI Whisper
    return "Help, flood water entered our house, we are trapped on the first floor. Grandmother needs medical attention."

async def extract_entities_mock(text: str) -> dict:
    # Stub for Gemini 1.5 NLP extraction
    return {
        "victims": 3,
        "injuries": True,
        "hazards": ["flood"],
        "urgency": "immediate",
        "medical_condition": "elderly requiring attention"
    }

async def analyze_image_mock(image_url: str) -> dict:
    # Stub for YOLO11 Vision Model
    return {
        "water_level": "high",
        "people_detected": 3,
        "vehicles": 1,
        "damage": "severe",
        "blocked_road": True
    }
