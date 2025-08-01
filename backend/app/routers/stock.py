from fastapi import APIRouter, HTTPException, Depends, status
from sqlalchemy.orm import Session
from typing import List

from ..database import get_db, StockItem, User
from .auth import get_current_user

router = APIRouter()

@router.get("/items")
async def get_stock_items(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer tous les articles en stock"""
    items = db.query(StockItem).all()
    return items

@router.get("/alerts")
async def get_stock_alerts(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Récupérer les alertes de stock"""
    # TODO: Implémenter les vraies alertes
    return [
        {
            "id": "1",
            "name": "Gants latex",
            "current_stock": 15,
            "min_stock": 50,
            "alert_type": "low_stock"
        }
    ] 