from pydantic import BaseModel, Field
from typing import Optional


class FlagBase(BaseModel):
    flag_key: str = Field(..., min_length=1)
    name: str = Field(..., min_length=1)
    flag_type: str
    default_value: str
    is_enabled: bool
    description: Optional[str]
    environment_id: int
    owner_team: str = Field(..., min_length=1)
    rollout_percentage: int = 0


class FlagCreate(FlagBase):
    pass


class FlagUpdate(BaseModel):
    name: Optional[str] = None
    flag_type: Optional[str] = None
    default_value: Optional[str] = None
    is_enabled: Optional[bool] = None
    description: Optional[str] = None
    environment_id: Optional[int] = None
    owner_team: Optional[str] = None
    rollout_percentage: Optional[int] = None


class FlagResponse(FlagBase):
    id: int

    class Config:
        orm_mode = True