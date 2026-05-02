# WorldDigital AI — Project Overview

## What This Is

WorldDigital AI is a production-grade digital marketing SaaS platform that automates Google Ads, Meta Ads, and Snapchat Ads for SMBs. Businesses subscribe, provide their logo and business info, and the platform generates AI-powered ad creatives and launches campaigns across all three platforms.

---

## Architecture

```
/
├── frontend/                    # Next.js 16 + Tailwind v4 (served at port 5000)
│   ├── app/                     # App Router pages
│   │   ├── page.tsx             # Home — 10 premium sections
│   │   ├── about/page.tsx       # About — Hero, Story, Differentiators, Values, Process, CTA
│   │   ├── services/page.tsx    # Platform — 12-module grid (Ad Management + AI Tools), no pricing
│   │   ├── services/[slug]/page.tsx # Dynamic module detail pages (12 routes)
│   │   ├── career/page.tsx      # Job listings + application form
│   │   ├── blog/page.tsx        # Blog index + newsletter
│   │   ├── help/page.tsx        # FAQ accordion + search + support CTA
│   │   ├── subscribe/page.tsx   # Pricing: 4-plan grid
│   │   ├── login/page.tsx       # JWT login (split layout)
│   │   ├── signup/page.tsx      # JWT signup (split layout)
│   │   ├── dashboard/page.tsx        # Auth-gated: subscription status, billing portal
│   │   ├── dashboard/strategy/page.tsx  # AI Strategy Report: platforms, content plan, schedule, campaigns
│   │   ├── generate/page.tsx    # Auth-gated 4-step AI ad generation wizard
│   │   ├── privacy-policy/page.tsx
│   │   ├── terms-and-conditions/page.tsx
│   │   └── cookies-policy/page.tsx
│   ├── components/
│   │   ├── Navbar.tsx           # Premium sticky navbar
│   │   ├── Footer.tsx           # Premium 4-column footer
│   │   ├── ClientShell.tsx      # Global shell — now mounts AIGrowthOperator (not ChatWidget)
│   │   ├── ai/
│   │   │   └── AIGrowthOperator.tsx  # Upgraded chat widget: 4 tabs (Chat/Actions/Growth/Tools), context-aware
│   │   ├── marketing/
│   │   │   ├── LiveActivityFeed.tsx  # Rotating anonymized activity pill (hero section)
│   │   │   └── InstantDemoMode.tsx   # No-signup demo: category form → 3 output cards + signup CTA
│   │   └── home/                # 10 premium homepage sections
│   ├── context/
│   │   └── AuthContext.tsx      # JWT auth state: user, login, signup, logout, refresh
│   └── lib/
│       ├── api.ts               # Typed API client
│       ├── config.ts            # NEXT_PUBLIC_* env vars
│       └── modules.ts           # All 12 module definitions (data, copy, icons)
│
├── artifacts/
│   ├── worlddigitalai/          # Vite/React frontend artifact (port assigned by Replit)
│   ├── api-server/              # OLD Express + TypeScript API (superseded — do not use)
│   └── drogon-api/              # C++ Drogon API server (ACTIVE — port 8000)
│       ├── main.cc              # Entry point: port from PORT env, MongoDB init, app config
│       ├── CMakeLists.txt       # Build system with Nix store paths for all dependencies
│       ├── build.sh             # Full CMake configure + build script
│       ├── start.sh             # Runtime start script (just runs the pre-built binary)
│       ├── build/               # Compiled binary: worlddigitalai_api
│       └── src/
│           ├── lib/
│           │   ├── Config.h/.cc        # Env var loader (all secrets)
│           │   ├── Database.h/.cc      # mongocxx 4.0.0 connection pool
│           │   ├── Jwt.h/.cc           # HS256 JWT sign/verify (OpenSSL HMAC-SHA256)
│           │   ├── Password.h/.cc      # PBKDF2-SHA256 (210k iterations) via OpenSSL
│           │   ├── HttpClient.h/.cc    # libcurl wrapper for external REST calls
│           │   ├── Email.h/.cc         # SendGrid API via libcurl
│           │   ├── Recaptcha.h/.cc     # reCAPTCHA v3 verify
│           │   ├── Stripe.h/.cc        # Stripe checkout, portal, webhook verify
│           │   ├── OpenAI.h/.cc        # GPT-4o + DALL-E 3 for ad generation
│           │   └── S3.h/.cc            # AWS S3 presigned URL generation
│           ├── filters/
│           │   ├── AuthFilter.h/.cc    # JWT bearer token validation middleware
│           │   └── CorsFilter.h/.cc    # CORS headers
│           └── controllers/
│               ├── HealthCtrl.h/.cc    # GET /health, GET /v1/health
│               ├── AuthCtrl.h/.cc      # POST /v1/auth/signup, /login, /logout, /refresh, GET /v1/auth/me
│               ├── StripeCtrl.h/.cc    # POST /v1/stripe/checkout, /webhook, /portal; GET /subscription
│               ├── AdGenerateCtrl.h/.cc# POST /v1/ad-generate (GPT-4o + DALL-E 3)
│               ├── UploadCtrl.h/.cc    # POST /v1/upload (S3 presigned URL)
│               ├── CareerCtrl.h/.cc    # POST /v1/career/apply (SendGrid)
│               └── EnterpriseCtrl.h/.cc# POST /v1/enterprise/contact
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16.2.4, React 19, TypeScript |
| Frontend (artifact) | Vite + React + TypeScript + Tailwind |
| Styling | Tailwind CSS v4 (CSS-first config), Inter font |
| API | **C++ Drogon 1.9.10** (production backend) |
| Auth | JWT HS256 (OpenSSL HMAC-SHA256), PBKDF2-SHA256 passwords |
| AI | OpenAI GPT-4o (ad descriptions), DALL-E 3 (ad images) |
| Payments | Stripe (checkout, webhooks, customer portal) |
| Database | MongoDB via mongocxx 4.0.0 (requires valid MONGODB_URI) |
| Storage | AWS S3 (logo/asset uploads via presigned URLs) |
| Email | SendGrid (career applications, welcome, invoices) |
| Security | reCAPTCHA v3, CORS filter, JWT bearer auth filter |
| Ad Platforms | Meta Ads API, Google Ads API, Snapchat Marketing API (draft wrappers) |
| Monorepo | pnpm workspaces |

### C++ Dependencies (installed via Nix)

| Library | Version | Purpose |
|---|---|---|
| drogon | 1.9.10 | HTTP framework + async I/O |
| mongocxx | 4.0.0 | MongoDB driver |
| mongoc | 1.30.3 | MongoDB C driver (mongocxx dep) |
| libcurl | 8.14.1 | HTTP client for Stripe/SendGrid/OpenAI/reCAPTCHA |
| openssl | 3.4.1 | HMAC-SHA256 (JWT), PBKDF2 (passwords) |
| nlohmann_json | 3.11.3 | JSON parsing |
| cyrus-sasl | 2.1.28 | SASL auth (MongoDB) |
| libossp-uuid | 1.6.2 | UUID generation (Drogon internal dep) |

---

## Running the Project

### Frontend (Next.js — full featured)
Workflow `artifacts/worlddigitalai: web` runs automatically.

### C++ API Server (Active Backend)
Workflow `artifacts/drogon-api: C++ API Server` runs:
```
bash artifacts/drogon-api/start.sh
```
Bound to port 8000 (PORT env var from Replit). Binary: `artifacts/drogon-api/build/worlddigitalai_api`.

### Rebuilding the C++ binary
```bash
cd artifacts/drogon-api/build && cmake --build . --parallel $(nproc)
# Or from scratch:
bash artifacts/drogon-api/build.sh
```
After rebuilding, restart the workflow. The `start.sh` script now runs the binary directly without auto-rebuild.

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Quick health check |
| GET | `/v1/health` | Detailed health |
| POST | `/v1/auth/signup` | Create account (PBKDF2 + JWT) |
| POST | `/v1/auth/login` | Login (PBKDF2 verify + JWT issue) |
| POST | `/v1/auth/logout` | Invalidate token |
| POST | `/v1/auth/refresh` | Refresh access token |
| GET | `/v1/auth/me` | Get current user (requires auth) |
| POST | `/v1/ad-generate` | AI ad generation (GPT-4o + DALL-E 3) — requires auth |
| POST | `/v1/stripe/checkout` | Create Stripe checkout session |
| POST | `/v1/stripe/webhook` | Stripe webhook handler |
| GET  | `/v1/stripe/subscription` | Get subscription status — requires auth |
| POST | `/v1/stripe/portal` | Create billing portal session — requires auth |
| POST | `/v1/upload` | S3 presigned upload URL — requires auth |
| POST | `/v1/career/apply` | Career application → SendGrid |
| POST | `/v1/enterprise/contact` | Enterprise contact → SendGrid |

### Dashboard API Endpoints (Express, auth-gated)

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/dashboard/account` | Get full account details |
| PUT | `/api/v1/dashboard/account` | Update name/phone |
| GET | `/api/v1/dashboard/business` | Get business profile |
| PUT | `/api/v1/dashboard/business` | Upsert business profile |
| GET | `/api/v1/dashboard/usage` | Get monthly credit usage |
| POST | `/api/v1/dashboard/content/generate` | Generate AI content (consumes caption credit) |
| GET | `/api/v1/dashboard/content` | List content library (filter: status, platform) |
| GET | `/api/v1/dashboard/content/:id` | Get single content item |
| PUT | `/api/v1/dashboard/content/:id` | Update content (status, caption, etc.) |
| DELETE | `/api/v1/dashboard/content/:id` | Delete content item |
| GET | `/api/v1/dashboard/publishing` | List publishing jobs |
| POST | `/api/v1/dashboard/publishing` | Create publishing job from approved content |
| POST | `/api/v1/dashboard/publishing/:id/publish` | Trigger publish to social platforms |
| POST | `/api/v1/dashboard/publishing/:id/cancel` | Cancel queued job |
| GET | `/api/v1/dashboard/analytics` | Get analytics overview + platform status |

