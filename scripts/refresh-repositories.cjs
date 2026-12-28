// Public, unauthenticated API only. Keep a checked-in snapshot for offline builds.
const fs = require("node:fs");
const path = require("node:path");
const owner = "Anthonyslav1";
async function loadRepos() {
  const all = [];
  for (let page = 1; ; page++) {
    const res = await fetch("https://api.github.com/users/" + owner + "/repos?type=owner&per_page=100&sort=pushed&page=" + page, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw Error("GitHub returned " + res.status);
    const items = await res.json();
    for (const entry of items) {
      if (entry.private !== false || entry.visibility !== "public" || entry.owner.login !== owner) continue;
      const { name, fork, language, archived } = entry;
      if (entry.html_url !== "https://github.com/" + owner + "/" + name) throw Error("Unexpected project URL");
      all.push({name, fork, language, ...(archived ? { archived } : {})});
    }
    if (items.length < 100) break;
  }
  return all;
}
async function refresh() {
  const repos = await loadRepos();
  if (!repos.length || new Set(repos.map(r => r.name)).size !== repos.length) {
    throw Error("Incomplete GitHub response");
  }
  fs.writeFileSync(path.resolve(__dirname, "../frontend/src/data/repositories.json"),
    JSON.stringify(repos, null, 2) + "\n");
  console.log("Public repositories:", repos.length);
}
refresh().catch(error => {
  console.error("Keeping the last verified repository list.", error.message);
  process.exitCode = 1;
});
