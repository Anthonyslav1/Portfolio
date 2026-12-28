// No credentials, user input or private-repository scopes. Do not forward a GitHub session.
const owner = "Anthonyslav1";
const pageSize = 100;

export async function publicRepositories(request = fetch, signal) {
  const result = new Map();
  for (let page = 1; ; page += 1) {
    const url = new URL("https://api.github.com/users/" + owner + "/repos");
    url.search = new URLSearchParams({
      type: "owner", sort: "created", direction: "desc", per_page: String(pageSize), page: String(page),
    });
    const response = await request(url, {
      credentials: "omit",
      cache: "no-cache",
      referrerPolicy: "no-referrer",
      signal: signal || AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error("GitHub returned " + response.status);
    const items = await response.json();
    if (!Array.isArray(items)) throw new Error("Invalid GitHub response");

    const previousSize = result.size;
    for (const item of items) {
      if (item?.private !== false || item.visibility !== "public" || item.owner?.login !== owner) continue;
      const { name, language, fork, archived, description } = item;
      if (typeof name !== "string" || !/^[A-Za-z0-9_.-]+$/.test(name) || name === "." || name === ".." ||
        item.html_url !== "https://github.com/" + owner + "/" + name) continue;
      result.set(name, {
        name,
        language: typeof language === "string" ? language : null,
        fork: Boolean(fork),
        ...(archived ? { archived: true } : {}),
        ...(typeof description === "string" && description.trim() ? { description: description.trim() } : {}),
      });
    }
    // Return only complete pages. If the API sends the same full page again,
    // keep the previous good list instead of looping or replacing it with a partial one.
    if (items.length < pageSize) break;
    if (previousSize === result.size) throw new Error("GitHub pagination stalled");
  }
  return [...result.values()];
}
