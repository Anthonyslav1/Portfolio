import os
import re
import ipaddress
import logging
import httpx
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse

logger = logging.getLogger(__name__)

EMAIL_BASE_URL = "https://integrations.emergentagent.com"

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: str | None = None) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html,
               "from_name": os.environ["EMAIL_FROM_NAME"]}
    reply = reply_to or os.environ.get("EMAIL_REPLY_TO")
    if reply:
        payload["contact_email"] = reply
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(
            f"{EMAIL_BASE_URL}/api/v1/email/send",
            headers={"X-Email-Key": os.environ["EMERGENT_EMAIL_KEY"]},
            json=payload,
        )
    resp.raise_for_status()
    return resp.json().get("id")


async def notify_contact_message(*, name: str, email: str, subject: str, interest: str | None, message: str) -> str | None:
    to = os.environ["ADMIN_EMAIL"]
    subj = f"New website inquiry: {escape(subject)}"
    html = (
        '<table role="presentation" width="100%"><tr><td style="padding:24px;'
        'font-family:Arial,sans-serif;color:#111">'
        f'<h2 style="margin:0 0 16px">New message from your website</h2>'
        f'<p><strong>Name:</strong> {escape(name)}</p>'
        f'<p><strong>Email:</strong> {escape(email)}</p>'
        f'<p><strong>Interest:</strong> {escape(interest or "Not specified")}</p>'
        f'<p><strong>Subject:</strong> {escape(subject)}</p>'
        f'<p><strong>Message:</strong></p>'
        f'<p style="white-space:pre-wrap;background:#f4f4f5;padding:16px;border-radius:8px">{escape(message)}</p>'
        '<p style="font-size:12px;color:#888">Sent by the Anthony Nweke Portfolio contact form. '
        'We never ask for your password or card details by email.</p>'
        '</td></tr></table>'
    )
    try:
        return await send_email(to=to, subject=subj, html=html)
    except Exception as e:
        logger.error(f"Contact notification email failed: {e}")
        return None


async def send_password_reset(*, to: str, token: str) -> str | None:
    base = os.environ.get("APP_URL", "").rstrip("/")
    link = f"{base}/admin/reset-password?token={token}"
    subject = "Reset your admin password"
    html = (
        '<table role="presentation" width="100%"><tr><td style="padding:24px;'
        'font-family:Arial,sans-serif;color:#111">'
        '<h2 style="margin:0 0 16px">Password reset</h2>'
        '<p>A password reset was requested for your Anthony Nweke Portfolio admin account.</p>'
        f'<p><a href="{link}" style="display:inline-block;background:#D95232;color:#fff;'
        'padding:12px 24px;text-decoration:none;font-family:Arial,sans-serif">Reset password</a></p>'
        '<p style="font-size:13px;color:#555">This link expires in 1 hour and can only be used once. '
        'If you did not request this, you can ignore this email.</p>'
        '<p style="font-size:12px;color:#888">Sent by the Anthony Nweke Portfolio. We never '
        'ask for your password or card details by email.</p>'
        '</td></tr></table>'
    )
    return await send_email(to=to, subject=subject, html=html)
