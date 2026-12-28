// Keep a public snapshot for instant first paint and failed requests.
const fs = require("node:fs");
const path = require("node:path");

async function refresh() {
  const { publicRepositories } = await import("../frontend/src/lib/github.mjs");
  const repos = await publicRepositories();
  fs.writeFileSync(path.resolve(__dirname, "../frontend/src/data/repositories.json"),
    JSON.stringify(repos, null, 2) + "\n");
  console.log("Public repositories:", repos.length);
}
refresh().catch(error => {
  console.error("Keeping the last verified repository list.", error.message);
  process.exitCode = 1;
});
