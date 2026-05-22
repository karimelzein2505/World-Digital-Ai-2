import { Router, type IRouter, type Request, type Response } from "express";
import { ObjectId } from "mongodb";
import {
  createCheckoutSession,
  createCustomCheckoutSession,
  createBillingPortalSession,
  constructWebhookEvent,
  auditPrices,
  type PlanKey,
  PLAN_KEYS,
} from "../lib/stripe.js";
import { getCollection } from "../lib/mongo.js";
import { requireAuth, type AuthRequest } from "../middlewares/auth.js";
import {
  sendSubscriptionCreatedEmail,
  sendSubscriptionPausedEmail,
  sendSubscriptionResumedEmail,
  sendSubscriptionWillEndEmail,
  sendTokenPurchaseEmail,
} from "../lib/email.js";
import { logger } from "../lib/logger.js";
import { logWebhookEvent } from "../lib/activityLogger.js";
import { ensureUserCredits } from "../lib/credits.js";

const router: IRouter = Router();

// Always redirect to the live production domain — never to localhost or env vars.
const PROD_URL = "https://worlddigital.ai";

router.post("/v1/stripe/checkout", requireAuth, async (req: AuthRequest, res: Response) => {
  const { plan } = req.body ?? {};

  if (!plan || !PLAN_KEYS.includes(plan as PlanKey)) {
    res.status(400).json({ message: "Valid plan is required", validPlans: PLAN_KEYS });
    return;
  }

  const frontendUrl = PROD_URL;

  try {
    const session = await createCheckoutSession({
      userId: req.user!.userId,
      email: req.user!.email,
      plan: plan as PlanKey,
      successUrl: `${frontendUrl}/dashboard?subscription=success`,
      cancelUrl: `${frontendUrl}/subscribe?cancelled=1`,
    });

    res.json({ url: session.url });
  } catch (err: unknown) {
    // createCheckoutSession already logs full diagnostic details (mode, priceId, plan, error).
    const errMsg = err instanceof Error ? err.message : String(err);
    // "No such price" = price ID is from wrong Stripe mode (test vs live) or deleted
    if (errMsg.includes("No such price") || errMsg.includes("does not exist")) {
      logger.error({ plan, errMsg }, "Stripe price mode mismatch — plan temporarily unavailable");
      res.status(503).json({ message: "This plan is temporarily unavailable. Please choose a different plan or contact support@worlddigital.ai to complete your subscription." });
    } else {
      res.status(500).json({ message: "Payment setup issue. Please contact support@worlddigital.ai." });
    }
  }
});

// ─── Stripe Debug Endpoint ────────────────────────────────────────────────────
// GET /v1/stripe/debug
// Returns safe diagnostic info about Stripe config — no secret keys exposed.
router.get("/v1/stripe/debug", async (_req: Request, res: Response) => {
  try {
    const report = await auditPrices();
    res.json(report);
  } catch (err) {
    logger.error({ err }, "Stripe debug audit failed");
    res.status(500).json({ error: "Audit failed — check server logs" });
  }
});

const VALID_SERVICE_IDS = new Set([
  "google-ads", "meta-ads", "snapchat-ads", "tiktok-ads",
  "linkedin-ads", "x-ads", "auto-seo", "ai-content",
  "image-generator", "reels-generator",
]);

