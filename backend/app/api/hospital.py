from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.hospital import Hospital
from pydantic import BaseModel

router = APIRouter()

class HospitalUpdate(BaseModel):
    capacity: int
    occupied: int

@router.get("/")
def get_hospitals(db: Session = Depends(get_db)):
    hospitals = db.query(Hospital).all()
    return hospitals

@router.put("/{hospital_id}")
def update_hospital(hospital_id: str, data: HospitalUpdate, db: Session = Depends(get_db)):
    hospital = db.query(Hospital).filter(Hospital.id == hospital_id).first()
    if not hospital:
        # For hackathon/MVP, if it doesn't exist, let's just create a dummy one on the fly
        hospital = Hospital(id=hospital_id, name="General Hospital (Mock)", capacity=data.capacity, occupied=data.occupied)
        db.add(hospital)
    else:
        hospital.capacity = data.capacity
        hospital.occupied = data.occupied
        
    db.commit()
    db.refresh(hospital)
    return hospital
