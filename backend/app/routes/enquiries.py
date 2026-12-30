import logging
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Query, Request, status
from sqlalchemy import func, or_, select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from ..config import Settings, get_settings
from ..database import get_db
from ..models import Enquiry, EnquiryStatus
from ..notify import notify_enabled, send_enquiry_email
from ..schemas import (DayCount, EnquiryCreate, EnquiryOut, EnquiryPage, EnquiryReceipt, LoginIn,
                       Service, StatsOut, StatusUpdate, TokenOut)
from ..security import (client_ip, limiter, make_token, rate_limit_enquiries,
                        require_admin, verify_admin_password)
from ..whatsapp import build_message, build_url

log = logging.getLogger("nexora.enquiries")
router = APIRouter(prefix="/api", tags=["enquiries"])


def _escape_like(s: str) -> str:
    return s.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")


@router.post("/enquiries", response_model=EnquiryReceipt, status_code=status.HTTP_201_CREATED,
             dependencies=[Depends(rate_limit_enquiries)])
def create_enquiry(payload: EnquiryCreate, request: Request, background: BackgroundTasks,
                   db: Session = Depends(get_db), s: Settings = Depends(get_settings)):
    if payload.website_url:  # honeypot filled -> bot
        log.warning("honeypot triggered ip=%s", client_ip(request))
        raise HTTPException(status.HTTP_400_BAD_REQUEST, detail="Your enquiry could not be processed.")

    try:
        since = datetime.now(timezone.utc) - timedelta(seconds=s.duplicate_window_seconds)
        existing = db.scalars(
            select(Enquiry).where(
                Enquiry.email == payload.email.lower(),
                Enquiry.project_description == payload.project_description,
                Enquiry.created_at >= since,
            ).order_by(Enquiry.id.desc()).limit(1)
        ).first()
        duplicate = existing is not None
        enquiry = existing
        if enquiry is None:
            enquiry = Enquiry(
                name=payload.name,
                business_name=payload.business_name,
                email=payload.email.lower(),
                phone=payload.phone,
                service=payload.service.value,
                budget=payload.budget,
                project_description=payload.project_description,
                status=EnquiryStatus.NEW.value,
            )
            db.add(enquiry)
            db.commit()
            db.refresh(enquiry)
    except SQLAlchemyError:
        db.rollback()
        log.exception("database error while saving enquiry")
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE,
                            detail="We could not save your enquiry right now. Please try again in a minute.")

    if not duplicate and notify_enabled(s):
        background.add_task(send_enquiry_email, s, {
            "ref": enquiry.ref, "name": enquiry.name, "email": enquiry.email, "phone": enquiry.phone,
            "service": enquiry.service, "business_name": enquiry.business_name, "budget": enquiry.budget,
            "project_description": enquiry.project_description})

    return EnquiryReceipt(
        reference=enquiry.ref,
        duplicate=duplicate,
        whatsapp_url=build_url(s.whatsapp_number, build_message(enquiry)),
        message="Your enquiry has been saved. Open WhatsApp and press Send to reach the SOFTLANCE team.",
    )


@router.post("/admin/login", response_model=TokenOut)
def admin_login(body: LoginIn, request: Request, s: Settings = Depends(get_settings)):
    key = f"login:{client_ip(request)}"
    wait = limiter.peek(key, s.rate_limit_login, s.rate_limit_window_seconds)
    if wait:
        raise HTTPException(status.HTTP_429_TOO_MANY_REQUESTS, detail="Too many attempts. Try again later.",
                            headers={"Retry-After": str(wait)})
    if not verify_admin_password(body.username, body.password, s):
        limiter.hit(key)
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, detail="Invalid username or password.",
                            headers={"WWW-Authenticate": "Bearer"})
    return TokenOut(access_token=make_token(body.username, s), expires_in=s.admin_token_ttl_seconds)


@router.get("/enquiries", response_model=EnquiryPage, dependencies=[Depends(require_admin)])
def list_enquiries(
    q: str | None = Query(None, max_length=100, description="Search name or business name"),
    service: Service | None = None,
    status_: EnquiryStatus | None = Query(None, alias="status"),
    limit: int = Query(25, ge=1, le=100),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db),
):
    stmt = select(Enquiry)
    if q and q.strip():
        like = f"%{_escape_like(q.strip().lower())}%"
        stmt = stmt.where(or_(func.lower(Enquiry.name).like(like, escape="\\"),
                              func.lower(func.coalesce(Enquiry.business_name, "")).like(like, escape="\\")))
    if service:
        stmt = stmt.where(Enquiry.service == service.value)
    if status_:
        stmt = stmt.where(Enquiry.status == status_.value)
    total = db.scalar(select(func.count()).select_from(stmt.subquery())) or 0
    items = db.scalars(stmt.order_by(Enquiry.created_at.desc(), Enquiry.id.desc()).limit(limit).offset(offset)).all()
    return EnquiryPage(total=total, limit=limit, offset=offset, items=[EnquiryOut.model_validate(i) for i in items])


@router.get("/enquiries/{enquiry_id}", response_model=EnquiryOut, dependencies=[Depends(require_admin)])
def get_enquiry(enquiry_id: int, db: Session = Depends(get_db)):
    e = db.get(Enquiry, enquiry_id)
    if not e:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Enquiry not found.")
    return e


@router.patch("/enquiries/{enquiry_id}", response_model=EnquiryOut, dependencies=[Depends(require_admin)])
def update_status(enquiry_id: int, body: StatusUpdate, db: Session = Depends(get_db)):
    e = db.get(Enquiry, enquiry_id)
    if not e:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Enquiry not found.")
    e.status = body.status.value
    db.commit()
    db.refresh(e)
    return e


IST = timezone(timedelta(hours=5, minutes=30))


@router.get("/admin/stats", response_model=StatsOut, dependencies=[Depends(require_admin)])
def admin_stats(db: Session = Depends(get_db)):
    """Counts for the admin dashboard. No personal data is returned."""
    total = db.scalar(select(func.count()).select_from(Enquiry)) or 0
    by_status = {st.value: 0 for st in EnquiryStatus}
    for key, n in db.execute(select(Enquiry.status, func.count()).group_by(Enquiry.status)).all():
        by_status[key] = n
    by_service = {sv.value: 0 for sv in Service}
    for key, n in db.execute(select(Enquiry.service, func.count()).group_by(Enquiry.service)).all():
        by_service[key] = n
    today = datetime.now(IST).date()
    days = [today - timedelta(days=i) for i in range(13, -1, -1)]
    since = datetime.now(timezone.utc) - timedelta(days=15)
    counts = {d.isoformat(): 0 for d in days}
    for (created,) in db.execute(select(Enquiry.created_at).where(Enquiry.created_at >= since)).all():
        if created.tzinfo is None:
            created = created.replace(tzinfo=timezone.utc)
        key = created.astimezone(IST).date().isoformat()
        if key in counts:
            counts[key] += 1
    daily = [DayCount(date=d, count=c) for d, c in counts.items()]
    return StatsOut(total=total, last_7_days=sum(x.count for x in daily[-7:]), by_status=by_status,
                    by_service=by_service, daily=daily)