router.post("/v1/stripe/checkout-custom", requireAuth, async (req: AuthRequest, res: Response) => {
  const { services, plan, billingInterval } = req.body ?? {};

  if (!Array.isArray(services) || services.length === 0) {
    res.status(400).json({ message: "At least one service must be selected" });
    return;
  }

  for (const svc of services) {
    if (!svc.id || !svc.name || typeof svc.price !== "number" || svc.price <= 0) {
      res.status(400).json({ message: "Invalid service format" });
      return;
    }
    if (!VALID_SERVICE_IDS.has(svc.id)) {
      res.status(400).json({ message: `Unknown service: ${svc.id}` });
      return;
    }
  }

  // Resolve the plan identifier — frontend can pass it explicitly, or we infer
  // from the services list so the webhook can activate the right subscription tier.
  const serviceIds: string[] = services.map((s: { id: string }) => s.id);
  const resolvedPlan: string | undefined =
    (typeof plan === "string" && plan.length > 0) ? plan
    : serviceIds.length === 1 && serviceIds[0] === "auto-seo"
      ? `auto-seo-${billingInterval === "year" ? "yearly" : "monthly"}`
      : undefined;

  const resolvedInterval: "month" | "year" =
    billingInterval === "year" ? "year" : "month";

  const frontendUrl = PROD_URL;

  try {
    const session = await createCustomCheckoutSession({
      userId: req.user!.userId,
      email: req.user!.email,
      services,
      successUrl: `${frontendUrl}/dashboard?subscription=success`,
      cancelUrl: `${frontendUrl}/subscribe?cancelled=1`,
      plan: resolvedPlan,
      billingInterval: resolvedInterval,
    });
    res.json({ url: session.url });
  } catch (err: unknown) {
    logger.error({ err }, "Custom checkout session creation failed");
    res.status(500).json({ message: "Payment setup issue. Please contact support." });
  }
});

router.post("/v1/stripe/portal", requireAuth, async (req: AuthRequest, res: Response) => {
  const frontendUrl = PROD_URL;

  try {
    const users = getCollection<{ _id: ObjectId; stripeCustomerId?: string }>("users");
    const user = await users.findOne({ _id: new ObjectId(req.user!.userId) });

    if (!user?.stripeCustomerId) {
      res.status(400).json({ message: "No billing account found. Please subscribe first." });
      return;
    }

    const session = await createBillingPortalSession({
      customerId: user.stripeCustomerId,
      returnUrl: `${frontendUrl}/dashboard`,
    });

    res.json({ url: session.url });
  } catch (err) {
    logger.error({ err }, "Stripe portal error");
    res.status(500).json({ message: "Failed to open billing portal" });
  }
});

