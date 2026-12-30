import json
import time
from urllib.parse import parse_qs, urlparse

import pytest
from sqlalchemy import select

from app import database, models
from app.config import get_settings
from app.security import make_token
from app.whatsapp import build_message, build_url

from .conftest import ADMIN_PW


def post(client, body, **kw):
    return client.post("/api/enquiries", json=body, **kw)


# 1. valid enquiry ---------------------------------------------------------
def test_valid_enquiry_saved_and_returns_whatsapp_url(client, valid):
    r = post(client, valid)
    assert r.status_code == 201, r.text
    data = r.json()
    assert data["status"] == "saved" and data["reference"].startswith("NX-")
    assert data["duplicate"] is False
    assert data["whatsapp_url"].startswith("https://wa.me/918767911758?text=")
    # public response must not echo personal data
    blob = json.dumps({k: v for k, v in data.items() if k != "whatsapp_url"})  # the URL carries the visitor's own message by design
    assert "asha@example.com" not in blob and "98765" not in blob
    with database.get_engine().connect() as c:
        rows = c.execute(select(models.Enquiry)).all()
    assert len(rows) == 1 and rows[0].status == "New" and rows[0].email == "asha@example.com"


# 2. missing required fields -------------------------------------------------
@pytest.mark.parametrize("field", ["name", "email", "service", "project_description"])
def test_missing_required_field(client, valid, field):
    valid.pop(field)
    r = post(client, valid)
    assert r.status_code == 422
    assert any(e["field"] == field for e in r.json()["errors"])


def test_optional_fields_can_be_omitted(client, valid):
    for f in ("business_name", "phone", "budget"):
        valid.pop(f)
    assert post(client, valid).status_code == 201


def test_short_description_and_bad_service(client, valid):
    valid["project_description"] = "short"
    assert post(client, valid).status_code == 422
    valid["project_description"] = "A long enough description here."
    valid["service"] = "Hacking"
    assert post(client, valid).status_code == 422


# 3. invalid email ---------------------------------------------------------
@pytest.mark.parametrize("email", ["nope", "a@b", "a b@c.com", "@x.com", "x@@y.com"])
def test_invalid_email(client, valid, email):
    valid["email"] = email
    r = post(client, valid)
    assert r.status_code == 422
    assert any(e["field"] == "email" for e in r.json()["errors"])


# 4. invalid phone ---------------------------------------------------------
@pytest.mark.parametrize("phone", ["abc", "123", "+91 98765 4321O", "12345678901234567890", "<script>"])
def test_invalid_phone(client, valid, phone):
    valid["phone"] = phone
    r = post(client, valid)
    assert r.status_code == 422
    assert any(e["field"] == "phone" for e in r.json()["errors"])


@pytest.mark.parametrize("phone", ["9876543210", "+91 98765 43210", "(022) 2345-6789", "+1-202-555-0143"])
def test_valid_phone_formats(client, valid, phone):
    valid["phone"] = phone
    assert post(client, valid).status_code == 201


# 5. honeypot ---------------------------------------------------------------
def test_honeypot_rejected_and_not_saved(client, valid):
    valid["website_url"] = "http://spam.example"
    r = post(client, valid)
    assert r.status_code == 400
    with database.get_engine().connect() as c:
        assert c.execute(select(models.Enquiry)).all() == []


# 6. duplicate submission -----------------------------------------------------
def test_duplicate_returns_same_reference_without_new_row(client, valid):
    a = post(client, valid).json()
    b = post(client, valid)
    assert b.status_code == 201
    assert b.json()["duplicate"] is True and b.json()["reference"] == a["reference"]
    with database.get_engine().connect() as c:
        assert len(c.execute(select(models.Enquiry)).all()) == 1


def test_different_description_is_a_new_enquiry(client, valid):
    post(client, valid)
    valid["project_description"] = "A completely different project about automation."
    assert post(client, valid).json()["duplicate"] is False


# rate limit + size limit -----------------------------------------------------
def test_rate_limit(client, valid):
    codes = []
    for i in range(10):
        valid["project_description"] = f"Project number {i} needs a website built."
        codes.append(post(client, valid).status_code)
    assert codes[:8] == [201] * 8 and codes[8] == 429
    assert "retry-after" in post(client, valid).headers


def test_rate_limit_ignores_spoofed_forwarded_for(client, valid):
    for i in range(8):
        valid["project_description"] = f"Project number {i} needs a website built."
        post(client, valid, headers={"X-Forwarded-For": f"1.1.1.{i}, 9.9.9.9"})
    assert post(client, valid, headers={"X-Forwarded-For": "2.2.2.2, 9.9.9.9"}).status_code == 429


def test_request_too_large(client, valid):
    valid["project_description"] = "x" * 40_000
    assert post(client, valid).status_code == 413


def test_description_over_limit_rejected(client, valid):
    valid["project_description"] = "x" * 2500
    assert post(client, valid).status_code == 422


