import test from "node:test";
import assert from "node:assert/strict";
import { secret, createAdmin } from "../server/credentials.mjs";
import { dispatch } from "../server/portfolio.mjs";
import { privateStore, update } from "../server/store.mjs";
import { BlobNotFoundError, BlobPreconditionFailedError } from "@vercel/blob";

const email = "owner@example.org";
const password = secret();
const code = secret();
const initial = await createAdmin(email, password, code);

test("private updates use the storage version even if the response is compressed", async () => {
  let version = 1;
  let rows = ["original"];
  const db = privateStore({
    async head() { return { etag: String(version) }; },
    async get() {
      const stream = JSON.stringify(rows);
      if (version === 1) {
        version++;
        rows.push("concurrent");
      }
      return { statusCode: 200, stream, blob: { etag: 'W/"encoded"' } };
    },
    async put(name, value, options) {
      if (options.ifMatch !== String(version)) throw new BlobPreconditionFailedError();
      rows = JSON.parse(value);
    },
  });
  await update(db, "journal.json", [], data => data.push("new"));
  assert.deepEqual(rows, ["original", "concurrent", "new"]);
});

test("a new inbox cannot overwrite a file created concurrently", async () => {
  let created = false;
  const db = privateStore({
    async head() { throw new BlobNotFoundError(); },
    async put(name, value, options) {
      assert.equal(options.allowOverwrite, false);
      assert.equal(options.ifMatch, undefined);
      created = true;
    },
  });
  await update(db, "inbox.json", [], items => items.push("message"));
  assert.ok(created);
});
const contact = {
  name: "Test visitor", email: "visitor@example.org", subject: "Speaking",
  message: "I would like to invite you to speak.", interest: "Speaking / Events",
};

function setup(mail) {
  const docs = new Map([["admin.json", { data: structuredClone(initial), etag: 1 }]]);
  const db = {
    read: async name => structuredClone(docs.get(name)),
    write: async (name, data, etag) => {
      if (docs.get(name)?.etag !== etag) return false;
      docs.set(name, { data: structuredClone(data), etag: (etag || 0) + 1 });
      return true;
    },
  };
  const call = (method, route, body = {}, cookie = "", headers = {}) => dispatch({
    method, url: "/api/" + route, body,
    headers: { host: "site.test", origin: "https://site.test", "content-type": "application/json", cookie, ...headers },
  }, db, mail);
  const login = async (key = password) => {
    const result = await call("POST", "auth/login", { email, password: key });
    assert.deepEqual(result.body, { email, role: "admin" });
    assert.match(result.cookie, /HttpOnly; Secure; SameSite=Strict/);
    return result.cookie.split(";")[0];
  };
  return { call, login, db };
}

test("contact validation, write failures and concurrent submissions", async () => {
  const { call, db, login } = setup();
  await assert.rejects(call("POST", "contact", { ...contact, email: "invalid" }), { status: 400 });
  await assert.rejects(call("POST", "contact", contact, "", { origin: "https://elsewhere.test" }), { status: 403 });
  await assert.rejects(call("POST", "contact", { ...contact, website: "spam" }), { status: 400 });
  const receipts = await Promise.all([1, 2, 3, 4].map(i => call("POST", "contact", { ...contact, subject: "Invite " + i })));
  assert.equal(receipts[0].status, 201);
  await assert.rejects(call("POST", "contact", contact), { status: 429 });
  await assert.rejects(call("GET", "contact"), { status: 401 });
  const sid = await login();
  const list = (await call("GET", "contact", {}, sid)).body;
  assert.equal(list.length, 4);
  assert.equal(new Set(list.map(m => m.subject)).size, 4);
  assert.equal(list[0].client, undefined);
  const route = "contact/" + receipts[0].body.id;
  await assert.rejects(call("DELETE", route), { status: 401 });
  await call("DELETE", route, {}, sid);
  assert.equal((await call("GET", "contact", {}, sid)).body.length, 3);
  db.write = async () => { throw Error("Offline"); };
  await assert.rejects(call("POST", "contact", contact, "", { "x-real-ip": "192.0.2.12" }), /Offline/);
});

test("draft visibility, stable slugs, publish, unpublish, conflicts and sitemap", async () => {
  const { call, login } = setup();
  const post = { title: "First post", tags: ["test"], content: "My first post.", published: false };
  const admin = "admin/journal";
  await assert.rejects(call("POST", admin, post), { status: 401 });
  const sid = await login();
  const first = (await call("POST", admin, post, sid)).body;
  assert.equal((await call("GET", admin, {}, sid)).body.length, 3);
  const url = "journal/" + first.slug;
  await assert.rejects(call("GET", url), { status: 404 });
  assert.equal((await call("GET", "journal")).body.length, 2);
  assert.doesNotMatch((await call("GET", "sitemap")).xml, /first-post/);
  const route = admin + "/" + first.id;
  await assert.rejects(call("PUT", route, { ...post, updated_at: "stale" }, sid), { status: 409 });
  await call("PUT", route, { ...post, title: "New title", published: true }, sid);
  assert.equal((await call("GET", url)).body.title, "New title");
  assert.match((await call("GET", "sitemap")).xml, /first-post/);
  await call("PUT", route, post, sid);
  await assert.rejects(call("GET", url), { status: 404 });
  await call("DELETE", route, {}, sid);
  assert.equal((await call("GET", admin, {}, sid)).body.length, 2);
});

