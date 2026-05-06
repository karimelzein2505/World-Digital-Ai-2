# WorldDigital AI — Project Overview

## What This Is

WorldDigital AI is a production-grade digital marketing SaaS platform that automates social media content creation, publishing, and ad management for SMBs. Businesses subscribe, provide their business info, and the platform generates AI-powered content, manages social publishing through an approval workflow, and launches paid ad campaigns across Meta, Snapchat, TikTok, and more.

---

## Architecture

```
/
├── frontend/                    # Next.js 16 + Tailwind v4 (served at port 5000)
│   ├── app/
│   │   ├── page.tsx             # Home — marketing landing page
│   │   ├── dashboard/           # Auth-gated customer dashboard
│   │   │   ├── page.tsx             # Overview: stats, quick actions
│   │   │   ├── account/page.tsx     # Account settings
│   │   │   ├── business/page.tsx    # Business profile form (feeds AI)
│   │   │   ├── billing/page.tsx     # Stripe portal, plan details
│   │   │   ├── usage/page.tsx       # Monthly credit usage bars
│   │   │   ├── content-studio/page.tsx  # AI content generation
│   │   │   ├── content-library/page.tsx # Browse/manage generated content
│   │   │   ├── publishing/page.tsx  # Publishing queue + submit-for-review
│   │   │   ├── analytics/page.tsx   # Performance analytics
│   │   │   ├── services/page.tsx    # Subscribed services
│   │   │   └── tools/[tool]/page.tsx # AI tool pages: image-generator, reels-generator, keyword-research, ai-seo, content-marketing
│   │   ├── admin/               # Admin portal (JWT-gated, separate from user auth)
│   │   │   ├── layout.tsx           # Sidebar nav: overview, blogs, sales, customers, content, publishing, analytics, services, purchases, integrations, feature-flags, logs
│   │   │   ├── overview/page.tsx    # Platform stats: users, revenue, content, publishing
│   │   │   ├── blogs/page.tsx       # Blog CMS (CRUD)
│   │   │   ├── sales/page.tsx       # Stripe subscriber summary
│   │   │   ├── customers/page.tsx   # All users + usage enrichment
│   │   │   ├── content/page.tsx     # All generated content
│   │   │   ├── publishing/page.tsx  # Full publishing queue workflow (approve/reject/retry/mark-done)
│   │   │   ├── analytics/page.tsx   # Cross-platform analytics
│   │   │   ├── integrations/page.tsx # Integration health check
│   │   │   ├── feature-flags/page.tsx # Toggle platform features in real time
│   │   │   ├── logs/page.tsx        # Tabbed log viewer: Activity / Audit / Webhook
│   │   │   ├── services/page.tsx    # Service catalog management (12 services, credit usage stats)
│   │   │   ├── purchases/page.tsx   # Tool credit pack purchases + usage tracking
│   │   │   └── secret-health/page.tsx # Env var health check
│   │   └── [public pages: about, services, subscribe, login, signup, blog, help, career, legal]
│   └── lib/
│       ├── api.ts               # Typed API client (apiFetch)
│       └── config.ts            # NEXT_PUBLIC_* env vars
│
├── artifacts/
│   ├── worlddigitalai/          # Runs the Next.js frontend dev server (port 5000)
│   ├── api-server/              # Express + TypeScript API server (port 8080)
│   │   └── src/
│   │       ├── routes/
│   │       │   ├── auth.ts             # Signup, login, JWT
│   │       │   ├── dashboard.ts        # All /v1/dashboard/* routes (account, business, usage, content, publishing, analytics)
│   │       │   ├── admin.ts            # Admin overview, blogs, customers, content, publishing, analytics, integrations, sales
│   │       │   ├── adminPublishing.ts  # Publishing queue: queue listing, approve, reject, retry, manual-complete, stats
│   │       │   ├── adminLogs.ts        # Log viewer: activity, audit, webhook logs
│   │       │   ├── featureFlags.ts     # Feature flag CRUD (GET/PUT /v1/admin/feature-flags)
│   │       │   ├── stripe.ts           # Checkout, portal, webhooks (checkout, invoice.paid, payment_failed, subscription lifecycle, charge.refunded)
│   │       │   ├── socialPublish.ts    # Social platform publishing
│   │       │   ├── adsLaunch.ts        # Paid ad campaign launch (Meta Marketing API)
│   │       │   ├── snapchatOauth.ts    # Snapchat OAuth + ad accounts
│   │       │   └── index.ts            # Route registration
│   │       └── lib/
│   │           ├── mongo.ts            # MongoDB connection + getCollection()
│   │           ├── credits.ts          # ensureUserCredits(), consumeCredit(), checkCredit()
│   │           ├── activityLogger.ts   # logActivity(), logAdminAudit(), logWebhookEvent()
│   │           ├── featureFlags.ts     # getAllFlags(), getFlag(), setFlag() — DB-backed
│   │           ├── contentGeneration.ts# AI content generation via CHAT_BOT
│   │           ├── socialPublishers.ts # Platform dispatcher (Meta, Instagram, LinkedIn, TikTok, X, YouTube, Snapchat)
│   │           ├── email.ts            # SendGrid email sending
│   │           ├── stripe.ts           # Stripe SDK wrappers
│   │           └── analyticsSync.ts    # Post analytics sync from platforms
│   └── drogon-api/              # C++ Drogon API server (legacy, port 8000)
```

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16.2.4, React 19, TypeScript |
| Styling | Tailwind CSS v4 (CSS-first config), Inter font |
| API (active) | Express + TypeScript (Node.js, port 8080) |
| Auth | JWT HS256, bcrypt passwords |
| AI | OpenAI via `CHAT_BOT` env var (never `OPENAI_API_KEY`) |
| Payments | Stripe (checkout, webhooks, customer portal) |
| Database | MongoDB (native driver, no Mongoose) |
| Email | SendGrid |
| Ad Platforms | Meta Marketing API (full), Snapchat (OAuth + ad accounts), TikTok/LinkedIn/X (stubs) |
| Monorepo | pnpm workspaces |

