from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db

from app.models.feature_assignment import FeatureAssignment

from app.schemas.feature_assignment import (
    FeatureAssignmentCreate,
    FeatureAssignmentUpdate,
    FeatureAssignmentResponse,
)

router = APIRouter(
    prefix="/feature-assignments",
    tags=["Feature Assignments"],
)
@router.get("/", response_model=list[FeatureAssignmentResponse])
def get_feature_assignments(db: Session = Depends(get_db)):
    return db.query(FeatureAssignment).all()
@router.post("/", response_model=FeatureAssignmentResponse)
def create_feature_assignment(
    assignment: FeatureAssignmentCreate,
    db: Session = Depends(get_db),
):
    existing_assignment = db.query(FeatureAssignment).filter(
        FeatureAssignment.flag_id == assignment.flag_id,
        FeatureAssignment.environment_id == assignment.environment_id
    ).first()

    if existing_assignment:
        raise HTTPException(
            status_code=400,
            detail="Feature already assigned to this environment"
        )

    new_assignment = FeatureAssignment(
        flag_id=assignment.flag_id,
        environment_id=assignment.environment_id,
        enabled=assignment.enabled,
    )

    db.add(new_assignment)
    db.commit()
    db.refresh(new_assignment)

    return new_assignment



@router.put("/{assignment_id}", response_model=FeatureAssignmentResponse)
def update_feature_assignment(
    assignment_id: int,
    assignment: FeatureAssignmentUpdate,
    db: Session = Depends(get_db),
):
    existing_assignment = db.query(FeatureAssignment).filter(
        FeatureAssignment.id == assignment_id
    ).first()

    if not existing_assignment:
        raise HTTPException(
            status_code=404,
            detail="Feature Assignment not found"
        )

    existing_assignment.enabled = assignment.enabled

    db.commit()
    db.refresh(existing_assignment)

    return existing_assignment

@router.delete("/{assignment_id}")
def delete_feature_assignment(
    assignment_id: int,
    db: Session = Depends(get_db),
):
    existing_assignment = db.query(FeatureAssignment).filter(
        FeatureAssignment.id == assignment_id
    ).first()

    if not existing_assignment:
        raise HTTPException(
            status_code=404,
            detail="Feature Assignment not found"
        )

    db.delete(existing_assignment)
    db.commit()

    return {
        "message": "Feature Assignment deleted successfully"
    }