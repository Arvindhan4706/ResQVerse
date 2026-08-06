import uuid
from sqlalchemy import Column, String, Integer, Float, ForeignKey, DateTime, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.db.base import Base

class Incident(Base):
    __tablename__ = "incidents"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    reporter_id = Column(String, ForeignKey("users.id"))
    lat = Column(Float, nullable=True)
    lng = Column(Float, nullable=True)
    description = Column(String, nullable=True)
    media_urls = Column(JSON, nullable=True) # list of URLs (images/audio)
    priority_score = Column(Integer, default=0)
    priority_level = Column(String, default="Low") # Critical, High, Medium, Low
    status = Column(String, default="Pending") # Pending, Assigned, In Progress, Resolved
    ai_summary = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
