from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.resource import Resource
from app.models.incident import Incident
from app.models.audit_log import AuditLog
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class ResourceCreate(BaseModel):
    name: str
    type: str   # Boat, Ambulance, FireTruck, RescueTeam
    location_name: Optional[str] = None

class ResourceAssign(BaseModel):
    incident_id: str

@router.get("/")
def get_resources(db: Session = Depends(get_db)):
    resources = db.query(Resource).all()
    return resources

@router.post("/")
def create_resource(data: ResourceCreate, db: Session = Depends(get_db)):
    resource = Resource(name=data.name, type=data.type, location_name=data.location_name)
    db.add(resource)
    db.commit()
    db.refresh(resource)
    return resource

@router.put("/{resource_id}/assign")
def assign_resource(resource_id: str, data: ResourceAssign, db: Session = Depends(get_db)):
    resource = db.query(Resource).filter(Resource.id == resource_id).first()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    
    incident = db.query(Incident).filter(Incident.id == data.incident_id).first()
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")

    resource.status = "Deployed"
    resource.assigned_incident_id = data.incident_id

    # Update incident status
    incident.status = "Assigned"

    # Log the action
    log = AuditLog(
        incident_id=data.incident_id,
        action="resource_assigned",
        old_value=resource.status,
        new_value="Deployed",
        changed_by="authority"
    )
    db.add(log)
    db.commit()
    db.refresh(resource)
    return {"status": "success", "resource": resource.name, "incident_id": data.incident_id}

@router.put("/{resource_id}/release")
def release_resource(resource_id: str, db: Session = Depends(get_db)):
    resource = db.query(Resource).filter(Resource.id == resource_id).first()
    if not resource:
        raise HTTPException(status_code=404, detail="Resource not found")
    
    resource.status = "Available"
    resource.assigned_incident_id = None
    db.commit()
    return {"status": "released"}
