from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.incident import Incident
from app.models.audit_log import AuditLog
from app.models.resource import Resource
from pydantic import BaseModel
from typing import List, Optional
from app.services.ai.wrappers import extract_entities_mock, analyze_image_mock
from app.services.ai.priority import calculate_priority
from app.services.ai.duplicate_detection import is_duplicate

router = APIRouter()

VALID_STATUSES = ["Pending", "Assigned", "In Progress", "Resolved", "Closed"]

class SOSCreate(BaseModel):
    description: str
    lat: float
    lng: float
    media_urls: Optional[List[str]] = []

class StatusUpdate(BaseModel):
    status: str

@router.post("/")
async def create_sos_request(sos: SOSCreate, db: Session = Depends(get_db)):
    # 1. Duplicate check
    recent_incidents = db.query(Incident).order_by(Incident.created_at.desc()).limit(10).all()
    recent_texts = [i.description for i in recent_incidents if i.description]
    
    if is_duplicate(sos.description, recent_texts):
        return {"status": "duplicate", "message": "Similar incident already reported recently."}

    # 2. AI Processing Pipeline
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

    # 4. Audit log
    log = AuditLog(
        incident_id=incident.id,
        action="incident_created",
        new_value="Pending",
        changed_by="citizen"
    )
    db.add(log)
    db.commit()
    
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
        "ai_summary": i.ai_summary,
        "media_urls": i.media_urls,
        "created_at": i.created_at
    } for i in incidents]

@router.get("/{incident_id}")
def get_incident(incident_id: str, db: Session = Depends(get_db)):
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    
    # Get assigned resources
    assigned_resources = db.query(Resource).filter(
        Resource.assigned_incident_id == incident_id
    ).all()
    
    # Get audit trail
    audit_trail = db.query(AuditLog).filter(
        AuditLog.incident_id == incident_id
    ).order_by(AuditLog.created_at.asc()).all()

    return {
        "id": incident.id,
        "description": incident.description,
        "status": incident.status,
        "lat": incident.lat,
        "lng": incident.lng,
        "priority_level": incident.priority_level,
        "priority_score": incident.priority_score,
        "ai_summary": incident.ai_summary,
        "media_urls": incident.media_urls,
        "created_at": incident.created_at,
        "updated_at": incident.updated_at,
        "assigned_resources": [{"id": r.id, "name": r.name, "type": r.type} for r in assigned_resources],
        "timeline": [{"action": a.action, "old": a.old_value, "new": a.new_value, "at": a.created_at} for a in audit_trail],
    }

@router.put("/{incident_id}/status")
def update_incident_status(incident_id: str, data: StatusUpdate, db: Session = Depends(get_db)):
    if data.status not in VALID_STATUSES:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {VALID_STATUSES}")
    
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")

    old_status = incident.status
    incident.status = data.status
    
    log = AuditLog(
        incident_id=incident_id,
        action="status_changed",
        old_value=old_status,
        new_value=data.status,
        changed_by="authority"
    )
    db.add(log)
    db.commit()
    db.refresh(incident)
    
    return {"status": "updated", "incident_id": incident_id, "new_status": incident.status}
