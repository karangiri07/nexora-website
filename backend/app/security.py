"""Rate limiting, client IP detection and admin authentication."""
import base64
import hashlib
import hmac
import json
import logging
import time
from collections import defaultdict, deque
from threading import Lock

import bcrypt
from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from .config import Settings, get_settings

log = logging.getLogger("nexora.security")


def client_ip(request: Request) -> str:
    """Render appends the real client IP as the LAST X-Forwarded-For entry;
    earlier entries are client-controlled, so they are not trusted."""
    xff = request.headers.get("x-forwarded-for")
    if xff:
        return xff.split(",")[-1].strip() or "unknown"
    return request.client.host if request.client else "unknown"


class RateLimiter:
    """Small in-memory sliding-window limiter (one per worker process)."""

    def __init__(self) -> None:
        self._hits: dict[str, deque[float]] = defaultdict(deque)
        self._lock = Lock()

    def _prune(self, q: deque[float], now: float, window: int) -> None:
        while q and now - q[0] > window:
            q.popleft()

    def check(self, key: str, limit: int, window: int) -> int:
        """Return 0 if allowed (and record a hit), else seconds until retry."""
        now = time.monotonic()
        with self._lock:
            q = self._hits[key]
            self._prune(q, now, window)
            if len(q) >= limit:
                return max(1, int(window - (now - q[0])) + 1)
            q.append(now)
            if len(self._hits) > 10_000:  # bound memory
                for k in [k for k, v in self._hits.items() if not v]:
                    del self._hits[k]
            return 0

    def peek(self, key: str, limit: int, window: int) -> int:
        now = time.monotonic()
        with self._lock:
            q = self._hits[key]
            self._prune(q, now, window)
            if len(q) >= limit:
                return max(1, int(window - (now - q[0])) + 1)
            return 0

    def hit(self, key: str) -> None:
        with self._lock:
            self._hits[key].append(time.monotonic())

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()


limiter = RateLimiter()


def rate_limit_enquiries(request: Request, s: Settings = Depends(get_settings)) -> None:
    wait = limiter.check(f"enq:{client_ip(request)}", s.rate_limit_enquiries, s.rate_limit_window_seconds)
    if wait:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS,
                            detail="Too many enquiries from this connection. Please try again later.",
                            headers={"Retry-After": str(wait)})


# ---- admin auth -----------------------------------------------------------

def verify_admin_password(username: str, password: str, s: Settings) -> bool:
    if not (s.admin_username and s.admin_password_hash and s.secret_key):
        return False
    user_ok = hmac.compare_digest(username.encode(), s.admin_username.encode())
    try:
        pw_ok = bcrypt.checkpw(password.encode()[:72], s.admin_password_hash.encode())
    except ValueError:  # malformed hash
        log.error("ADMIN_PASSWORD_HASH is not a valid bcrypt hash")
        return False
    return user_ok and pw_ok


def _b64(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode()


def _unb64(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))


def make_token(username: str, s: Settings) -> str:
    payload = _b64(json.dumps({"sub": username, "exp": int(time.time()) + s.admin_token_ttl_seconds}).encode())
    sig = _b64(hmac.new(s.secret_key.encode(), payload.encode(), hashlib.sha256).digest())
    return f"{payload}.{sig}"


def read_token(token: str, s: Settings) -> str | None:
    if not s.secret_key:
        return None
    try:
        payload, sig = token.split(".", 1)
        expect = _b64(hmac.new(s.secret_key.encode(), payload.encode(), hashlib.sha256).digest())
        if not hmac.compare_digest(sig, expect):
            return None
        data = json.loads(_unb64(payload))
        if data["exp"] < time.time():
            return None
        return data["sub"] if hmac.compare_digest(str(data["sub"]), s.admin_username) else None
    except Exception:
        return None


_bearer = HTTPBearer(auto_error=False)


def require_admin(
    creds: HTTPAuthorizationCredentials | None = Depends(_bearer),
    s: Settings = Depends(get_settings),
) -> str:
    user = read_token(creds.credentials, s) if creds else None
    if not user:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, detail="Authentication required.",
                            headers={"WWW-Authenticate": "Bearer"})
    return user
