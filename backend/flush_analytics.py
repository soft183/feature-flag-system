from datetime import datetime

from app.core.redis import redis_client
from app.core.database import SessionLocal
from app.models.evaluation_analytics import EvaluationAnalytics


db = SessionLocal()

keys = redis_client.keys("flag_eval:*")

for key in keys:

    count = int(redis_client.get(key))

    _, flag_key, hour = key.split(":", 2)

    record = EvaluationAnalytics(
        flag_key=flag_key,
        hour_bucket=datetime.strptime(hour, "%Y-%m-%d-%H"),
        evaluation_count=count
    )

    db.add(record)

    redis_client.delete(key)

db.commit()
db.close()

print("Analytics flushed successfully.")