# 7/8. database unavailable ----------------------------------------------------
def test_database_unavailable_returns_503_not_success(client, valid, monkeypatch):
    from sqlalchemy.orm import Session
    from sqlalchemy.exc import OperationalError

    def boom(*a, **k):
        raise OperationalError("SELECT", {}, Exception("connection refused"))

    monkeypatch.setattr(Session, "scalars", boom)
    r = post(client, valid)
    assert r.status_code == 503
    assert "whatsapp_url" not in r.json() and "connection" not in r.text


def test_health_reports_database_down(client, monkeypatch):
    from app import main

    def boom():
        raise RuntimeError("down")

    monkeypatch.setattr(main, "get_engine", boom)
    r = client.get("/api/health")
    assert r.status_code == 503 and r.json() == {"status": "degraded", "database": "down"}


def test_health_ok(client):
    r = client.get("/api/health")
    assert r.status_code == 200 and r.json() == {"status": "ok", "database": "up"}


# 9. WhatsApp URL generation -----------------------------------------------------
def test_whatsapp_url_is_encoded_and_cannot_be_injected():
    e = models.Enquiry(id=7, name="Bob & Co", business_name=None, email="b@x.com", phone=None,
                       service="AI Automation", budget=None,
                       project_description="Line1\nLine2 & more=1 #hash ?x=1 https://evil.example")
    url = build_url("918767911758", build_message(e))
    p = urlparse(url)
    assert p.scheme == "https" and p.netloc == "wa.me" and p.path == "/918767911758"
    assert p.fragment == ""
    q = parse_qs(p.query)
    assert list(q) == ["text"]
    text = q["text"][0]
    assert text.startswith("Hello SOFTLANCE Team!\n\nYou have received a new website enquiry.")
    assert "Name: Bob & Co" in text and "Business Name: Not provided" in text
    assert "Project Details:\nLine1\nLine2 & more=1 #hash ?x=1 https://evil.example" in text
    assert text.endswith("Source: SOFTLANCE Website")
    assert "\n" not in p.query and " " not in p.query


# 11/12. admin authentication and endpoint security -----------------------------------
def test_admin_endpoints_require_auth(client, valid):
    post(client, valid)
    assert client.get("/api/enquiries").status_code == 401
    assert client.get("/api/enquiries/1").status_code == 401
    assert client.patch("/api/enquiries/1", json={"status": "Closed"}).status_code == 401
    bad = {"Authorization": "Bearer abc.def"}
    assert client.get("/api/enquiries", headers=bad).status_code == 401


def test_login_wrong_password_and_unknown_user(client):
    assert client.post("/api/admin/login", json={"username": "nexora_admin", "password": "wrong"}).status_code == 401
    assert client.post("/api/admin/login", json={"username": "root", "password": ADMIN_PW}).status_code == 401


def test_login_rate_limited_after_failures(client):
    for _ in range(8):
        client.post("/api/admin/login", json={"username": "nexora_admin", "password": "bad"})
    r = client.post("/api/admin/login", json={"username": "nexora_admin", "password": ADMIN_PW})
    assert r.status_code == 429


def test_expired_and_tampered_tokens_rejected(client):
    s = get_settings()
    good = make_token("nexora_admin", s)
    assert client.get("/api/enquiries", headers={"Authorization": f"Bearer {good}"}).status_code == 200
    payload, sig = good.split(".")
    assert client.get("/api/enquiries", headers={"Authorization": f"Bearer {payload}.{sig[:-2]}xx"}).status_code == 401
    s.admin_token_ttl_seconds = -10
    expired = make_token("nexora_admin", s)
    s.admin_token_ttl_seconds = 8 * 3600
    assert client.get("/api/enquiries", headers={"Authorization": f"Bearer {expired}"}).status_code == 401


def test_admin_list_search_filter_detail_and_status(client, valid, admin_headers):
    post(client, valid)
    other = dict(valid, name="Ravi Kumar", business_name="Kumar Realty", email="ravi@example.com",
                 service="AI Automation", project_description="Automate our lead follow-ups on WhatsApp.")
    post(client, other)

    r = client.get("/api/enquiries", headers=admin_headers)
    assert r.status_code == 200 and r.json()["total"] == 2
    assert r.json()["items"][0]["name"] == "Ravi Kumar"  # newest first

    assert client.get("/api/enquiries?q=verma", headers=admin_headers).json()["total"] == 1
    assert client.get("/api/enquiries?q=realty", headers=admin_headers).json()["total"] == 1
    assert client.get("/api/enquiries?q=%25", headers=admin_headers).json()["total"] == 0  # LIKE wildcard escaped
    assert client.get("/api/enquiries?service=AI%20Automation", headers=admin_headers).json()["total"] == 1
    assert client.get("/api/enquiries?service=Nope", headers=admin_headers).status_code == 422

    eid = r.json()["items"][0]["id"]
    d = client.get(f"/api/enquiries/{eid}", headers=admin_headers).json()
    assert d["email"] == "ravi@example.com" and d["status"] == "New"

    u = client.patch(f"/api/enquiries/{eid}", json={"status": "In Discussion"}, headers=admin_headers)
    assert u.status_code == 200 and u.json()["status"] == "In Discussion"
    assert client.get("/api/enquiries?status=In%20Discussion", headers=admin_headers).json()["total"] == 1
    assert client.get("/api/enquiries?status=New", headers=admin_headers).json()["total"] == 1
    assert client.patch(f"/api/enquiries/{eid}", json={"status": "Hacked"}, headers=admin_headers).status_code == 422
    assert client.patch("/api/enquiries/9999", json={"status": "Closed"}, headers=admin_headers).status_code == 404
    assert client.get("/api/enquiries/9999", headers=admin_headers).status_code == 404


