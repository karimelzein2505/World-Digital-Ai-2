# WorldDigital AI — Project Overview

## What This Is

WorldDigital AI is a production-grade digital marketing SaaS platform that automates Google Ads, Meta Ads, and Snapchat Ads for SMBs. It is built as a full-stack monorepo with a Next.js frontend and an Express/TypeScript API (with a compiled Drogon C++ API for production).

---

## Architecture

```
/
├── frontend/                    # Next.js 16 + Tailwind v4 (served at port 5000)
│   ├── app/                     # App Router pages
│   │   ├── page.tsx             # Home — light theme, HeroSection + all home components
│   │   ├── about/page.tsx       # Light — pink hero, Our Story, 6 feature cards
│   │   ├── services/page.tsx    # Light — Google/Meta/Snapchat service cards
│   │   ├── career/page.tsx      # Light client — perks, open roles, application form
│   │   ├── blog/page.tsx        # Light — featured post card + post list + newsletter
│   │   ├── help/page.tsx        # Light — search, FAQ accordion sections
│   │   ├── subscribe/page.tsx   # Light — video + 4 plan cards (Snapchat/Meta/Google $350, All $700)
│   │   ├── login/page.tsx       # Light client — eye toggle, keep-me-logged-in, gradient btn
│   │   ├── privacy-policy/page.tsx   # Light — legal page
│   │   ├── terms-and-conditions/page.tsx  # Light — legal page
│   │   └── cookies-policy/page.tsx   # Light — cookie type cards
│   ├── components/
│   │   ├── Navbar.tsx           # White glass, WDLogo SVG, mobile full-screen overlay
│   │   ├── Footer.tsx           # Light blue #D6E9F5, 7 social icons, two-column links
│   │   ├── blog/NewsletterForm.tsx  # Client component for blog newsletter
│   │   └── home/                # HeroSection, ValueSection, ServicesSection,
│   │                            # HowItWorksSection (id prop), SocialProofSection, CtaBanner
│   ├── next.config.ts
│   ├── postcss.config.js        # @tailwindcss/postcss plugin
│   └── app/globals.css          # Tailwind v4 CSS-first config with brand tokens
│
├── artifacts/
│   ├── worlddigitalai/          # Artifact wrapper → delegates to frontend/
│   └── api-server/              # Express + TypeScript API (port 8080 at /api)
│       └── src/routes/
│           ├── health.ts        # GET /api/healthz
│           └── auth.ts          # POST /api/v1/auth/login|logout, GET /api/v1/health
│
├── backend/
│   └── worlddigitalai-api/      # Drogon C++ API (compiled, ready for production)
│       ├── main.cc
│       ├── controllers/
│       │   ├── HealthController.h/cc    # GET /api/v1/health
│       │   └── AuthController.h/cc     # POST /api/v1/auth/login|logout|refresh
│       ├── CMakeLists.txt       # Nix store dependency paths preconfigured
│       ├── build.sh             # Build script
│       └── build/worlddigitalai-api   # Compiled binary (GCC 14, C++17)
│
└── infra/
    └── Caddyfile                # Production reverse proxy config (TLS, routing)
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16.2.4, React 19, TypeScript 6 |
| Styling | Tailwind CSS v4 (CSS-first config), Inter font |
| Dev API | Express 5 + TypeScript, Zod, Drizzle ORM |
| Prod API | Drogon 1.9.10 (C++17), jsoncpp, OSSP UUID |
| Database | PostgreSQL + Drizzle ORM (dev), PgBouncer (prod) |
| Cache | Redis / hiredis |
| Proxy | Caddy 2 (TLS, reverse proxy, compression) |
| Monorepo | pnpm workspaces |

---

## Running the Project

### Frontend (Next.js)
The worlddigitalai workflow runs:
```
cd /home/runner/workspace/frontend && npm run dev
```
Bound to port 5000 via `PORT` env var.

### API Server (Express TypeScript — development)
The api-server workflow runs:
```
pnpm --filter @workspace/api-server run dev
```
Bound to port 8080 at path `/api`.

### Drogon C++ Backend (production build)
Pre-compiled binary at `backend/worlddigitalai-api/build/worlddigitalai-api`. To rebuild:
```
cd backend/worlddigitalai-api && ./build.sh Release
```

---

## Key Nix Store Paths (for C++ build)

| Package | Path |
|---|---|
| Drogon 1.9.10 | `/nix/store/rjk27zblijkzpn6fcrb4lpzicmclmwcy-drogon-1.9.10` |
| jsoncpp 1.9.6 | `/nix/store/64glrhh06kswiq95c1xfj9kmli32rnpv-jsoncpp-1.9.6` |
| OSSP UUID 1.6.2 | `/nix/store/12n3bb8jydmpziyh22ka53gnasywqqss-libossp-uuid-1.6.2` |
| CMake 3.31.6 | Available via Nix |
| GCC 14.2.1 | Available via Nix |

---

## Design System

Custom Tailwind v4 tokens defined in `frontend/app/globals.css`:
- **Brand colors**: `brand-50` → `brand-950` (indigo palette)
- **Accent colors**: `accent-400/500/600` (emerald)
- **Component classes**: `.btn-primary`, `.btn-secondary`, `.card`, `.card-hover`, `.badge`, `.gradient-text`, `.section-heading`, `.section-subheading`

---

## API Endpoints

| Method | Path | Status |
|---|---|---|
| GET | `/api/healthz` | Live |
| GET | `/api/v1/health` | Live |
| POST | `/api/v1/auth/login` | Stub (501) |
| POST | `/api/v1/auth/logout` | Live |

---

## Public Pages

| Route | Description |
|---|---|
| `/` | Home (Hero, Value, Services, How It Works, Social Proof, CTAs) |
| `/about` | Company mission, values, differentiators |
| `/services` | Full service catalog (Ads, Content, Creatives, Engagement) |
| `/subscribe` | Pricing — Starter $99, Growth $249, Scale $599/mo |
| `/login` | Login form wired to `/api/v1/auth/login` |
| `/career` | Job listings + interest form |
| `/blog` | Blog index with featured post |
| `/blog/[slug]` | Blog article template |
| `/help` | FAQ + help search + support CTA |
| `/privacy-policy` | Full privacy policy |
| `/terms-and-conditions` | Full terms and conditions |

---

## Next Steps (Phase 2)

1. PostgreSQL schema: users, subscriptions, business_profiles, campaigns
2. JWT authentication (access + refresh tokens)
3. Stripe payment integration for subscription billing
4. Connect real ad platform APIs (Google Ads API, Meta Marketing API, Snapchat Marketing API)
5. Campaign automation engine (AI ad generation + bid optimization)
6. User dashboard (campaign management, analytics, billing)
7. Replace Express dev API with Drogon C++ in production
