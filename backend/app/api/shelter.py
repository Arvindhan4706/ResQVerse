from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.shelter import Shelter
from pydantic import BaseModel

router = APIRouter()

class ShelterUpdate(BaseModel):
    capacity: int
    occupied: int

@router.get("/")
def get_shelters(db: Session = Depends(get_db)):
    shelters = db.query(Shelter).all()
    return shelters

@router.put("/{shelter_id}")
def update_shelter(shelter_id: str, data: ShelterUpdate, db: Session = Depends(get_db)):
    shelter = db.query(Shelter).filter(Shelter.id == shelter_id).first()
    if not shelter:
        # Mock creation for MVP
        shelter = Shelter(id=shelter_id, name="City Relief Shelter (Mock)", capacity=data.capacity, occupied=data.occupied)
        db.add(shelter)
    else:
        shelter.capacity = data.capacity
        shelter.occupied = data.occupied
        
    db.commit()
    db.refresh(shelter)
    return shelter
