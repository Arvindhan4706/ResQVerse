import uuid
from sqlalchemy import Column, String, DateTime
from sqlalchemy.sql import func
from app.db.base import Base

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    incident_id = Column(String, nullable=True)
    changed_by = Column(String, nullable=True, default="system")  # user id or "system"
    action = Column(String, nullable=False)   # e.g. "status_changed", "resource_assigned"
    old_value = Column(String, nullable=True)
    new_value = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