### MongoDB Collections (new)

| Collection | Purpose |
|---|---|
| `businessProfiles` | Business profile per user |
| `usageCredits` | Monthly credit entitlements and usage counters |
| `generatedContent` | All AI-generated content items |
| `publishingJobs` | Publishing queue jobs |

### Credit System (`artifacts/api-server/src/lib/credits.ts`)

Monthly entitlement limits by package:
- **Free/no subscription**: 3 captions, 2 image posts, 1 reel, 0 video ads, 1 social post
- **Single platform plan**: 20 captions, 10 image posts, 5 reels, 2 video ads, 5 social posts
- **Omnichannel (all)**: 50 captions, 25 image posts, 15 reels, 5 video ads, 15 social posts
- Credits reset monthly; failed generations/publishes do not consume credits

### Social Publisher Stubs (`artifacts/api-server/src/lib/socialPublishers.ts`)

All platforms ready to connect — return clean errors when API keys missing:
- **Meta (Facebook)**: Real API call implemented via Graph API
- **Instagram**: Real API call implemented via Graph API
- **LinkedIn**: Real API call implemented via LinkedIn UGC API
- **TikTok**: Stub — awaiting TikTok Content Posting API integration
- **X/Twitter**: Stub — awaiting Twitter API v2 integration
- **YouTube Shorts**: Stub — awaiting YouTube Data API v3 integration
- **Snapchat**: Stub — awaiting Snap Marketing API integration

