import { HttpError, update } from "./store.mjs";

const file = "inbox.json";
const inbox = () => ({ messages: [], recent: [] });
const site = "https://anthony-omega.vercel.app";

// Send only a receipt and an authenticated dashboard link. Never pass the
// visitor's fields, request host, login credentials or session to the relay.
export async function sendAlert(recipient, { id, created_at }, send = fetch) {
  if (!/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]+$/i.test(recipient)) return "failed";
  const receipt = id.slice(0, 8);
  const response = await send("https://formsubmit.co/ajax/" + recipient, {
    method: "POST", redirect: "error", signal: AbortSignal.timeout(25000),
    headers: { "Content-Type": "application/json", Accept: "application/json", Origin: site, Referer: site + "/" },
    body: JSON.stringify({
      _subject: "New portfolio inquiry · " + receipt,
      _url: site + "/",
      message: "Someone submitted your portfolio contact form on " +
        new Date(created_at).toUTCString() + ". Sign in to read it and reply.",
      Dashboard: site + "/admin",
    }),
  });
  if (!response.ok) return "failed";
  const data = await response.json();
  if (/activat|confirm|verif(y|ication)/i.test(data?.message || "")) return "activation";
  return data?.success === true || data?.success === "true" ? "accepted" : "failed";
}

export const queued = () => ({ status: "pending", at: Date.now() });

async function deliver(db, message, send) {
  let status = "failed";
  try {
    const account = (await db.read("admin.json"))?.data;
    if (account?.email) status = await sendAlert(account.email, message, send);
  } catch {
    // Provider errors may include the recipient address. Never log them.
  }
  try {
    await update(db, file, inbox(), data => {
      const row = data.messages.find(m => m.id === message.id);
      if (row?.alert?.at === message.alert.at) row.alert = { status, at: Date.now() };
    });
  } catch {
    console.error("Could not save notification status");
  }
}

// The contact write is already committed. A mail outage must never make the
// visitor resubmit the form or expose private delivery information.
export function scheduleAlert(db, message, mail) {
  if (mail && message.alert) mail.waitUntil(deliver(db, message, mail.send));
}

export async function retryAlert(db, id, mail) {
  if (!mail) throw new HttpError(503, "Email alerts are available only on the live site.");
  const message = await update(db, file, inbox(), data => {
    const row = data.messages.find(m => m.id === id);
    if (!row?.alert || row.imported_from || row.alert.status === "accepted") {
      throw new HttpError(409, "No email alert is due for this message.");
    }
    if (Date.now() - row.alert.at < 60000) throw new HttpError(429, "Wait one minute before retrying.");
    row.alert = queued();
    return row;
  });
  scheduleAlert(db, message, mail);
  return { ok: true };
}
