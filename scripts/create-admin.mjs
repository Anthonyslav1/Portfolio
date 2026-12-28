// Run locally, once, for an empty private store. Never upload the sign-in text file.
import { mkdir, writeFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { createAdmin, secret } from "../server/credentials.mjs";

const folder = resolve(process.argv[2] || ".");
const root = fileURLToPath(new URL("../", import.meta.url));
const email = process.env.PORTFOLIO_ADMIN_EMAIL?.trim().toLowerCase();
const url = new URL(process.env.SITE_URL);
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || "") || url.protocol !== "https:"
    || (folder + sep).toLowerCase().startsWith(root.toLowerCase())) {
  throw Error("Provide a private folder outside the repository, an admin email and an HTTPS site URL.");
}
await mkdir(folder);
const save = (name, content) => writeFile(resolve(folder, name), content, { flag: "wx", mode: 0o600 });
await save(".gitignore", "*\n");
const password = secret();
const recovery = secret();
const admin = await createAdmin(email, password, recovery);
await save("Anthony-Portfolio-Admin.txt", [
  "Anthony Nweke | Portfolio admin", url.origin + "/admin/login", "",
  "Email: " + email, "Password: " + password, "One-use recovery code: " + recovery, "",
  "Keep these details private. Move them to your password manager.",
  "To change your password, open Password in the dashboard. Update your saved copy afterwards.",
  "Forgot password? Use the recovery code above. Save the new code shown after recovery.",
  "This local copy does not update automatically.", "",
].join("\r\n"));
await save("admin.json", JSON.stringify(admin));
console.log("Private sign-in saved. Only admin.json belongs in the private store.");
