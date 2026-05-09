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
  scopes?: string[];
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
  mailSendEndpointReady: boolean;
  mailSendError: string | null;
  testEmailReady: boolean;
  candidateResults: CandidateTestResult[];
  error: string | null;
}

// In-memory record of the most recent test-email attempt (resets on server restart)
let lastTestRecord: {
  status: "ok" | "failed";
  httpStatus: number;
  code: string;
  message: string;
  actionable: string;
  toEmail: string;
  fromEmail: string;
  activeKeyName: string;
  endpoint: string;
  testedAt: string;
} | null = null;

// ── Error classification ───────────────────────────────────────────────────────

interface SendGridClassified {
  message: string;
  code: string;
  actionable: string;
}

function classifySendGridError(status: number, rawBody: string): SendGridClassified {
  let errors: Array<{ message?: string; field?: string }> = [];
  try {
    const parsed = JSON.parse(rawBody) as { errors?: Array<{ message?: string; field?: string }> };
    errors = parsed.errors ?? [];
  } catch { /* keep empty */ }

  const firstMsg = errors[0]?.message ?? "";
  const msgLow = firstMsg.toLowerCase();

  // ⚠ Check error message body FIRST — SendGrid returns HTTP 401 for credit cap errors,
  // so body content must take priority over status code to avoid misclassifying them.
  if (msgLow.includes("maximum credits") || msgLow.includes("credits exceeded")) {
    return {
      message: "This API key has a per-key credit cap set and it has been reached.",
      code: "KEY_CREDIT_CAP",
      actionable: "Go to SendGrid → Settings → API Keys, edit this key, and set the 'Maximum Credits' limit to Unlimited (or delete and recreate without a limit).",
    };
  }
  if (msgLow.includes("from") || msgLow.includes("sender") || msgLow.includes("verified identity")) {
    return {
      message: `Sender not verified — ${firstMsg}`,
      code: "SENDER_NOT_VERIFIED",
      actionable: "Verify your sender email in SendGrid → Settings → Sender Authentication, then set SENDGRID_SENDER_VERIFIED=true.",
    };
  }
  if (msgLow.includes("authorized") || msgLow.includes("permission") || msgLow.includes("scope")) {
    return {
      message: "API key lacks Mail Send permission.",
      code: "INSUFFICIENT_SCOPE",
      actionable: "Edit the API key in SendGrid and ensure the 'Mail Send' scope is enabled.",
    };
  }
  // Fall through to status-code checks only when no message body was matched above
  if (status === 401) {
    return { message: "API key is invalid or has been revoked.", code: "INVALID_KEY", actionable: "Create a new API key in SendGrid → Settings → API Keys." };
  }
  if (status === 403) {
    return { message: "API key is forbidden (HTTP 403).", code: "FORBIDDEN", actionable: "Ensure the key has 'Mail Send' permission in SendGrid → Settings → API Keys." };
  }
  if (status === 429) {
    return { message: "SendGrid rate limit reached.", code: "RATE_LIMITED", actionable: "Wait a moment and try again." };
  }
  if (msgLow.includes("sandbox")) {
    return {
      message: "SendGrid sandbox mode is active — emails are simulated, not delivered.",
      code: "SANDBOX_MODE",
      actionable: "Disable sandbox mode in SendGrid → Settings → Mail Settings.",
    };
  }
  if (status === 400 && firstMsg) {
    return {
      message: `Bad request: ${firstMsg}`,
      code: "BAD_REQUEST",
      actionable: "Check the from email address and request body format.",
    };
  }
  if (firstMsg) {
    return { message: firstMsg, code: "SENDGRID_ERROR", actionable: "Check SendGrid dashboard for account status." };
  }
  return {
    message: `SendGrid rejected the request (HTTP ${status}).`,
    code: `HTTP_${status}`,
    actionable: "Check the SendGrid dashboard and API key permissions.",
  };
}

// ── Key validation via /v3/scopes (works with restricted keys) ─────────────────

