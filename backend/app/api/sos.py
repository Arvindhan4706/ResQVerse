from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.incident import Incident
from pydantic import BaseModel
from typing import List, Optional

router = APIRouter()

class SOSCreate(BaseModel):
    description: str
    lat: float
    lng: float
    media_urls: Optional[List[str]] = []

@router.post("/")
def create_sos_request(sos: SOSCreate, db: Session = Depends(get_db)):
    incident = Incident(
        description=sos.description,
        lat=sos.lat,
        lng=sos.lng,
        media_urls=sos.media_urls
    )
    db.add(incident)
    db.commit()
    db.refresh(incident)
    
    return {"status": "success", "incident_id": incident.id}

@router.get("/")
def get_sos_requests(db: Session = Depends(get_db)):
    incidents = db.query(Incident).all()
    # To return GeoJSON or coordinates, we need to extract from PostGIS
    return [{"id": i.id, "description": i.description, "status": i.status} for i in incidents]
