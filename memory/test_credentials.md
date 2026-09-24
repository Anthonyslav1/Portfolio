# Test Credentials
# Agent writes here when creating/modifying auth credentials (admin accounts, test users).
# Testing agent reads this before auth tests. Fork/continuation agents read on startup.

## Admin (site owner login — /admin/login)
- Email: anthony.nweke2002@gmail.com
- Password: SlavGuide2026
- Role: admin (message inbox + journal editor at /admin)

## Notes
- Auth endpoints: POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me (cookie-based JWT, Bearer fallback)
- Contact notification emails go to anthony.nweke2002@gmail.com via Emergent managed email
- Brute force: 5 failed logins per email+IP = 15 min lockout
- Testing playbook: /app/auth_testing.md
