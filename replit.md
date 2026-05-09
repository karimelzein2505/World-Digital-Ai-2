# WorldDigital AI

Automates social media content creation, publishing, and ad management for SMBs.

## Run & Operate

**Run Frontend:** `pnpm --filter worlddigitalai dev`
**Run API Server:** `pnpm --filter api-server dev`
**Build:** `pnpm build`
**Typecheck:** `pnpm typecheck`

**Environment Variables:**
- `CHAT_BOT`: AI content generation (OpenAI key)
- `ADMIN_PASSWORD`: Admin panel access
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`: Stripe API
- `SENDGRID_API_KEY` (or `SENDGRID_KEY` / `SENDGRID_API_TOKEN`): SendGrid — resolver auto-picks best
- `SENDGRID_FROM_EMAIL`: Sender address; `SENDGRID_SENDER_VERIFIED=true`: manual sender override
- `META_APP_ID`, `META_APP_SECRET`: Meta Marketing API
- `SNAPCHAT_CLIENT_ID`, `SNAPCHAT_CLIENT_SECRET`: Snapchat OAuth
- `SOCIAL_DRY_RUN`, `ADS_DRY_RUN`: Feature flag overrides
- `PRICE_META_MONTHLY`: Stripe Price ID (update to live mode)
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`: Google OAuth sign-in + Google Ads
- `GOOGLE_REDIRECT_URI`: Must be set to `https://worlddigital.ai/api/v1/auth/google/callback` and registered in Google Cloud Console → Credentials → Authorized redirect URIs
- `GOOGLE_DEVELOPER_TOKEN`, `MCC_REFRESH_TOKEN`, `MCC_CUSTOMER_ID`, `CLIENT_CUSTOMER_ID`: Google Ads API
- `GOOGLE_SITE_VERIFICATION` (or `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`): Google Search Console ownership verification
- `GOOGLE_SEARCH_CONSOLE_KEY`: Optional — enables Search Console API for keyword data

## Stack

- **Frontend:** Next.js 16.2.4, React 19, TypeScript, Tailwind CSS v4
- **API:** Express, Node.js, TypeScript
- **Auth:** JWT HS256, bcrypt (separate admin JWT)
- **AI:** OpenAI via `CHAT_BOT` env var
- **Payments:** Stripe
- **Database:** MongoDB (native driver)
- **Email:** SendGrid (multi-key candidate resolver)
- **Ad Platforms:** Meta (full), Snapchat (OAuth), TikTok/LinkedIn/X/Google (stubs/partial)
- **Monorepo:** pnpm workspaces

## Where things live

- **Frontend:** `frontend/`
- **API Server:** `artifacts/api-server/`
- **Secret Aliases:** `artifacts/api-server/src/config/secretAliases.ts`
- **Secret Resolver:** `artifacts/api-server/src/lib/secretResolver.ts`
- **Integration Health Engine:** `artifacts/api-server/src/services/integrationHealth.ts`
- **Admin Integrations Routes:** `artifacts/api-server/src/routes/adminIntegrations.ts`
- **Platform Icons:** `frontend/lib/platformIcons.ts`
- **Dashboard Showcase (homepage):** `frontend/components/home/DashboardShowcase.tsx`
- **Analytics Dashboard:** `frontend/app/dashboard/analytics/page.tsx`
- **Admin Integrations UI:** `frontend/app/admin/integrations/page.tsx`

## Architecture decisions

- **Separate Admin JWT:** Admin panel uses its own JWT (`/v1/admin/auth` + `ADMIN_PASSWORD`).
- **AI Key Abstraction:** Always `process.env["CHAT_BOT"]`, never `OPENAI_API_KEY`.
- **Native MongoDB Driver:** Chosen over ORMs for direct control and performance.
- **Secret Resolver with Multi-Key Candidates:** For SendGrid, all 3 candidate keys (`SENDGRID_API_KEY`, `SENDGRID_KEY`, `SENDGRID_API_TOKEN`) are tested against the live API; the first validated key is used. This prevents stale/invalid key selection.
- **Integration Health Engine:** `integrationHealth.ts` provides normalized `IntegrationHealth` type, `MANAGE_LINKS` registry, and `buildHealth()` utility used across admin endpoints.
- **Dashboard Showcase (code-rendered):** Homepage preview is a fully code-rendered React component (not screenshots) with demo-labeled KPI cards, sparkline chart, and channel breakdown — matches real dashboard design language exactly.
- **Feature Flags:** DB-backed toggles with admin UI.
- **DALL-E 3 Image Generation:** `aiMediaService.ts` + `contentMedia.ts` route (`POST /v1/dashboard/content/:id/generate-image`). Credits deducted only on success. Base64 data URL persisted to MongoDB. Platform-aware sizing (1024x1024 / 1024x1792 / 1792x1024).

## Product

- AI-powered social media content generation (captions, images, reels, video ads).
- Real DALL-E 3 image generation in Content Studio — generates, previews, and saves images; download PNG; regenerate with one click.
- Automated publishing to Meta, Instagram, LinkedIn, TikTok, X, YouTube, Snapchat.
- Managed ad campaigns: Meta, Snapchat, TikTok.
- Content approval workflow and publishing queue.
- Analytics dashboard with platform tabs (All, Meta, Google, Snapchat) and pending states.
- Subscription management and credit-based AI tools.
- Admin portal: health checks, secret resolver, integration testing, feature flags, AI Media health card.

## User preferences

- Do NOT fix pre-existing TS errors in `openai.ts`, `stripe.ts`, `auth.ts`, `admin.ts`, `routes/auth.ts`, `routes/dashboard.ts`.

## Gotchas

- **AI Key Usage:** Always `process.env["CHAT_BOT"]`, never `OPENAI_API_KEY`.
- **`apiFetch`:** Frontend auto-prepends `/api/v1/`.
- **SendGrid:** `SENDGRID_SENDER_VERIFIED=true` overrides sender check — still tests key validity.
- **Stripe Price ID:** `PRICE_META_MONTHLY` needs live-mode update.
- **SendGrid test email:** Uses `POST /v1/admin/integrations/send-test-email` — auto-selects best valid key.
- **Existing TS errors:** socialDebug.ts, stripe.ts, toolCredits.ts, admin/blogs, admin/overview — pre-existing, do not fix.

## Pointers

- **Stripe:** https://stripe.com/docs
- **Meta Marketing API:** https://developers.facebook.com/docs/marketing-api
- **Next.js:** https://nextjs.org/docs
- **SendGrid:** https://docs.sendgrid.com/api-reference
- **MongoDB:** https://www.mongodb.com/docs
