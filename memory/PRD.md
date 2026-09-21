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

## Backlog
- P1: Anthony-approved bio copy review
- P2: Confirm whether to publish Telegram @slav4all / WhatsApp contact
- P2: Custom domain + SEO meta/OG images
- P2: Rich-text/Markdown rendering for journal posts

## Next Tasks
1. Anthony logs into /admin and publishes his first real journal essay
2. Custom domain + OG meta tags
3. Password reset flow (forgot-password endpoint exists in playbook, not built)
