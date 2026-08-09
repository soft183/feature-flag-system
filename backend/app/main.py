from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.health import router
from app.routers.flags import router as flags_router
from app.routers.evaluate import router as evaluate_router
from app.routers.environment import router as environment_router
from app.routers.feature_assignment import router as feature_assignment_router
from app.routers.environment_override import router as environment_override_router
from app.routers.audit_log import router as audit_log_router

from app.core.database import engine, Base

from app.models.environment import Environment
from app.models.feature_assignment import FeatureAssignment
from app.models.environment_override import EnvironmentOverride
from app.models.flag import Flag
from app.models.flag_version import FlagVersion
from app.models.targeting_rule import TargetingRule
from app.models.user_group_membership import UserGroupMembership
from app.models.audit_log import AuditLog
from app.core.redis import redis_client
from app.models.evaluation_analytics import EvaluationAnalytics
from app.models.cleanup_review import CleanupReview
from app.models.user import User
from app.routers.cleanup import router as cleanup_router
from app.routers.auth import router as auth_router


app = FastAPI(title="Feature Flag API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5174",
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print("Database Connected Successfully")

Base.metadata.create_all(bind=engine)

app.include_router(router)
app.include_router(flags_router)
app.include_router(evaluate_router)
app.include_router(environment_router)
app.include_router(feature_assignment_router)
app.include_router(environment_override_router)
app.include_router(audit_log_router)
app.include_router(cleanup_router)
app.include_router(auth_router)


@app.get("/")
def home():
    return {
        "message": "Feature Flag Backend Running"
    }