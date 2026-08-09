from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import hashlib

from app.core.database import SessionLocal
from app.models.flag import Flag
from app.models.targeting_rule import TargetingRule
from app.models.environment import Environment
from app.models.environment_override import EnvironmentOverride
from app.schemas.evaluate import EvaluationRequest
from app.core.redis import redis_client
from datetime import datetime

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

    # ---------------- FLAG ----------------
    flag = db.query(Flag).filter(
        Flag.flag_key == request.flag_key
    ).first()

    if not flag:
        raise HTTPException(
            status_code=404,
            detail="Flag not found"
        )

    # ---------------- ENVIRONMENT ----------------
    environment = db.query(Environment).filter(
        Environment.name.ilike(request.environment)
    ).first()

    if not environment:
        raise HTTPException(
            status_code=404,
            detail="Environment not found"
        )

    # ==================================================
    # 1. ENVIRONMENT OVERRIDE
    # ==================================================

    override = db.query(EnvironmentOverride).filter(
        EnvironmentOverride.flag_id == flag.id,
        EnvironmentOverride.environment_id == environment.id
    ).first()

    if override:
        return {
            "status": "Evaluation Successful",
            "flag_key": flag.flag_key,
            "environment": request.environment,
            "user_id": request.user_id,
            "groups": request.groups,
            "enabled": override.enabled,
            "reason": "Environment Override Applied",
            "matched_rule": "ENVIRONMENT_OVERRIDE"
        }

    enabled = flag.is_enabled
    reason = "Default flag value"
    matched_rule = "DEFAULT"

    # ==================================================
    # 2. USER TARGETING
    # ==================================================

    user_rules = db.query(TargetingRule).filter(
        TargetingRule.flag_id == flag.id,
        TargetingRule.rule_type == "user"
    ).all()

    allowed_users = [rule.rule_value for rule in user_rules]

    if request.user_id and request.user_id in allowed_users:

        enabled = True
        reason = "User matched targeting rule"
        matched_rule = "USER_TARGETING"

    else:

        # ==================================================
        # 3. GROUP TARGETING
        # ==================================================

        group_rules = db.query(TargetingRule).filter(
            TargetingRule.flag_id == flag.id,
            TargetingRule.rule_type == "group"
        ).all()

        allowed_groups = [rule.rule_value for rule in group_rules]

        matched_group = next(
            (
                group
                for group in request.groups
                if group in allowed_groups
            ),
            None
        )

        if matched_group:

            enabled = True
            reason = f"Matched group: {matched_group}"
            matched_rule = "GROUP_TARGETING"

        else:

            # ==================================================
            # 4. PERCENTAGE ROLLOUT
            # ==================================================

            if request.user_id and flag.rollout_percentage > 0:

                hash_value = (
                    int(
                        hashlib.md5(
                            request.user_id.encode()
                        ).hexdigest(),
                        16
                    ) % 100
                )

                if hash_value < flag.rollout_percentage:

                    enabled = True
                    reason = (
                        f"User included in "
                        f"{flag.rollout_percentage}% rollout"
                    )
                    matched_rule = "ROLLOUT"

                else:

                    enabled = False
                    reason = (
                        f"User excluded from "
                        f"{flag.rollout_percentage}% rollout"
                    )
                    matched_rule = "ROLLOUT"

            # ==================================================
            # 5. DEFAULT
            # ==================================================

            else:

                enabled = flag.is_enabled
                reason = "Default flag value"
                matched_rule = "DEFAULT"
            current_hour = datetime.now().strftime("%Y-%m-%d-%H")

            redis_key = f"flag_eval:{flag.flag_key}:{current_hour}"
            redis_client.incr(redis_key)

    return {
        "status": "Evaluation Successful",
        "flag_key": flag.flag_key,
        "environment": request.environment,
        "user_id": request.user_id,
        "groups": request.groups,
        "enabled": enabled,
        "reason": reason,
        "matched_rule": matched_rule
    }