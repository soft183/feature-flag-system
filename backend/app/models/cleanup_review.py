from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func

from app.core.database import Base


class CleanupReview(Base):
    __tablename__ = "cleanup_review"

    id = Column(Integer, primary_key=True, index=True)
    flag_key = Column(String, nullable=False, unique=True)
    reviewed = Column(Boolean, default=False)
    reviewed_by = Column(String, nullable=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())