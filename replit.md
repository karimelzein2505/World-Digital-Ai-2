# WorldDigital AI — Project Overview

## What This Is

WorldDigital AI is a production-grade digital marketing SaaS platform that automates Google Ads, Meta Ads, and Snapchat Ads for SMBs. Businesses subscribe, provide their logo and business info, and the platform generates AI-powered ad creatives and launches campaigns across all three platforms.

---

## Architecture

```
/
├── frontend/                    # Next.js 16 + Tailwind v4 (served at port 5000)
│   ├── app/                     # App Router pages
│   │   ├── page.tsx             # Home — 10 premium sections: PremiumHero (product mockup), TrustStrip, ProblemSolution, HowItWorks, ProductShowcase, PlatformCoverage, PremiumPlans, AnalyticsShowcase, SocialProof, FinalCta
│   │   ├── about/page.tsx       # About — Premium: Hero, Story (stats), Differentiators (6 cards), Values, Process (timeline), CTA
│   │   ├── services/page.tsx    # Services — Premium: Hero, 7 service cards, Platform breakdown (4), CTA
│   │   ├── career/page.tsx      # Job listings + application form
│   │   ├── blog/page.tsx        # Blog index + newsletter
│   │   ├── help/page.tsx        # FAQ accordion + search + support CTA
│   │   ├── subscribe/page.tsx   # Pricing: 4-plan grid (Single $350, Omnichannel $700, Auto SEO $99, Enterprise + contact modal)
│   │   ├── login/page.tsx       # JWT login with Google+Apple auth buttons (split layout)
│   │   ├── signup/page.tsx      # JWT signup with Google+Apple auth buttons (split layout)
│   │   ├── dashboard/page.tsx   # Auth-gated: subscription status, billing portal
│   │   ├── generate/page.tsx    # Auth-gated 4-step AI ad generation wizard
│   │   ├── privacy-policy/page.tsx
│   │   ├── terms-and-conditions/page.tsx
│   │   └── cookies-policy/page.tsx
│   ├── components/
│   │   ├── Navbar.tsx           # Premium sticky: Home|Services|Pricing|About|Blog|Help | LogIn | Start Free
│   │   ├── Footer.tsx           # Premium white: 4-column (brand+social, company, support, CTA)
│   │   ├── blog/NewsletterForm.tsx
│   │   └── home/                # 10 premium sections — PremiumHeroSection (CSS product mockup), TrustStripSection,
│   │                            # ProblemSolutionSection, PremiumHowItWorksSection, ProductShowcaseSection,
│   │                            # PlatformCoverageSection, PremiumHomePlansSection, AnalyticsShowcaseSection,
│   │                            # PremiumSocialProofSection, FinalCtaSection
│   ├── context/
│   │   └── AuthContext.tsx      # JWT auth state: user, login, signup, logout, refresh
│   ├── lib/
│   │   ├── api.ts               # Typed API client (auth, stripe, adGenerate, upload)
│   │   └── config.ts            # NEXT_PUBLIC_* env vars for frontend
│   ├── next.config.ts
│   ├── postcss.config.js
│   └── app/globals.css          # Tailwind v4 CSS-first config + brand tokens
│
├── artifacts/
│   ├── worlddigitalai/          # Artifact wrapper → delegates to frontend/ (port 5000)
│   └── api-server/              # Express + TypeScript API (port 8080)
│       └── src/
│           ├── app.ts           # CORS, rate limit, raw body for Stripe webhook, routes
│           ├── index.ts         # Startup: validateConfig + connectMongo + listen
│           ├── lib/
│           │   ├── config.ts    # Centralized env loader — all 77 vars grouped by service
│           │   ├── mongo.ts     # MongoDB connection (graceful fail if URI invalid)
│           │   └── jwt.ts       # JWT sign/verify helpers
│           └── routes/
│               ├── index.ts     # All routes wired
│               ├── auth.ts      # POST /signup, /login, /logout, /refresh
│               ├── adGenerate.ts# POST /ad-generate → OpenAI descriptions + DALL-E images
│               ├── stripe.ts    # POST /checkout, /webhook, /portal; GET /subscription
│               ├── upload.ts    # POST /upload → AWS S3 presigned URL
│               ├── career.ts    # POST /career/apply → SendGrid email
│               └── health.ts   # GET /healthz, GET /v1/health, GET /health/integrations
│
├── backend/
│   └── worlddigitalai-api/      # Drogon C++ API (compiled, production target — not extended)
│       └── build/worlddigitalai-api   # Pre-compiled binary
│
└── infra/
    └── Caddyfile                # Production reverse proxy config
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16.2.4, React 19, TypeScript |
| Styling | Tailwind CSS v4 (CSS-first config), Inter font |
| API | Express 5 + TypeScript, Zod, pino logger |
| Auth | JWT (access + refresh tokens), bcrypt, localStorage |
| AI | OpenAI GPT-4o (ad descriptions), DALL-E 3 (ad images) |
| Payments | Stripe (checkout, webhooks, customer portal) |
| Database | MongoDB (users, subscriptions — requires valid URI) |
| Storage | AWS S3 (logo/asset uploads via presigned URLs) |
| Email | SendGrid (application confirmations, welcome, invoices) |
| Security | reCAPTCHA v3, helmet, express-rate-limit, CORS |
| Ad Platforms | Meta Ads API, Google Ads API, Snapchat Marketing API (draft-only wrappers) |
| Monorepo | pnpm workspaces |

---

## Running the Project

### Frontend (Next.js)
Workflow `artifacts/worlddigitalai: web` runs:
```
cd /home/runner/workspace/frontend && npm run dev
```
Bound to `PORT` env var (5000 in dev).

### API Server (Express TypeScript)
Workflow `artifacts/api-server: API Server` runs:
```
pnpm --filter @workspace/api-server run dev
```
Bound to port 8080. Serves at `/api`.

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/healthz` | Quick health check |
| GET | `/api/v1/health` | Detailed health |
| GET | `/api/health/integrations` | Admin: integration status (requires x-admin-key) |
| POST | `/api/v1/auth/signup` | Create account (bcrypt + JWT) |
| POST | `/api/v1/auth/login` | Login (bcrypt verify + JWT issue) |
| POST | `/api/v1/auth/logout` | Clear session |
| POST | `/api/v1/auth/refresh` | Refresh access token |
| POST | `/api/v1/ad-generate` | AI ad generation (OpenAI) — requires auth |
| POST | `/api/v1/stripe/checkout` | Create Stripe checkout session |
| POST | `/api/v1/stripe/webhook` | Stripe webhook handler |
| GET  | `/api/v1/stripe/subscription` | Get subscription status — requires auth |
| POST | `/api/v1/stripe/portal` | Create billing portal session — requires auth |
| POST | `/api/v1/upload` | S3 presigned upload URL — requires auth |
| POST | `/api/v1/career/apply` | Career application → SendGrid |

