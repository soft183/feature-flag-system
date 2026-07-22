from pydantic import BaseModel


class TargetingRuleCreate(BaseModel):
    flag_key: str
    user_id: str | None = None
    group_name: str | None = None


class TargetingRuleResponse(BaseModel):
    id: int
    flag_id: int
    rule_type: str
    rule_value: str

    class Config:
        orm_mode = True