---

## Critical Notes for Development

- **AI key**: Always use `process.env["CHAT_BOT"]` — never `OPENAI_API_KEY`
- **Admin auth**: Admin panel uses its own JWT (`/v1/admin/auth` with `ADMIN_PASSWORD`). Token payload: `{ isAdmin: true }`. Separate from user JWT (`{ userId, email, role }`).
- **`apiFetch`**: Frontend lib prepends `/api/v1/` automatically
- **Pre-existing TS errors**: `src/lib/openai.ts`, `src/lib/stripe.ts`, `src/middlewares/auth.ts`, `src/routes/admin.ts` — do not fix unless asked
- **Brand colors**: `#C13A2A` (crimson), `#4285C7` (blue), `#111827` (dark)

---

## MongoDB Collections

| Collection | Purpose |
|---|---|
| `users` | Accounts: email, passwordHash, role, stripeCustomerId, subscriptionStatus, subscriptionPlan |
| `businessProfiles` | Business info per user (feeds AI content generation) |
| `usageCredits` | Monthly credit entitlements and usage counters per user |
| `generatedContent` | AI-generated content items with status (draft/approved/published) |
| `publishingJobs` | Publishing queue jobs with full workflow status |
| `postAnalytics` | Performance metrics for published posts |
| `blogPosts` | Public blog articles (admin CMS) |
| `activityLogs` | User activity trail (login, content generated, published, etc.) |
| `adminAuditLogs` | Admin action audit trail (approve, reject, suspend, etc.) |
| `webhookLogs` | Stripe and platform webhook event history |
| `featureFlags` | DB-backed feature toggle configuration |
| `passwordResetTokens` | Temporary password reset tokens |
| `career_applications` | Job application submissions |
| `toolCredits` | AI tool credit packs per user: { userId, tool, credits, used, lastUsedAt } |

---

## Publishing Workflow

Content flows through these statuses:
```
draft → pending_review → approved → scheduled → publishing → published
                      ↘ rejected (with reason, user can resubmit)
                                              ↘ failed (admin can retry or mark done)
```

**User actions**: submit-for-review, publish-direct, cancel, resubmit (on rejected/failed)
**Admin actions**: approve, reject (with reason modal), retry, manual-complete

---

## API Endpoints

### Dashboard (user-facing, requires Bearer JWT)

| Method | Path | Description |
|---|---|---|
| GET/PUT | `/api/v1/dashboard/account` | Account info |
| GET/PUT | `/api/v1/dashboard/business` | Business profile |
| GET | `/api/v1/dashboard/usage` | Monthly credit usage |
| POST | `/api/v1/dashboard/content/generate` | AI content generation |
| GET/POST | `/api/v1/dashboard/content` | Content library |
| GET/PUT/DELETE | `/api/v1/dashboard/content/:id` | Single content item |
| GET/POST | `/api/v1/dashboard/publishing` | Publishing queue |
| POST | `/api/v1/dashboard/publishing/:id/publish` | Publish directly |
| POST | `/api/v1/dashboard/publishing/:id/submit-review` | Submit for admin review |
| POST | `/api/v1/dashboard/publishing/:id/cancel` | Cancel job |
| GET | `/api/v1/dashboard/analytics` | Analytics overview |
| GET | `/api/v1/dashboard/tools/credits` | All tool credit balances for user |
| POST | `/api/v1/dashboard/tools/:tool/use` | Use 1 credit → call AI → return result |
| POST | `/api/v1/stripe/checkout-tool-pack` | One-time Stripe checkout for tool credit pack |

### Admin (requires admin Bearer JWT)

