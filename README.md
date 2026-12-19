# Ashutosh Singh Yadav | Build by Ashu — Tech UGC Portfolio

A responsive, editorial creator portfolio built for **Ashutosh Singh Yadav (Build by Ashu)** — Tech UGC Creator focusing on **AI, SaaS, Technology, and Travel**.

Translated from the approved **Design V2** visual system into a full-stack **MERN + TypeScript** application with curated light and dark themes, accessible interactions, filterable portfolio samples, and a secure end-to-end contact enquiry workflow.

---

## 1. Project Overview

- **Creator:** Ashutosh Singh Yadav (`Build by Ashu`)
- **Positioning:** Tech UGC that feels human — honest, engaging short-form videos in Hinglish and English.
- **Honesty-first launch state:** No invented client logos, views, testimonials, awards, or metrics. All initial portfolio samples are clearly labeled **Spec Concept** / **Independent sample** with transparent *"Preview coming soon"* states until final filmed videos are supplied.

## 2. Tech Stack

- **Frontend:** React 18, Vite 6, TypeScript, CSS custom properties (tokens), Framer Motion, Lucide React, React Hook Form, Zod.
- **Backend:** Node.js, Express 4, TypeScript, Mongoose 8, Zod, Helmet, CORS, `express-rate-limit`, optional Nodemailer SMTP notifications.
- **Database:** MongoDB (local or MongoDB Atlas).
- **Testing:** Vitest + Supertest (server API suite).

## 3. Folder Structure

```text
WEBSITE/
├── client/
│   ├── public/
│   │   ├── images/              # Hero workspace & portfolio poster visuals
│   │   ├── videos/              # Place local MP4/WebM reels here
│   │   └── favicon.svg          # AY monogram favicon
│   ├── src/
│   │   ├── components/
│   │   │   ├── forms/           # ContactForm
│   │   │   ├── layout/          # SiteHeader, SiteFooter
│   │   │   ├── navigation/      # MobileNavigation
│   │   │   ├── portfolio/       # PortfolioFilters, PortfolioGrid, PortfolioCard, VideoDialog
│   │   │   ├── sections/        # Hero, FloatingNicheChips, Services, Portfolio, About, Strengths, Process, Contact
│   │   │   └── ui/              # ThemeToggle, PrimaryButton, SectionEyebrow, SocialLinks, ServiceCard
│   │   ├── data/                # siteConfig.ts, services.ts, portfolio.ts, content.ts
│   │   ├── hooks/               # useTheme.ts, useScroll.ts
│   │   ├── lib/                 # api.ts
│   │   ├── styles/              # tokens.css, global.css
│   │   ├── types/               # index.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── src/
│   │   ├── config/              # env.ts, db.ts
│   │   ├── controllers/         # health.controller.ts, contact.controller.ts
│   │   ├── middleware/          # rateLimiter.ts, errorHandler.ts
│   │   ├── models/              # ContactEnquiry.ts
│   │   ├── routes/              # health.routes.ts, contact.routes.ts
│   │   ├── schemas/             # contact.schema.ts
│   │   ├── services/            # email.service.ts
│   │   ├── app.ts
│   │   ├── app.test.ts
│   │   └── server.ts
│   └── package.json
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 4. Prerequisites

- **Node.js** >= 20
- **npm** >= 10
- **MongoDB** (local `mongod` instance or a MongoDB Atlas connection string)

## 5. Installation

```bash
npm install
```

## 6. Frontend Development Command

```bash
npm run dev:client
```

Runs Vite on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5000`.

## 7. Backend Development Command

```bash
npm run dev:server
```

Runs Express on `http://localhost:5000` with `tsx watch`.

To run both together:

```bash
npm run dev
```

## 8. Environment Variable Setup

Copy `.env.example` to `.env` in the repository root (or inside `server/.env`) and fill in values:

```env
# Server
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/buildbyashu_portfolio
CLIENT_ORIGIN=http://localhost:5173

# Optional SMTP email notifications (server only)
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=
CONTACT_NOTIFICATION_TO=talk.to.asy@gmail.com

# Client (Vite public variables)
VITE_API_BASE_URL=
VITE_SITE_URL=
```

- Multiple frontend origins can be comma-separated in `CLIENT_ORIGIN` (e.g. `https://buildbyashu.com,https://www.buildbyashu.com`).
- Leave `VITE_API_BASE_URL` blank locally so Vite proxies `/api` automatically. In production (when frontend and backend are hosted on separate domains), set `VITE_API_BASE_URL` to your deployed backend URL (e.g. `https://your-api.onrender.com`).

## 9. MongoDB Setup