async function testSendGridKey(key: string): Promise<{ valid: boolean; reason: string; reachable: boolean; scopes: string[] }> {
  try {
    const r = await fetch("https://api.sendgrid.com/v3/scopes", {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) {
      const data = (await r.json()) as { scopes?: string[] };
      const scopes = data.scopes ?? [];
      const hasMailSend = scopes.some((s) => s === "mail.send" || s.startsWith("mail."));
      return {
        valid: true,
        reason: hasMailSend ? "API key valid — has mail.send scope" : "API key valid — mail.send scope not detected",
        reachable: true,
        scopes,
      };
    }
    if (r.status === 401) return { valid: false, reason: "Invalid API key (HTTP 401)", reachable: true, scopes: [] };
    if (r.status === 403) return { valid: false, reason: "Forbidden (HTTP 403) — key may be revoked or lack API access", reachable: true, scopes: [] };
    return { valid: false, reason: `Unexpected status ${r.status}`, reachable: true, scopes: [] };
  } catch (e) {
    return { valid: false, reason: e instanceof Error ? e.message : "Network error", reachable: false, scopes: [] };
  }
}

// ── Sandbox send-test (validates config without consuming credits) ─────────────

async function sandboxSendTest(key: string, fromEmail: string): Promise<{ ok: boolean; code: string; message: string; actionable: string; httpStatus: number }> {
  try {
    const resp = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: "sandbox-probe@worlddigital.ai" }] }],
        from: { email: fromEmail, name: "WorldDigital.ai" },
        subject: "Sandbox Validation Probe",
        content: [{ type: "text/plain", value: "This is a sandbox validation — no email is delivered." }],
        mail_settings: { sandbox_mode: { enable: true } },
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (resp.ok || resp.status === 200) {
      return { ok: true, code: "OK", message: "Sandbox validation passed — mail/send endpoint is reachable and key/sender are accepted.", actionable: "", httpStatus: resp.status };
    }
    const rawBody = await resp.text();
    const classified = classifySendGridError(resp.status, rawBody);
    return { ok: false, code: classified.code, message: classified.message, actionable: classified.actionable, httpStatus: resp.status };
  } catch (e) {
    return { ok: false, code: "NETWORK_ERROR", message: e instanceof Error ? e.message : "Network error reaching SendGrid", actionable: "Check network connectivity.", httpStatus: 0 };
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
      mailSendEndpointReady: false,
      mailSendError: null,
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
      mailSendEndpointReady: false,
      mailSendError: null,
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
      mailSendEndpointReady: true,
      mailSendError: null,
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
      senderError = "Could not fetch verified senders — key may lack 'Sender Authentication' permission";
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
    mailSendEndpointReady: senderVerified,
    mailSendError: senderError,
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
          PRICE_META_MONTHLY: secret("PRICE_META_MONTHLY"),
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
          GOOGLE_CLIENT_ID:        secret("GOOGLE_CLIENT_ID"),
          GOOGLE_CLIENT_SECRET:    secret("GOOGLE_CLIENT_SECRET"),
          GOOGLE_DEVELOPER_TOKEN:  secret("GOOGLE_DEVELOPER_TOKEN"),
          MCC_CUSTOMER_ID:         secret("MCC_CUSTOMER_ID"),
          CLIENT_CUSTOMER_ID:      secret("CLIENT_CUSTOMER_ID"),
          MCC_REFRESH_TOKEN:       secret("MCC_REFRESH_TOKEN"),
          GOOGLE_REDIRECT_URI:     secret("GOOGLE_REDIRECT_URI"),
        },
      },
      googleOAuth: (() => {
        const clientId     = process.env["GOOGLE_CLIENT_ID"];
        const clientSecret = process.env["GOOGLE_CLIENT_SECRET"];
        const redirectUri  = process.env["GOOGLE_REDIRECT_URI"];
        const oauthReady   = !!clientId && !!clientSecret;
        const issues: string[] = [];
        if (!clientId)     issues.push("GOOGLE_CLIENT_ID not set — add from Google Cloud Console → Credentials");
        if (!clientSecret) issues.push("GOOGLE_CLIENT_SECRET not set — add from Google Cloud Console → Credentials");
        if (!redirectUri) {
          issues.push(
            "GOOGLE_REDIRECT_URI not set — set to https://worlddigital.ai/api/v1/auth/google/callback " +
            "and register that exact URL in Google Cloud Console → Credentials → Authorized redirect URIs"
          );
        }
        return {
          clientIdPresent:      !!clientId,
          clientSecretPresent:  !!clientSecret,
          redirectUriConfigured: !!redirectUri,
          redirectUri:          redirectUri ?? null,
          callbackPath:         "/api/v1/auth/google/callback",
          canonicalCallbackUrl: "https://worlddigital.ai/api/v1/auth/google/callback",
          oauthReady,
          issues,
          secrets: {
            GOOGLE_CLIENT_ID:     secret("GOOGLE_CLIENT_ID"),
            GOOGLE_CLIENT_SECRET: secret("GOOGLE_CLIENT_SECRET"),
            GOOGLE_REDIRECT_URI:  secret("GOOGLE_REDIRECT_URI"),
          },
        };
      })(),
      googleSearch: (() => {
        const siteVerification = process.env["GOOGLE_SITE_VERIFICATION"] ?? process.env["NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"];
        const searchConsoleKey = process.env["GOOGLE_SEARCH_CONSOLE_KEY"];
        const issues: string[] = [];
        if (!siteVerification) issues.push("GOOGLE_SITE_VERIFICATION not set — add from Google Search Console → Settings → Ownership verification → HTML tag");
        if (!searchConsoleKey)  issues.push("GOOGLE_SEARCH_CONSOLE_KEY not set — optional, enables Search Console API for keyword data");
        return {
          siteVerificationPresent: !!siteVerification,
          siteVerificationMasked:  siteVerification ? `${siteVerification.slice(0, 8)}…` : null,
          searchConsoleConfigured: !!searchConsoleKey,
          issues,
          secrets: {
            GOOGLE_SITE_VERIFICATION:            secret("GOOGLE_SITE_VERIFICATION"),
            NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: secret("NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"),
            GOOGLE_SEARCH_CONSOLE_KEY:           secret("GOOGLE_SEARCH_CONSOLE_KEY"),
          },
        };
      })(),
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
// Uses the best validated SendGrid key. Logs key name, HTTP status, error code,
// and error message — never the key value itself.

