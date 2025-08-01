from fastapi import APIRouter, HTTPException, Depends, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import date

from ..database import get_db, Patient, User
from ..schemas.patient import PatientCreate, PatientUpdate, PatientResponse
from .auth import get_current_user

router = APIRouter()

@router.get("/", response_model=List[PatientResponse])
async def get_patients(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer la liste des patients"""
    query = db.query(Patient).filter(Patient.is_active == True)
    
    if search:
        search_term = f"%{search}%"
        query = query.filter(
            (Patient.first_name.ilike(search_term)) |
            (Patient.last_name.ilike(search_term)) |
            (Patient.file_number.ilike(search_term)) |
            (Patient.email.ilike(search_term))
        )
    
    patients = query.offset(skip).limit(limit).all()
    return patients

@router.get("/{patient_id}", response_model=PatientResponse)
async def get_patient(
    patient_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer un patient par son ID"""
    patient = db.query(Patient).filter(
        Patient.id == patient_id,
        Patient.is_active == True
    ).first()
    
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient non trouvé"
        )
    
    return patient

@router.post("/", response_model=PatientResponse)
async def create_patient(
    patient_data: PatientCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Créer un nouveau patient"""
    # Vérifier si le numéro de dossier existe déjà
    existing_patient = db.query(Patient).filter(
        Patient.file_number == patient_data.file_number,
        Patient.is_active == True
    ).first()
    
    if existing_patient:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Un patient avec ce numéro de dossier existe déjà"
        )
    
    # Créer le nouveau patient
    db_patient = Patient(
        **patient_data.dict(),
        created_by=current_user.id
    )
    
    db.add(db_patient)
    db.commit()
    db.refresh(db_patient)
    
    return db_patient

@router.put("/{patient_id}", response_model=PatientResponse)
async def update_patient(
    patient_id: str,
    patient_data: PatientUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Mettre à jour un patient"""
    patient = db.query(Patient).filter(
        Patient.id == patient_id,
        Patient.is_active == True
    ).first()
    
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient non trouvé"
        )
    
    # Vérifier si le nouveau numéro de dossier existe déjà (si modifié)
    if patient_data.file_number and patient_data.file_number != patient.file_number:
        existing_patient = db.query(Patient).filter(
            Patient.file_number == patient_data.file_number,
            Patient.is_active == True,
            Patient.id != patient_id
        ).first()
        
        if existing_patient:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Un patient avec ce numéro de dossier existe déjà"
            )
    
    # Mettre à jour les champs
    update_data = patient_data.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(patient, field, value)
    
    db.commit()
    db.refresh(patient)
    
    return patient

@router.delete("/{patient_id}")
async def delete_patient(
    patient_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Supprimer un patient (soft delete)"""
    patient = db.query(Patient).filter(
        Patient.id == patient_id,
        Patient.is_active == True
    ).first()
    
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient non trouvé"
        )
    
    # Soft delete
    patient.is_active = False
    db.commit()
    
    return {"message": "Patient supprimé avec succès"}

@router.get("/search/", response_model=List[PatientResponse])
async def search_patients(
    q: str = Query(..., min_length=2, description="Terme de recherche"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Rechercher des patients"""
    search_term = f"%{q}%"
    
    patients = db.query(Patient).filter(
        Patient.is_active == True,
        (Patient.first_name.ilike(search_term)) |
        (Patient.last_name.ilike(search_term)) |
        (Patient.file_number.ilike(search_term)) |
        (Patient.email.ilike(search_term))
    ).limit(20).all()
    
    return patients

@router.get("/stats/overview")
async def get_patients_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Obtenir les statistiques des patients"""
    total_patients = db.query(Patient).filter(Patient.is_active == True).count()
    
    # Patients par genre
    male_count = db.query(Patient).filter(
        Patient.gender == "M",
        Patient.is_active == True
    ).count()
    
    female_count = db.query(Patient).filter(
        Patient.gender == "F",
        Patient.is_active == True
    ).count()
    
    # Nouveaux patients ce mois
    from datetime import datetime, timedelta
    first_day_month = datetime.now().replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    
    new_this_month = db.query(Patient).filter(
        Patient.created_at >= first_day_month,
        Patient.is_active == True
    ).count()
    
    return {
        "total_patients": total_patients,
        "male_count": male_count,
        "female_count": female_count,
        "new_this_month": new_this_month,
        "gender_distribution": {
            "male": male_count,
            "female": female_count,
            "other": total_patients - male_count - female_count
        }
    } 