import uuid
from sqlalchemy import Column, String, Integer, Float, ForeignKey
from app.db.base import Base

class Resource(Base):
    __tablename__ = "resources"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    type = Column(String) # Boat, Ambulance, Helicopter
    lat = Column(Float, nullable=True)
    lng = Column(Float, nullable=True)
    status = Column(String, default="Available") # Available, Deployed, Maintenance
    current_incident_id = Column(String, ForeignKey("incidents.id"), nullable=True)
