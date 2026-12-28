import { randomUUID } from "node:crypto";
import { HttpError, update } from "./store.mjs";
import { sessionId, authenticated, authAction } from "./auth.mjs";
import { digest } from "./credentials.mjs";
import { journal, editJournal, text, sitemap } from "./journal.mjs";
import { importContacts } from "./import-contacts.mjs";
import { claim, connectAlerts, ticket, retryAlert, scheduleAlert } from "./notifications.mjs";

const inbox = "inbox.json";
const empty = { messages: [], recent: [] };

async function receive(db, body, client, mail) {
  if (body.website) throw new HttpError(400, "Please leave the website field empty.");
  const email = text(body.email, "Email", 5, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "Enter a valid email address.");
  const notice = mail && ticket();
  const message = {
    ...(notice && { alert: notice.alert }),
    id: randomUUID(), created_at: new Date().toISOString(), email,
    name: text(body.name, "Name", 2, 100), subject: text(body.subject, "Subject", 2, 180),
    interest: text(body.interest ?? "", "Interest", 0, 80), message: text(body.message, "Message", 10, 5000),
  };
  await update(db, inbox, empty, data => {
    const now = Date.now();
    data.recent = data.recent.filter(r => r.at > now - 600_000);
    if (data.recent.length >= 60 || data.recent.filter(r => r.client === client).length >= 4) {
      throw new HttpError(429, "Too many messages. Please try again in 10 minutes.");
    }
    data.recent.push({ client, at: now });
    data.messages.unshift(message);
  });
  scheduleAlert(db, message, notice?.token, mail);
  return { status: 201, body: { ok: true, id: message.id } };
}

function requestBody(req, route) {
  if (req.method === "GET") return {};
  const h = req.headers;
  const protocol = process.env.VERCEL || !/^localhost(:\d+)?$/.test(h.host) ? "https:" : "http:";
  if ((h.origin && h.origin !== protocol + "//" + h.host) || (h["sec-fetch-site"] && h["sec-fetch-site"] !== "same-origin")) {
    throw new HttpError(403, "Use the form on this site.");
  }
  if (req.method === "DELETE") {
    if (!h.origin) throw new HttpError(403, "Missing request origin.");
    return {};
  }
  if (!/^application\/json(?:\s*;|$)/i.test(h["content-type"] || "")) throw new HttpError(415, "Use JSON.");
  const max = route === "admin/contact/import" ? 3000000 : route.startsWith("admin/journal") ? 500000 : 24000;
  if (Number(h["content-length"]) > max) throw new HttpError(413, "Request too large.");
  let data;
  try {
    data = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch {
    throw new HttpError(400, "Invalid request.");
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new HttpError(400, "Invalid request.");
  if (Buffer.byteLength(JSON.stringify(data)) > max) throw new HttpError(413, "Request too large.");
  return data;
}

export async function dispatch(req, db, mail = null) {
  const url = new URL(req.url, "https://portfolio.local");
  const route = (req.query?.route ?? url.searchParams.get("route") ?? url.pathname.replace(/^\/api\//, ""))
    .toString().replace(/\/$/, "");
  const { method, headers } = req;
  if (method === "GET" && (route === "journal" || route.startsWith("journal/") || route === "sitemap")) {
    const visible = (await journal(db)).filter(p => p.published === true);
    if (route === "sitemap") return { xml: sitemap(visible) };
    if (route === "journal") return { body: visible };
    const entry = visible.find(p => "journal/" + p.slug === route);
    if (!entry) throw new HttpError(404, "Article not found.");
    return { body: entry };
  }
  const id = sessionId(headers);
  if (method === "GET" && route === "auth/me") {
    return { body: id ? await authenticated(db, id) : null };
  }
  const address = headers["x-vercel-forwarded-for"] || headers["x-real-ip"] || req.socket?.remoteAddress || "unknown";
  const client = digest(address.split(",")[0].trim());
  if (method === "POST" && route.startsWith("auth/")) {
    return authAction(db, route, requestBody(req, route), id, client);
  }
  if (method === "POST" && route === "contact") return receive(db, requestBody(req, route), client, mail);
  if (method === "POST" && route === "alerts/claim" && mail) {
    return { body: await claim(db, requestBody(req, route)) };
  }

  await authenticated(db, id);
  if (route === "admin/alerts" && method === "GET") {
    return { body: { configured: !!(await db.read("admin.json"))?.data.alertEndpoint } };
  }
  if (route === "admin/alerts" && method === "PUT") {
    return { body: await connectAlerts(db, requestBody(req, route).endpoint) };
  }
  if (method === "POST" && route === "admin/contact/import") {
    return { body: await importContacts(db, requestBody(req, route)) };
  }
  const retry = /^admin\/contact\/([a-f0-9-]+)\/retry$/.exec(route);
  if (method === "POST" && retry) {
    requestBody(req, route);
    return { body: await retryAlert(db, retry[1], mail) };
  }
  if (method === "GET" && route === "contact") {
    const list = (await db.read(inbox))?.data.messages ?? [];
    return { body: list.map(m => m.alert ? { ...m, alert: { status: m.alert.status, at: m.alert.at } } : m) };
  }
  const message = /^contact\/([a-z0-9-]+)$/.exec(route);
  if (method === "DELETE" && message) {
    requestBody(req, route);
    await update(db, inbox, empty, data => {
      const index = data.messages.findIndex(m => m.id === message[1]);
      if (index < 0) throw new HttpError(404, "Message not found.");
      data.messages.splice(index, 1);
    });
    return { body: { ok: true } };
  }
  if (method === "GET" && route === "admin/journal") return { body: await journal(db) };
  const post = /^admin\/journal\/([a-z0-9-]+)$/.exec(route);
  if ((method === "POST" && route === "admin/journal") || (post && ["PUT", "DELETE"].includes(method))) {
    return { body: await editJournal(db, method, post?.[1], requestBody(req, route)) };
  }
  throw new HttpError(404, "Unknown endpoint.");
}
