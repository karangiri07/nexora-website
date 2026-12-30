from functools import lru_cache

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    database_url: str = ""
    frontend_origin: str = "https://softlance-studio.vercel.app"
    whatsapp_number: str = "918767911758"
    admin_username: str = ""
    admin_password_hash: str = ""
    secret_key: str = ""
    # Set DEBUG=1 locally to expose /docs. Keep off in production.
    debug: bool = False
    max_body_bytes: int = 16 * 1024
    # Public form: max submissions per IP per window.
    rate_limit_enquiries: int = 8
    rate_limit_window_seconds: int = 600
    # Admin login: failed attempts per IP per window.
    rate_limit_login: int = 8
    admin_token_ttl_seconds: int = 8 * 3600
    duplicate_window_seconds: int = 600
    # Optional e-mail alert for each new enquiry (all five must be set to enable it).
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_user: str = ""
    smtp_password: str = ""
    notify_email: str = ""

    @field_validator("database_url")
    @classmethod
    def _normalise_db_url(cls, v: str) -> str:
        v = v.strip()
        # Neon/Render hand out postgres:// or postgresql://; SQLAlchemy needs a driver.
        if v.startswith("postgres://"):
            v = "postgresql://" + v[len("postgres://"):]
        if v.startswith("postgresql://"):
            v = "postgresql+psycopg://" + v[len("postgresql://"):]
        return v

    @field_validator("whatsapp_number")
    @classmethod
    def _digits_only(cls, v: str) -> str:
        digits = "".join(ch for ch in v if ch.isdigit())
        if not 8 <= len(digits) <= 15:
            raise ValueError("WHATSAPP_NUMBER must be digits with country code")
        return digits

    @property
    def allowed_origins(self) -> list[str]:
        return [o.strip().rstrip("/") for o in self.frontend_origin.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
