# Anthony Nweke | Portfolio

Public portfolio, selected software, GitHub repository index and field journal.

## Vercel build

Use Node 22 or 24 and Yarn 1.22.22. From the repository root, run

    yarn install --frozen-lockfile --ignore-scripts
    yarn --cwd frontend install --frozen-lockfile --ignore-scripts
    node scripts/build-vercel.cjs

The output is in `frontend/build`. Vercel uses the root configuration and serves deep links to /journal/:slug and /admin. Set SITE_URL to override the canonical production address. Source maps are disabled on this build.

The homepage reads Anthonyslav1’s public repositories from GitHub on load and every five minutes while visible. It refreshes stale data on focus and reconnect. Requests omit credentials and follow all pages. New repositories appear first, and the counter, search and filters use the same result. If a request fails, the current list stays visible. The build also saves a fallback snapshot. Refresh that snapshot locally with `node scripts/refresh-repositories.cjs`. Test with `node --test tests/public-repositories.test.mjs`.

## Contact and admin

The live site uses a same-origin Node API in api/dispatch.js. Vercel supplies the Blob store ID and deployment identity through a private Blob connection. Never put storage credentials in frontend variables. Connect a fresh private store for a separate deployment. Treat any code with store access as trusted, including preview builds. Keep untrusted changes away from live data.

For a new empty store, set PORTFOLIO_ADMIN_EMAIL and SITE_URL in a local shell. Run `node scripts/create-admin.mjs <new-private-directory-outside-the-repository>` and upload **only admin.json** to the root of the private store. Keep the generated text file in a password manager. Never overwrite a live account with the initial record. Sign in at /admin/login. The Password tab invalidates every session. Account recovery uses a one-time code and displays a replacement on success. Update saved credentials manually.

New contact submissions go to Messages. Refresh that tab to check for new messages. There is no outbound email service. The Journal tab manages drafts and published articles. The two public articles in scripts supply initial content until the first edit. The dynamic sitemap lists published posts. Previous FastAPI and MongoDB data is separate. No automatic import runs.

The store uses three private JSON files with conditional writes. Each is capped at 3 MB for this small portfolio. Monitor Blob usage and move to a database if volume grows. A failed save returns an error. Run `node --test tests/*.test.mjs` for tests using in-memory storage. Test credentials are generated at runtime.
