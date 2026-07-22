from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.models.flag import Flag
from app.models.targeting_rule import TargetingRule
from app.schemas.evaluate import EvaluationRequest

router = APIRouter(
    prefix="/evaluate",
    tags=["Evaluation"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def evaluate_flag(
    request: EvaluationRequest,
    db: Session = Depends(get_db)
):

    flag = db.query(Flag).filter(
        Flag.flag_key == request.flag_key
    ).first()

    if not flag:
        raise HTTPException(
            status_code=404,
            detail="Flag not found"
        )

    valid_environments = [
        "development",
        "testing",
        "staging",
        "production"
    ]

    if request.environment.lower() not in valid_environments:
        raise HTTPException(
            status_code=400,
            detail="Invalid environment"
        )

    enabled = flag.is_enabled
    reason = "Flag value from database"

    targeting_rules = db.query(TargetingRule).filter(
        TargetingRule.flag_id == flag.id,
        TargetingRule.rule_type == "user"
    ).all()

    if flag.is_enabled and targeting_rules:

        allowed_users = [
            rule.rule_value
            for rule in targeting_rules
        ]

        if request.user in allowed_users:
            enabled = True
            reason = "User matched targeting rule"
        else:
            enabled = False
            reason = "User not in whitelist"

    elif request.environment.lower() == "production":
        enabled = False
        reason = "Production override applied"

    else:
        if enabled:
            reason = "Flag is enabled"
        else:
            reason = "Flag is disabled"

    return {
        "status": "Evaluation Successful",
        "flag_key": flag.flag_key,
        "environment": request.environment,
        "user": request.user,
        "enabled": enabled,
        "reason": reason
    }