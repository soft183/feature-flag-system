from typing import Optional, List, Dict, Any
from pydantic import BaseModel


class EvaluationRequest(BaseModel):
    flag_key: str
    environment: str
    user_id: Optional[str] = None
    groups: List[str] = []
    context: Dict[str, Any] = {}