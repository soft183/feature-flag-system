from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func

from app.core.database import Base


class EvaluationAnalytics(Base):
    __tablename__ = "evaluation_analytics"

    id = Column(Integer, primary_key=True, index=True)
    flag_key = Column(String, nullable=False)
    hour_bucket = Column(DateTime, nullable=False)
    evaluation_count = Column(Integer, default=0)

    created_at = Column(DateTime(timezone=True), server_default=func.now())