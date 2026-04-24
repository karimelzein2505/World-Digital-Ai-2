import Stripe from "stripe";
import { logger } from "./logger.js";

function createClient(): Stripe | null {
  const key = process.env["STRIPE_SECRET_KEY"];
  if (!key) return null;
  return new Stripe(key, { apiVersion: "2025-05-28.basil" });
}

export function getStripe(): Stripe {
  const stripe = createClient();
  if (!stripe) throw new Error("STRIPE_SECRET_KEY is not configured");
  return stripe;
}

export const PLAN_KEYS = [
  "meta-monthly", "meta-yearly",
  "google-monthly", "google-yearly",
  "meta-google-monthly", "meta-google-yearly",
  "snapchat-monthly", "snapchat-yearly",
  "all-monthly", "all-yearly",
] as const;

export type PlanKey = typeof PLAN_KEYS[number];

const priceEnvMap: Record<PlanKey, string> = {
  "meta-monthly": "PRICE_META_MONTHLY",
  "meta-yearly": "PRICE_META_YEARLY",
  "google-monthly": "PRICE_GOOGLE_MONTHLY",
  "google-yearly": "PRICE_GOOGLE_YEARLY",
  "meta-google-monthly": "PRICE_META_GOOGLE_MONTHLY",
  "meta-google-yearly": "PRICE_META_GOOGLE_YEARLY",
  "snapchat-monthly": "PRICE_SNAPCHAT_MONTHLY",
  "snapchat-yearly": "PRICE_SNAPCHAT_YEARLY",
  "all-monthly": "PRICE_META_GOOGLE_SNAPCHAT_MONTHLY",
  "all-yearly": "PRICE_META_GOOGLE_SNAPCHAT_YEARLY",
};

export function getPriceId(plan: PlanKey): string {
  const key = priceEnvMap[plan];
  const priceId = process.env[key];
  if (!priceId) throw new Error(`Price ID for plan "${plan}" (${key}) is not configured`);
  return priceId;
}

export async function createCheckoutSession(opts: {
  userId: string;
  email: string;
  plan: PlanKey;
  successUrl: string;
  cancelUrl: string;
}): Promise<Stripe.Checkout.Session> {
  const stripe = getStripe();
  const priceId = getPriceId(opts.plan);

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: opts.email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: opts.successUrl,
    cancel_url: opts.cancelUrl,
    metadata: { userId: opts.userId, plan: opts.plan },
  });

  logger.info({ userId: opts.userId, plan: opts.plan }, "Stripe checkout session created");
  return session;
}

export async function createBillingPortalSession(opts: {
  customerId: string;
  returnUrl: string;
}): Promise<Stripe.BillingPortal.Session> {
  const stripe = getStripe();
  return stripe.billingPortal.sessions.create({
    customer: opts.customerId,
    return_url: opts.returnUrl,
  });
}

export function constructWebhookEvent(payload: Buffer, sig: string): Stripe.Event {
  const secret = process.env["STRIPE_WEBHOOK_SECRET"];
  if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET is not configured");
  return getStripe().webhooks.constructEvent(payload, sig, secret);
}

export async function pingStripe(): Promise<boolean> {
  try {
    const stripe = createClient();
    if (!stripe) return false;
    await stripe.balance.retrieve();
    return true;
  } catch {
    return false;
  }
}
