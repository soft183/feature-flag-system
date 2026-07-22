from pydantic import BaseModel


class FeatureAssignmentBase(BaseModel):
    flag_id: int
    environment_id: int
    enabled: bool


class FeatureAssignmentCreate(FeatureAssignmentBase):
    pass


class FeatureAssignmentUpdate(BaseModel):
    enabled: bool


class FeatureAssignmentResponse(FeatureAssignmentBase):
    id: int

    class Config:
        orm_mode = True