test("logout, password change, recovery and session invalidation", async () => {
  const { call, login } = setup();
  const sid = await login();
  assert.equal((await call("GET", "auth/me", {}, sid)).body.email, email);
  await call("POST", "auth/logout", {}, sid);
  await assert.rejects(call("GET", "admin/journal", {}, sid), { status: 401 });
  const previous = await login();
  const next = secret();
  const data = { currentPassword: password, newPassword: next };
  await assert.rejects(call("POST", "auth/change-password", data), { status: 401 });
  await call("POST", "auth/change-password", data, previous);
  await assert.rejects(login(), { status: 401 });
  await assert.rejects(call("GET", "contact", {}, previous), { status: 401 });
  const fresh = await login(next);
  const input = { email, code, newPassword: secret() };
  const reset = await call("POST", "auth/recover", input);
  assert.notEqual(reset.body.recoveryCode, code);
  await assert.rejects(call("POST", "auth/recover", input), { status: 401 });
  await assert.rejects(call("GET", "contact", {}, fresh), { status: 401 });
  await login(input.newPassword);
});

test("limited attempts and no automatic admin registration", async () => {
  const { call, db } = setup();
  const bad = { email, code: "bad", newPassword: secret() };
  for (let i = 0; i < 6; i++) await assert.rejects(call("POST", "auth/recover", bad), { status: 401 });
  await assert.rejects(call("POST", "auth/recover", bad), { status: 429 });
  db.read = async () => null;
  await assert.rejects(call("POST", "auth/login", { email, password }), { status: 503 });
});

const script = "https://script.google.com/macros/s/" + "H".repeat(32) + "/exec";
const connect = async (call, sid) => call("PUT", "admin/alerts", { endpoint: script }, sid);

test("email ticket belongs to one owner, is single-use and reveals no visitor fields", async () => {
  const pending = [];
  const mail = { waitUntil: p => pending.push(p), send: async () => { throw Error("Unexpected call"); } };
  const { call, login, db } = setup(mail);
  const sid = await login();
  await assert.rejects(connect(call, ""), { status: 401 });
  await assert.rejects(call("PUT", "admin/alerts", { endpoint: "https://example.org/exec" }, sid), { status: 400 });
  await connect(call, sid);
  assert.deepEqual((await call("GET", "admin/alerts", {}, sid)).body, { configured: true });
  let target;
  let payload;
  let receipt;
  mail.send = async (url, options) => {
    target = url;
    payload = JSON.parse(options.body);
    receipt = (await call("POST", "alerts/claim", { ...payload, owner: email })).body;
    return Response.json({ sent: true });
  };
  const sent = await call("POST", "contact", { ...contact, owner: contact.email, alert: { status: "accepted" } });
  await Promise.all(pending);
  assert.equal(target, script);
  assert.deepEqual(Object.keys(payload).sort(), ["id", "token"]);
  assert.deepEqual(Object.keys(receipt).sort(), ["ok", "receipt", "received"]);
  assert.equal(receipt.receipt, sent.body.id.slice(0, 8));
  await assert.rejects(call("POST", "alerts/claim", { ...payload, owner: email }), { status: 403 });
  assert.deepEqual(Object.keys(sent.body).sort(), ["id", "ok"]);
  const [message] = (await call("GET", "contact", {}, sid)).body;
  assert.equal(message.alert.proof, undefined);
  assert.equal(message.alert.status, "accepted");
  await assert.rejects(call("POST", "admin/contact/" + sent.body.id + "/retry", {}, sid), { status: 409 });
  db.write = async () => { throw Error("Offline"); };
  await assert.rejects(call("POST", "contact", contact), /Offline/);
  assert.equal(pending.length, 1);
});

