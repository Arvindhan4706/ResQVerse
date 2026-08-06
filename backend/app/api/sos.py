from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.incident import Incident
from pydantic import BaseModel
from typing import List, Optional
from app.services.ai.wrappers import extract_entities_mock, analyze_image_mock, transcribe_audio_mock
from app.services.ai.priority import calculate_priority
from app.services.ai.duplicate_detection import is_duplicate

router = APIRouter()

class SOSCreate(BaseModel):
    description: str
    lat: float
    lng: float
    media_urls: Optional[List[str]] = []

@router.post("/")
async def create_sos_request(sos: SOSCreate, db: Session = Depends(get_db)):
    
    # 1. Check for duplicates in recent incidents (mocked distance check)
    recent_incidents = db.query(Incident).order_by(Incident.created_at.desc()).limit(10).all()
    recent_texts = [i.description for i in recent_incidents if i.description]
    
    if is_duplicate(sos.description, recent_texts):
        return {"status": "duplicate", "message": "Similar incident already reported recently."}

    # 2. AI Processing Pipeline
    # If audio was provided, we would transcribe it here.
    # text_to_analyze = await transcribe_audio_mock(sos.media_urls[1]) if len(sos.media_urls) > 1 else sos.description
    
    ai_summary = await extract_entities_mock(sos.description)
    image_analysis = await analyze_image_mock(sos.media_urls[0] if sos.media_urls else "")
    
    # 3. Priority Engine
    score, level = calculate_priority(ai_summary, image_analysis)

    incident = Incident(
        description=sos.description,
        lat=sos.lat,
        lng=sos.lng,
        media_urls=sos.media_urls,
        priority_score=score,
        priority_level=level,
        ai_summary=ai_summary,
        status="Pending"
    )
    db.add(incident)
    db.commit()
    db.refresh(incident)
    
    return {
        "status": "success", 
        "incident_id": incident.id,
        "priority_level": level,
        "priority_score": score
    }

@router.get("/")
def get_sos_requests(db: Session = Depends(get_db)):
    incidents = db.query(Incident).order_by(Incident.priority_score.desc()).all()
    return [{
        "id": i.id, 
        "description": i.description, 
        "status": i.status,
        "lat": i.lat,
        "lng": i.lng,
        "priority_level": i.priority_level,
        "priority_score": i.priority_score,
        "created_at": i.created_at
    } for i in incidents]
