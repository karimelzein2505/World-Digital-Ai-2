/**
 * Admin Integrations — comprehensive live health checks.
 * All env vars read at request time. No caching. Secrets always masked.
 */

import { Router, type Request, type Response } from "express";
import jwt from "jsonwebtoken";
import { testMetaConnection } from "../services/social/meta.js";
import { logger } from "../lib/logger.js";
import { getCollection } from "../lib/mongo.js";
import { scanAllSecrets, clearResolverCache } from "../lib/secretResolver.js";

const router = Router();

// ── Auth ──────────────────────────────────────────────────────────────────────

function getAdminSecret(): string {
  return process.env["ACCESS_TOKEN_SECRET"] || "fallback-dev-secret";
}

function requireAdmin(req: Request, res: Response, next: () => void): void {
  const auth = req.headers["authorization"];
  if (!auth?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Admin authentication required" });
    return;
  }
  try {
    const payload = jwt.verify(auth.slice(7), getAdminSecret()) as { isAdmin?: boolean };
    if (!payload.isAdmin) throw new Error("not admin");
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired admin token" });
  }
}

function noCacheHeaders(res: Response): void {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function mask(v?: string): string {
  if (!v) return "NOT SET";
  if (v.length <= 8) return "****";
  return `${v.slice(0, 4)}****${v.slice(-4)}`;
}

interface SecretInfo {
  key: string;
  present: boolean;
  masked: string;
}

function secret(key: string): SecretInfo {
  const val = process.env[key];
  return { key, present: !!val, masked: mask(val) };
}

// ── SendGrid sender check ─────────────────────────────────────────────────────

interface SendGridStatus {
  apiKeyPresent: boolean;
  apiKeyValid: boolean;
  senderVerified: boolean;
  verifiedSenders: string[];
  fromEmail: string;
  manualOverride: boolean;
  error: string | null;
}

async function checkSendGrid(): Promise<SendGridStatus> {
  const key = process.env["SENDGRID_API_KEY"];
  const fromEmail =
    process.env["SENDGRID_FROM_EMAIL"] ||
    process.env["EMAIL_FROM"] ||
    "support@worlddigital.ai";

  // Manual override: owner set SENDGRID_SENDER_VERIFIED=true
  if (process.env["SENDGRID_SENDER_VERIFIED"] === "true") {
    return {
      apiKeyPresent: !!key,
      apiKeyValid: true,
      senderVerified: true,
      verifiedSenders: [fromEmail],
      fromEmail,
      manualOverride: true,
      error: null,
    };
  }

  if (!key) {
    return {
      apiKeyPresent: false,
      apiKeyValid: false,
      senderVerified: false,
      verifiedSenders: [],
      fromEmail,
      manualOverride: false,
      error: "SENDGRID_API_KEY not set",
    };
  }

  try {
    const accountResp = await fetch("https://api.sendgrid.com/v3/user/account", {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000),
    });

    if (!accountResp.ok) {
      return {
        apiKeyPresent: true,
        apiKeyValid: false,
        senderVerified: false,
        verifiedSenders: [],
        fromEmail,
        manualOverride: false,
        error: `API key rejected: HTTP ${accountResp.status}`,
      };
    }

    // Attempt to fetch verified senders
    try {
      const sendersResp = await fetch("https://api.sendgrid.com/v3/verified_senders", {
        headers: { Authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(8000),
      });
      if (sendersResp.ok) {
        const data = (await sendersResp.json()) as {
          results?: Array<{ from_email: string; verified: boolean }>;
        };
        const verified = (data.results ?? [])
          .filter((s) => s.verified)
          .map((s) => s.from_email);
        const senderVerified = verified.some(
          (e) => e.toLowerCase() === fromEmail.toLowerCase()
        );
        return {
          apiKeyPresent: true,
          apiKeyValid: true,
          senderVerified,
          verifiedSenders: verified,
          fromEmail,
          manualOverride: false,
          error: null,
        };
      }
    } catch { /* fall through */ }

    return {
      apiKeyPresent: true,
      apiKeyValid: true,
      senderVerified: false,
      verifiedSenders: [],
      fromEmail,
      manualOverride: false,
      error:
        "Could not retrieve verified senders — key may lack 'Mail Send' or 'Sender Authentication' permissions",
    };
  } catch (e) {
    return {
      apiKeyPresent: true,
      apiKeyValid: false,
      senderVerified: false,
      verifiedSenders: [],
      fromEmail,
      manualOverride: false,
      error: e instanceof Error ? e.message : "Network error",
    };
  }
}

// ── GET /v1/admin/integrations/health ────────────────────────────────────────

router.get("/v1/admin/integrations/health", async (req: Request, res: Response) => {
  requireAdmin(req, res, async () => {
    noCacheHeaders(res);
    const checkedAt = new Date().toISOString();

    const [metaLive, sendgridLive] = await Promise.all([
      testMetaConnection().catch((e) => ({
        configured: false,
        tokenValid: false,
        tokenMasked: null as string | null,
        pagesFound: false,
        pageName: null as string | null,
        instagramBusinessFound: false,
        canPostFacebook: false,
        canPostInstagram: false,
        issues: [e instanceof Error ? e.message : "Meta check failed"],
      })),
      checkSendGrid(),
    ]);

    // Log the test event
    try {
      await getCollection("webhookLogs").insertOne({
        source: "admin_integration_health",
        eventType: "integrations_check",
        status: "processed",
        summary: {
          metaTokenValid: metaLive.tokenValid,
          instagramFound: metaLive.instagramBusinessFound,
          facebookPageFound: metaLive.pagesFound,
          sendGridKeyValid: sendgridLive.apiKeyValid,
          sendGridSenderVerified: sendgridLive.senderVerified,
        },
        receivedAt: new Date(),
      } as Record<string, unknown>);
    } catch { /* non-fatal */ }

    logger.info({ checkedAt }, "Admin integrations health check");

    res.json({
      checkedAt,
      envNote:
        "Replit Secrets are loaded at server startup. If you added a new secret, restart the server workflow for it to appear.",
      meta: {
        live: metaLive,
        secrets: {
          META_ACCESS_TOKEN: secret("META_ACCESS_TOKEN"),
          FB_PAGE_ID: secret("FB_PAGE_ID"),
          INSTAGRAM_BUSINESS_ACCOUNT_ID: secret("INSTAGRAM_BUSINESS_ACCOUNT_ID"),
          FB_AD_ACCOUNT_ID: secret("FB_AD_ACCOUNT_ID"),
        },
      },
      sendgrid: {
        live: sendgridLive,
        secrets: {
          SENDGRID_API_KEY: secret("SENDGRID_API_KEY"),
          SENDGRID_FROM_EMAIL: secret("SENDGRID_FROM_EMAIL"),
          SENDGRID_SENDER_VERIFIED: secret("SENDGRID_SENDER_VERIFIED"),
        },
      },
      stripe: {
        mode: process.env["STRIPE_SECRET_KEY"]?.startsWith("sk_live") ? "live" : "test",
        secrets: {
          STRIPE_SECRET_KEY: secret("STRIPE_SECRET_KEY"),
          STRIPE_WEBHOOK_SECRET: secret("STRIPE_WEBHOOK_SECRET"),
        },
      },
      snapchat: {
        secrets: {
          SNAP_CLIENT_ID: secret("SNAP_CLIENT_ID"),
          SNAP_CLIENT_SECRET: secret("SNAP_CLIENT_SECRET"),
          SNAP_ACCESS_TOKEN: secret("SNAP_ACCESS_TOKEN"),
          SNAP_REFRESH_TOKEN: secret("SNAP_REFRESH_TOKEN"),
          SNAP_AD_ACCOUNT_ID: secret("SNAP_AD_ACCOUNT_ID"),
        },
      },
      google: {
        secrets: {
          GOOGLE_CLIENT_ID: secret("GOOGLE_CLIENT_ID"),
          GOOGLE_DEVELOPER_TOKEN: secret("GOOGLE_DEVELOPER_TOKEN"),
          MCC_CUSTOMER_ID: secret("MCC_CUSTOMER_ID"),
          MCC_REFRESH_TOKEN: secret("MCC_REFRESH_TOKEN"),
        },
      },
      linkedin: {
        secrets: {
          LINKEDIN_ACCESS_TOKEN: secret("LINKEDIN_ACCESS_TOKEN"),
          LINKEDIN_ORGANIZATION_ID: secret("LINKEDIN_ORGANIZATION_ID"),
        },
      },
      youtube: {
        secrets: {
          YOUTUBE_REFRESH_TOKEN: secret("YOUTUBE_REFRESH_TOKEN"),
        },
      },
      x: {
        secrets: {
          X_API_KEY: secret("X_API_KEY"),
          X_ACCESS_TOKEN: secret("X_ACCESS_TOKEN"),
        },
      },
      tiktok: {
        secrets: {
          TIKTOK_SITE_VERIFICATION: secret("TIKTOK_SITE_VERIFICATION"),
        },
      },
      ai: {
        secrets: {
          CHAT_BOT: secret("CHAT_BOT"),
        },
      },
      aws: {
        secrets: {
          AWS_ACCESS_KEY_ID: secret("AWS_ACCESS_KEY_ID"),
          S3_BUCKET_NAME: secret("S3_BUCKET_NAME"),
        },
      },
    });
  });
});

// ── GET /v1/admin/integrations/events ────────────────────────────────────────

router.get("/v1/admin/integrations/events", async (req: Request, res: Response) => {
  requireAdmin(req, res, async () => {
    noCacheHeaders(res);
    try {
      const events = await getCollection("webhookLogs")
        .find({ source: "admin_integration_health" })
        .sort({ receivedAt: -1 })
        .limit(20)
        .toArray();
      res.json(events);
    } catch (err) {
      logger.error({ err }, "Error fetching integration events");
      res.status(500).json({ message: "Failed to load events" });
    }
  });
});

// ── POST /v1/admin/integrations/send-test-email ───────────────────────────────

router.post("/v1/admin/integrations/send-test-email", async (req: Request, res: Response) => {
  requireAdmin(req, res, async () => {
    noCacheHeaders(res);

    const key = process.env["SENDGRID_API_KEY"];
    const fromEmail =
      process.env["SENDGRID_FROM_EMAIL"] ||
      process.env["EMAIL_FROM"] ||
      "support@worlddigital.ai";
    const { toEmail } = req.body ?? {};

    if (!key) {
      res.status(400).json({ success: false, message: "SENDGRID_API_KEY not configured" });
      return;
    }
    if (!toEmail) {
      res.status(400).json({ success: false, message: "toEmail is required" });
      return;
    }

    try {
      const resp = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: toEmail }] }],
          from: { email: fromEmail, name: "WorldDigital.ai" },
          subject: "WorldDigital.ai — Integration Test Email",
          content: [
            {
              type: "text/html",
              value: `<div style="font-family:sans-serif;max-width:500px;margin:0 auto">
                <h2 style="color:#C13A2A">WorldDigital.ai — Integration Test</h2>
                <p>This test email was sent at <strong>${new Date().toISOString()}</strong> from the admin integrations panel.</p>
                <p>If you received this, SendGrid is working correctly.</p>
                <hr style="border:none;border-top:1px solid #eee;margin:20px 0">
                <p style="color:#999;font-size:12px">From: ${fromEmail}</p>
              </div>`,
            },
          ],
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (resp.ok || resp.status === 202) {
        logger.info({ toEmail, fromEmail }, "Integration test email sent successfully");
        try {
          await getCollection("webhookLogs").insertOne({
            source: "admin_integration_health",
            eventType: "test_email_sent",
            status: "processed",
            summary: { toEmail, fromEmail },
            receivedAt: new Date(),
          } as Record<string, unknown>);
        } catch { /* non-fatal */ }
        res.json({ success: true, message: `Test email sent to ${toEmail}` });
      } else {
        const body = await resp.text();
        res.status(400).json({
          success: false,
          message: `SendGrid returned HTTP ${resp.status}: ${body.slice(0, 300)}`,
        });
      }
    } catch (e) {
      res.status(500).json({ success: false, message: e instanceof Error ? e.message : "Network error" });
    }
  });
});