router.post(
  "/v1/stripe/webhook",
  async (req: Request, res: Response) => {
    const sig = req.headers["stripe-signature"] as string;
    const rawBody = req.body as Buffer;

    let event;
    try {
      event = constructWebhookEvent(rawBody, sig);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Webhook error";
      logger.warn({ message }, "Stripe webhook signature verification failed");
      res.status(400).json({ message: "Webhook signature invalid" });
      return;
    }

    const users = getCollection<{
      _id: ObjectId;
      email: string;
      stripeCustomerId?: string;
      subscriptionStatus?: string;
    }>("users");

    // Log every webhook event received
    await logWebhookEvent("stripe", event.type, "received", { eventId: event.id }).catch(() => {});

    // ── Idempotency guard — skip events already processed ─────────────────────
    const processedEvents = getCollection<{ eventId: string; processedAt: Date }>("processedWebhookEvents");
    const alreadySeen = await processedEvents.findOneAndUpdate(
      { eventId: event.id },
      { $setOnInsert: { eventId: event.id, processedAt: new Date() } },
      { upsert: true, returnDocument: "before" }
    );
    if (alreadySeen) {
      logger.info({ eventId: event.id, eventType: event.type }, "Duplicate Stripe webhook skipped");
      res.json({ received: true });
      return;
    }

    try {
      switch (event.type) {

        // ── Checkout completed — handle subscriptions AND tool packs ───────────
        case "checkout.session.completed": {
          const session = event.data.object as {
            customer?: string;
            subscription?: string;
            metadata?: { userId?: string; plan?: string; type?: string; tool?: string; credits?: string; tokens?: string; dollars?: string; tierLabel?: string };
            amount_total?: number;
          };
          const userId = session.metadata?.userId;
          const plan   = session.metadata?.plan;
          const customerId = session.customer as string | undefined;

          // ── Token purchase — add tokens ──────────────────────────────────────
          if (session.metadata?.type === "token-purchase" && userId) {
            const tokens  = Number(session.metadata.tokens  || "0");
            const dollars = Number(session.metadata.dollars || "0");
            const tierLabel = session.metadata.tierLabel || "";
            if (tokens > 0) {
              const { addTokens, getBalance } = await import("../services/tokenService.js");
              const balanceBefore = await getBalance(userId);
              const { balance } = await addTokens(userId, tokens, "token_purchase", `Purchased ${tokens} tokens ($${dollars})`, { dollars, tierLabel });
              // Console log for easy diagnostics
              console.log(`[TOKEN UPDATE] Stripe purchase | user ${userId} | +${tokens} tokens | $${dollars} paid | before: ${balanceBefore} → after: ${balance} | tier: ${tierLabel}`);
              const user = await users.findOne({ _id: new ObjectId(userId) });
              if (user) sendTokenPurchaseEmail(user.email, tokens, dollars, tierLabel).catch(() => {});
              await logWebhookEvent("stripe", event.type, "processed", {
                eventId: event.id, metadata: { userId, tokens, dollars, tierLabel, balanceBefore, balance },
              }).catch(() => {});
              logger.info({ userId, tokens, dollars, balanceBefore, balance }, "Token purchase credited after payment");
            }
            break;
          }

          // ── Tool pack purchase — add credits ─────────────────────────────────
          if (session.metadata?.type === "tool-pack" && userId) {
            const tool    = session.metadata.tool;
            const credits = Number(session.metadata.credits || "0");
            if (tool && credits > 0) {
              const toolCol = getCollection<Record<string, unknown>>("toolCredits");
              await toolCol.updateOne(
                { userId, tool },
                {
                  $inc: { credits },
                  $setOnInsert: { used: 0, createdAt: new Date() } as Record<string, unknown>,
                },
                { upsert: true }
              );
              logger.info({ userId, tool, credits }, "Tool pack credits added after purchase");
              await logWebhookEvent("stripe", event.type, "tool-pack-credited", {
                eventId: event.id,
                metadata: { userId, tool, credits },
              }).catch(() => {});
            }
            break;
          }

          if (userId && customerId) {
            const planId = plan || "active";
            await users.updateOne(
              { _id: new ObjectId(userId) },
              {
                $set: {
                  stripeCustomerId: customerId,
                  subscriptionStatus: "active",
                  subscriptionPlan: planId,
                  ...(session.subscription ? { stripeSubscriptionId: session.subscription } : {}),
                  subscriptionActivatedAt: new Date(),
                },
              }
            );
            // Seed usage credits for new subscriber
            await ensureUserCredits(userId, planId).catch((e) => logger.warn({ e }, "Credit seed failed"));
            // Grant subscription token allocation
            const { addTokens, SUBSCRIPTION_TOKENS, calculateSliderTokens } = await import("../services/tokenService.js");
            const subTokens = SUBSCRIPTION_TOKENS[planId] ?? 0;
            if (subTokens > 0) {
              await addTokens(userId, subTokens, "subscription_grant", `${planId} monthly token allocation`, { plan: planId }).catch(() => {});
            }

            // $350 package bonus — grant $150 worth of tokens immediately on purchase
            const AD_PLANS_350 = new Set([
              "meta-monthly", "meta-yearly",
              "google-monthly", "google-yearly",
              "snapchat-monthly", "snapchat-yearly",
              "tiktok-monthly", "tiktok-yearly",
              "linkedin-monthly", "linkedin-yearly",
              "x-monthly", "x-yearly",
              "all-monthly", "all-yearly",
            ]);
            const isCustom350 = !plan && (session.amount_total ?? 0) >= 35000;
            if (AD_PLANS_350.has(planId) || isCustom350) {
              const bonusTokens = calculateSliderTokens(150);
              await addTokens(userId, bonusTokens, "promo_bonus", "$150 launch bonus — included with your plan", { plan: planId }).catch(() => {});
              logger.info({ userId, plan: planId, bonusTokens }, "$350-plan launch bonus granted");
            }

            const user = await users.findOne({ _id: new ObjectId(userId) });
            if (user) sendSubscriptionCreatedEmail(user.email, planId).catch(() => {});

            await logWebhookEvent("stripe", event.type, "processed", {
              eventId: event.id,
              metadata: { userId, plan: planId, amountTotal: session.amount_total },
            }).catch(() => {});
            logger.info({ userId, plan: planId }, "Subscription activated via checkout");
          } else {
            await logWebhookEvent("stripe", event.type, "ignored", {
              eventId: event.id,
              metadata: { reason: "no userId or customerId in metadata" },
            }).catch(() => {});
          }
          break;
        }

        // ── Subscription updated (plan change, renewal) ────────────────────────
        case "customer.subscription.updated": {
          const sub = event.data.object as {
            customer?: string;
            status?: string;
            current_period_end?: number;
            items?: { data?: Array<{ price?: { id?: string; nickname?: string } }> };
          };
          const status = sub.status === "active" ? "active"
            : sub.status === "past_due" ? "paused"
            : sub.status === "canceled" ? "cancelled"
            : "active";

          const priceId   = sub.items?.data?.[0]?.price?.id;
          const priceName = sub.items?.data?.[0]?.price?.nickname;
          const periodEnd = sub.current_period_end
            ? new Date(sub.current_period_end * 1000)
            : undefined;

          await users.updateOne(
            { stripeCustomerId: sub.customer },
            {
              $set: {
                subscriptionStatus: status,
                ...(priceId ? { stripePriceId: priceId } : {}),
                ...(priceName ? { subscriptionPlan: priceName } : {}),
                ...(periodEnd ? { subscriptionCurrentPeriodEnd: periodEnd } : {}),
              },
            }
          );

          await logWebhookEvent("stripe", event.type, "processed", {
            eventId: event.id,
            metadata: { customer: sub.customer, status, priceId },
          }).catch(() => {});
          break;
        }

        // ── Invoice paid (renewal confirmation) ───────────────────────────────
        case "invoice.paid": {
          const inv = event.data.object as {
            customer?: string;
            subscription?: string;
            amount_paid?: number;
            hosted_invoice_url?: string;
          };
          // Ensure subscription stays active on successful payment
          await users.updateOne(
            { stripeCustomerId: inv.customer },
            { $set: { subscriptionStatus: "active" } }
          );
          await logWebhookEvent("stripe", event.type, "processed", {
            eventId: event.id,
            metadata: { customer: inv.customer, amountPaid: inv.amount_paid },
          }).catch(() => {});
          logger.info({ customer: inv.customer }, "Invoice paid — subscription confirmed active");
          break;
        }

        // ── Invoice payment failed ─────────────────────────────────────────────
        case "invoice.payment_failed": {
          const inv = event.data.object as {
            customer?: string;
            attempt_count?: number;
            next_payment_attempt?: number;
          };
          await users.updateOne(
            { stripeCustomerId: inv.customer },
            { $set: { subscriptionStatus: "paused", lastPaymentFailedAt: new Date() } }
          );
          await logWebhookEvent("stripe", event.type, "processed", {
            eventId: event.id,
            metadata: {
              customer: inv.customer,
              attemptCount: inv.attempt_count,
              nextAttempt: inv.next_payment_attempt,
            },
          }).catch(() => {});
          logger.warn({ customer: inv.customer }, "Invoice payment failed — subscription paused");
          break;
        }

        // ── Refund issued ──────────────────────────────────────────────────────
        case "charge.refunded": {
          const charge = event.data.object as {
            customer?: string;
            amount_refunded?: number;
            refunds?: { data?: Array<{ reason?: string }> };
          };
          const reason = charge.refunds?.data?.[0]?.reason;
          await logWebhookEvent("stripe", event.type, "processed", {
            eventId: event.id,
            metadata: { customer: charge.customer, amountRefunded: charge.amount_refunded, reason },
          }).catch(() => {});
          logger.info({ customer: charge.customer, amountRefunded: charge.amount_refunded }, "Charge refunded");
          break;
        }

        // ── Subscription paused ────────────────────────────────────────────────
        case "customer.subscription.paused": {
          const sub = event.data.object as { customer?: string };
          await users.updateOne({ stripeCustomerId: sub.customer }, { $set: { subscriptionStatus: "paused" } });
          const user = await users.findOne({ stripeCustomerId: sub.customer });
          if (user) sendSubscriptionPausedEmail(user.email).catch(() => {});
          await logWebhookEvent("stripe", event.type, "processed", { eventId: event.id }).catch(() => {});
          break;
        }

        // ── Subscription resumed ───────────────────────────────────────────────
        case "customer.subscription.resumed": {
          const sub = event.data.object as { customer?: string };
          await users.updateOne({ stripeCustomerId: sub.customer }, { $set: { subscriptionStatus: "active" } });
          const user = await users.findOne({ stripeCustomerId: sub.customer });
          if (user) sendSubscriptionResumedEmail(user.email).catch(() => {});
          await logWebhookEvent("stripe", event.type, "processed", { eventId: event.id }).catch(() => {});
          break;
        }

        // ── Subscription cancelled ─────────────────────────────────────────────
        case "customer.subscription.deleted": {
          const sub = event.data.object as { customer?: string };
          await users.updateOne({ stripeCustomerId: sub.customer }, { $set: { subscriptionStatus: "cancelled" } });
          await logWebhookEvent("stripe", event.type, "processed", { eventId: event.id }).catch(() => {});
          break;
        }

        // ── Trial ending soon ──────────────────────────────────────────────────
        case "customer.subscription.trial_will_end": {
          const sub = event.data.object as { customer?: string; trial_end?: number };
          const endDate = sub.trial_end
            ? new Date(sub.trial_end * 1000).toLocaleDateString()
            : "soon";
          const user = await users.findOne({ stripeCustomerId: sub.customer });
          if (user) sendSubscriptionWillEndEmail(user.email, endDate).catch(() => {});
          await logWebhookEvent("stripe", event.type, "processed", { eventId: event.id }).catch(() => {});
          break;
        }

        default:
          await logWebhookEvent("stripe", event.type, "ignored", { eventId: event.id }).catch(() => {});
          break;
      }
    } catch (err) {
      logger.error({ err, eventType: event.type }, "Webhook handler error");
      await logWebhookEvent("stripe", event.type, "failed", {
        eventId: event.id,
        error: err instanceof Error ? err.message : "unknown",
      }).catch(() => {});
    }

    res.json({ received: true });
  }
);

