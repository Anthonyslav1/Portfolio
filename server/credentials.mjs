import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);
export const secret = () => randomBytes(32).toString("base64url");
export const digest = value => createHash("sha256").update(value).digest("hex");

export function matches(value, hash) {
  return typeof hash === "string" && /^[0-9a-f]{64}$/.test(hash)
    && timingSafeEqual(Buffer.from(value, "hex"), Buffer.from(hash, "hex"));
}

export async function passwordRecord(password, salt = randomBytes(16).toString("hex")) {
  const bytes = await derive(password, salt, 32, { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 });
  return { salt, hash: bytes.toString("hex") };
}

export async function verifyPassword(value, record) {
  const { hash } = await passwordRecord(value, record.salt);
  return matches(hash, record.hash);
}

export async function createAdmin(email, password, recovery) {
  return {
    email: email.trim().toLowerCase(), password: await passwordRecord(password),
    recovery: digest(recovery), sessions: [], attempts: [],
  };
}
