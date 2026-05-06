# WorldDigital AI

Automates social media content creation, publishing, and ad management for SMBs.

## Run & Operate

**Run Frontend:**
`pnpm --filter worlddigitalai dev`

**Run API Server:**
`pnpm --filter api-server dev`

**Build:**
`pnpm build`

**Typecheck:**
`pnpm typecheck`

**Environment Variables:**
- `CHAT_BOT`: API key for AI content generation (e.g., OpenAI)
- `ADMIN_PASSWORD`: Password for accessing the admin panel
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`: Stripe API keys
- `SENDGRID_API_KEY`, `SENDGRID_FROM_EMAIL`: SendGrid email configuration
- `META_APP_ID`, `META_APP_SECRET`: Meta Marketing API credentials
- `SNAPCHAT_CLIENT_ID`, `SNAPCHAT_CLIENT_SECRET`: Snapchat OAuth credentials
- `SOCIAL_DRY_RUN`, `ADS_DRY_RUN`: Feature flag overrides
- `PRICE_META_MONTHLY`: Stripe Price ID for Meta Ads plan (update to live mode)

## Stack

- **Frontend:** Next.js 16.2.4, React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **API (active):** Express, Node.js, TypeScript
- **Auth:** JWT HS256, bcrypt
- **AI:** OpenAI via `CHAT_BOT` env var
- **Payments:** Stripe
- **Database:** MongoDB (native driver)
- **Email:** SendGrid
- **Ad Platforms:** Meta Marketing API (full), Snapchat (OAuth + ad accounts), TikTok/LinkedIn/X (stubs)
- **Monorepo:** pnpm workspaces

## Where things live

- **Frontend Application:** `frontend/`
- **API Server:** `artifacts/api-server/`
- **DB Schema (conceptual):** Document structure inferred from `artifacts/api-server/src/lib/mongo.ts` and `MongoDB Collections` section.
- **API Contracts:** Defined in `artifacts/api-server/src/routes/` files.
- **Feature Flags config:** `artifacts/api-server/src/lib/featureFlags.ts` (DB-backed)
- **Secret Aliases:** `artifacts/api-server/src/config/secretAliases.ts`
- **Platform Icons:** `frontend/lib/platformIcons.ts`
- **Brand Colors/Design Tokens:** `Design System` section in this document.

## Architecture decisions

- **Separate Admin JWT:** Admin panel uses its own JWT (`/v1/admin/auth` with `ADMIN_PASSWORD`) separate from user JWTs for enhanced security.
- **AI Key Abstraction:** AI service access is abstracted through `CHAT_BOT` environment variable, preventing direct exposure of `OPENAI_API_KEY`.
- **Native MongoDB Driver:** Chosen over ORMs like Mongoose for direct control and performance.
- **Secret Resolver System:** Centralized system for managing and scanning environment variables across integrations, providing cached resolution and conflict detection.
- **Feature Flags:** Implemented as DB-backed toggles with an admin UI for real-time control over platform features.

## Product

- AI-powered social media content generation (captions, images, reels, video ads).
- Automated publishing to multiple social platforms (Meta, Instagram, LinkedIn, TikTok, X, YouTube, Snapchat).
- Managed ad campaign launch across Meta, Snapchat, TikTok.
- Content approval workflow for publishing.
- Analytics dashboard for performance tracking.
- Subscription management and credit-based usage for AI tools.
- Admin portal for platform management, content moderation, user insights, and feature toggling.

## User preferences

- _Populate as you build_

## Gotchas

- **AI Key Usage:** Always use `process.env["CHAT_BOT"]`, never `OPENAI_API_KEY`.
- **`apiFetch`:** Frontend's `apiFetch` automatically prepends `/api/v1/`.
- **Existing TS errors:** Do not fix pre-existing TypeScript errors in `src/lib/openai.ts`, `src/lib/stripe.ts`, `src/middlewares/auth.ts`, `src/routes/admin.ts` unless specifically instructed.
- **Stripe Price ID:** `PRICE_META_MONTHLY` needs to be updated to a live-mode Stripe price ID.
- **Critical Environment Variables:** Ensure all listed `Known Issues / Owner Actions Required` items are addressed.

## Pointers

- **Stripe Documentation:** [https://stripe.com/docs](https://stripe.com/docs)
- **Meta Marketing API:** [https://developers.facebook.com/docs/marketing-api](https://developers.facebook.com/docs/marketing-api)
- **Next.js Documentation:** [https://nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind CSS Documentation:** [https://tailwindcss.com/docs](https://tailwindcss.com/docs)
- **MongoDB Documentation:** [https://www.mongodb.com/docs](https://www.mongodb.com/docs)
- **Express.js Documentation:** [https://expressjs.com/](https://expressjs.com/)