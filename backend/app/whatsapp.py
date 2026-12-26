from urllib.parse import quote

from .models import Enquiry


def build_message(e: Enquiry) -> str:
    return (
        "Hello SOFTLANCE Team!\n\n"
        "You have received a new website enquiry.\n\n"
        f"Name: {e.name}\n\n"
        f"Business Name: {e.business_name or 'Not provided'}\n\n"
        f"Email: {e.email}\n\n"
        f"Phone: {e.phone or 'Not provided'}\n\n"
        f"Service Required: {e.service}\n\n"
        f"Budget: {e.budget or 'Not provided'}\n\n"
        f"Project Details:\n{e.project_description}\n\n"
        "Please follow up with this enquiry.\n\n"
        "Source: SOFTLANCE Website"
    )


def build_url(number: str, message: str) -> str:
    # quote(safe="") percent-encodes everything, including & = ? # and newlines,
    # so visitor input can never alter the URL structure.
    return f"https://wa.me/{number}?text={quote(message, safe='')}"
