from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.models.flag import Flag
from app.models.cleanup_review import CleanupReview
from app.schemas.cleanup_review import CleanupReviewCreate

router = APIRouter(
    prefix="/cleanup",
    tags=["Cleanup"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/suggestions")
def cleanup_suggestions(db: Session = Depends(get_db)):

    flags = db.query(Flag).all()

    suggestions = []

    for flag in flags:

        if flag.rollout_percentage == 100 or flag.is_enabled is False:

            suggestions.append({
                "flag_key": flag.flag_key,
                "name": flag.name,
                "status": "100% Rolled Out" if flag.rollout_percentage == 100 else "Disabled",
                "days": 30
            })
            

    return suggestions
@router.post("/review")
def mark_reviewed(
    review: CleanupReviewCreate,
    db: Session = Depends(get_db)
):

    existing = db.query(CleanupReview).filter(
        CleanupReview.flag_key == review.flag_key
    ).first()

    if existing:
        return {
            "message": "Already reviewed"
        }

    new_review = CleanupReview(
        flag_key=review.flag_key,
        reviewed=True,
        reviewed_by=review.reviewed_by
    )

    db.add(new_review)
    db.commit()
    db.refresh(new_review)

    return {
        "message": "Cleanup flag marked as reviewed",
        "data": new_review
    }