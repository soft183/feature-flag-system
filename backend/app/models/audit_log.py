from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from app.core.database import Base


class AuditLog(Base):
    __tablename__ = "audit_log"

    id = Column(Integer, primary_key=True, index=True)

    actor = Column(String, nullable=False)
    action = Column(String, nullable=False)
    flag_key = Column(String, nullable=False)
    environment = Column(String, nullable=True)

    details = Column(String, nullable=True)
    diff = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())