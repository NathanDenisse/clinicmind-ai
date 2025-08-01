from fastapi import APIRouter, HTTPException, Depends, status
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db, NgapAct, Invoice, User
from .auth import get_current_user

router = APIRouter()

@router.get("/ngap-acts")
async def get_ngap_acts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer tous les actes NGAP"""
    acts = db.query(NgapAct).filter(NgapAct.is_active == True).all()
    return acts

@router.get("/invoices")
async def get_invoices(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer toutes les factures"""
    invoices = db.query(Invoice).all()
    return invoices

@router.post("/invoices")
async def create_invoice(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Créer une nouvelle facture"""
    # TODO: Implémenter la création de facture
    return {"message": "Création de facture à implémenter"} 