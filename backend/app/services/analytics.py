from sqlalchemy.orm import Session
from app.models.incident import Incident
from app.models.resource import Resource
from app.models.hospital import Hospital
from app.models.shelter import Shelter

def get_dashboard_stats(db: Session) -> dict:
    total = db.query(Incident).count()
    critical = db.query(Incident).filter(Incident.priority_level == "Critical").count()
    high = db.query(Incident).filter(Incident.priority_level == "High").count()
    pending = db.query(Incident).filter(Incident.status == "Pending").count()
    in_progress = db.query(Incident).filter(Incident.status == "In Progress").count()
    resolved = db.query(Incident).filter(Incident.status == "Resolved").count()
    
    teams_deployed = db.query(Resource).filter(Resource.status == "Deployed").count()
    teams_available = db.query(Resource).filter(Resource.status == "Available").count()
    
    hospitals = db.query(Hospital).all()
    hospitals_near_capacity = sum(
        1 for h in hospitals 
        if h.capacity and h.occupied and (h.occupied / h.capacity) >= 0.85
    )
    
    shelters = db.query(Shelter).all()
    shelters_near_capacity = sum(
        1 for s in shelters 
        if s.capacity and s.occupied and (s.occupied / s.capacity) >= 0.85
    )

    return {
        "incidents": {
            "total": total,
            "critical": critical,
            "high": high,
            "pending": pending,
            "in_progress": in_progress,
            "resolved": resolved,
        },
        "resources": {
            "deployed": teams_deployed,
            "available": teams_available,
        },
        "hospitals_near_capacity": hospitals_near_capacity,
        "shelters_near_capacity": shelters_near_capacity,
    }
