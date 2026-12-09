<div align="center">

# Mateus Ribeiro de Campos — Portfolio

**Backend Developer | Computer Science | Brazil**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Online-brightgreen?style=for-the-badge&logo=vercel)](https://mateusrcampos.com.br/)
[![Next.js](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=nextdotjs)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11.0-E0234E?style=for-the-badge&logo=nestjs)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-4169E1?style=for-the-badge&logo=postgresql)](https://supabase.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.16-2D3748?style=for-the-badge&logo=prisma)](https://prisma.io/)
[![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk)](https://www.java.com/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3-6DB33F?style=for-the-badge&logo=springboot)](https://spring.io/projects/spring-boot)

*A production-ready full-stack portfolio with admin dashboard, real-time analytics, and bilingual i18n support.*

</div>

---

## Overview

This is not just a static portfolio — it's a **full-stack web application** demonstrating professional engineering practices end-to-end: from a performant Next.js frontend with internationalization to a secure NestJS REST API, a normalized PostgreSQL database, JWT-based admin authentication, and a real-time analytics dashboard.

**Live URL**: [mateusrcampos.com.br](https://mateusrcampos.com.br/)
**Backend API**: [portfolio-backend-ns0j.onrender.com](https://portfolio-backend-ns0j.onrender.com)
**GitHub**: [github.com/mateusribeirocampos](https://github.com/mateusribeirocampos)
**LinkedIn**: [linkedin.com/in/mateus-ribeiro-de-campos-6a135331](https://www.linkedin.com/in/mateus-ribeiro-de-campos-6a135331)

---

## About Me

Computer Science student with a research background in entomology, currently focused on backend software engineering.

I build backend systems primarily with Java and Spring Boot, designing REST APIs, authentication flows, and database-driven applications.

In parallel, I develop full-stack projects using Next.js and NestJS, deploying production applications on cloud platforms such as Vercel, Render, and Supabase.

My scientific background strengthened my analytical thinking and problem-solving approach, which I apply to writing maintainable, well-tested software.

**Currently seeking Junior Backend Developer opportunities (remote or international).**

---

## Technical Stack

### Engineering Highlights

• JWT authentication and protected admin routes
• Production security headers (CSP, HSTS, XSS protection)
• Real-time analytics dashboard
• Internationalization with proxy/cookie routing
• PostgreSQL schema with indexed queries

### Frontend

| Category | Technology |
|---|---|
| Framework | Next.js 15.5 (App Router, SSR) + React 18.2 |
| Language | TypeScript 5.8 |
| Styling | Tailwind CSS 3.3, shadcn/ui, Radix UI |
| Animations | Framer Motion, canvas matrix rain, decoder text, canvas stink-bug swarm (Home only) |
| Forms | React Hook Form + Zod validation |
| i18n | next-i18next, react-i18next (EN / PT-BR) |
| Theme | next-themes (dark/light mode) |
| Charts | Recharts |
| Tracking | Custom page-view analytics client |
| Tests | Node.js built-in test runner (`npm test`) |

### Backend

| Category | Technology |
|---|---|
| Framework | NestJS 11 (modular architecture) |
| Language | TypeScript 5.7 |
| ORM | Prisma 6.16 |
| Database | PostgreSQL (Supabase) |
| Auth | JWT + Passport + bcryptjs |
| Security | Helmet, CORS, throttling, rate limiting |
| Validation | class-validator, class-transformer |
| Testing | Jest 30 + Supertest |

### Infrastructure

| Category | Technology |
|---|---|
| Frontend Hosting | Vercel |
| Domain | `mateusrcampos.com.br` (DNS at Registro.br, pointing to Vercel; `www` redirects to the apex) |
| Backend Hosting | Render |
| Database | Supabase (PostgreSQL) |
| CI / Keep-Alive | GitHub Actions |
| Email | Resend (transactional email notifications) |
| SEO | next-sitemap, hreflang alternates, JSON-LD (Person/WebSite) |
| Package Manager | npm |

---

## Architecture

```
portfolio/
├── frontend/                    # Next.js 15 Application
│   ├── app/
│   │   ├── page.tsx             # Home (eyebrow decoder, proven work, process, bug swarm)
│   │   ├── about/               # Professional background & skills
│   │   ├── blog/                # Articles from the agro2code-blog feed
│   │   ├── contact/             # Contact form with backend integration
│   │   ├── projects/            # Project cards (summary + technical details)
│   │   ├── portfolio.md/        # Machine-readable portfolio (Markdown)
│   │   ├── llms.txt/            # Index for LLMs
│   │   ├── pt-BR/               # Indexable Portuguese variants of every page
│   │   └── admin/               # Protected admin area
│   │       ├── login/           # JWT login page
│   │       └── dashboard/       # Analytics + contacts management
│   ├── components/
│   │   ├── ui/                  # shadcn/ui components (only a subset is used)
│   │   ├── decoderText/         # Custom text animation
│   │   ├── matrixRain.tsx       # Canvas matrix background (still frame with reduced motion)
│   │   ├── bugSwarm.tsx         # Stink bugs that follow the mouse on the Home page
│   │   ├── projectCard.tsx      # Two-layer project card
│   │   └── page-tracker.tsx     # Client-side page view tracking
│   ├── data/                    # Projects and local blog fallback
│   ├── lib/                     # SEO, locale paths, contact submit, bug swarm rules
│   ├── test/                    # node:test suites
│   ├── public/locales/
│   │   ├── en/                  # English translation files
│   │   └── pt-BR/               # Brazilian Portuguese translation files
│   ├── middleware.ts            # Locale routing + admin auth gate
│   └── next.config.ts          # CSP headers, image config, security
│
├── backend/                     # NestJS REST API
│   ├── src/
│   │   ├── modules/
│   │   │   ├── admin/           # Dashboard, contacts, auth, JWT
│   │   │   ├── analytics/       # Page view tracking endpoint
│   │   │   ├── contact/         # Contact form + rate limiting
│   │   │   ├── resume/          # Download tracking + stats
│   │   │   └── health/          # Health check
│   │   ├── common/
│   │   │   ├── decorators/      # IP + User-Agent extraction
│   │   │   ├── filters/         # Global HTTP exception filter
│   │   │   └── guards/          # Rate limiting guard
│   │   └── main.ts              # Bootstrap: helmet, CORS, compression, pipes
│   └── prisma/
│       ├── schema.prisma        # DB schema with indexes
│       └── migrations/          # Versioned migration history
│
└── .github/workflows/
    └── port-ping.yml            # Scheduled keep-alive for Supabase free tier
```

---

## Key Features

### Internationalization (i18n)

- English is served at clean URLs (`/`, `/about`, …); Brazilian Portuguese has its own indexable URLs under `/pt-BR` (`/pt-BR/about`, …)
- Both variants are cross-linked with `hreflang` alternates (`en`, `pt-BR`, `x-default`) so search engines index each language at its own URL
- Cookie-based locale persistence (1-year expiry) keeps the chosen language on clean URLs
- Middleware-driven locale routing (`x-app-locale` request header feeds the root layout); unknown `/pt-BR/*` paths redirect to the clean URL

### SEO

- `next-sitemap` generates `sitemap.xml` + `robots.txt` on every build (10 URLs, both language variants, `/admin` excluded)
- Per-page metadata: title, description, canonical, Open Graph, Twitter Card, in both languages
- JSON-LD structured data (`Person` + `WebSite`) rendered without `dangerouslySetInnerHTML`
- Google Search Console verification via meta tag + HTML file

### Blog Integration Contract

- The `/blog` page consumes featured article references exported by `agro2code-blog`.
- The public contract stays URL-based and must preserve `lang`, `title`, `description`, `pubDate`, `canonicalSlug`, `url`, and `portfolioFeatured`.
- The portfolio keeps a local fallback dataset and must continue rendering `/blog` if the remote fetch fails or returns unusable data.
- Locale selection remains resolved inside the portfolio, using the remote payload first and localized fallback data second.
- The integration must not rewrite `canonicalSlug`, the `/agro2code-blog` base path, or the public article URLs exported by the blog.

### Blog Card Media Decision

- Blog cards may receive `heroImage`, but the contract allows references without image.
- Local images continue using `next/image`.
- Remote blog images continue using plain `<img>` for now, keeping the current compatibility model and avoiding a broader image-pipeline change in production.
- When a blog card has no image, the UI renders a neutral placeholder block instead of emitting an empty `src`.
- Any future move away from this strategy should be done behind tests and without changing the article-reference contract.

### Design and Accessibility

- Panel-based layout: content column up to 1024px (15% larger on screens from 1280px), the matrix background kept behind it
- Details open on demand with native `<details>` (project technical details, longer bio, activities, extra certifications), closed by default
- `prefers-reduced-motion` is respected everywhere: the matrix background becomes a still frame, the logo and decoded text stop, and the bug swarm does not run
- Keyboard support with visible focus, a language menu built on Radix `DropdownMenu`, and touch targets of at least 44px
- Text contrast of at least 4.5:1 in both themes
- The animated eyebrow reserves its final text size, so the layout never shifts while it decodes

### Home Bug Swarm

- Seven stink bugs (a nod to the agronomy background) appear on the Home page only, with a mouse and without reduced motion
- They wander, follow the cursor, and one stops when the cursor is on it so it can be clicked; clicking squashes it without blocking the click on the page
- The swarm leaves after 20 seconds; a small keyboard-accessible button hides it or brings a new one, and the choice is remembered in `localStorage`

### Machine-Readable Portfolio

- `/portfolio.md` and `/llms.txt` serve the portfolio content for LLMs and tools, in English and Portuguese (`?lang=pt-BR`)
- A floating button opens the same content inside the site

### Admin Dashboard

- JWT authentication with bcryptjs password hashing
- Protected `/admin` routes (frontend proxy gate + backend guards)
- Contact submissions management (status updates, pagination, filtering)
- Email notifications on new contact via Resend
- Real-time analytics: page views, resume downloads, top pages
- Time-series charts (daily aggregation via Recharts)

### Analytics & Tracking

- Lightweight client-side page-view tracking (`POST /api/ev/pv`)
- Admin routes excluded from tracking
- Fire-and-forget pattern for zero performance impact
- Dashboard stats: total views, last 30/7 days, top 5 pages

### Security

- Strict Content Security Policy (CSP) headers
- `X-Frame-Options: DENY` — clickjacking prevention
- `X-Content-Type-Options: nosniff`
- `Strict-Transport-Security` (1 year, includeSubDomains)
- XSS-safe DOM manipulation (no `innerHTML` or `dangerouslySetInnerHTML`)
- Input validation at all API boundaries (class-validator + Zod)
- Per-IP rate limiting on contact submissions (5/hour)
- Zero npm audit vulnerabilities

---

## Database Schema

```mermaid
erDiagram
    contacts {
        string id PK "CUID"
        string name
        string email
        text message
        string status "unread | read"
        inet ipAddress
        string userAgent
        timestamp createdAt
    }

    page_views {
        string id PK "CUID"
        string page
        inet ipAddress
        string referrer
        string userAgent
        timestamp createdAt
    }

    resume_downloads {
        string id PK "CUID"
        string language "en | pt-BR"
        inet ipAddress
        string userAgent
        timestamp createdAt
    }

    admin_users {
        string id PK "CUID"
        string email UK
        string password "bcrypt hashed"
        string role
        timestamp createdAt
        timestamp lastLogin
    }
```

**Indexes**: `createdAt` on all tables, composite `[page, createdAt]` on page_views, `status` on contacts.

---

## Getting Started

### Prerequisites

- Node.js 22+
- PostgreSQL database (or Supabase account)

### Frontend

```bash
cd frontend
npm install
npm run dev        # http://localhost:3000
```

The MRC favicon uses Next.js's `app/favicon.ico`, `app/icon.png` and
`app/apple-icon.png` conventions. Source artwork and export instructions are in
[frontend/assets/brand/README.md](frontend/assets/brand/README.md).

### Environment Variables

| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Frontend | Base URL of the backend API |
| `NEXT_PUBLIC_SITE_URL` | Frontend (production) | Public site address used for canonical and `hreflang` URLs; `https://mateusrcampos.com.br` |
| `CORS_ORIGINS` | Backend | Allowed origins, comma separated, **without spaces**: `https://mateusrcampos.com.br,https://www.mateusrcampos.com.br` |
| `FRONTEND_URL` | Backend | Where the resume PDFs are fetched from; `https://mateusrcampos.com.br` |

`NEXT_PUBLIC_*` values are embedded in the bundle at build time, so changing them requires a new deploy.

### Backend

#### Local PostgreSQL with Docker Compose

Run the following from the repository root:

```bash
docker compose up -d --wait
cd backend
npm ci --include=optional
cp -n .env.local.example .env.local
npm run prisma:generate:local
npm run prisma:migrate:local
npm run start:dev:local       # http://localhost:3001
```

In another terminal, from the repository root, point the frontend at the local API:

```bash
cd frontend
NEXT_PUBLIC_API_URL=http://localhost:3001 npm run dev
```

This override takes precedence over a deployed API URL in `frontend/.env.local`.
Restart the frontend dev server when changing the API URL.

The local scripts load `backend/.env.local` using Node's `--env-file` option.
Nest also reads the existing `.env` for settings not supplied by `.env.local`;
the example supplies local database/JWT settings and disables notification email.
Node gives already-exported shell variables priority over `--env-file`: remove any
exported `DATABASE_URL` and `DIRECT_URL` overrides before using these commands.
The existing Supabase `.env` is not edited. The new database starts with empty
tables; no Supabase records or admin accounts are copied. The migration command
applies the existing versioned migrations to the database configured in `.env.local`.

The PostgreSQL container publishes `127.0.0.1:5433`, leaving port `5432` available
for the challenge project. The database files persist in `.local/postgres/`, relative
to this repository. On this laptop the repository is under `/home`, so those files
use the `/home` partition. The directory is ignored by Git; also exclude `.local/`
when copying source with rsync. Use a PostgreSQL dump to transfer a running database,
rather than copying its live data files.

This bind mount moves only this database's data into the project directory.
Docker images, build cache and container logs still use the Docker daemon's storage
directory. The container is limited to 512 MiB RAM and one CPU for development;
those limits should be reconsidered before performance tests.

In the installed pgAdmin, register another server with:

| Field | Value |
| --- | --- |
| Name | Portfolio local |
| Host | `127.0.0.1` |
| Port | `5433` |
| Maintenance database | `portfolio` |
| Username | `portfolio` |
| Password | `portfolio_dev` (public development value) |
| SSL mode | `disable` (local container only) |

The pgAdmin application runs on the laptop and accesses the published port; a
second pgAdmin container is not needed. The credentials above belong only to this
development container. Changing `POSTGRES_PASSWORD` in Compose does not change the
password of an already-initialized database.

To stop the local database, run `docker compose stop` from the repository root.
To remove its container/network, use `docker compose down`; the bind-mounted data
directory remains. Both commands interrupt the local backend's database connection.
To resume using Supabase, stop the local backend and run the existing
`npm run start:dev` command from `backend/`, which reads `.env` without `.env.local`.

#### Existing database / Supabase

```bash
cd backend
npm install
# Configure .env with DATABASE_URL, DIRECT_URL, JWT_SECRET and CORS_ORIGINS.
npx prisma generate
# Apply pending migrations only to the intended database:
npx prisma migrate deploy
npm run start:dev         # http://localhost:3001
```

### Admin Setup

```bash
cd backend
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD='strong-password' npm run create-admin
```

### Production Build

```bash
# Frontend
cd frontend && npm run build && npm start

# Backend
cd backend && npm run build && npm run start:prod
```

---

## API Reference

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/contact` | Submit contact form | Public |
| `GET` | `/contact` | List contacts (paginated) | Admin |
| `PATCH` | `/contact/:id/status` | Update contact status | Admin |
| `POST` | `/api/ev/pv` | Record page view | Public |
| `GET` | `/admin/dashboard` | Dashboard statistics | Admin |
| `GET` | `/admin/analytics` | Time-series analytics | Admin |
| `GET` | `/admin/profile` | Authenticated user info | Admin |
| `POST` | `/admin/login` | JWT login | Public |
| `GET` | `/resume/download/:lang` | Download resume (tracked) | Public |
| `GET` | `/resume/stats` | Download statistics | Admin |
| `GET` | `/health` | API health check | Public |

---

## Projects

The site presents three featured projects and three other works. The data lives in `frontend/data/projects.ts`, with English and Portuguese text for each.

### Featured

- **[CVnoAlvo](https://www.cvnoalvo.com.br)** — Adapts a resume to each job opening, checks how well they match and produces a version built for applicant tracking systems (ATS). Private product, live in production. [Technical showcase](https://github.com/mateusribeirocampos/cvnoalvo-showcase) with architecture, decisions and code samples.
  `Java 21` `Spring Boot` `Spring Security` `JWT` `PostgreSQL` `Docker` `Next.js`
- **[Defensivo Certo](https://defensivocerto.com.br)** — Public search for registered crop protection products by crop, pest, product or active ingredient, showing the data source and update date. Uses AGROFIT data (Brazilian Ministry of Agriculture) through the Embrapa AgroAPI; an independent, informational service. Private repository, live. [Technical showcase](https://github.com/mateusribeirocampos/defensivo-certo-showcase) with architecture, decisions and code samples.
  `Java 21` `Spring Boot` `Spring Security` `PostgreSQL` `Next.js` `Docker`
- **[DSCommerce](https://github.com/mateusribeirocampos/project-spring-boot-dscommerce)** ([demo](https://dscommerce-frontend.vercel.app/catalogo)) — REST API for an online store with OAuth2/JWT sign-in and role-based permissions. Public repository.
  `Java 21` `Spring Boot 3` `Spring Security` `OAuth2` `JWT` `PostgreSQL` `JPA` `Docker`

### Other work

- **[SYSMP](https://github.com/mateusribeirocampos/sysmp)** — Tracks deadlines from an admin dashboard, with real-time updates. `Node.js` `Express` `React` `TypeScript` `WebSocket` `PostgreSQL`
- **[Dragenda](https://dragenda.vercel.app)** — A scheduling app for healthcare appointments. `React` `React Native` `Node.js` `SQLite`
- **[Santa Rita Church Website](https://igrejasantaritaourofino.vercel.app/)** — Responsive website for Santa Rita Church. `React.js` `TypeScript` `Tailwind CSS` `Vite`

---

## Available Scripts

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build + sitemap |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the node:test suites |

### Backend

| Command | Description |
|---|---|
| `npm run start:dev` | Development server (watch mode) |
| `npm run build` | Compile TypeScript |
| `npm run start:prod` | Start compiled production server |
| `npm test` | Run Jest unit tests |
| `npm run create-admin` | Create admin user |

---

## License

[MIT](LICENSE) — Open source, freely usable.

---

<div align="center">

**Open to junior positions in software development.**
*Bridging analytical science with modern software engineering.*

[mateusrcampos.com.br](https://mateusrcampos.com.br/) · [GitHub](https://github.com/mateusribeirocampos) · [LinkedIn](https://www.linkedin.com/in/mateus-ribeiro-de-campos-6a135331)

*Last updated: December 2026*

</div>
