from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.models.environment_override import EnvironmentOverride
from app.schemas.environment_override import (
    EnvironmentOverrideCreate,
    EnvironmentOverrideUpdate,
    EnvironmentOverrideResponse
)

router = APIRouter(
    prefix="/environment-overrides",
    tags=["Environment Overrides"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/", response_model=list[EnvironmentOverrideResponse])
def get_overrides(db: Session = Depends(get_db)):
    return db.query(EnvironmentOverride).all()


@router.post("/", response_model=EnvironmentOverrideResponse)
def create_override(
    override: EnvironmentOverrideCreate,
    db: Session = Depends(get_db)
):
    new_override = EnvironmentOverride(
        flag_id=override.flag_id,
        environment_id=override.environment_id,
        enabled=override.enabled
    )

    db.add(new_override)
    db.commit()
    db.refresh(new_override)

    return new_override


@router.put("/{override_id}", response_model=EnvironmentOverrideResponse)
def update_override(
    override_id: int,
    override: EnvironmentOverrideUpdate,
    db: Session = Depends(get_db)
):
    db_override = db.query(EnvironmentOverride).filter(
        EnvironmentOverride.id == override_id
    ).first()

    if not db_override:
        raise HTTPException(status_code=404, detail="Override not found")

    db_override.enabled = override.enabled

    db.commit()
    db.refresh(db_override)

    return db_override


@router.delete("/{override_id}")
def delete_override(
    override_id: int,
    db: Session = Depends(get_db)
):
    db_override = db.query(EnvironmentOverride).filter(
        EnvironmentOverride.id == override_id
    ).first()

    if not db_override:
        raise HTTPException(status_code=404, detail="Override not found")

    db.delete(db_override)
    db.commit()

    return {
        "message": "Environment Override deleted successfully"
    }