// ── GET /api/sendgrid/debug — public SendGrid status (no secrets exposed) ─────

router.get("/sendgrid/debug", async (_req: Request, res: Response) => {
  noCacheHeaders(res);
  const checkedAt = new Date().toISOString();
  const key = process.env["SENDGRID_API_KEY"];
  const senderEmail =
    process.env["SENDGRID_FROM_EMAIL"] ||
    process.env["EMAIL_FROM"] ||
    "support@worlddigital.ai";
  const issues: string[] = [];

  if (!key) {
    issues.push("SENDGRID_API_KEY is not set");
    res.json({ apiKeyPresent: false, senderEmail, senderVerified: false, canSendEmail: false, checkedAt, issues });
    return;
  }

  // Manual override
  if (process.env["SENDGRID_SENDER_VERIFIED"] === "true") {
    res.json({ apiKeyPresent: true, senderEmail, senderVerified: true, canSendEmail: true, checkedAt, issues });
    return;
  }

  let apiKeyValid = false;
  let senderVerified = false;

  try {
    const accountResp = await fetch("https://api.sendgrid.com/v3/user/account", {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000),
    });
    apiKeyValid = accountResp.ok;
    if (!accountResp.ok) issues.push(`API key invalid: HTTP ${accountResp.status}`);
  } catch (e) {
    issues.push(`SendGrid unreachable: ${e instanceof Error ? e.message : "network error"}`);
  }

  if (apiKeyValid) {
    try {
      const sendersResp = await fetch("https://api.sendgrid.com/v3/verified_senders", {
        headers: { Authorization: `Bearer ${key}` },
        signal: AbortSignal.timeout(8000),
      });
      if (sendersResp.ok) {
        const data = (await sendersResp.json()) as { results?: Array<{ from_email: string; verified: boolean }> };
        const verified = (data.results ?? []).filter((s) => s.verified).map((s) => s.from_email);
        senderVerified = verified.some((e) => e.toLowerCase() === senderEmail.toLowerCase());
        if (!senderVerified) {
          issues.push(`Sender ${senderEmail} is not in the verified senders list. Verify it in SendGrid, then set SENDGRID_SENDER_VERIFIED=true.`);
        }
      } else {
        issues.push("Could not fetch verified senders — key may lack sender authentication permissions");
      }
    } catch {
      issues.push("Could not check verified senders — network error");
    }
  }

  res.json({
    apiKeyPresent: true,
    senderEmail,
    senderVerified,
    canSendEmail: apiKeyValid && senderVerified,
    checkedAt,
    issues,
  });
});

