from collections.abc import Iterator

from sqlalchemy import create_engine
from sqlalchemy.engine import Engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker
from sqlalchemy.pool import StaticPool

from .config import get_settings


class Base(DeclarativeBase):
    pass


_engine: Engine | None = None
_session_factory: sessionmaker[Session] | None = None


def get_engine() -> Engine:
    global _engine, _session_factory
    if _engine is None:
        url = get_settings().database_url
        if not url:
            raise RuntimeError("DATABASE_URL is not configured")
        kwargs: dict = {"pool_pre_ping": True}
        if url.startswith("sqlite"):
            kwargs.update(connect_args={"check_same_thread": False}, poolclass=StaticPool)
        else:
            # Neon scales to zero: pre-ping + recycle avoids stale connections,
            # connect_timeout keeps a down database from hanging requests.
            kwargs.update(pool_recycle=300, pool_size=5, max_overflow=5,
                          connect_args={"connect_timeout": 10})
        _engine = create_engine(url, **kwargs)
        _session_factory = sessionmaker(bind=_engine, autoflush=False, expire_on_commit=False)
    return _engine


def reset_engine() -> None:
    """Dispose the engine (used by tests and when settings change)."""
    global _engine, _session_factory, _ready
    _ready = False
    if _engine is not None:
        _engine.dispose()
    _engine = None
    _session_factory = None


_ready = False


def init_db() -> None:
    """Safe table initialisation: creates missing tables, never drops or alters data.
    Runs once per process after it succeeds; retried while the database is unreachable."""
    global _ready
    if _ready:
        return
    from . import models  # noqa: F401  (register models)

    Base.metadata.create_all(get_engine())
    _ready = True


def get_db() -> Iterator[Session]:
    get_engine()
    assert _session_factory is not None
    db = _session_factory()
    try:
        yield db
    finally:
        db.close()
