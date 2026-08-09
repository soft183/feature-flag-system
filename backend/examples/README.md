# Feature Flag Integration Examples

This folder contains simple integration examples showing how external applications can use the Feature Flag system.

## 1. FastAPI Integration

File:

`fastapi_example.py`

### Run

From the `backend` folder:

```bash
uvicorn examples.fastapi_example:app --reload --port 8001
### Open FastAPI Example

http://127.0.0.1:8001/

### Test Feature Flag

http://127.0.0.1:8001/feature/payment_feature

The FastAPI example checks the `payment_feature` flag from the main Feature Flag API.

---

## 2. Django Integration

Folder:

`django_example`

### Run

From the `backend` folder:

```bash
python -m examples.django_example.manage runserver 8002