### Social API Secrets to Add

| Platform | Secrets |
|---|---|
| Meta/Instagram | `META_APP_ID`, `META_APP_SECRET`, `META_PAGE_ID`, `META_PAGE_ACCESS_TOKEN`, `INSTAGRAM_BUSINESS_ACCOUNT_ID` |
| TikTok | `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, `TIKTOK_ACCESS_TOKEN`, `TIKTOK_REFRESH_TOKEN` |
| YouTube | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `YOUTUBE_REFRESH_TOKEN`, `YOUTUBE_CHANNEL_ID` |
| LinkedIn | `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`, `LINKEDIN_ACCESS_TOKEN`, `LINKEDIN_ORGANIZATION_ID` |
| X/Twitter | `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN`, `X_ACCESS_TOKEN_SECRET`, `X_BEARER_TOKEN` |
| Snapchat | `SNAP_CLIENT_ID`, `SNAP_CLIENT_SECRET`, `SNAP_ACCESS_TOKEN`, `SNAP_REFRESH_TOKEN`, `SNAP_PROFILE_ID` |

---

## Security Notes

- **Password hashing**: PBKDF2-SHA256 with 210,000 iterations via OpenSSL. Format: `pbkdf2$SHA256$210000$<hex_salt>$<hex_hash>`. Incompatible with old bcrypt hashes from Express backend.
- **JWT**: Manual HS256 implementation using OpenSSL HMAC-SHA256 + base64url encoding. Access tokens: 15min, refresh tokens: 7 days.
- **CORS**: All origins allowed in dev (CorsFilter adds `Access-Control-Allow-Origin: *`).
- **Auth middleware**: AuthFilter validates `Authorization: Bearer <token>` on protected routes.

---

## Pricing Plans

| Plan | Monthly | Yearly (÷12) | Price ID Secret |
|---|---|---|---|
| Snapchat Ads | $350/mo | ~$292/mo | PRICE_SNAP_MONTHLY / PRICE_SNAP_YEARLY |
| Meta Ads | $350/mo | ~$292/mo | PRICE_META_MONTHLY / PRICE_META_YEARLY |
| Google Ads | $350/mo | ~$292/mo | PRICE_GOOGLE_MONTHLY / PRICE_GOOGLE_YEARLY |
| Google + Meta Bundle | $500/mo | ~$417/mo | PRICE_META_GOOGLE_MONTHLY / PRICE_META_GOOGLE_YEARLY |
| Omnichannel (all 3) | $700/mo | ~$583/mo | PRICE_ALL_MONTHLY / PRICE_ALL_YEARLY |
| Auto SEO Add-on | $99/mo | ~$83/mo | PRICE_AUTO_SEO_MONTHLY / PRICE_AUTO_SEO_YEARLY |

**Status (live mode):** 9/10 plans working. `PRICE_META_MONTHLY` is set to a test-mode price ID — owner must update with live price.

---

## Design System

Brand tokens:
- **Primary red**: `#C93434`
- **Accent blue**: `#1D7FE8`
- **Background**: white / light (`#E8F4FD`)
- **Gradient**: `linear-gradient(to right, #1D7FE8, #C93434)`
- **Component classes**: `.btn-primary`, `.btn-outline`, `.plan-card`, `.eyebrow-line`

