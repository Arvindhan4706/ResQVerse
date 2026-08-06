import uuid
from sqlalchemy import Column, String
from app.db.base import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String, unique=True, index=True, nullable=True)
    role = Column(String, nullable=False, default="citizen") # citizen, authority, team, hospital, shelter, admin
    firebase_uid = Column(String, unique=True, index=True)
