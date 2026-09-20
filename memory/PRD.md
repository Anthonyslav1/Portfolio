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

## Backlog
- P0: Real headshot photo (monogram "AN" placeholder in use); Anthony-approved bio copy
- P1: Blog/journal section for TheStartupGuide content
- P1: Email notification on contact form submission (Resend managed integration)
- P2: Admin view for contact messages (currently GET /api/contact is unauthenticated — restrict or remove before production)
- P2: Confirm whether to publish Telegram @slav4all / WhatsApp contact
- P2: Custom domain + SEO meta/OG images

## Next Tasks
1. Swap monogram for real portrait once provided
2. Add Resend email notification for contact inquiries
3. Lock down GET /api/contact
