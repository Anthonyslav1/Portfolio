# Anthony Nweke | Portfolio

Public portfolio, selected software, GitHub repository index and field journal.

## Public build

Use Node 22 or 24 and Yarn 1.22.22. From the repository root, run

    yarn --cwd frontend install --frozen-lockfile --ignore-scripts
    node scripts/build-vercel.cjs

The output is in `frontend/build`. Vercel uses the root configuration and serves deep links to /journal/:slug. Set SITE_URL to override the canonical production address. Source maps are disabled on this build.

The homepage reads Anthonyslav1’s public repositories from GitHub on load and every five minutes while visible. It refreshes stale data on focus and reconnect. Requests omit credentials and follow all pages. New repositories appear first, and the counter, search and filters use the same result. If a request fails, the current list stays visible. The build also saves a fallback snapshot. Refresh that snapshot locally with `node scripts/refresh-repositories.cjs`. Test with `node --test tests/public-repositories.test.mjs`.

The public build reads the two published articles listed in scripts/build-vercel.cjs. It links to LinkedIn and X for contact. The original API-backed frontend and FastAPI backend remain separate and require their own environment settings and database.
