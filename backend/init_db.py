from app.db.session import engine
from app.db.base import Base
from app import models  # noqa: F401 — import all models so SQLAlchemy registers them

print("Creating all tables...")
Base.metadata.create_all(bind=engine)

# Seed mock resources if table is empty
from app.db.session import SessionLocal
from app.models.resource import Resource

db = SessionLocal()
try:
    if db.query(Resource).count() == 0:
        mock_resources = [
            Resource(name="Rescue Boat Alpha", type="Boat", location_name="Station 1, Marina"),
            Resource(name="Rescue Boat Bravo", type="Boat", location_name="Station 2, Harbor"),
            Resource(name="Ambulance Unit 01", type="Ambulance", location_name="General Hospital"),
            Resource(name="Ambulance Unit 02", type="Ambulance", location_name="City Hospital"),
            Resource(name="Fire Team Delta", type="FireTruck", location_name="Station 3, North"),
            Resource(name="Swift Rescue Team A", type="RescueTeam", location_name="HQ Base"),
            Resource(name="Swift Rescue Team B", type="RescueTeam", location_name="HQ Base"),
            Resource(name="Swift Rescue Team C", type="RescueTeam", location_name="South Base"),
        ]
        db.add_all(mock_resources)
        db.commit()
        print(f"Seeded {len(mock_resources)} mock resources.")
    else:
        print("Resources already seeded.")
finally:
    db.close()

print("Database ready!")
