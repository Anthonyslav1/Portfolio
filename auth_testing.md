# Auth Testing Playbook

## MongoDB Verification
```
mongosh
use test_database
db.users.find({role: "admin"}).pretty()
db.users.findOne({role: "admin"}, {password_hash: 1})
```
Verify: bcrypt hash starts with `$2b$`; unique index on users.email; index on login_attempts.identifier.

## API Testing
```
curl -c cookies.txt -X POST $API_URL/api/auth/login -H "Content-Type: application/json" -d '{"email":"<ADMIN_EMAIL>","password":"<ADMIN_PASSWORD>"}'
cat cookies.txt
curl -b cookies.txt $API_URL/api/auth/me
```
Login returns the user object and sets `access_token` + `refresh_token` httpOnly cookies. `/me` returns the same user via cookies.

## Protected endpoints
- GET /api/contact — 401 without auth, list with admin
- GET/POST/PUT/DELETE /api/admin/journal — admin only
- Public: GET /api/journal, GET /api/journal/{slug}, POST /api/contact

## Brute force
5 failed logins on same email+IP = 15 min lockout (429).

Credentials live in /app/memory/test_credentials.md.
