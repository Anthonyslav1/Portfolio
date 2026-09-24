import re
import uuid
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from typing import List, Optional

from database import db
from auth import get_current_admin

public_router = APIRouter(prefix="/journal")
admin_router = APIRouter(prefix="/admin/journal")


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s or "post"


def serialize(doc: dict) -> dict:
    doc.pop("_id", None)
    return doc


class PostCreate(BaseModel):
    title: str = Field(min_length=3, max_length=200)
    excerpt: str = Field(default="", max_length=400)
    content: str = Field(min_length=10)
    tags: List[str] = []
    published: bool = False


class PostUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=3, max_length=200)
    excerpt: Optional[str] = Field(default=None, max_length=400)
    content: Optional[str] = Field(default=None, min_length=10)
    tags: Optional[List[str]] = None
    published: Optional[bool] = None


@public_router.get("")
async def list_published():
    docs = await db.journal_posts.find({"published": True}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return docs


@public_router.get("/{slug}")
async def get_by_slug(slug: str):
    doc = await db.journal_posts.find_one({"slug": slug, "published": True}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Post not found")
    return doc


@admin_router.get("")
async def list_all(admin=Depends(get_current_admin)):
    return await db.journal_posts.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)


@admin_router.post("", status_code=201)
async def create_post(input: PostCreate, admin=Depends(get_current_admin)):
    base = slugify(input.title)
    slug = base
    n = 2
    while await db.journal_posts.find_one({"slug": slug}):
        slug = f"{base}-{n}"
        n += 1
    now = datetime.now(timezone.utc).isoformat()
    doc = {"id": str(uuid.uuid4()), "slug": slug, **input.model_dump(),
           "created_at": now, "updated_at": now}
    await db.journal_posts.insert_one(doc)
    return serialize(doc)


@admin_router.put("/{post_id}")
async def update_post(post_id: str, input: PostUpdate, admin=Depends(get_current_admin)):
    update = {k: v for k, v in input.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(status_code=400, detail="Nothing to update")
    update["updated_at"] = datetime.now(timezone.utc).isoformat()
    res = await db.journal_posts.update_one({"id": post_id}, {"$set": update})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    doc = await db.journal_posts.find_one({"id": post_id}, {"_id": 0})
    return doc


@admin_router.delete("/{post_id}")
async def delete_post(post_id: str, admin=Depends(get_current_admin)):
    res = await db.journal_posts.delete_one({"id": post_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Post not found")
    return {"deleted": True}


async def seed_starter_post():
    if await db.journal_posts.count_documents({}) > 0:
        return
    now = datetime.now(timezone.utc).isoformat()
    await db.journal_posts.insert_one({
        "id": str(uuid.uuid4()),
        "title": "Welcome to The Startup Guide Journal",
        "slug": "welcome-to-the-startup-guide-journal",
        "excerpt": "Notes on Web3 architecture, startup execution and building in Nigeria — first essays are on the way.",
        "content": "This is the journal's placeholder post.\n\nAnthony publishes long-form notes here on Web3 architecture, tokenomics, startup execution and the Nigerian tech ecosystem. Essays are being written — check back soon.\n\nThis post can be edited or replaced anytime from the admin dashboard.",
        "tags": ["announcement"],
        "published": True,
        "created_at": now,
        "updated_at": now,
    })


sitemap_router = APIRouter()


@sitemap_router.get("/sitemap.xml")
async def dynamic_sitemap():
    import os
    from fastapi.responses import Response

    base = os.environ.get("APP_URL", "").rstrip("/")
    posts = await db.journal_posts.find({"published": True}, {"_id": 0, "slug": 1, "updated_at": 1}).to_list(500)
    urls = [f'  <url><loc>{base}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>']
    for p in posts:
        ua = p.get("updated_at")
        lastmod = ""
        if ua:
            d = ua[:10] if isinstance(ua, str) else ua.date().isoformat()
            lastmod = f"<lastmod>{d}</lastmod>"
        urls.append(
            f'  <url><loc>{base}/journal/{p["slug"]}</loc>{lastmod}<changefreq>monthly</changefreq><priority>0.8</priority></url>'
        )
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>"
    )
    return Response(content=xml, media_type="application/xml")
