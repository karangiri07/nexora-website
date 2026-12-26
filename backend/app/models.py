import enum
from datetime import datetime, timezone

from sqlalchemy import DateTime, Index, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from .database import Base


class EnquiryStatus(str, enum.Enum):
    NEW = "New"
    CONTACTED = "Contacted"
    IN_DISCUSSION = "In Discussion"
    CONVERTED = "Converted"
    CLOSED = "Closed"


def _now() -> datetime:
    return datetime.now(timezone.utc)


class Enquiry(Base):
    __tablename__ = "enquiries"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    business_name: Mapped[str | None] = mapped_column(String(120))
    email: Mapped[str] = mapped_column(String(254), nullable=False, index=True)
    phone: Mapped[str | None] = mapped_column(String(25))
    service: Mapped[str] = mapped_column(String(60), nullable=False, index=True)
    budget: Mapped[str | None] = mapped_column(String(60))
    project_description: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(String(20), nullable=False, default=EnquiryStatus.NEW.value, index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, default=_now, index=True)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False, default=_now, onupdate=_now)

    __table_args__ = (Index("ix_enquiries_email_created", "email", "created_at"),)

    @property
    def ref(self) -> str:
        return f"NX-{self.id:06d}"
