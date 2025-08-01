from fastapi import APIRouter, HTTPException, Depends, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import date, time

from ..database import get_db, Appointment, User, Patient
from ..schemas.appointment import AppointmentCreate, AppointmentUpdate, AppointmentResponse
from .auth import get_current_user

router = APIRouter()

@router.get("/", response_model=List[AppointmentResponse])
async def get_appointments(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    date_from: Optional[date] = None,
    date_to: Optional[date] = None,
    patient_id: Optional[str] = None,
    practitioner_id: Optional[str] = None,
    status: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer la liste des rendez-vous"""
    query = db.query(Appointment)
    
    if date_from:
        query = query.filter(Appointment.appointment_date >= date_from)
    if date_to:
        query = query.filter(Appointment.appointment_date <= date_to)
    if patient_id:
        query = query.filter(Appointment.patient_id == patient_id)
    if practitioner_id:
        query = query.filter(Appointment.practitioner_id == practitioner_id)
    if status:
        query = query.filter(Appointment.status == status)
    
    appointments = query.offset(skip).limit(limit).all()
    return appointments

@router.get("/today", response_model=List[AppointmentResponse])
async def get_today_appointments(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer les rendez-vous d'aujourd'hui"""
    today = date.today()
    appointments = db.query(Appointment).filter(
        Appointment.appointment_date == today
    ).all()
    return appointments

@router.get("/{appointment_id}", response_model=AppointmentResponse)
async def get_appointment(
    appointment_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer un rendez-vous par son ID"""
    appointment = db.query(Appointment).filter(
        Appointment.id == appointment_id
    ).first()
    
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Rendez-vous non trouvé"
        )
    
    return appointment

@router.post("/", response_model=AppointmentResponse)
async def create_appointment(
    appointment_data: AppointmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Créer un nouveau rendez-vous"""
    # Vérifier que le patient existe
    patient = db.query(Patient).filter(
        Patient.id == appointment_data.patient_id,
        Patient.is_active == True
    ).first()
    
    if not patient:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Patient non trouvé"
        )
    
    # Vérifier les conflits d'horaires
    conflicting_appointment = db.query(Appointment).filter(
        Appointment.practitioner_id == appointment_data.practitioner_id,
        Appointment.appointment_date == appointment_data.appointment_date,
        Appointment.status.in_(["scheduled", "confirmed"]),
        (
            (Appointment.start_time <= appointment_data.start_time) &
            (Appointment.end_time > appointment_data.start_time)
        ) |
        (
            (Appointment.start_time < appointment_data.end_time) &
            (Appointment.end_time >= appointment_data.end_time)
        )
    ).first()
    
    if conflicting_appointment:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Conflit d'horaires avec un autre rendez-vous"
        )
    
    # Créer le nouveau rendez-vous
    db_appointment = Appointment(**appointment_data.dict())
    
    db.add(db_appointment)
    db.commit()
    db.refresh(db_appointment)
    
    return db_appointment

@router.put("/{appointment_id}", response_model=AppointmentResponse)
async def update_appointment(
    appointment_id: str,
    appointment_data: AppointmentUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Mettre à jour un rendez-vous"""
    appointment = db.query(Appointment).filter(
        Appointment.id == appointment_id
    ).first()
    
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Rendez-vous non trouvé"
        )
    
    # Vérifier les conflits d'horaires si les horaires changent
    update_data = appointment_data.dict(exclude_unset=True)
    
    if "start_time" in update_data or "end_time" in update_data or "appointment_date" in update_data:
        start_time = update_data.get("start_time", appointment.start_time)
        end_time = update_data.get("end_time", appointment.end_time)
        appointment_date = update_data.get("appointment_date", appointment.appointment_date)
        practitioner_id = update_data.get("practitioner_id", appointment.practitioner_id)
        
        conflicting_appointment = db.query(Appointment).filter(
            Appointment.id != appointment_id,
            Appointment.practitioner_id == practitioner_id,
            Appointment.appointment_date == appointment_date,
            Appointment.status.in_(["scheduled", "confirmed"]),
            (
                (Appointment.start_time <= start_time) &
                (Appointment.end_time > start_time)
            ) |
            (
                (Appointment.start_time < end_time) &
                (Appointment.end_time >= end_time)
            )
        ).first()
        
        if conflicting_appointment:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Conflit d'horaires avec un autre rendez-vous"
            )
    
    # Mettre à jour les champs
    for field, value in update_data.items():
        setattr(appointment, field, value)
    
    db.commit()
    db.refresh(appointment)
    
    return appointment

@router.delete("/{appointment_id}")
async def delete_appointment(
    appointment_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Supprimer un rendez-vous"""
    appointment = db.query(Appointment).filter(
        Appointment.id == appointment_id
    ).first()
    
    if not appointment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Rendez-vous non trouvé"
        )
    
    db.delete(appointment)
    db.commit()
    
    return {"message": "Rendez-vous supprimé avec succès"}

@router.get("/calendar/weekly")
async def get_weekly_calendar(
    week_start: date = Query(..., description="Date de début de semaine"),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer le calendrier hebdomadaire"""
    from datetime import timedelta
    
    week_end = week_start + timedelta(days=6)
    
    appointments = db.query(Appointment).filter(
        Appointment.appointment_date >= week_start,
        Appointment.appointment_date <= week_end
    ).order_by(Appointment.appointment_date, Appointment.start_time).all()
    
    # Organiser par jour
    calendar = {}
    current_date = week_start
    while current_date <= week_end:
        calendar[current_date.isoformat()] = []
        current_date += timedelta(days=1)
    
    for appointment in appointments:
        date_key = appointment.appointment_date.isoformat()
        calendar[date_key].append(appointment)
    
    return calendar

@router.get("/stats/overview")
async def get_appointments_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Obtenir les statistiques des rendez-vous"""
    from datetime import datetime, timedelta
    
    today = date.today()
    this_month = today.replace(day=1)
    
    # Rendez-vous aujourd'hui
    today_count = db.query(Appointment).filter(
        Appointment.appointment_date == today
    ).count()
    
    # Rendez-vous ce mois
    month_count = db.query(Appointment).filter(
        Appointment.appointment_date >= this_month
    ).count()
    
    # Rendez-vous par statut
    status_counts = {}
    statuses = ["scheduled", "confirmed", "completed", "cancelled", "no_show"]
    
    for status in statuses:
        count = db.query(Appointment).filter(
            Appointment.status == status,
            Appointment.appointment_date >= this_month
        ).count()
        status_counts[status] = count
    
    return {
        "today_count": today_count,
        "month_count": month_count,
        "status_distribution": status_counts
    } 