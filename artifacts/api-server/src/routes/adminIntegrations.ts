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
import { mask } from "../services/integrationHealth.js";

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

interface SecretInfo {
  key: string;
  present: boolean;
  masked: string;
}

function secret(key: string): SecretInfo {
  const val = process.env[key];
  return { key, present: !!val, masked: mask(val) };
}

// ── SendGrid — multi-key candidate testing ────────────────────────────────────

const SENDGRID_KEY_CANDIDATES = [
  "SENDGRID_API_KEY",
  "SENDGRID_KEY",
  "SENDGRID_API_TOKEN",
] as const;

interface CandidateTestResult {
  keyName: string;
  present: boolean;
  valid: boolean;
  reason: string;
}

interface SendGridStatus {
  apiKeyPresent: boolean;
  apiKeyValid: boolean;
  activeKeyName: string | null;
  senderVerified: boolean;
  verifiedSenders: string[];
  fromEmail: string;
  manualOverride: boolean;
  apiReachable: boolean;
  quotaStatus: "ok" | "exceeded" | "unknown";
  testEmailReady: boolean;
  candidateResults: CandidateTestResult[];
  error: string | null;
}

async function testSendGridKey(key: string): Promise<{ valid: boolean; reason: string; reachable: boolean }> {
  try {
    const r = await fetch("https://api.sendgrid.com/v3/user/account", {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return { valid: true, reason: "API key accepted", reachable: true };
    if (r.status === 401 || r.status === 403) return { valid: false, reason: `Rejected (HTTP ${r.status})`, reachable: true };
    return { valid: false, reason: `Unexpected status ${r.status}`, reachable: true };
  } catch (e) {
    return { valid: false, reason: e instanceof Error ? e.message : "Network error", reachable: false };
  }
}

async function checkSendGrid(): Promise<SendGridStatus> {
  const fromEmail =
    process.env["SENDGRID_FROM_EMAIL"] ||
    process.env["EMAIL_FROM"] ||
    "support@worlddigital.ai";
  const manualOverride = process.env["SENDGRID_SENDER_VERIFIED"] === "true";

  // Test all candidate keys to find the best one
  const candidateResults: CandidateTestResult[] = [];
  let bestKey: string | null = null;
  let bestKeyName: string | null = null;
  let apiReachable = false;

  for (const keyName of SENDGRID_KEY_CANDIDATES) {
    const key = process.env[keyName];
    if (!key) {
      candidateResults.push({ keyName, present: false, valid: false, reason: "Not set" });
      continue;
    }
    const result = await testSendGridKey(key);
    if (result.reachable) apiReachable = true;
    candidateResults.push({ keyName, present: true, valid: result.valid, reason: result.reason });
    if (result.valid && !bestKey) {
      bestKey = key;
      bestKeyName = keyName;
    }
  }

  const anyPresent = candidateResults.some((c) => c.present);

  if (!anyPresent) {
    return {
      apiKeyPresent: false,
      apiKeyValid: false,
      activeKeyName: null,
      senderVerified: false,
      verifiedSenders: [],
      fromEmail,
      manualOverride,
      apiReachable: false,
      quotaStatus: "unknown",
      testEmailReady: false,
      candidateResults,
      error: "No SendGrid API key configured (checked SENDGRID_API_KEY, SENDGRID_KEY, SENDGRID_API_TOKEN)",
    };
  }

  if (!bestKey) {
    const reasons = candidateResults
      .filter((c) => c.present && !c.valid)
      .map((c) => `${c.keyName}: ${c.reason}`)
      .join("; ");
    return {
      apiKeyPresent: true,
      apiKeyValid: false,
      activeKeyName: null,
      senderVerified: false,
      verifiedSenders: [],
      fromEmail,
      manualOverride,
      apiReachable,
      quotaStatus: "unknown",
      testEmailReady: false,
      candidateResults,
      error: `All SendGrid keys failed validation — ${reasons}`,
    };
  }

  // Manual override — key is valid but skip sender API check if override is set
  if (manualOverride) {
    return {
      apiKeyPresent: true,
      apiKeyValid: true,
      activeKeyName: bestKeyName,
      senderVerified: true,
      verifiedSenders: [fromEmail],
      fromEmail,
      manualOverride: true,
      apiReachable: true,
      quotaStatus: "unknown",
      testEmailReady: true,
      candidateResults,
      error: null,
    };
  }

  // Best key found — check sender verification
  let senderVerified = false;
  let verifiedSenders: string[] = [];
  let senderError: string | null = null;

  try {
    const sendersResp = await fetch("https://api.sendgrid.com/v3/verified_senders", {
      headers: { Authorization: `Bearer ${bestKey}` },
      signal: AbortSignal.timeout(8000),
    });
    if (sendersResp.ok) {
      const data = (await sendersResp.json()) as {
        results?: Array<{ from_email: string; verified: boolean }>;
      };
      verifiedSenders = (data.results ?? [])
        .filter((s) => s.verified)
        .map((s) => s.from_email);
      senderVerified = verifiedSenders.some(
        (e) => e.toLowerCase() === fromEmail.toLowerCase()
      );
      if (!senderVerified) {
        senderError = `Sender '${fromEmail}' not in verified list. Verify it in SendGrid Sender Authentication, then set SENDGRID_SENDER_VERIFIED=true.`;
      }
    } else {
      senderError =
        "Could not fetch verified senders — key may lack 'Sender Authentication' permission";
    }
  } catch (e) {
    senderError = `Could not check verified senders: ${e instanceof Error ? e.message : "network error"}`;
  }

  return {
    apiKeyPresent: true,
    apiKeyValid: true,
    activeKeyName: bestKeyName,
    senderVerified,
    verifiedSenders,
    fromEmail,
    manualOverride: false,
    apiReachable: true,
    quotaStatus: "unknown",
    testEmailReady: senderVerified,
    candidateResults,
    error: senderError,
  };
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
          sendGridActiveKey: sendgridLive.activeKeyName,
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
          SENDGRID_KEY: secret("SENDGRID_KEY"),
          SENDGRID_API_TOKEN: secret("SENDGRID_API_TOKEN"),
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
// Uses the best validated SendGrid key (not just the first env var found).

router.post("/v1/admin/integrations/send-test-email", async (req: Request, res: Response) => {
  requireAdmin(req, res, async () => {
    noCacheHeaders(res);

    const { toEmail } = req.body ?? {};
    if (!toEmail) {
      res.status(400).json({ success: false, message: "toEmail is required" });
      return;
    }

    // Find the best working SendGrid key across all candidates
    let activeKey: string | null = null;
    let activeKeyName: string | null = null;
    for (const keyName of SENDGRID_KEY_CANDIDATES) {
      const k = process.env[keyName];
      if (!k) continue;
      const test = await testSendGridKey(k);
      if (test.valid) {
        activeKey = k;
        activeKeyName = keyName;
        break;
      }
    }

    if (!activeKey) {
      res.status(400).json({
        success: false,
        message: "No valid SendGrid API key found. Checked SENDGRID_API_KEY, SENDGRID_KEY, SENDGRID_API_TOKEN.",
      });
      return;
    }

    const fromEmail =
      process.env["SENDGRID_FROM_EMAIL"] ||
      process.env["EMAIL_FROM"] ||
      "support@worlddigital.ai";

    try {
      const resp = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${activeKey}`,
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
                <p style="color:#888;font-size:11px">Key used: ${activeKeyName} · Sender: ${fromEmail}</p>
              </div>`,
            },
          ],
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (resp.ok || resp.status === 202) {
        logger.info({ toEmail, fromEmail, activeKeyName }, "Integration test email sent");
        try {
          await getCollection("webhookLogs").insertOne({
            source: "admin_integration_health",
            eventType: "test_email_sent",
            status: "processed",
            summary: { toEmail, fromEmail, activeKeyName },
            receivedAt: new Date(),
          } as Record<string, unknown>);
        } catch { /* non-fatal */ }
        res.json({ success: true, message: `Test email sent to ${toEmail} via ${activeKeyName}` });
      } else {
        const rawBody = await resp.text();
        let friendlyReason = `SendGrid returned HTTP ${resp.status}`;

        // Parse SendGrid error codes into friendly messages
        try {
          const parsed = JSON.parse(rawBody) as { errors?: Array<{ message: string }> };
          const firstMsg = parsed.errors?.[0]?.message ?? "";
          if (firstMsg.toLowerCase().includes("from") || firstMsg.toLowerCase().includes("sender")) {
            friendlyReason = `Sender not verified — ${firstMsg}`;
          } else if (firstMsg.toLowerCase().includes("authorized")) {
            friendlyReason = `API key lacks mail send permission — ${firstMsg}`;
          } else if (firstMsg) {
            friendlyReason = firstMsg;
          }
        } catch { /* keep raw */ }

        logger.error({ toEmail, fromEmail, status: resp.status, rawBody }, "Test email failed");
        res.status(400).json({ success: false, message: friendlyReason });
      }
    } catch (e) {
      res.status(500).json({ success: false, message: e instanceof Error ? e.message : "Network error" });
    }
  });
});

// ── GET /api/sendgrid/debug — full spec-compliant status (no secrets exposed) ─

router.get("/sendgrid/debug", async (_req: Request, res: Response) => {
  noCacheHeaders(res);
  const checkedAt = new Date().toISOString();
  const fromEmail =
    process.env["SENDGRID_FROM_EMAIL"] ||
    process.env["EMAIL_FROM"] ||
    "support@worlddigital.ai";
  const manualOverride = process.env["SENDGRID_SENDER_VERIFIED"] === "true";

  // Test all candidate keys
  const candidateResults: CandidateTestResult[] = [];
  let bestKey: string | null = null;
  let bestKeyName: string | null = null;
  let apiReachable = false;

  for (const keyName of SENDGRID_KEY_CANDIDATES) {
    const key = process.env[keyName];
    if (!key) {
      candidateResults.push({ keyName, present: false, valid: false, reason: "Not set" });
      continue;
    }
    const result = await testSendGridKey(key);
    if (result.reachable) apiReachable = true;
    candidateResults.push({ keyName, present: true, valid: result.valid, reason: result.reason });
    if (result.valid && !bestKey) {
      bestKey = key;
      bestKeyName = keyName;
    }
  }

  const anyPresent = candidateResults.some((c) => c.present);
  const issues: string[] = [];

  if (!anyPresent) {
    issues.push("No SendGrid API key configured (checked SENDGRID_API_KEY, SENDGRID_KEY, SENDGRID_API_TOKEN)");
    res.json({
      apiKeyPresent: false,
      activeKeyName: null,
      fromEmail,
      senderVerified: false,
      manualOverride,
      apiReachable: false,
      quotaStatus: "unknown",
      testEmailReady: false,
      lastTestResult: null,
      checkedAt,
      candidateResults,
      issues,
    });
    return;
  }

  if (!bestKey) {
    const reasons = candidateResults
      .filter((c) => c.present && !c.valid)
      .map((c) => `${c.keyName}: ${c.reason}`)
      .join("; ");
    issues.push(`All present keys are invalid — ${reasons}`);
    res.json({
      apiKeyPresent: true,
      activeKeyName: null,
      fromEmail,
      senderVerified: false,
      manualOverride,
      apiReachable,
      quotaStatus: "unknown",
      testEmailReady: false,
      lastTestResult: null,
      checkedAt,
      candidateResults,
      issues,
    });
    return;
  }

  // Manual override: trust sender without API check
  if (manualOverride) {
    res.json({
      apiKeyPresent: true,
      activeKeyName: bestKeyName,
      fromEmail,
      senderVerified: true,
      manualOverride: true,
      apiReachable: true,
      quotaStatus: "unknown",
      testEmailReady: true,
      lastTestResult: null,
      checkedAt,
      candidateResults,
      issues: [],
    });
    return;
  }

  // Check sender verification
  let senderVerified = false;

  try {
    const sendersResp = await fetch("https://api.sendgrid.com/v3/verified_senders", {
      headers: { Authorization: `Bearer ${bestKey}` },
      signal: AbortSignal.timeout(8000),
    });
    if (sendersResp.ok) {
      const data = (await sendersResp.json()) as {
        results?: Array<{ from_email: string; verified: boolean }>;
      };
      const verified = (data.results ?? []).filter((s) => s.verified).map((s) => s.from_email);
      senderVerified = verified.some((e) => e.toLowerCase() === fromEmail.toLowerCase());
      if (!senderVerified) {
        issues.push(
          `Sender '${fromEmail}' not in verified senders list. Go to SendGrid Sender Authentication to verify it, then set SENDGRID_SENDER_VERIFIED=true.`
        );
      }
    } else {
      issues.push("Could not retrieve verified senders — key may lack 'Sender Authentication' scope");
    }
  } catch {
    issues.push("Could not check verified senders — network error");
  }

  res.json({
    apiKeyPresent: true,
    activeKeyName: bestKeyName,
    fromEmail,
    senderVerified,
    manualOverride: false,
    apiReachable: true,
    quotaStatus: "unknown",
    testEmailReady: senderVerified,
    lastTestResult: null,
    checkedAt,
    candidateResults,
    issues,
  });
});

// ── GET /v1/admin/integrations/ai-media ──────────────────────────────────────

router.get("/v1/admin/integrations/ai-media", (req: Request, res: Response) => {
  requireAdmin(req, res, () => {
    noCacheHeaders(res);
    import("../services/aiMediaService.js").then(({ checkAICapabilities }) => {
      checkAICapabilities().then((caps) => {
        res.json(caps);
      }).catch((err: unknown) => {
        logger.error({ err }, "AI media health check failed");
        res.status(500).json({ error: "AI media health check failed" });
      });
    }).catch((err: unknown) => {
      logger.error({ err }, "Failed to load aiMediaService");
      res.status(500).json({ error: "Failed to load AI media service" });
    });
  });
});

// ── GET /v1/admin/secret-resolver/scan ────────────────────────────────────────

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

router.post("/v1/admin/secret-resolver/invalidate", (req: Request, res: Response) => {
  requireAdmin(req, res, () => {
    clearResolverCache();
    logger.info("Secret resolver cache cleared by admin");
    res.json({ cleared: true, message: "Resolver cache cleared — next scan will re-read all env vars." });
  });
});

export default router;
