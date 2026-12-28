import { storage, HttpError } from "../server/store.mjs";
import { dispatch } from "../server/portfolio.mjs";
import { waitUntil } from "@vercel/functions";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  try {
    const mail = process.env.VERCEL_ENV === "production" ? { waitUntil } : null;
    const result = await dispatch(req, storage, mail);
    if (result.cookie) res.setHeader("Set-Cookie", result.cookie);
    if (result.xml) {
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      return res.status(200).send(result.xml);
    }
    return res.status(result.status || 200).json(result.body);
  } catch (error) {
    if (error instanceof HttpError) return res.status(error.status).json({ detail: error.message });
    console.error("Portfolio request failed", error?.name || "unknown");
    return res.status(503).json({ detail: "The portfolio service is unavailable. Please try again." });
  }
}
