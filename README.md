# Anthony Nweke | Portfolio

Public portfolio, selected software, GitHub repository index and field journal.

## Public build

Use Node 22 or 24 and Yarn 1.22.22. From the repository root, run

    yarn --cwd frontend install --frozen-lockfile --ignore-scripts
    node scripts/build-vercel.cjs

The output is in `frontend/build`. Vercel uses the root configuration and serves deep links to /journal/:slug. Set SITE_URL to override the canonical production address. Source maps are disabled on this build.

The repository index uses only public GitHub data. Vercel refreshes it at build time and keeps the checked-in snapshot if GitHub is unavailable. Refresh locally with `node scripts/refresh-repositories.cjs`.

The public build reads the two published articles listed in scripts/build-vercel.cjs. It links to LinkedIn and X for contact. The original API-backed frontend and FastAPI backend remain separate and require their own environment settings and database.
