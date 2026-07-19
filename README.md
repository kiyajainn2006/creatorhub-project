# CreatorHub

AI-powered platform for fashion & cafe influencers to manage brand collaborations, campaigns, cafes, outfits, and analytics — all in one place.

## Why this project
Most creator tools are either a plain link-in-bio page or a generic CRM. CreatorHub is built specifically for lifestyle/fashion creators: it combines a brand collaboration pipeline (like a mini LinkedIn for influencer deals), a cafe/location discovery tool, an outfit inspiration board, and AI writing tools (captions + brand outreach emails) in a single dashboard.

## Features
- **Creator & Brand accounts** with JWT authentication
- **Creator profile & portfolio** (niche, followers, avg views, engagement rate)
- **Brand → Creator discovery** with city/niche/follower filters and one-click collab requests
- **Collaboration dashboard** — Kanban-style Pending / Accepted / Rejected / Completed pipeline, deliverable upload, payment status
- **Campaign calendar** — shoots, cafe visits, deadlines, posting dates
- **Analytics dashboard** — growth trend line chart + income-by-brand pie chart (Chart.js)
- **Cafe Explorer** — add/review cafes, filter by pet-friendly, wifi, budget, outdoor, rooftop
- **Outfit Inspiration board** — upload outfits by occasion/season/brand/price, like & wishlist
- **AI Caption Generator** — cafe + outfit + mood → caption, hashtags, best posting time
- **AI Brand Email Generator** — turns a brand name, campaign, and rate into a ready-to-send pitch
- **One-click Resume Portfolio PDF** generated from the live profile
- **Admin panel** — manage users, brands, payments, view platform stats

## Tech stack
| Layer | Tech |
|---|---|
| Frontend | React, React Router, Chart.js |
| Backend | Node.js, Express |
| Database | MySQL (Sequelize ORM) |
| Auth | JWT + bcrypt |
| Image storage | Cloudinary |
| Maps | Google Maps API (cafe locations) |
| AI | OpenAI API (falls back to a built-in template generator if no key is set, so the app is always demoable) |

## Project structure
```
creatorhub/
├── backend/
│   ├── config/          # DB connection
│   ├── models/          # Sequelize models (11 tables)
│   ├── controllers/      # Route handlers
│   ├── routes/          # Express routers
│   ├── middleware/       # JWT auth
│   ├── utils/            # AI generators, PDF generator
│   └── server.js
└── frontend/
    └── src/
        ├── api/           # Axios instance
        ├── context/        # Auth context
        ├── components/     # Navbar, ProtectedRoute
        ├── pages/           # One page per feature
        └── styles/
```

## Running locally

### Backend
```bash
cd backend
npm install
cp .env.example .env   # fill in your MySQL creds, JWT secret, etc.
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm start
```
The frontend expects the API at `http://localhost:5000/api` (override with `REACT_APP_API_URL`).

### Database
You need a running MySQL server and a `.env` file (copy `.env.example`, fill in `DB_HOST`, `DB_USER`, `DB_PASSWORD`, and a `JWT_SECRET`). You do **not** need to manually create the `creatorhub` database — `npm run dev` creates it automatically (`config/ensureDatabase.js`) and Sequelize creates all 11 tables on first run via `sequelize.sync()`. If you see "DB connection failed", it almost always means either `.env` is missing/wrong, or MySQL itself isn't running.

## Notes for deployment
- Backend: Render / Railway / Fly.io (needs a MySQL instance — PlanetScale or Railway MySQL work well)
- Frontend: Vercel / Netlify
- Set `REACT_APP_API_URL` on the frontend host to your deployed backend URL
- AI features work without an OpenAI key (template fallback) — add `OPENAI_API_KEY` for real model-generated captions/emails
