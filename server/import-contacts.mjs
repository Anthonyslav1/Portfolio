import { HttpError, update } from "./store.mjs";
import { digest } from "./credentials.mjs";

// Old FastAPI records have a UUID and an ISO date. MongoDB Extended JSON
// and copies recovered from notification emails may use different IDs.
function parseRow(raw, index, source) {
  const invalid = field => {
    throw new HttpError(400, "Check " + field + " in row " + (index + 1) + ". Nothing was imported.");
  };
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) invalid("message");
  const take = (key, max, optional = false) => {
    const value = raw[key] ?? (optional ? "" : null);
    if (typeof value !== "string" || value.length > max || (!optional && !value.trim())) invalid(key);
    return value;
  };
  const fields = {
    name: take("name", 120), email: take("email", 320).trim(), interest: take("interest", 240, true),
    subject: take("subject", 200), message: take("message", 5000),
  };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) invalid("email");
  const date = raw.created_at?.$date ?? raw.created_at;
  const time = typeof date === "string" && /^\d{4}-\d\d-\d\dT.*(Z|[+-]\d\d:\d\d)$/i.test(date)
    ? Date.parse(date) : Number(date?.$numberLong ?? (typeof date === "number" ? date : NaN));
  if (!Number.isFinite(time) || time < Date.UTC(2000, 0) || time > Date.now() + 300000) invalid("creation time");
  const created_at = new Date(time).toISOString();
  const external = raw.id ?? raw._id?.$oid ?? raw._id;
  if (external != null && (typeof external !== "string" || !external.trim() || external.length > 256)) invalid("id");
  const id = "import-" + digest(JSON.stringify([source, external ?? [created_at, fields]]));
  return { id, created_at, ...fields, imported_from: source };
}

function fingerprint(row) {
  return digest(JSON.stringify([row.email.toLowerCase(), row.name, row.subject, row.interest || "", row.message]
    .map(s => s.trim().replace(/\s+/g, " "))));
}

function combine(data, incoming) {
  const known = new Map(data.messages.map(m => [m.id, m]));
  const byContent = new Map();
  const index = row => {
    const key = fingerprint(row);
    if (!byContent.has(key)) byContent.set(key, []);
    byContent.get(key).push(row);
  };
  data.messages.forEach(index);
  let added = 0;
  for (const row of incoming) {
    const key = fingerprint(row);
    const sameId = known.get(row.id);
    if (sameId) {
      if (fingerprint(sameId) !== key || sameId.created_at !== row.created_at) {
        throw new HttpError(409, "An existing message has the same source ID but different details. Nothing was imported.");
      }
      continue;
    }
    // An alert may arrive shortly after MongoDB saved the original.
    const copy = byContent.get(key)?.some(m => m.imported_from !== row.imported_from &&
      Math.abs(Date.parse(m.created_at) - Date.parse(row.created_at)) <= 120000);
    if (copy) continue;
    data.messages.push(row);
    known.set(row.id, row);
    index(row);
    added++;
  }
  data.messages.sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at));
  if (Buffer.byteLength(JSON.stringify(data)) > 2_800_000) {
    throw new HttpError(507, "This import would leave too little space for new messages.");
  }
  return { added, skipped: incoming.length - added, total: data.messages.length };
}

export async function importContacts(db, { source, messages, apply }) {
  if (!["emergent", "email"].includes(source) || !Array.isArray(messages)
    || !messages.length || messages.length > 1000 || typeof apply !== "boolean") {
    throw new HttpError(400, "Select an export with 1 to 1,000 messages.");
  }
  const rows = messages.map((row, index) => parseRow(row, index, source));
  const initial = { messages: [], recent: [] };
  if (!apply) {
    const current = (await db.read("inbox.json"))?.data ?? initial;
    return combine(structuredClone(current), rows);
  }
  return update(db, "inbox.json", initial, data => combine(data, rows));
}