---

## Pricing Plans

| Plan | Monthly | Yearly (÷12) |
|---|---|---|
| Snapchat Ads | $350/mo | ~$292/mo |
| Meta Ads | $350/mo | ~$292/mo |
| Google Ads | $350/mo | ~$292/mo |
| All Platforms | $700/mo | ~$583/mo |

---

## Design System

Brand tokens in `frontend/app/globals.css`:
- **Background**: `#E8F4FD` (light blue)
- **Primary red**: `#C13A2A`
- **Accent blue**: `#4285C7`
- **Gradient**: `linear-gradient(to right, #4285C7, #C13A2A)`
- **Component classes**: `.btn-primary`, `.btn-outline`, `.plan-card`, `.eyebrow-line`

---

## Known Issues / Setup Required

1. **MONGODB_URI** secret must be a valid `mongodb://` or `mongodb+srv://` URI. The current value is malformed — auth features will fail until fixed.
2. **Ad platform wrappers** (Meta, Google, Snapchat) are in **draft-only mode** — real ad launches require explicit user confirmation and valid ad account credentials.
3. **Stripe Price IDs** must be set in secrets (`STRIPE_PRICE_SNAPCHAT_MONTHLY`, etc.) — display prices are hardcoded at $350/$700, but checkout uses the Stripe Price IDs from secrets.

---

## Public Pages

| Route | Description |
|---|---|
| `/` | Home (Hero, Value, Services, How It Works, Social Proof, CTAs) |
| `/about` | Company mission, story, team |
| `/services` | Full service catalog |
| `/subscribe` | Pricing plans with Monthly/Yearly toggle |
| `/login` | Login form |
| `/signup` | Registration form |
| `/dashboard` | Subscription status + billing portal (auth-gated) |
| `/generate` | 4-step AI ad creation wizard (auth-gated) |
| `/career` | Job listings + application form |
| `/blog` | Blog index |
| `/help` | FAQ + support |
| `/privacy-policy` | Privacy policy |
| `/terms-and-conditions` | Terms of service |
| `/cookies-policy` | Cookie policy |
