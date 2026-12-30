"""Optional e-mail alert when a new enquiry is saved. Does nothing unless SMTP settings exist."""
import logging
import smtplib
from email.message import EmailMessage

log = logging.getLogger(__name__)


def notify_enabled(s) -> bool:
    return bool(s.smtp_host and s.smtp_user and s.smtp_password and s.notify_email)


def send_enquiry_email(s, e: dict) -> bool:
    if not notify_enabled(s):
        return False
    msg = EmailMessage()
    msg["Subject"] = "New SOFTLANCE enquiry " + str(e["ref"])
    msg["From"] = s.smtp_user
    msg["To"] = s.notify_email
    msg["Reply-To"] = s.notify_email
    body = "\n".join(f"{k}: {v}" for k, v in [
        ("Reference", e["ref"]), ("Name", e["name"]), ("Email", e["email"]), ("Phone", e["phone"] or "-"),
        ("Service", e["service"]), ("Business", e["business_name"] or "-"), ("Budget", e["budget"] or "-"),
    ]) + "\n\nDetails:\n" + e["project_description"]
    msg.set_content(body)
    try:
        with smtplib.SMTP(s.smtp_host, s.smtp_port, timeout=15) as smtp:
            smtp.starttls()
            smtp.login(s.smtp_user, s.smtp_password)
            smtp.send_message(msg)
        return True
    except Exception:  # never break the enquiry because mail failed
        log.exception("could not send enquiry e-mail")
        return False
