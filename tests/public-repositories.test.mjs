import { test } from "node:test";
import assert from "node:assert/strict";
import { publicRepositories } from "../frontend/src/lib/github.mjs";

const repo = (name, changes = {}) => ({
  name, fork: false, private: false, visibility: "public",
  owner: { login: "Anthonyslav1" },
  html_url: "https://github.com/Anthonyslav1/" + name,
  ...changes,
});
const json = items => ({ ok: true, json: async () => items });

test("a new public project appears first on the next refresh, and hidden projects disappear", async () => {
  let list = [repo("old"), repo("keep")];
  const get = async (url, options) => {
    assert.equal(url.origin + url.pathname, "https://api.github.com/users/Anthonyslav1/repos");
    assert.equal(url.searchParams.get("sort"), "created");
    assert.equal(url.searchParams.get("direction"), "desc");
    assert.equal(options.credentials, "omit");
    assert.equal(options.headers, undefined);
    return json(list);
  };
  assert.deepEqual((await publicRepositories(get)).map(r => r.name), ["old", "keep"]);
  list = [repo("new", { language: "Dart", description: "  Demo  " }), repo("keep")];
  const refreshed = await publicRepositories(get);
  assert.deepEqual(refreshed.map(r => r.name), ["new", "keep"]);
  assert.equal(refreshed[0].language, "Dart");
  assert.equal(refreshed[0].description, "Demo");
  list = [];
  assert.deepEqual(await publicRepositories(get), []);
});

test("keeps only public, owned repositories with safe GitHub links, including forks", async () => {
  const data = [
    repo("private", { private: true }), repo("internal", { visibility: "internal" }),
    repo("missing", { visibility: undefined }), repo("unknown", { private: undefined }),
    repo("foreign", { owner: { login: "other" } }), repo(".."), repo("has/slash"),
    repo("unsafe", { html_url: "https://example.org/" }), repo("forked", { fork: true, archived: true }),
  ];
  assert.deepEqual(await publicRepositories(async () => json(data)), [
    { name: "forked", language: null, fork: true, archived: true },
  ]);
});

const full = Array.from({ length: 100 }, (_, i) => repo("item-" + i));
test("continues past 100, removes duplicates, and keeps the order", async () => {
  const pages = [];
  const results = await publicRepositories(async url => {
    const page = url.searchParams.get("page");
    pages.push(page);
    return json(page === "1" ? full : [full[99], repo("item-100")]);
  });
  assert.deepEqual(pages, ["1", "2"]);
  assert.equal(results.length, 101);
  assert.equal(results[100].name, "item-100");
});

test("never returns a partial list when GitHub throttles, fails or repeats a page", async () => {
  await assert.rejects(publicRepositories(async url =>
    url.searchParams.get("page") === "1" ? json(full) : { ok: false, status: 403 }), /403/);
  await assert.rejects(publicRepositories(async () => json({})), /Invalid/);
  await assert.rejects(publicRepositories(async () => json(full)), /stalled/);
});
