from fastapi import FastAPI, Request
from starlette.middleware.base import BaseHTTPMiddleware
import requests

app = FastAPI(title="Feature Flag FastAPI Integration Example")


FEATURE_FLAG_API = "http://127.0.0.1:8000"


class FeatureFlagMiddleware(BaseHTTPMiddleware):

    async def dispatch(self, request: Request, call_next):

        try:
            response = requests.get(
                f"{FEATURE_FLAG_API}/flags/",
                timeout=5
            )

            if response.status_code == 200:
                flags = response.json()
            else:
                flags = []

        except Exception:
            flags = []

        request.state.feature_flags = flags

        response = await call_next(request)

        return response


app.add_middleware(FeatureFlagMiddleware)


@app.get("/")
def home():
    return {
        "message": "FastAPI Feature Flag Integration is working",
        "api": FEATURE_FLAG_API
    }


@app.get("/feature/{flag_key}")
def feature(flag_key: str, request: Request):

    flags = request.state.feature_flags

    selected_flag = next(
        (flag for flag in flags if flag["flag_key"] == flag_key),
        None
    )

    if selected_flag is None:
        return {
            "flag_key": flag_key,
            "status": "not_found",
            "message": "Feature flag was not found"
        }

    if selected_flag["is_enabled"]:
        return {
            "flag_key": selected_flag["flag_key"],
            "name": selected_flag["name"],
            "status": "enabled",
            "message": f"{selected_flag['name']} is enabled"
        }

    return {
        "flag_key": selected_flag["flag_key"],
        "name": selected_flag["name"],
        "status": "disabled",
        "message": f"{selected_flag['name']} is disabled"
    }