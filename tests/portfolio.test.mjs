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

function setup() {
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
  }, db);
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
