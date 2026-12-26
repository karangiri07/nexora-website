import os

import bcrypt
import pytest

ADMIN_PW = "correct-horse-battery"
os.environ.setdefault("DATABASE_URL", "sqlite://")
os.environ["FRONTEND_ORIGIN"] = "https://nexora-website-ten-eta.vercel.app"
os.environ["ADMIN_USERNAME"] = "nexora_admin"
os.environ["ADMIN_PASSWORD_HASH"] = bcrypt.hashpw(ADMIN_PW.encode(), bcrypt.gensalt(4)).decode()
os.environ["SECRET_KEY"] = "test-secret-key-test-secret-key-test-secret"
os.environ["WHATSAPP_NUMBER"] = "918767911758"

from fastapi.testclient import TestClient  # noqa: E402

from app import database  # noqa: E402
from app.config import get_settings  # noqa: E402
from app.main import app  # noqa: E402
from app.security import limiter  # noqa: E402


@pytest.fixture(autouse=True)
def fresh_db():
    get_settings.cache_clear()
    database.reset_engine()
    database.Base.metadata.drop_all(database.get_engine()) if False else None
    from app import models  # noqa: F401
    eng = database.get_engine()
    database.Base.metadata.drop_all(eng)
    database.Base.metadata.create_all(eng)
    database._ready = True
    limiter.reset()
    yield


@pytest.fixture
def client():
    return TestClient(app, raise_server_exceptions=False)


@pytest.fixture
def valid():
    return {
        "name": "Asha Verma",
        "business_name": "Verma Dental",
        "email": "asha@example.com",
        "phone": "+91 98765 43210",
        "service": "Website Development",
        "budget": "50k-1L",
        "project_description": "We need a booking website for our dental clinic.",
    }


@pytest.fixture
def admin_headers(client):
    r = client.post("/api/admin/login", json={"username": "nexora_admin", "password": ADMIN_PW})
    assert r.status_code == 200, r.text
    return {"Authorization": f"Bearer {r.json()['access_token']}"}
