import { HttpError, update } from "./store.mjs";
import { secret, digest, matches, verifyPassword, passwordRecord } from "./credentials.mjs";

const file = "admin.json";
const lifetime = 8 * 60 * 60;
const cookieName = "__Host-portfolio";
const cookie = (token = "") => cookieName + "=" + token
  + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + (token ? lifetime : 0);

export function sessionId(headers) {
  const item = (headers.cookie || "").split(/;\s*/).find(pair => pair.startsWith(cookieName + "="));
  const value = item?.slice(cookieName.length + 1);
  return /^[\w-]{43}$/.test(value || "") ? digest(value) : null;
}

function identity(account, id) {
  if (!id || !account?.sessions.some(s => s.expires > Date.now() && matches(id, s.id))) {
    throw new HttpError(401, "Please sign in again.");
  }
  return { role: "admin", email: account.email };
}

export async function authenticated(db, id) {
  return identity(id && (await db.read(file))?.data, id);
}

function validPassword(value) {
  return typeof value === "string" && value.length >= 15 && value.length <= 256 && value.trim().length >= 15;
}

export async function authAction(db, route, body, id, client) {
  if (route === "auth/logout") {
    if (id) await update(db, file, null, account => {
      account.sessions = account.sessions.filter(s => s.id !== id);
    });
    return { body: { ok: true }, cookie: cookie() };
  }
  const login = route === "auth/login";
  const recovery = route === "auth/recover";
  if (!login && !recovery && route !== "auth/change-password") throw new HttpError(404, "Unknown action.");
  if (!login && !validPassword(body.newPassword)) {
    throw new HttpError(400, "Choose a password with 15 to 256 characters.");
  }
  const password = login ? body.password : body.currentPassword;
  if (!recovery && (typeof password !== "string" || !password || password.length > 256)) {
    throw new HttpError(400, "Enter your password.");
  }
  if ((login || recovery) && (typeof body.email !== "string" || body.email.length > 254)) {
    throw new HttpError(400, "Enter your email address.");
  }
  const result = await update(db, file, null, async account => {
    if (!login && !recovery) identity(account, id);
    const now = Date.now();
    account.attempts = account.attempts.filter(a => a.at > now - 900_000);
    if (account.attempts.filter(a => a.client === client).length >= 6 || account.attempts.length >= 100) {
      throw new HttpError(429, "Too many attempts. Please wait 15 minutes.");
    }
    const correct = recovery
      ? typeof body.code === "string" && matches(digest(body.code.trim()), account.recovery)
      : await verifyPassword(password, account.password);
    if (!correct || ((login || recovery) && body.email.trim().toLowerCase() !== account.email)) {
      account.attempts.push({ client, at: now });
      return null;
    }
    account.attempts = account.attempts.filter(a => a.client !== client);
    if (login) {
      const token = secret();
      account.sessions = account.sessions.filter(s => s.expires > now).slice(-4);
      account.sessions.push({ id: digest(token), expires: now + lifetime * 1000 });
      return { body: identity(account, digest(token)), cookie: cookie(token) };
    }
    if (!recovery && password === body.newPassword) throw new HttpError(400, "Choose a different password.");
    account.password = await passwordRecord(body.newPassword);
    account.sessions = [];
    const response = { ok: true };
    if (recovery) {
      response.recoveryCode = secret();
      account.recovery = digest(response.recoveryCode);
    }
    return { body: response, cookie: cookie() };
  });
  if (!result) throw new HttpError(401, recovery ? "Check your email and recovery code." :
    login ? "Check your email and password." : "The current password is incorrect.");
  return result;
}
