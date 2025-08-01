from pydantic_settings import BaseSettings
from typing import Optional
import os

class Settings(BaseSettings):
    # Configuration de base
    APP_NAME: str = "ClinicMind IA API"
    VERSION: str = "1.0.0"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True
    
    # Base de données
    DATABASE_URL: str = "postgresql://postgres:password@localhost:5432/clinicmind"
    
    # Sécurité
    SECRET_KEY: str = "your-secret-key-here"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Supabase
    SUPABASE_URL: Optional[str] = None
    SUPABASE_SERVICE_ROLE_KEY: Optional[str] = None
    
    # CORS
    ALLOWED_ORIGINS: list = [
        "http://localhost:5173",
        "http://localhost:3000",
        "https://clinicmind-ia.netlify.app"
    ]
    
    # API Keys (pour futures fonctionnalités IA)
    OPENAI_API_KEY: Optional[str] = None
    
    class Config:
        env_file = ".env"
        case_sensitive = True

# Instance des paramètres
settings = Settings()

# Validation des paramètres critiques
def validate_settings():
    """Valider les paramètres critiques au démarrage"""
    required_settings = [
        "DATABASE_URL",
        "SECRET_KEY"
    ]
    
    missing_settings = []
    for setting in required_settings:
        if not getattr(settings, setting):
            missing_settings.append(setting)
    
    if missing_settings:
        raise ValueError(f"Paramètres manquants: {', '.join(missing_settings)}")

# Valider les paramètres au chargement du module
validate_settings() 