from sqlalchemy import Column, Integer, Boolean, ForeignKey
from app.core.database import Base


class FeatureAssignment(Base):
    __tablename__ = "feature_assignments"

    id = Column(Integer, primary_key=True, index=True)

    flag_id = Column(Integer, ForeignKey("flags.id"), nullable=False)

    environment_id = Column(
        Integer,
        ForeignKey("environments.id"),
        nullable=False,
    )

    enabled = Column(Boolean, default=False)