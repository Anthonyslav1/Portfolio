# PRD — Anthony Nweke Personal Brand Website

## Original Problem Statement
User is building a personal website for Anthony Nweke (aka "Anthony TheStartupGuide", @anthonyslav1) following a due-diligence investigation. Requested deep research on his public footprint, then a website presenting his professional story: COO of OriginTrace (agri-traceability/export-compliance, Nigeria), prior roles at Esusu Inc, Nanocodes, RETHINK TECH, 38 GitHub repos, ecosystem activity (GITEX AI Nigeria, Founder Dojo Imo, Ministry of Digital Economy engagement).

## Architecture
- Frontend: React 19 + Tailwind + framer-motion + sonner, single-page portfolio at `/app/frontend/src/components/portfolio/`
- Backend: FastAPI (`/app/backend/server.py`) — POST/GET `/api/contact` storing inquiries in MongoDB
- DB: MongoDB via MONGO_URL, collection `contact_messages`
- Content: centralized in `/app/frontend/src/data/content.js`
- Design: `/app/design_guidelines.json` — obsidian dark (#090A0F) + emerald (#10B981), Outfit/Inter/JetBrains Mono

## User Personas
- Web3 founders, investors and government delegations vetting Anthony
- Developers checking his open-source credibility
- Event organizers / press looking for speakers

## Core Requirements (static)
- Dark, premium one-page personal brand site
- Hero, About+stats, career timeline, OriginTrace spotlight, GitHub projects, TheStartupGuide brand, speaking/ecosystem, contact form, footer with socials
- Contact form persists messages to database with success feedback
- Only public, researched info; no unconfirmed private contacts (Telegram/WhatsApp withheld)

## Implemented (2026-09-20)
- All 9 sections with scroll animations, stat counters, smooth anchor nav, mobile menu
- Real researched career data (OriginTrace COO Feb 2026–present, Esusu Dev Lead Jun 2025–Feb 2026, Nanocodes, RETHINK TECH)
- Real GitHub repos linked (OriginTrace, Voting-System, omen-exchange, flash-loan-app, smart-wallet-react, 8-Ball-Pool)
- Contact API `/api/contact` (POST + GET list) with email validation; verified e2e with toast
- Social links: LinkedIn, X, GitHub, Farcaster (@anthonyslav1)

## Implemented (2026-09-21)
- Real headshot (provided by Anthony via Google Drive) in hero portrait frame + about card, with AN monogram fallback
- Email alerts: every contact-form enquiry emails anthony.nweke2002@gmail.com via Emergent managed email (Resend playbook, guardrail gate, non-blocking)
- Startup Journal: public section + /journal/:slug pages; one seeded placeholder post
- Private admin at /admin (JWT cookie auth, bcrypt, brute-force lockout): message inbox (list/delete) + journal editor (create/edit/publish/delete)
- GET /api/contact now admin-only (401 public)
- Award-level motion pass: kinetic masked line-reveal hero, 3D mouse-tilt portrait with clip reveal + spotlight, slow editorial marquee, numbered chapter eyebrows (01–08), manifesto lines, Lenis momentum scrolling with anchor offset

## Implemented (2026-09-21, v2 redesign)
- FULL REDESIGN after user rejected dark theme as "looks AI": "Sovereign Dispatch" editorial identity — warm alabaster paper (#F5F2EB), ink charcoal, terracotta (#D95232) + ochre accents, Instrument Serif / Plus Jakarta Sans / Space Mono, Swiss hairline grid, sharp corners, asymmetric layouts
- Passport-frame hero portrait with coordinate stamps; paper ticker marquee; sticky manifesto index; editorial list-style timeline/journal/speaking; obsidian OriginTrace section; giant-type dark footer
- First real journal article published: "Trust Is the Real Infrastructure" (slug: trust-is-the-real-infrastructure), placeholder removed
- Social-share cards: OG/Twitter meta in index.html + generated /og-image.png (1200x630, composed from headshot)
- Forgot-password flow: /admin/forgot-password emails a 1-hour single-use reset link to ADMIN_EMAIL; /admin/reset-password sets new password; verified end-to-end incl. token single-use (400 on reuse)
- Admin pages keep a self-contained dark theme (admin-card class)

## Implemented (2026-09-21, v2.1)
- Journal now renders full Markdown (react-markdown + remark-gfm): headings, code blocks (dark ink panels), inline code, quotes, lists, links — verified with a temp post that was deleted after
- Admin pages restyled to the paper editorial theme (login, dashboard, forgot/reset password)
- Agent/AI search optimization: JSON-LD Person schema in index.html, robots.txt (allow all, disallow /admin), sitemap.xml, llms.txt with key facts and profile links

## Backlog
- P1: Custom domain (anthonynweke.com) — user must register domain; deploy app, then point DNS records; update APP_URL + og:url/og:image + sitemap/robots/llms URLs to the domain
- P1: Anthony reviews/personalizes the first article in /admin
- P2: Confirm whether to publish Telegram @slav4all / WhatsApp contact

## Next Tasks
1. LIVE: https://fraud-481.emergent.host (first deploy clean 2026-09-21; redeploy queued to ship dynamic sitemap + canonical URL updates — code-only, data intact)
2. Tutorial republished directly to live DB (deploy snapshot predated it); live journal = 2 posts
3. GitHub: repo initialized locally (124 files, .env excluded); push via "Save to GitHub" UI or user provides repo URL + token
4. NOTE: production .emergent.host URL keeps the "fraud-481" job slug; only a custom domain would change it (user declined)
3. DONE: auto-updating sitemap — /api/sitemap.xml generated from published posts (declared in robots.txt); static sitemap removed
4. DONE: first Markdown Web3 tutorial published — "Anchoring Farm Origin On-Chain: A Solidity Walkthrough" (verified rendering: code blocks, headings, lists, quotes)
5. NOTE: platform injects APP_URL env (canonical preview URL); crawler-facing files use it
6. Anthony polishes articles in /admin
