# SOFTLANCE backend (FastAPI + PostgreSQL)

Saves website enquiries to PostgreSQL (Neon) and returns a pre-filled WhatsApp link.
The visitor still has to press **Send** in WhatsApp, so a delivered message is never claimed.

## Endpoints
| Method | Path | Auth | Purpose |
|---|---|---|---|
| GET | `/api/health` | none | 200 `{"status":"ok","database":"up"}`, 503 if the DB is down |
| POST | `/api/enquiries` | none (rate limited, honeypot) | Validate, save, return `reference` + `whatsapp_url` |
| POST | `/api/admin/login` | username + password | Returns a Bearer token (8 h) |
| GET | `/api/enquiries` | admin | List. Query: `q` (name/business), `service`, `status`, `limit`, `offset` |
| GET | `/api/enquiries/{id}` | admin | Details |
| PATCH | `/api/enquiries/{id}` | admin | Body `{"status":"New|Contacted|In Discussion|Converted|Closed"}` |

## Deploy
### 1. Neon database
1. neon.tech -> sign up -> **Create project** (name `nexora`, region closest to India, e.g. Singapore).
2. **Connection string** (Pooled is fine) -> copy it. It looks like `postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require`.
3. Tables are created automatically on first start. Nothing else to run.

### 2. Admin password hash and secret (on your computer)
```
cd backend
pip install -r requirements.txt
python scripts/hash_password.py          # prints ADMIN_PASSWORD_HASH
python -c "import secrets;print(secrets.token_urlsafe(48))"   # SECRET_KEY
```

### 3. Render
1. render.com -> **New -> Web Service** -> connect `karangiri07/nexora-website`.
2. Root Directory: `backend`. Runtime: Python 3. Build: `pip install -r requirements.txt`.
3. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Environment variables (Render -> Environment):

| Key | Value |
|---|---|
| `DATABASE_URL` | Neon connection string |
| `FRONTEND_ORIGIN` | `https://nexora-website-ten-eta.vercel.app` (no trailing slash; comma-separate if you add a custom domain) |
| `WHATSAPP_NUMBER` | `918767911758` |
| `ADMIN_USERNAME` | your admin username |
| `ADMIN_PASSWORD_HASH` | the bcrypt hash from step 2 |
| `SECRET_KEY` | the random string from step 2 |
| `PYTHON_VERSION` | `3.12.7` |

5. Deploy. Free Render services sleep after ~15 min idle; the first request can take up to a minute (the form shows a "waking up" message).

### 4. Connect the frontend
In `js/main.js` set `var SOFTLANCE_CONTACT={api:"https://YOUR-SERVICE.onrender.com", ...}`, commit and push. Vercel redeploys.

### 5. Test
```
curl https://YOUR-SERVICE.onrender.com/api/health
curl -X POST https://YOUR-SERVICE.onrender.com/api/enquiries -H "Content-Type: application/json" \
  -H "Origin: https://nexora-website-ten-eta.vercel.app" \
  -d '{"name":"Test User","email":"test@example.com","service":"AI Automation","project_description":"Testing the enquiry form end to end."}'
# admin
TOKEN=$(curl -s -X POST .../api/admin/login -H "Content-Type: application/json" -d '{"username":"...","password":"..."}' | python -c "import sys,json;print(json.load(sys.stdin)['access_token'])")
curl -H "Authorization: Bearer $TOKEN" ".../api/enquiries?status=New"
```
WhatsApp check: submit the website form; a WhatsApp chat to +91 87679 11758 must open with the message pre-filled. Press Send to deliver it.

## Local development
```
cp .env.example .env     # fill in values; DEBUG=1 enables /docs
uvicorn app.main:app --reload
python -m pytest         # SQLite by default; DATABASE_URL=postgresql://... to use Postgres
```

## Notes
- Rate limit is in-memory per instance (8 enquiries / 10 min / IP; 8 failed logins / 10 min). Fine for one Render instance.
- Future WhatsApp Business Cloud API: add a notifier called after the commit in `routes/enquiries.py`, with tokens in env vars only. Never automate a personal WhatsApp account.
- `.vercelignore` keeps `backend/` out of the static Vercel deployment.
