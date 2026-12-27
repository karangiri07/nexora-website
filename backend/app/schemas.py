import re
from datetime import datetime
from enum import Enum
from typing import Annotated

from pydantic import BaseModel, ConfigDict, EmailStr, Field, StringConstraints, field_validator

from .models import EnquiryStatus

_CTRL = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]")


class Service(str, Enum):
    WEBSITE = "Website Development"
    AI = "AI Automation"
    SOFTWARE = "Custom Software"
    DESIGN = "UI/UX Design"
    INTEGRATIONS = "Business Integrations"
    GROWTH = "Digital Growth"


def _clean(v: str | None) -> str | None:
    if v is None:
        return None
    v = _CTRL.sub("", v).strip()
    return v or None


class EnquiryCreate(BaseModel):
    model_config = ConfigDict(extra="ignore", str_strip_whitespace=True)

    name: Annotated[str, StringConstraints(min_length=2, max_length=100)]
    business_name: Annotated[str, StringConstraints(max_length=120)] | None = None
    email: EmailStr
    phone: Annotated[str, StringConstraints(max_length=25)] | None = None
    service: Service
    budget: Annotated[str, StringConstraints(max_length=60)] | None = None
    project_description: Annotated[str, StringConstraints(min_length=10, max_length=2000)]
    # Honeypot: real visitors never see or fill this field.
    website_url: str | None = Field(default=None, max_length=200)

    @field_validator("name", "business_name", "budget", "project_description", mode="after")
    @classmethod
    def _strip_controls(cls, v):
        return _clean(v) if v is not None else v

    @field_validator("name")
    @classmethod
    def _name_has_text(cls, v: str) -> str:
        if not v or len(v) < 2:
            raise ValueError("Please enter your name.")
        return v

    @field_validator("project_description")
    @classmethod
    def _desc_has_text(cls, v: str) -> str:
        if not v or len(v) < 10:
            raise ValueError("Please describe your project in at least 10 characters.")
        return v

    @field_validator("phone")
    @classmethod
    def _valid_phone(cls, v: str | None) -> str | None:
        v = _clean(v)
        if v is None:
            return None
        if not re.fullmatch(r"\+?[0-9(][0-9 ()\-.]{5,23}", v):
            raise ValueError("Enter a valid phone number, for example +91 98765 43210.")
        digits = re.sub(r"\D", "", v)
        if not 7 <= len(digits) <= 15:
            raise ValueError("Phone number must have 7 to 15 digits.")
        return v


class EnquiryReceipt(BaseModel):
    """Public response. Deliberately contains no personal data."""

    status: str = "saved"
    reference: str
    duplicate: bool = False
    whatsapp_url: str
    message: str


class EnquiryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    business_name: str | None
    email: str
    phone: str | None
    service: str
    budget: str | None
    project_description: str
    status: str
    created_at: datetime
    updated_at: datetime


class EnquiryPage(BaseModel):
    total: int
    limit: int
    offset: int
    items: list[EnquiryOut]


class StatusUpdate(BaseModel):
    model_config = ConfigDict(extra="forbid")
    status: EnquiryStatus


class LoginIn(BaseModel):
    model_config = ConfigDict(extra="forbid")
    username: str = Field(max_length=100)
    password: str = Field(max_length=200)


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int


class DayCount(BaseModel):
    date: str
    count: int


class StatsOut(BaseModel):
    total: int
    last_7_days: int
    by_status: dict[str, int]
    by_service: dict[str, int]
    daily: list[DayCount]