| Method | Path | Description |
|---|---|---|
| POST | `/api/v1/admin/auth` | Admin login → JWT |
| GET | `/api/v1/admin/overview` | Platform stats |
| GET | `/api/v1/admin/blogs` | Blog list |
| POST/PUT/DELETE | `/api/v1/admin/blogs/:id` | Blog CRUD |
| GET | `/api/v1/admin/customers` | All users (enriched) |
| GET | `/api/v1/admin/customers/:id` | Customer detail |
| GET | `/api/v1/admin/content` | All generated content |
| GET | `/api/v1/admin/publishing` | All publishing jobs (basic) |
| GET | `/api/v1/admin/publishing/queue` | Publishing queue with enrichment + filter |
| GET | `/api/v1/admin/publishing/stats` | Status counts |
| POST | `/api/v1/admin/publishing/:id/approve` | Approve job |
| POST | `/api/v1/admin/publishing/:id/reject` | Reject with reason |
| POST | `/api/v1/admin/publishing/:id/retry` | Reset to pending_review |
| POST | `/api/v1/admin/publishing/:id/manual-complete` | Force published |
| GET | `/api/v1/admin/analytics` | Cross-platform analytics |
| GET | `/api/v1/admin/integrations` | Integration health check |
| GET | `/api/v1/admin/sales` | Stripe subscriber summary |
| GET | `/api/v1/admin/feature-flags` | List all feature flags |
| PUT | `/api/v1/admin/feature-flags/:key` | Toggle a feature flag |
| GET | `/api/v1/admin/logs/activity` | User activity logs |
| GET | `/api/v1/admin/logs/audit` | Admin audit trail |
| GET | `/api/v1/admin/logs/webhook` | Webhook event history |

### Stripe Webhooks Handled

| Event | Action |
|---|---|
| `checkout.session.completed` | Activate subscription + seed usage credits |
| `customer.subscription.updated` | Sync status + plan |
| `customer.subscription.paused` | Set status paused |
| `customer.subscription.resumed` | Set status active |
| `customer.subscription.deleted` | Set status cancelled |
| `customer.subscription.trial_will_end` | Send notification email |
| `invoice.paid` | Confirm subscription active |
| `invoice.payment_failed` | Set status paused, log failure |
| `charge.refunded` | Log refund event |

---

## Feature Flags

Managed via DB (`featureFlags` collection) with admin UI at `/admin/feature-flags`:

| Key | Default | Description |
|---|---|---|
| `ai_generation` | ON | AI content generation via Content Studio |
| `publishing` | ON | Social publishing |
| `ads` | ON | Paid ad campaign launch |
| `analytics` | ON | Analytics dashboard |
| `demo_mode` | OFF | Demo data for unauthenticated visitors |
| `blog` | ON | Public blog |
| `assistant` | ON | AI Growth Operator chat widget |
| `custom_packages` | ON | A-la-carte service packages |
| `social_dry_run` | env | Controlled by `SOCIAL_DRY_RUN` env var |
| `ads_dry_run` | env | Controlled by `ADS_DRY_RUN` env var |

---

## Credit System

Monthly entitlement limits by package (`lib/credits.ts`):
- **Free/no subscription**: 3 captions, 2 image posts, 1 reel, 0 video ads, 1 social post
- **Single platform plan**: 20 captions, 10 image posts, 5 reels, 2 video ads, 5 social posts
- **Omnichannel (all)**: 50 captions, 25 image posts, 15 reels, 5 video ads, 15 social posts
- Credits reset monthly; credits are seeded automatically on `checkout.session.completed`

---

## Pricing Plans

| Plan | Monthly | Secret |
|---|---|---|
| Snapchat Ads | $350/mo | PRICE_SNAP_MONTHLY |
| Meta Ads | $350/mo | PRICE_META_MONTHLY |
| Google Ads | $350/mo | PRICE_GOOGLE_MONTHLY |
| Omnichannel | $700/mo | PRICE_ALL_MONTHLY |
| Auto SEO Add-on | $99/mo | PRICE_AUTO_SEO_MONTHLY |

**Status:** `PRICE_META_MONTHLY` is set to a test-mode price ID — update to live price.

---

## Known Issues / Owner Actions Required

| Item | Fix |
|---|---|
| `PRICE_META_MONTHLY` | Replace with live-mode Stripe price ID |
| `SENDGRID_FROM_EMAIL` | Set to verified sender email |
| `SNAP_ACCESS_TOKEN` | Refresh via `/admin/integrations/snapchat` |
| `GOOGLE_REDIRECT_URI` | Set to `https://<domain>/api/v1/auth/google/callback` |
| `FRONTEND_URL` / `CLIENT_URL` | Set to production domain |
| Meta page access token | Renew — may be expired |

---

## Design System

Brand tokens:
- **Primary red**: `#C13A2A`
- **Accent blue**: `#4285C7`
- **Dark**: `#111827`
- **Gradient**: `linear-gradient(to right, #4285C7, #C13A2A)`
