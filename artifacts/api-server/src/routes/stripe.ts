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
} from "../lib/email.js";
import { logger } from "../lib/logger.js";

const router: IRouter = Router();

router.post("/v1/stripe/checkout", requireAuth, async (req: AuthRequest, res: Response) => {
  const { plan } = req.body ?? {};

  if (!plan || !PLAN_KEYS.includes(plan as PlanKey)) {
    res.status(400).json({ message: "Valid plan is required", validPlans: PLAN_KEYS });
    return;
  }

  const frontendUrl = process.env["FRONTEND_URL"] || process.env["CLIENT_URL"] || "http://localhost:3000";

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
    // Expose only a safe generic message to the client — never the raw Stripe error.
    res.status(500).json({ message: "Payment setup issue. Please contact support." });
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
  const { services } = req.body ?? {};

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

  const frontendUrl = process.env["FRONTEND_URL"] || process.env["CLIENT_URL"] || "http://localhost:3000";

  try {
    const session = await createCustomCheckoutSession({
      userId: req.user!.userId,
      email: req.user!.email,
      services,
      successUrl: `${frontendUrl}/dashboard?subscription=success`,
      cancelUrl: `${frontendUrl}/build?cancelled=1`,
    });
    res.json({ url: session.url });
  } catch (err: unknown) {
    logger.error({ err }, "Custom checkout session creation failed");
    res.status(500).json({ message: "Payment setup issue. Please contact support." });
  }
});

router.post("/v1/stripe/portal", requireAuth, async (req: AuthRequest, res: Response) => {
  const frontendUrl = process.env["FRONTEND_URL"] || process.env["CLIENT_URL"] || "http://localhost:3000";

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

    try {
      switch (event.type) {
        case "checkout.session.completed": {
          const session = event.data.object as { customer?: string; metadata?: { userId?: string; plan?: string } };
          const userId = session.metadata?.userId;
          const plan = session.metadata?.plan;
          const customerId = session.customer as string | undefined;

          if (userId && customerId) {
            await users.updateOne(
              { _id: new ObjectId(userId) },
              { $set: { stripeCustomerId: customerId, subscriptionStatus: "active", ...(plan ? { subscriptionPlan: plan } : {}) } }
            );
            const user = await users.findOne({ _id: new ObjectId(userId) });
            if (user) {
              sendSubscriptionCreatedEmail(user.email, plan || "subscription").catch(() => {});
            }
            logger.info({ userId, plan }, "Subscription activated");
          }
          break;
        }

        case "customer.subscription.paused": {
          const sub = event.data.object as { customer?: string };
          await users.updateOne({ stripeCustomerId: sub.customer }, { $set: { subscriptionStatus: "paused" } });
          const user = await users.findOne({ stripeCustomerId: sub.customer });
          if (user) sendSubscriptionPausedEmail(user.email).catch(() => {});
          break;
        }

        case "customer.subscription.resumed": {
          const sub = event.data.object as { customer?: string };
          await users.updateOne({ stripeCustomerId: sub.customer }, { $set: { subscriptionStatus: "active" } });
          const user = await users.findOne({ stripeCustomerId: sub.customer });
          if (user) sendSubscriptionResumedEmail(user.email).catch(() => {});
          break;
        }

        case "customer.subscription.deleted": {
          const sub = event.data.object as { customer?: string };
          await users.updateOne({ stripeCustomerId: sub.customer }, { $set: { subscriptionStatus: "cancelled" } });
          break;
        }

        case "customer.subscription.trial_will_end": {
          const sub = event.data.object as { customer?: string; trial_end?: number };
          const endDate = sub.trial_end
            ? new Date(sub.trial_end * 1000).toLocaleDateString()
            : "soon";
          const user = await users.findOne({ stripeCustomerId: sub.customer });
          if (user) sendSubscriptionWillEndEmail(user.email, endDate).catch(() => {});
          break;
        }

        default:
          break;
      }
    } catch (err) {
      logger.error({ err, eventType: event.type }, "Webhook handler error");
    }

    res.json({ received: true });
  }
);

export default router;
