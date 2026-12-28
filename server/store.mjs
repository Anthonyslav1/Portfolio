import { get, put, BlobPreconditionFailedError } from "@vercel/blob";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const files = new Set(["admin.json", "inbox.json", "journal.json"]);

export const storage = {
  async read(name) {
    if (!files.has(name)) throw Error("Invalid storage key");
    const file = await get(name, { access: "private", useCache: false });
    if (!file) return null;
    if (file.statusCode !== 200 || !file.blob.etag) throw Error("Incomplete store response");
    return { etag: file.blob.etag, data: await new Response(file.stream).json() };
  },
  async write(name, data, etag) {
    if (!files.has(name)) throw Error("Invalid storage key");
    try {
      await put(name, JSON.stringify(data), {
        access: "private", contentType: "application/json", addRandomSuffix: false,
        cacheControlMaxAge: 60, allowOverwrite: !!etag, ...(etag ? { ifMatch: etag } : {}),
      });
      return true;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) return false;
      // On initial creation an overlapping request may have created this file.
      if (!etag && await this.read(name)) return false;
      throw error;
    }
  },
};

// Reapply a change to the latest document if another request got there first.
// The callback must never send responses or perform external side effects.
export async function update(db, name, initial, change) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const current = await db.read(name);
    if (!current && initial === null) throw new HttpError(503, "Admin access is unavailable.");
    const data = current ? current.data : structuredClone(initial);
    const result = await change(data);
    if (Buffer.byteLength(JSON.stringify(data)) > 3_000_000) {
      throw new HttpError(507, "Storage is full. Please contact Anthony directly.");
    }
    if (await db.write(name, data, current?.etag)) return result;
  }
  throw new HttpError(409, "Another update is in progress. Please try again.");
}
