from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import sos, hospital, shelter, dashboard, resources
from app.api import websocket_handler

app = FastAPI(
    title="ResQVerse AI",
    description="Intelligent Disaster Response & Resource Coordination Platform",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# REST routes
app.include_router(sos.router, prefix="/api/sos", tags=["sos"])
app.include_router(hospital.router, prefix="/api/hospital", tags=["hospital"])
app.include_router(shelter.router, prefix="/api/shelter", tags=["shelter"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["dashboard"])
app.include_router(resources.router, prefix="/api/resources", tags=["resources"])

# WebSocket route
app.include_router(websocket_handler.router, tags=["websocket"])

@app.get("/")
def read_root():
    return {
        "project": "ResQVerse AI",
        "version": "2.0.0",
        "status": "operational",
        "docs": "/docs"
    }