router.post("/v1/admin/integrations/send-test-email", async (req: Request, res: Response) => {
  requireAdmin(req, res, async () => {
    noCacheHeaders(res);

    const { toEmail } = (req.body ?? {}) as { toEmail?: string };
    if (!toEmail) {
      res.status(400).json({ success: false, message: "toEmail is required" });
      return;
    }

    const ENDPOINT = "https://api.sendgrid.com/v3/mail/send";

    // Find best valid key
    let activeKey: string | null = null;
    let activeKeyName: string | null = null;
    for (const keyName of SENDGRID_KEY_CANDIDATES) {
      const k = process.env[keyName];
      if (!k) continue;
      const test = await testSendGridKey(k);
      if (test.valid) { activeKey = k; activeKeyName = keyName; break; }
    }

    const fromEmail =
      process.env["SENDGRID_FROM_EMAIL"] ||
      process.env["EMAIL_FROM"] ||
      "support@worlddigital.ai";

    if (!activeKey || !activeKeyName) {
      const record = {
        status: "failed" as const,
        httpStatus: 0,
        code: "NO_VALID_KEY",
        message: "No valid SendGrid API key found. Checked SENDGRID_API_KEY, SENDGRID_KEY, SENDGRID_API_TOKEN.",
        actionable: "Add a valid SendGrid API key as a Replit Secret (SENDGRID_API_KEY).",
        toEmail,
        fromEmail,
        activeKeyName: "none",
        endpoint: ENDPOINT,
        testedAt: new Date().toISOString(),
      };
      lastTestRecord = record;
      logger.warn({ toEmail, fromEmail, endpoint: ENDPOINT, code: record.code }, "Test email failed — no valid key");
      res.status(400).json({ success: false, message: record.message, code: record.code, actionable: record.actionable });
      return;
    }

    try {
      const resp = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Authorization: `Bearer ${activeKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: toEmail }] }],
          from: { email: fromEmail, name: "WorldDigital.ai" },
          subject: "WorldDigital.ai — Integration Test Email",
          content: [{
            type: "text/html",
            value: `<div style="font-family:sans-serif;max-width:500px;margin:0 auto">
              <h2 style="color:#C13A2A">WorldDigital.ai — Integration Test</h2>
              <p>This test email was sent at <strong>${new Date().toISOString()}</strong> from the admin integrations panel.</p>
              <p>If you received this, SendGrid is working correctly.</p>
              <p style="color:#888;font-size:11px">Sent via: ${activeKeyName} · From: ${fromEmail}</p>
            </div>`,
          }],
        }),
        signal: AbortSignal.timeout(12000),
      });

      const httpStatus = resp.status;

      if (resp.ok || httpStatus === 202) {
        lastTestRecord = {
          status: "ok",
          httpStatus,
          code: "OK",
          message: `Test email sent to ${toEmail}`,
          actionable: "",
          toEmail,
          fromEmail,
          activeKeyName,
          endpoint: ENDPOINT,
          testedAt: new Date().toISOString(),
        };
        logger.info(
          { toEmail, fromEmail, activeKeyName, httpStatus, endpoint: ENDPOINT },
          "Integration test email sent successfully"
        );
        try {
          await getCollection("webhookLogs").insertOne({
            source: "admin_integration_health",
            eventType: "test_email_sent",
            status: "processed",
            summary: { toEmail, fromEmail, activeKeyName, httpStatus },
            receivedAt: new Date(),
          } as Record<string, unknown>);
        } catch { /* non-fatal */ }
        res.json({
          success: true,
          message: `Test email sent to ${toEmail} via ${activeKeyName}`,
          activeKeyName,
          fromEmail,
          endpoint: ENDPOINT,
          httpStatus,
        });
      } else {
        const rawBody = await resp.text();
        const classified = classifySendGridError(httpStatus, rawBody);
        lastTestRecord = {
          status: "failed",
          httpStatus,
          code: classified.code,
          message: classified.message,
          actionable: classified.actionable,
          toEmail,
          fromEmail,
          activeKeyName,
          endpoint: ENDPOINT,
          testedAt: new Date().toISOString(),
        };
        logger.error(
          {
            toEmail,
            fromEmail,
            activeKeyName,
            endpoint: ENDPOINT,
            httpStatus,
            errorCode: classified.code,
            errorMessage: classified.message,
          },
          "Integration test email failed — SendGrid rejected request"
        );
        res.status(400).json({
          success: false,
          message: classified.message,
          code: classified.code,
          actionable: classified.actionable,
          activeKeyName,
          fromEmail,
          endpoint: ENDPOINT,
          httpStatus,
        });
      }
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : "Network error";
      lastTestRecord = {
        status: "failed",
        httpStatus: 0,
        code: "NETWORK_ERROR",
        message: errMsg,
        actionable: "Check network connectivity to api.sendgrid.com.",
        toEmail,
        fromEmail,
        activeKeyName,
        endpoint: ENDPOINT,
        testedAt: new Date().toISOString(),
      };
      logger.error({ toEmail, fromEmail, activeKeyName, endpoint: ENDPOINT, err: e }, "Test email network error");
      res.status(500).json({ success: false, message: errMsg, code: "NETWORK_ERROR" });
    }
  });
});

// ── POST /v1/admin/integrations/send-career-test-email ───────────────────────
// Sends a sample career application email to support@worlddigital.ai to verify
// the career notification pipeline is working end-to-end.

router.post("/v1/admin/integrations/send-career-test-email", async (req: Request, res: Response) => {
  requireAdmin(req, res, async () => {
    noCacheHeaders(res);

    const { sendCareerNotificationEmail } = await import("../lib/email.js");

    const result = await sendCareerNotificationEmail({
      firstName: "Test",
      lastName: "Applicant",
      email: "test-applicant@worlddigital.ai",
      phone: "+1 (555) 000-0000",
      position: "AI Marketing Specialist",
      experience: "3–5 years",
      message: "This is a test email sent from the WorldDigital.ai admin panel to verify the career application notification pipeline is working correctly.",
      linkedInUrl: "https://linkedin.com/in/test-applicant",
      portfolioUrl: "https://portfolio.example.com",
      submittedAt: new Date(),
    });

    if (result.sent) {
      logger.info({ endpoint: "send-career-test-email" }, "Career test email sent to support@worlddigital.ai");
      res.json({ success: true, message: "Career test email sent to support@worlddigital.ai" });
    } else {
      logger.warn({ endpoint: "send-career-test-email", reason: result.error }, "Career test email failed");
      res.status(400).json({ success: false, message: result.error || "Failed to send test email" });
    }
  });
});

// ── GET /api/sendgrid/debug — comprehensive live status (spec-compliant) ─────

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
    candidateResults.push({ keyName, present: true, valid: result.valid, reason: result.reason, scopes: result.scopes });
    if (result.valid && !bestKey) { bestKey = key; bestKeyName = keyName; }
  }

  const anyPresent = candidateResults.some((c) => c.present);
  const issues: string[] = [];

  if (!anyPresent) {
    issues.push("No SendGrid API key configured (checked SENDGRID_API_KEY, SENDGRID_KEY, SENDGRID_API_TOKEN)");
    res.json({
      apiKeyPresent: false, apiKeyValid: false, activeKeyName: null, fromEmail, senderVerified: false,
      manualOverride, apiReachable: false, mailSendEndpointReady: false, mailSendError: null,
      testEmailReady: false, lastTestStatus: null, lastTestError: null,
      checkedAt, candidateResults, issues,
    });
    return;
  }

  if (!bestKey || !bestKeyName) {
    const reasons = candidateResults.filter((c) => c.present && !c.valid).map((c) => `${c.keyName}: ${c.reason}`).join("; ");
    issues.push(`All present keys are invalid — ${reasons}`);
    res.json({
      apiKeyPresent: true, apiKeyValid: false, activeKeyName: null, fromEmail, senderVerified: false,
      manualOverride, apiReachable, mailSendEndpointReady: false, mailSendError: null,
      testEmailReady: false, lastTestStatus: null, lastTestError: null,
      checkedAt, candidateResults, issues,
    });
    return;
  }

  // Run sandbox send test — validates key+sender for mail/send without consuming credits
  const sandboxResult = await sandboxSendTest(bestKey, fromEmail);
  if (!sandboxResult.ok) {
    issues.push(`Mail Send API issue (${sandboxResult.code}): ${sandboxResult.message}. ${sandboxResult.actionable}`);
  }

  // Check sender verification (skip if manual override)
  let senderVerified = manualOverride;

  if (!manualOverride) {
    try {
      const sendersResp = await fetch("https://api.sendgrid.com/v3/verified_senders", {
        headers: { Authorization: `Bearer ${bestKey}` },
        signal: AbortSignal.timeout(8000),
      });
      if (sendersResp.ok) {
        const data = (await sendersResp.json()) as { results?: Array<{ from_email: string; verified: boolean }> };
        const verified = (data.results ?? []).filter((s) => s.verified).map((s) => s.from_email);
        senderVerified = verified.some((e) => e.toLowerCase() === fromEmail.toLowerCase());
        if (!senderVerified) {
          issues.push(`Sender '${fromEmail}' not in verified senders list. Verify it in SendGrid → Settings → Sender Authentication, then set SENDGRID_SENDER_VERIFIED=true.`);
        }
      } else {
        issues.push("Could not fetch verified senders — key may lack 'Sender Authentication' scope");
      }
    } catch {
      issues.push("Could not check verified senders — network error");
    }
  }

  res.json({
    apiKeyPresent: true,
    apiKeyValid: true,
    activeKeyName: bestKeyName,
    fromEmail,
    senderVerified,
    manualOverride,
    apiReachable,
    mailSendEndpointReady: sandboxResult.ok,
    mailSendError: sandboxResult.ok ? null : `${sandboxResult.message} — ${sandboxResult.actionable}`,
    testEmailReady: sandboxResult.ok && senderVerified,
    lastTestStatus: lastTestRecord?.status ?? null,
    lastTestError: lastTestRecord?.status === "failed"
      ? `[${lastTestRecord.code}] ${lastTestRecord.message} (${lastTestRecord.testedAt})`
      : null,
    lastTest: lastTestRecord,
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

// ── GET /v1/admin/integrations/ai-video ──────────────────────────────────────
// Live probe of OpenAI video (Sora) capability. Never deducts credits.

router.get("/v1/admin/integrations/ai-video", (req: Request, res: Response) => {
  requireAdmin(req, res, () => {
    noCacheHeaders(res);
    import("../services/aiVideoService.js").then(({ checkVideoCapability }) => {
      checkVideoCapability().then((result) => {
        logger.info({ available: result.available }, "Admin video capability check");
        res.json(result);
      }).catch((err: unknown) => {
        logger.error({ err }, "AI video capability check failed");
        res.status(500).json({ error: "AI video capability check failed" });
      });
    }).catch((err: unknown) => {
      logger.error({ err }, "Failed to load aiVideoService");
      res.status(500).json({ error: "Failed to load AI video service" });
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