---

## Known Issues / Owner Actions Required

### Broken (secrets needed)

| Secret | Current Value | Required Fix |
|---|---|---|
| `PRICE_META_MONTHLY` | Test-mode price ID | Replace with live-mode Stripe price ID |
| `SENDGRID_FROM_EMAIL` | Not set | Set to verified sender email |
| `SENDGRID_TEMPLATE_WELCOME_ID` | Not set | Set to welcome email template ID |
| `AWS_S3_BUCKET` | Not set | Set to S3 bucket name for uploads |
| `SNAP_ACCESS_TOKEN` | Set to a URL (wrong) | Replace with actual Snapchat access token |
| `GOOGLE_REDIRECT_URI` | localhost:8000 | Change to: `https://<your-replit-domain>/api/v1/auth/google/callback` |
| `FRONTEND_URL` | localhost:3000 | Change to: `https://<your-replit-domain>` |
| `CLIENT_URL` | localhost:8000 | Change to: `https://<your-replit-domain>` |
| `ADMIN_HEALTH_TOKEN` | Not set | Set any secure random string to protect `/admin/secret-health` |

### Architecture notes

- **C++ Drogon** (`artifacts/drogon-api/`) is the active backend on port 8000.
- **Express** (`artifacts/api-server/`) is the Node.js proxy on port 8080 — routes `/api/*` to Drogon and `/api/chat` to OpenAI, handles OAuth helpers.
- Both must run simultaneously.
- **Ad platform wrappers** (Meta, Google, Snapchat) are in draft-only mode.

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
| `/dashboard` | Overview: stats, quick actions, usage summary, platform status (auth-gated) |
| `/dashboard/account` | Account settings: name, phone, subscription status (auth-gated) |
| `/dashboard/business` | Business profile form: all fields for AI content generation (auth-gated) |
| `/dashboard/billing` | Subscription status, Stripe portal link, plan options (auth-gated) |
| `/dashboard/usage` | Monthly credit usage bars: captions, images, reels, video ads, posts (auth-gated) |
| `/dashboard/content-studio` | AI Content Studio: generate captions, scripts, image prompts by platform (auth-gated) |
| `/dashboard/content-library` | Browse, filter, approve, queue, and delete generated content (auth-gated) |
| `/dashboard/publishing` | Publishing queue: publish/cancel/retry jobs to WorldDigital.ai socials (auth-gated) |
| `/dashboard/analytics` | Content analytics: overview stats, platform breakdown, platform connection status (auth-gated) |
| `/generate` | 4-step AI ad creation wizard (auth-gated) |
| `/career` | Job listings + application form |
| `/blog` | Blog index |
| `/help` | FAQ + support |
| `/privacy-policy` | Privacy policy |
| `/terms-and-conditions` | Terms of service |
| `/cookies-policy` | Cookie policy |
