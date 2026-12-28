import { HttpError, update } from "./store.mjs";
import { digest, matches, secret } from "./credentials.mjs";

const file = "inbox.json";
const endpointPattern = /^https:\/\/script\.google\.com\/macros\/s\/[a-zA-Z0-9_-]{20,180}\/exec$/;
const ttl = 90000;

export async function connectAlerts(db, endpoint) {
  if (typeof endpoint !== "string" || !endpointPattern.test(endpoint)) {
    throw new HttpError(400, "Enter the deployed Google Apps Script web app URL ending in /exec.");
  }
  await update(db, "admin.json", null, account => { account.alertEndpoint = endpoint; });
  return { configured: true };
}

// Only a single-use receipt crosses the network. The public confirmation
// endpoint cannot list messages or supply a recipient or email body.
export function ticket() {
  const token = secret();
  return { token, alert: { status: "pending", at: Date.now(), proof: digest(token) } };
}

export async function claim(db, { id, token, owner }) {
  const invalid = () => new HttpError(403, "No pending alert.");
  if (!/^[a-f0-9-]{36}$/.test(id || "") || !/^[\w-]{43}$/.test(token || "") ||
      typeof owner !== "string" || typeof token !== "string" || typeof id !== "string") throw invalid();
  const account = (await db.read("admin.json"))?.data;
  if (!account?.alertEndpoint || owner.trim().toLowerCase() !== account.email) throw invalid();
  return update(db, file, null, data => {
    const row = data.messages.find(m => m.id === id);
    const alert = row?.alert;
    if (row?.imported_from || alert?.status !== "pending" || Date.now() - alert.at > ttl ||
        !matches(digest(token), alert.proof)) throw invalid();
    row.alert = { status: "sending", at: alert.at };
    return { ok: true, receipt: row.id.slice(0, 8), received: new Date(row.created_at).toUTCString() };
  });
}

async function deliver(db, message, token, send = fetch) {
  let status = "failed";
  try {
    const account = (await db.read("admin.json"))?.data;
    if (!account?.alertEndpoint) status = "unconfigured";
    else if (endpointPattern.test(account.alertEndpoint)) {
      const response = await send(account.alertEndpoint, {
        method: "POST", signal: AbortSignal.timeout(40000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: message.id, token }),
        redirect: "manual",
      });
      // Apps Script ContentService returns a one-time GET redirect. Never
      // forward the POST body or the receipt token to a second destination.
      let result = response;
      if (response.status === 302 || response.status === 303) {
        const location = new URL(response.headers.get("location"));
        if (location.origin !== "https://script.googleusercontent.com") throw Error("Unexpected redirect");
        result = await send(location.href, { redirect: "error", signal: AbortSignal.timeout(8000) });
      }
      if (result.ok && (await result.json()).sent === true) status = "accepted";
    }
  } catch {
    // Never log the script URL, ticket, account address or provider response.
  }
  try {
    await update(db, file, null, data => {
      const row = data.messages.find(m => m.id === message.id);
      if (row?.alert?.at !== message.alert.at) return;
      if (status === "accepted" && row.alert.status !== "sending") status = "failed";
      row.alert = { status, at: Date.now() };
    });
  } catch {
    console.error("Could not save notification status");
  }
}

export function scheduleAlert(db, message, token, mail) {
  if (mail && token) mail.waitUntil(deliver(db, message, token, mail.send));
}

export async function retryAlert(db, id, mail) {
  if (!mail) throw new HttpError(503, "Email alerts are available only on the live site.");
  const next = ticket();
  const message = await update(db, file, null, data => {
    const row = data.messages.find(m => m.id === id);
    if (!row?.alert || row.imported_from || row.alert.status === "accepted") {
      throw new HttpError(409, "No email alert is due for this message.");
    }
    if (Date.now() - row.alert.at < ttl) throw new HttpError(429, "Wait 90 seconds before retrying.");
    row.alert = next.alert;
    return row;
  });
  scheduleAlert(db, message, next.token, mail);
  return { ok: true };
}