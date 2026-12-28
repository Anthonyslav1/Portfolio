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
execFileSync(process.execPath, [path.join(web, "node_modules/@craco/craco/dist/scripts/build.js")], {
  cwd: web, stdio: "inherit",
  env: { ...process.env, REACT_APP_SITE_URL: url, REACT_APP_STATIC_PORTFOLIO: "false", REACT_APP_BACKEND_URL: "", REACT_APP_PORTFOLIO_API: "true", GENERATE_SOURCEMAP: "false" },
});

for (const name of ["robots.txt", "llms.txt"]) {
  const file = path.join(build, name);
  fs.writeFileSync(file, fs.readFileSync(file, "utf8").replaceAll("%REACT_APP_SITE_URL%", url));
}
