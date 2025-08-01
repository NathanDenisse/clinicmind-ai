from fastapi import APIRouter, HTTPException, Depends, status
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db, Expense, Revenue, User
from .auth import get_current_user

router = APIRouter()

@router.get("/expenses")
async def get_expenses(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer toutes les dépenses"""
    expenses = db.query(Expense).all()
    return expenses

@router.get("/revenues")
async def get_revenues(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer toutes les recettes"""
    revenues = db.query(Revenue).all()
    return revenues

@router.get("/dashboard-stats")
async def get_dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer les statistiques du dashboard"""
    # TODO: Implémenter les vraies statistiques
    return {
        "total_patients": 10,
        "today_appointments": 3,
        "completed_today": 2,
        "invoices_paid_today": 1,
        "today_revenue": 150.00,
        "today_expenses": 50.00
    } 