from pydantic import BaseModel
from typing import Optional
from datetime import date, time, datetime

class AppointmentBase(BaseModel):
    patient_id: str
    practitioner_id: str
    appointment_date: date
    start_time: time
    end_time: time
    duration_minutes: Optional[int] = 30
    type: Optional[str] = "consultation"
    status: Optional[str] = "scheduled"
    notes: Optional[str] = None

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    patient_id: Optional[str] = None
    practitioner_id: Optional[str] = None
    appointment_date: Optional[date] = None
    start_time: Optional[time] = None
    end_time: Optional[time] = None
    duration_minutes: Optional[int] = None
    type: Optional[str] = None
    status: Optional[str] = None
    notes: Optional[str] = None

class AppointmentResponse(AppointmentBase):
    id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True 