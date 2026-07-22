from pydantic import BaseModel


class AuditLogCreate(BaseModel):
    action: str
    user: str
    details: str | None = None


class AuditLogResponse(BaseModel):
    id: int
    action: str
    user: str
    details: str | None = None

    class Config:
        from_attributes = True