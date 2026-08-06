from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import sos

app = FastAPI(
    title="ResQVerse AI",
    description="AI-powered Emergency Command Center API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(sos.router, prefix="/api/sos", tags=["sos"])

@app.get("/")
def read_root():
    return {"message": "Welcome to ResQVerse AI API"}
