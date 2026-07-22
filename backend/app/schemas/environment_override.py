from pydantic import BaseModel


class EnvironmentOverrideCreate(BaseModel):
    flag_id: int
    environment_id: int
    enabled: bool


class EnvironmentOverrideUpdate(BaseModel):
    enabled: bool


class EnvironmentOverrideResponse(BaseModel):
    id: int
    flag_id: int
    environment_id: int
    enabled: bool

    class Config:
        from_attributes = True