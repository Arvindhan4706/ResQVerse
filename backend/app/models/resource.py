import uuid
from sqlalchemy import Column, String, ForeignKey
from app.db.base import Base

class Resource(Base):
    __tablename__ = "resources"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    name = Column(String, nullable=False)
    type = Column(String, nullable=False)  # Boat, Ambulance, FireTruck, RescueTeam
    status = Column(String, default="Available")  # Available, Deployed, Offline
    assigned_incident_id = Column(String, ForeignKey("incidents.id"), nullable=True)
    location_name = Column(String, nullable=True)  # e.g. "Station 4, Chennai"
