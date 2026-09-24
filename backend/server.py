from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, Depends, HTTPException
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

from database import db, client
from auth import router as auth_router, seed_admin, get_current_admin
from blog import public_router as journal_router, admin_router as journal_admin_router, seed_starter_post
from emailer import notify_contact_message

app = FastAPI()
api_router = APIRouter(prefix="/api")


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    interest: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactMessageCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    subject: str = Field(min_length=2, max_length=200)
    interest: Optional[str] = None
    message: str = Field(min_length=10, max_length=5000)


@api_router.get("/")
async def root():
    return {"message": "Anthony Nweke API"}


@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):
    msg = ContactMessage(**input.model_dump())
    doc = msg.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    await db.contact_messages.insert_one(doc)
    try:
        await notify_contact_message(name=msg.name, email=msg.email, subject=msg.subject,
                                     interest=msg.interest, message=msg.message)
    except Exception as e:
        logging.getLogger(__name__).error(f"Email notify failed: {e}")
    return msg


@api_router.get("/contact", response_model=List[ContactMessage])
async def list_contact_messages(admin=Depends(get_current_admin)):
    docs = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for d in docs:
        if isinstance(d.get("created_at"), str):
            d["created_at"] = datetime.fromisoformat(d["created_at"])
    return docs


@api_router.delete("/contact/{message_id}")
async def delete_contact_message(message_id: str, admin=Depends(get_current_admin)):
    res = await db.contact_messages.delete_one({"id": message_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Message not found")
    return {"deleted": True}


app.include_router(api_router)
app.include_router(auth_router, prefix="/api")
app.include_router(journal_router, prefix="/api")
app.include_router(journal_admin_router, prefix="/api")
from blog import sitemap_router
app.include_router(sitemap_router, prefix="/api")

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.login_attempts.create_index("identifier")
    await db.journal_posts.create_index("slug", unique=True)
    await db.password_reset_tokens.create_index("expires_at", expireAfterSeconds=0)
    await seed_admin()
    await seed_starter_post()


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
