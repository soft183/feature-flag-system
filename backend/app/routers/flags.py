from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.models.flag import Flag
from app.models.targeting_rule import TargetingRule

from app.schemas.flag import FlagCreate, FlagUpdate
from app.schemas.targeting_rule import TargetingRuleCreate
from app.core.redis import redis_client
import json
from app.models.audit_log import AuditLog


router = APIRouter(
    prefix="/flags",
    tags=["Flags"]
)


# Database Session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/")
def get_flags(db: Session = Depends(get_db)):

    flags = db.query(Flag).all()

    return flags
# GET SINGLE FLAG
@router.get("/{key}")
def get_flag(key: str, db: Session = Depends(get_db)):

    flag = db.query(Flag).filter(
        Flag.flag_key == key
    ).first()

    if not flag:
        raise HTTPException(
            status_code=404,
            detail="Flag not found"
        )

    return flag


# CREATE FLAG
from app.schemas.flag import FlagCreate, FlagUpdate, FlagResponse
@router.post("/", response_model=FlagResponse)
def create_flag(flag: FlagCreate, db: Session = Depends(get_db)):

    existing_flag = db.query(Flag).filter(
        Flag.flag_key == flag.flag_key
    ).first()

    if existing_flag:
        raise HTTPException(
            status_code=400,
            detail="Flag already exists"
        )
    #redis_client.delete("all_flags")

    new_flag = Flag(
        flag_key=flag.flag_key,
        name=flag.name,
        flag_type=flag.flag_type,
        default_value=flag.default_value,
        is_enabled=flag.is_enabled,
        description=flag.description,
        environment_id=flag.environment_id,
        owner_team=flag.owner_team,
        rollout_percentage=flag.rollout_percentage
    )

    db.add(new_flag)
    db.commit()
    db.refresh(new_flag)
    #redis_client.delete("all_flags")

    
    audit = AuditLog(
        actor="admin",
        action="CREATE",
        flag_key=new_flag.flag_key,
        environment=str(new_flag.environment_id),
        details="Feature flag created",
        diff=json.dumps({
            "before": None,
            "after": {
                "name": new_flag.name,
                "is_enabled": new_flag.is_enabled
          }
        })
    )

    db.add(audit)
    db.commit()
    
    return new_flag


# UPDATE FLAG
@router.put("/{key}")
def update_flag(
    key: str,
    flag_data: FlagUpdate,
    db: Session = Depends(get_db)
):

    flag = db.query(Flag).filter(
        Flag.flag_key == key
    ).first()

    if not flag:
        raise HTTPException(
            status_code=404,
            detail="Flag not found"
        )
    before = {
        "name": flag.name,
        "is_enabled": flag.is_enabled,
        "rollout_percentage": flag.rollout_percentage
    }

    update_data = flag_data.dict(exclude_unset=True)

    for field, value in update_data.items():
        setattr(flag, field, value)

    db.commit()
    db.refresh(flag)
    audit = AuditLog(
        actor="admin",
        action="UPDATE",
        flag_key=flag.flag_key,
        environment=str(flag.environment_id),
        details="Feature flag updated",
        diff=json.dumps({
            "before": before,
            "after": {
                "name": flag.name,
                "is_enabled": flag.is_enabled,
                "rollout_percentage": flag.rollout_percentage
            }
        })
    )
    db.add(audit)
    db.commit()
    #redis_client.delete("all_flags")

    return flag


# DELETE FLAG
@router.delete("/{key}")
def delete_flag(
    key: str,
    db: Session = Depends(get_db)
):

    flag = db.query(Flag).filter(
        Flag.flag_key == key
    ).first()

    if not flag:
        raise HTTPException(
            status_code=404,
            detail="Flag not found"
        )

    db.delete(flag)
    db.commit()
    #redis_client.delete("all_flags")

    return {
        "message": "Feature Flag deleted successfully"
    }


# ADD USER TARGETING RULE
@router.post("/targeting")
def add_targeting_rule(
    rule: TargetingRuleCreate,
    db: Session = Depends(get_db)
):

    flag = db.query(Flag).filter(
        Flag.flag_key == rule.flag_key
    ).first()

    if not flag:
        raise HTTPException(
            status_code=404,
            detail="Flag not found"
        )

    # ---------- USER TARGETING ----------
    if rule.user_id:

        existing_rule = db.query(TargetingRule).filter(
            TargetingRule.flag_id == flag.id,
            TargetingRule.rule_type == "user",
            TargetingRule.rule_value == rule.user_id
        ).first()

        if existing_rule:
            raise HTTPException(
                status_code=400,
                detail="User already exists"
            )

        new_rule = TargetingRule(
            flag_id=flag.id,
            rule_type="user",
            rule_value=rule.user_id
        )

    # ---------- GROUP TARGETING ----------
    elif rule.group_name:

        existing_rule = db.query(TargetingRule).filter(
            TargetingRule.flag_id == flag.id,
            TargetingRule.rule_type == "group",
            TargetingRule.rule_value == rule.group_name
        ).first()

        if existing_rule:
            raise HTTPException(
                status_code=400,
                detail="Group already exists"
            )

        new_rule = TargetingRule(
            flag_id=flag.id,
            rule_type="group",
            rule_value=rule.group_name
        )

    else:
        raise HTTPException(
            status_code=400,
            detail="Provide either user_id or group_name"
        )

    db.add(new_rule)
    db.commit()
    db.refresh(new_rule)

    return {
        "message": "Targeting rule added successfully",
        "rule": new_rule
    }

# GET TARGETING RULES
@router.get("/targeting/{flag_key}")
def get_targeting_rules(
    flag_key: str,
    db: Session = Depends(get_db)
):

    flag = db.query(Flag).filter(
        Flag.flag_key == flag_key
    ).first()

    if not flag:
        raise HTTPException(
            status_code=404,
            detail="Flag not found"
        )
   

    rules = db.query(TargetingRule).filter(
        TargetingRule.flag_id == flag.id
        
    ).all()

    return rules
# DELETE TARGETING RULE
@router.delete("/targeting/{rule_id}")
def delete_targeting_rule(
    rule_id: int,
    db: Session = Depends(get_db)
):

    rule = db.query(TargetingRule).filter(
        TargetingRule.id == rule_id
    ).first()

    if not rule:
        raise HTTPException(
            status_code=404,
            detail="Targeting rule not found"
        )

    db.delete(rule)
    db.commit()

    return {
        "message": "Targeting rule deleted successfully"
    }