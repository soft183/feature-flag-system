from pydantic import BaseModel


class CleanupReviewCreate(BaseModel):
    flag_key: str
    reviewed_by: str


class CleanupReviewResponse(BaseModel):
    id: int
    flag_key: str
    reviewed: bool
    reviewed_by: str | None = None

    class Config:
        from_attributes = True