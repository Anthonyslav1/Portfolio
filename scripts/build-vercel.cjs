// Build just the public site. The FastAPI deployment can still use the original frontend build.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const web = path.join(root, "frontend");
const build = path.join(web, "build");
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const url = new URL(process.env.SITE_URL || (host ? "https://" + host : "http://localhost:4173")).origin;
if (process.env.VERCEL === "1") {
  try {
    execFileSync(process.execPath, [path.join(__dirname, "refresh-repositories.cjs")], { stdio: "inherit" });
  } catch {
    console.warn("Using the public repository list committed with the site.");
  }
}
const selected = [
  ["solidity-tutorial", "anchoring-farm-origin-on-chain-a-solidity-walkthrough", "Tutorial"],
  ["first-article", "trust-is-the-real-infrastructure", "Essay"],
];

const entries = selected.flatMap(([name, slug, category]) => {
  const entry = JSON.parse(fs.readFileSync(path.join(__dirname, name + ".json"), "utf8"));
  if (entry.published !== true) return [];
  const { title, excerpt, tags, content } = entry;
  return [{ id: slug, slug, category, title, excerpt, content, tags }];
});

execFileSync(process.execPath, [path.join(web, "node_modules/@craco/craco/dist/scripts/build.js")], {
  cwd: web, stdio: "inherit",
  env: { ...process.env, REACT_APP_SITE_URL: url, REACT_APP_STATIC_PORTFOLIO: "true", GENERATE_SOURCEMAP: "false" },
});

for (const name of ["robots.txt", "llms.txt"]) {
  const file = path.join(build, name);
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replaceAll("%REACT_APP_SITE_URL%", url).replaceAll("%REPO_COUNT%", String(require("../frontend/src/data/repositories.json").length)));
}
fs.writeFileSync(path.join(build, "journal.json"), JSON.stringify(entries));
const pages = ["/", ...entries.map(entry => "/journal/" + entry.slug)];
const links = pages.map(page => "  <url><loc>" + url + page + "</loc></url>").join("\n");
fs.writeFileSync(path.join(build, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + links + "\n</urlset>\n");
