import uuid
from sqlalchemy import Column, String, Integer, Float
from app.db.base import Base

class Hospital(Base):
    __tablename__ = "hospitals"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    name = Column(String, index=True)
    contact = Column(String, nullable=True)
    lat = Column(Float, nullable=True)
    lng = Column(Float, nullable=True)
    capacity = Column(Integer, default=0)
    occupied = Column(Integer, default=0)