def test_sql_injection_attempts_are_inert(client, valid, admin_headers):
    valid["name"] = "Robert'); DROP TABLE enquiries;--"
    assert post(client, valid).status_code == 201
    r = client.get("/api/enquiries?q=' OR '1'='1", headers=admin_headers)
    assert r.status_code == 200 and r.json()["total"] == 0
    assert client.get("/api/enquiries", headers=admin_headers).json()["total"] == 1


def test_admin_disabled_when_not_configured(client, monkeypatch):
    s = get_settings()
    monkeypatch.setattr(s, "admin_password_hash", "")
    assert client.post("/api/admin/login", json={"username": "nexora_admin", "password": ADMIN_PW}).status_code == 401


# CORS + misc ------------------------------------------------------------------------
def test_cors_allows_only_frontend_origin(client):
    ok = client.options("/api/enquiries", headers={"Origin": "https://softlance-studio.vercel.app",
                                                   "Access-Control-Request-Method": "POST",
                                                   "Access-Control-Request-Headers": "content-type"})
    assert ok.headers.get("access-control-allow-origin") == "https://softlance-studio.vercel.app"
    bad = client.options("/api/enquiries", headers={"Origin": "https://evil.example",
                                                    "Access-Control-Request-Method": "POST"})
    assert "access-control-allow-origin" not in bad.headers


def test_docs_hidden_and_security_headers(client):
    assert client.get("/docs").status_code == 404
    assert client.get("/openapi.json").status_code == 404
    h = client.get("/api/health").headers
    assert h["x-content-type-options"] == "nosniff" and h["cache-control"] == "no-store"


def test_malformed_json_and_wrong_types_safe(client):
    r = client.post("/api/enquiries", content="{not json", headers={"Content-Type": "application/json"})
    assert r.status_code == 422
    r = client.post("/api/enquiries", json={"name": ["x"], "email": 5})
    assert r.status_code == 422 and "Traceback" not in r.text


def test_control_characters_stripped(client, valid, admin_headers):
    valid["name"] = "Asha\x00 Verma\x07"
    assert post(client, valid).status_code == 201
    name = client.get("/api/enquiries", headers=admin_headers).json()["items"][0]["name"]
    assert name == "Asha Verma"


def test_admin_stats(client, valid, admin_headers):
    assert client.get("/api/admin/stats").status_code == 401
    r = client.get("/api/admin/stats", headers=admin_headers)
    assert r.status_code == 200
    assert r.json()["total"] == 0 and len(r.json()["daily"]) == 14
    post(client, valid, headers={"X-Forwarded-For": "3.3.3.3, 9.9.9.9"})
    d = client.get("/api/admin/stats", headers=admin_headers).json()
    assert d["total"] == 1 and d["by_status"]["New"] == 1
    assert d["by_service"]["Website Development"] == 1
    assert d["last_7_days"] == 1 and d["daily"][-1]["count"] == 1
    assert "asha@example.com" not in str(d)


def test_new_enquiry_sends_email_when_configured(client, valid, monkeypatch):
    from app.config import get_settings
    sent = []
    monkeypatch.setenv("SMTP_HOST", "smtp.example.com")
    monkeypatch.setenv("SMTP_USER", "me@example.com")
    monkeypatch.setenv("SMTP_PASSWORD", "x")
    monkeypatch.setenv("NOTIFY_EMAIL", "owner@example.com")
    get_settings.cache_clear()
    import app.routes.enquiries as r
    monkeypatch.setattr(r, "send_enquiry_email", lambda s, e: sent.append(e["ref"]))
    assert client.post("/api/enquiries", json=valid).status_code == 201
    assert len(sent) == 1
    client.post("/api/enquiries", json=valid)  # duplicate -> no second mail
    assert len(sent) == 1


def test_no_email_without_smtp_settings(client, valid, monkeypatch):
    import app.routes.enquiries as r
    sent = []
    monkeypatch.setattr(r, "send_enquiry_email", lambda s, e: sent.append(1))
    assert client.post("/api/enquiries", json=valid).status_code == 201
    assert sent == []
