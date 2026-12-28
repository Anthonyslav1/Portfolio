import { readFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import { HttpError, update } from "./store.mjs";

const source = [
  ["solidity-tutorial", "anchoring-farm-origin-on-chain-a-solidity-walkthrough", "Tutorial"],
  ["first-article", "trust-is-the-real-infrastructure", "Essay"],
];

export const seeds = source.flatMap(([file, slug, category]) => {
  const raw = JSON.parse(readFileSync("scripts/" + file + ".json", "utf8"));
  const { title, excerpt, content, tags, published } = raw;
  return published === true ? [{ id: slug, slug, category, title, excerpt, content, tags, published }] : [];
});

const file = "journal.json";
export const journal = async db => (await db.read(file))?.data ?? seeds;

export function text(value, name, min, max) {
  if (typeof value !== "string" || value.trim().length < min || value.length > max) {
    throw new HttpError(400, name + " must contain " + min + " to " + max + " characters.");
  }
  return value.trim();
}

export async function editJournal(db, method, id, body) {
  return update(db, file, seeds, posts => {
    const index = posts.findIndex(post => post.id === id);
    if (id && index < 0) throw new HttpError(404, "Post not found.");
    if (method === "DELETE") {
      posts.splice(index, 1);
      return { ok: true };
    }
    if (typeof body.published !== "boolean" || !Array.isArray(body.tags) || body.tags.length > 20) {
      throw new HttpError(400, "Select a publication status and provide at most 20 tags.");
    }
    const title = text(body.title, "Title", 3, 180);
    const fields = {
      title, excerpt: text(body.excerpt ?? "", "Excerpt", 0, 1000),
      content: text(body.content, "Article", 10, 120000), published: body.published,
      tags: [...new Set(body.tags.map(t => text(t, "Tag", 1, 50)))],
      updated_at: new Date().toISOString(),
    };
    if (id) {
      if (Object.hasOwn(body, "updated_at") && body.updated_at !== (posts[index].updated_at ?? null)) {
        throw new HttpError(409, "This post changed in another tab. Reload before editing.");
      }
      return Object.assign(posts[index], fields);
    }
    const base = title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").slice(0, 90).replace(/^-|-$/g, "") || "post";
    let slug = base;
    for (let n = 2; posts.some(p => p.slug === slug); n++) slug = base + "-" + n;
    const post = { ...fields, id: randomUUID(), slug, created_at: fields.updated_at };
    posts.unshift(post);
    return post;
  });
}

export function sitemap(posts) {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || "anthony-omega.vercel.app";
  const origin = new URL(process.env.SITE_URL || "https://" + host).origin;
  const paths = ["/", ...posts.map(post => "/journal/" + encodeURIComponent(post.slug))];
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + paths.map(path => "<url><loc>" + origin + path + "</loc></url>").join("\n") + "\n</urlset>";
}
