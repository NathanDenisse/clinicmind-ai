from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
from contextlib import asynccontextmanager
import os
from dotenv import load_dotenv

from .routers import auth, patients, appointments, billing, accounting, stock, ai
from .database import engine, Base
from .config import settings

# Charger les variables d'environnement
load_dotenv()

# Créer les tables au démarrage
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Créer les tables
    Base.metadata.create_all(bind=engine)
    yield

# Créer l'application FastAPI
app = FastAPI(
    title="ClinicMind IA API",
    description="API pour la gestion de cabinet médical intelligent",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# Configuration CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Frontend dev
        "http://localhost:3000",  # Frontend alt
        "https://clinicmind-ia.netlify.app",  # Production
        "https://*.netlify.app",  # Netlify previews
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sécurité
security = HTTPBearer()

# Inclure les routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentification"])
app.include_router(patients.router, prefix="/api/patients", tags=["Patients"])
app.include_router(appointments.router, prefix="/api/appointments", tags=["Rendez-vous"])
app.include_router(billing.router, prefix="/api/billing", tags=["Facturation"])
app.include_router(accounting.router, prefix="/api/accounting", tags=["Comptabilité"])
app.include_router(stock.router, prefix="/api/stock", tags=["Stock"])
app.include_router(ai.router, prefix="/api/ai", tags=["Intelligence Artificielle"])

@app.get("/")
async def root():
    """Point d'entrée principal de l'API"""
    return {
        "message": "Bienvenue sur l'API ClinicMind IA",
        "version": "1.0.0",
        "status": "online",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    """Vérification de l'état de l'API"""
    return {
        "status": "healthy",
        "timestamp": "2024-01-01T00:00:00Z"
    }

@app.get("/api/info")
async def api_info():
    """Informations sur l'API"""
    return {
        "name": "ClinicMind IA API",
        "version": "1.0.0",
        "description": "API pour la gestion de cabinet médical intelligent",
        "features": [
            "Gestion des patients",
            "Planning de rendez-vous",
            "Facturation NGAP",
            "Comptabilité",
            "Gestion des stocks",
            "Intelligence Artificielle"
        ],
        "environment": settings.ENVIRONMENT
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    ) 