- **Local MongoDB:** Start `mongod` (`sudo systemctl start mongod` or run `mongod --dbpath <path>`), then use `MONGODB_URI=mongodb://127.0.0.1:27017/buildbyashu_portfolio`.
- **MongoDB Atlas:** Create a cluster, add your server IP/network access rule, create a database user, and paste the SRV URI into `MONGODB_URI`.
- Enquiries are saved in the `contactenquiries` collection with `status: "new"` and automatic `createdAt` / `updatedAt` timestamps.

## 10. How to Add / Replace Portfolio Projects

Edit [client/src/data/portfolio.ts](client/src/data/portfolio.ts):

- Each project entry supports `id`, `title`, `category` (`"AI" | "SaaS" | "Tech" | "Travel"`), `format`, `language`, `duration`, `thumbnail`, `thumbnailAlt`, `tone` (`"lilac" | "peach" | "sage" | "sky"`), `videoUrl`, `description`, `status` (`"spec" | "client"`), and `featured`.
- Keep `status: "spec"` for independent samples. Only switch to `"client"` after a real paid collaboration with permission to display it.

## 11. How to Add Video Thumbnails and Video URLs

1. Drop your thumbnail image into `client/public/images/` (e.g. `portfolio-ai-demo.webp`).
2. Drop your MP4/WebM video file into `client/public/videos/` (or host it on Cloudinary/Mux/S3/R2).
3. Update `thumbnail` and `videoUrl` in `client/src/data/portfolio.ts`.
4. As soon as `videoUrl` is non-empty, the card automatically upgrades from *"Preview coming soon"* to an interactive Play button that opens the accessible `VideoDialog` modal (native controls, no audio autoplay, Escape & focus-trap support).

## 12. How to Replace the Portrait / Hero Media

Edit [client/src/data/siteConfig.ts](client/src/data/siteConfig.ts):

- **Portrait:** Place your real portrait in `client/public/images/ashutosh-portrait.webp` and set `portraitUrl: "/images/ashutosh-portrait.webp"`.
- **Hero image:** Replace `heroImageUrl` with your studio/workspace photo (e.g. `"/images/hero-workspace.webp"`).

## 13. How to Change Social Links and Email

All contact details live in one config object in [client/src/data/siteConfig.ts](client/src/data/siteConfig.ts):

- `email` / `emailHref` (`talk.to.asy@gmail.com`)
- `social.instagram.url` (`https://www.instagram.com/buildby.ashu/`)
- `social.youtube.url` (`https://www.youtube.com/@build.byashu`)

## 14. How Dark Mode Works & Theme Tokens

- Central tokens for both themes live in [client/src/styles/tokens.css](client/src/styles/tokens.css) under `[data-theme="light"]` and `[data-theme="dark"]`.
- Theme precedence: saved manual choice in `localStorage` (`buildbyashu-theme`) → OS `prefers-color-scheme` → `light`.
- An inline bootstrap script in `client/index.html` applies `data-theme` before first paint to prevent theme flash.
- `useTheme` (`client/src/hooks/useTheme.ts`) keeps React state, DOM attribute, and `localStorage` in sync and ignores OS changes once the visitor selects a manual preference.

## 15. Production Build and Deployment

### Build & verify locally

```bash
npm run typecheck
npm run build
npm test
```

### Deployment overview

- **Frontend (`client/`):** Deploy to Vercel or Netlify.
  - Root/Build directory: `client` (or run `npm run build --workspace=client`).
  - Output directory: `client/dist`.
  - Env var: `VITE_API_BASE_URL=https://your-backend-host`.
- **Backend (`server/`):** Deploy to Render, Railway, or any Node.js host.
  - Build command: `npm run build --workspace=server` (from repo root).
  - Start command: `npm run start --workspace=server`.
  - Env vars: `PORT`, `NODE_ENV=production`, `MONGODB_URI`, `CLIENT_ORIGIN` (plus optional `SMTP_*`).

## 16. Contact Form Behavior & Troubleshooting

- **Endpoints:**
  - `GET /api/health` — Returns `{ ok: true, status: "healthy" }` without exposing secrets.
  - `POST /api/contact` — Validates input with Zod, enforces a 32kb payload limit, checks the hidden honeypot field (`website`), applies rate limiting (10 requests / 15 min per IP), saves to MongoDB, and triggers optional SMTP notification.
- **If MongoDB is stopped locally:** The API server still starts so `/api/health` works, and `/api/contact` responds with a safe `503` asking the visitor to email `talk.to.asy@gmail.com` directly.
- **If SMTP env vars are blank:** Valid enquiries still save to MongoDB and return `201` with `emailNotified: false`.
