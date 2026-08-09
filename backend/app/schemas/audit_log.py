from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class AuditLogCreate(BaseModel):
    actor: str
    action: str
    flag_key: str
    environment: Optional[str] = None
    details: Optional[str] = None
    diff: Optional[str] = None


class AuditLogResponse(BaseModel):
    id: int
    actor: str
    action: str
    flag_key: str
    environment: Optional[str] = None
    details: Optional[str] = None
    diff: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True