// ── GET /v1/admin/secret-resolver/scan ────────────────────────────────────────
// Returns the full multi-alias scan across all integrations.
// Results are cached for 10 minutes — POST to /invalidate to bust.

router.get("/v1/admin/secret-resolver/scan", (req: Request, res: Response) => {
  requireAdmin(req, res, () => {
    noCacheHeaders(res);
    const data = scanAllSecrets();
    const summary = {
      total: data.length,
      fullyResolved: data.filter((i) => i.fullyResolved).length,
      hasConflicts: data.filter((i) => i.conflicts.length > 0).length,
      hasMissing: data.filter((i) => i.missingRequired.length > 0).length,
    };
    logger.info({ summary }, "Secret resolver scan requested");
    res.json({ scannedAt: new Date().toISOString(), summary, integrations: data });
  });
});

// ── POST /v1/admin/secret-resolver/invalidate ─────────────────────────────────
// Clears the 10-minute resolver cache so the next scan reflects new secrets.

router.post("/v1/admin/secret-resolver/invalidate", (req: Request, res: Response) => {
  requireAdmin(req, res, () => {
    clearResolverCache();
    logger.info("Secret resolver cache cleared by admin");
    res.json({ cleared: true, message: "Resolver cache cleared — next scan will re-read all env vars." });
  });
});

export default router;