test("missing setup or mail failure leaves inquiries intact and retry is private", async () => {
  const pending = [];
  let ticket;
  const mail = { waitUntil: p => pending.push(p), send: async (url, options) => {
    ticket = JSON.parse(options.body);
    throw Error("timeout");
  } };
  const { call, login, db } = setup(mail);
  const sent = await call("POST", "contact", contact);
  await Promise.all(pending);
  const sid = await login();
  const msg = (await call("GET", "contact", {}, sid)).body[0];
  assert.equal(msg.alert.status, "unconfigured");
  assert.equal(msg.message, contact.message);
  const route = "admin/contact/" + sent.body.id + "/retry";
  await assert.rejects(call("POST", route), { status: 401 });
  await assert.rejects(call("POST", route, {}, sid), { status: 429 });
  await connect(call, sid);
  await update(db, "inbox.json", null, data => { data.messages[0].alert.at = 0; });
  await call("POST", route, {}, sid);
  await Promise.all(pending);
  assert.equal((await call("GET", "contact", {}, sid)).body[0].alert.status, "failed");
  await assert.rejects(call("POST", "alerts/claim", { ...ticket, owner: email }), { status: 403 });
});

test("an impostor cannot claim a pending alert and redirects never receive POST data", async () => {
  const pending = [];
  const mail = { waitUntil: p => pending.push(p) };
  const { call, login } = setup(mail);
  const sid = await login();
  await connect(call, sid);
  const outcomes = [];
  mail.send = async (url, options) => {
    if (options.method === "POST") {
      const input = { ...JSON.parse(options.body), owner: email };
      for (const invalid of [{ ...input, owner: contact.email }, { ...input, token: secret() }]) {
        try { await call("POST", "alerts/claim", invalid); } catch (err) { outcomes.push(err.status); }
      }
      outcomes.push((await call("POST", "alerts/claim", input)).body.ok);
      return Response.redirect("https://script.googleusercontent.com/macros/echo", 302);
    }
    outcomes.push(options.body === undefined);
    return Response.json({ sent: true });
  };
  await call("POST", "contact", contact);
  await Promise.all(pending);
  assert.deepEqual(outcomes, [403, 403, true, true]);
  assert.equal((await call("GET", "contact", {}, sid)).body[0].alert.status, "accepted");
});

test("Apps Script sends only fixed owner alerts after a valid receipt", async () => {
  const { readFileSync } = await import("node:fs");
  const { runInNewContext } = await import("node:vm");
  const letters = [];
  let valid = false;
  const mock = {
    Session: { getEffectiveUser: () => ({ getEmail: () => email }) },
    UrlFetchApp: { fetch: () => ({ getResponseCode: () => valid ? 200 : 403,
      getContentText: () => JSON.stringify({ ok: true, receipt: "12345678", received: "Monday" }) }) },
    MailApp: { sendEmail: letter => letters.push(letter) },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: s => ({ setMimeType: () => JSON.parse(s) }) },
  };
  const event = { postData: { contents: JSON.stringify({
    id: "12345678-1111-2222-3333-000000000000", token: secret(), to: contact.email, message: contact.message,
  }) } };
  const script = readFileSync("frontend/public/portfolio-alerts.gs", "utf8");
  const doPost = runInNewContext(script + "\ndoPost", mock);
  assert.equal(doPost(event).sent, false);
  assert.equal(letters.length, 0);
  valid = true;
  assert.equal(doPost(event).sent, true);
  assert.equal(letters[0].to, email);
  assert.ok(!letters[0].body.includes(contact.message));
  assert.equal(letters.length, 1);
});

test("protected import previews, preserves dates, skips copies and never alerts", async () => {
  const { call, login } = setup({ waitUntil() { assert.fail("Unexpected email"); } });
  const sid = await login();
  const route = "admin/contact/import";
  const old = { ...contact, created_at: { $date: "2025-11-12T14:34:01.000Z" }, _id: { $oid: "source1" } };
  const body = { messages: [old, old], source: "emergent", apply: false };
  await assert.rejects(call("POST", route, body), { status: 401 });
  const preview = (await call("POST", route, body, sid)).body;
  assert.deepEqual(preview, { added: 1, skipped: 1, total: 1 });
  assert.equal((await call("GET", "contact", {}, sid)).body.length, 0);
  body.apply = true;
  assert.deepEqual((await call("POST", route, body, sid)).body, preview);
  assert.equal((await call("POST", route, body, sid)).body.added, 0);
  const copy = { ...contact, id: "mail1", created_at: "2025-11-12T14:34:05Z" };
  const other = { ...copy, id: "mail2", created_at: "2025-11-14T14:34:05Z" };
  const emailCopy = { ...body, source: "email", messages: [copy, other] };
  assert.deepEqual((await call("POST", route, emailCopy, sid)).body, { added: 1, skipped: 1, total: 2 });
  const items = (await call("GET", "contact", {}, sid)).body;
  assert.equal(items[1].created_at, old.created_at.$date);
  assert.equal(items[0].imported_from, "email");
  assert.equal(items[1].alert, undefined);
  await assert.rejects(call("POST", route, { ...body, messages: [{ ...old, name: "changed" }] }, sid), { status: 409 });
  await assert.rejects(call("POST", route, { ...body, messages: [old, { ...old, created_at: "invalid" }] }, sid), { status: 400 });
  assert.equal((await call("GET", "contact", {}, sid)).body.length, 2);
});
