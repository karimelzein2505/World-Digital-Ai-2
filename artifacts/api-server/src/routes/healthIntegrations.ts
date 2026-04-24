import { Router, type IRouter, type Request, type Response } from "express";
import { pingMongo } from "../lib/mongo.js";
import { pingOpenAI } from "../lib/openai.js";
import { pingStripe } from "../lib/stripe.js";
import { pingS3 } from "../lib/s3.js";
import { requireAdminApiKey } from "../middlewares/auth.js";
import { checkMetaConnection } from "../services/ads/meta.js";
import { checkGoogleAdsConnection } from "../services/ads/google.js";
import { checkSnapchatConnection } from "../services/ads/snapchat.js";
import { getConfigSummary } from "../lib/config.js";
import { logger } from "../lib/logger.js";

const router: IRouter = Router();

type IntegrationStatus = "configured" | "missing" | "reachable" | "failed";

interface IntegrationCheck {
  name: string;
  status: IntegrationStatus;
  message?: string;
}

async function checkSendGrid(): Promise<IntegrationCheck> {
  const key = process.env["SENDGRID_API_KEY"];
  const from = process.env["EMAIL_FROM"];
  if (!key || !from) {
    return { name: "SendGrid", status: "missing" };
  }
  try {
    const resp = await fetch("https://api.sendgrid.com/v3/user/account", {
      headers: { Authorization: `Bearer ${key}` },
    });
    return { name: "SendGrid", status: resp.ok ? "reachable" : "failed", message: resp.ok ? undefined : `HTTP ${resp.status}` };
  } catch {
    return { name: "SendGrid", status: "failed", message: "Network error" };
  }
}

function checkRecaptcha(): IntegrationCheck {
  return {
    name: "reCAPTCHA",
    status: process.env["RECAPTCHA_SECRET_KEY"] ? "configured" : "missing",
  };
}

function checkGoogleMaps(): IntegrationCheck {
  return {
    name: "Google Maps",
    status: process.env["NEXT_PUBLIC_GMAPS_KEY"] ? "configured" : "missing",
  };
}

router.get(
  "/health/integrations",
  requireAdminApiKey,
  async (_req: Request, res: Response) => {
    logger.info("Health integrations check requested");

    const [
      mongoResult,
      openaiResult,
      stripeResult,
      s3Result,
      sendgridResult,
      metaResult,
      googleResult,
      snapResult,
    ] = await Promise.allSettled([
      pingMongo().then((ok): IntegrationCheck => ({ name: "MongoDB", status: ok ? "reachable" : (process.env["MONGODB_URI"] ? "failed" : "missing") })),
      pingOpenAI().then((ok): IntegrationCheck => ({ name: "OpenAI", status: ok ? "reachable" : (process.env["OPENAI_API_KEY"] ? "failed" : "missing") })),
      pingStripe().then((ok): IntegrationCheck => ({ name: "Stripe", status: ok ? "reachable" : (process.env["STRIPE_SECRET_KEY"] ? "failed" : "missing") })),
      pingS3().then((ok): IntegrationCheck => ({ name: "AWS S3", status: ok ? "reachable" : (process.env["S3_BUCKET_NAME"] ? "failed" : "missing") })),
      checkSendGrid(),
      checkMetaConnection().then((r): IntegrationCheck => ({ name: "Meta / Facebook Ads", ...r })),
      checkGoogleAdsConnection().then((r): IntegrationCheck => ({ name: "Google Ads", ...r })),
      checkSnapchatConnection().then((r): IntegrationCheck => ({ name: "Snapchat Ads", ...r })),
    ]);

    const integrations: IntegrationCheck[] = [
      mongoResult.status === "fulfilled" ? mongoResult.value : { name: "MongoDB", status: "failed", message: "Check error" },
      openaiResult.status === "fulfilled" ? openaiResult.value : { name: "OpenAI", status: "failed", message: "Check error" },
      stripeResult.status === "fulfilled" ? stripeResult.value : { name: "Stripe", status: "failed", message: "Check error" },
      s3Result.status === "fulfilled" ? s3Result.value : { name: "AWS S3", status: "failed", message: "Check error" },
      sendgridResult.status === "fulfilled" ? sendgridResult.value : { name: "SendGrid", status: "failed", message: "Check error" },
      checkRecaptcha(),
      checkGoogleMaps(),
      metaResult.status === "fulfilled" ? metaResult.value : { name: "Meta / Facebook Ads", status: "failed", message: "Check error" },
      googleResult.status === "fulfilled" ? googleResult.value : { name: "Google Ads", status: "failed", message: "Check error" },
      snapResult.status === "fulfilled" ? snapResult.value : { name: "Snapchat Ads", status: "failed", message: "Check error" },
    ];

    const summary = {
      total: integrations.length,
      reachable: integrations.filter((i) => i.status === "reachable").length,
      configured: integrations.filter((i) => i.status === "configured").length,
      missing: integrations.filter((i) => i.status === "missing").length,
      failed: integrations.filter((i) => i.status === "failed").length,
    };

    const envSummary = getConfigSummary();

    res.json({
      timestamp: new Date().toISOString(),
      summary,
      integrations,
      environmentVariables: envSummary,
    });
  }
);

export default router;