// ─── Tool Pack Checkout ────────────────────────────────────────────────────────

const TOOL_PACK_CONFIG: Record<string, { name: string; credits: number; priceUsd: number }> = {
  "image-generator":  { name: "AI Image Generator — 5 Credits",      credits: 5,  priceUsd: 19.99 },
  "reels-generator":  { name: "AI Reels Generator — 5 Credits",       credits: 5,  priceUsd: 49.99 },
  "keyword-research": { name: "AI Keyword Research — 10 Credits",     credits: 10, priceUsd: 19.99 },
};

router.post("/v1/stripe/checkout-tool-pack", requireAuth, async (req: AuthRequest, res: Response) => {
  const { tool } = req.body ?? {};

  const config = TOOL_PACK_CONFIG[tool as string];
  if (!config) {
    res.status(400).json({ message: `No pack available for tool: ${tool}` });
    return;
  }

  const frontendUrl = process.env["FRONTEND_URL"] || process.env["CLIENT_URL"] || "https://worlddigital.ai";

  try {
    const stripe = (await import("../lib/stripe.js")).getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: req.user!.email,
      line_items: [{
        price_data: {
          currency: "usd",
          unit_amount: Math.round(config.priceUsd * 100),
          product_data: { name: config.name, description: `${config.credits} generation credits. Never expire.` },
        },
        quantity: 1,
      }],
      metadata: {
        userId: req.user!.userId,
        type: "tool-pack",
        tool,
        credits: String(config.credits),
      },
      success_url: `${frontendUrl}/dashboard/tools/${tool}?pack=success`,
      cancel_url: `${frontendUrl}/dashboard/tools/${tool}?pack=cancelled`,
    });

    res.json({ url: session.url });
  } catch (err) {
    logger.error({ err }, "Tool pack checkout failed");
    res.status(500).json({ message: "Payment setup failed. Please try again." });
  }
});

export default router;
