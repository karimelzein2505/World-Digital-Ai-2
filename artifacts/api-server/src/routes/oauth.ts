/**
 * Google OAuth 2.0 — authorization code flow.
 * No extra packages needed; uses native fetch + the existing JWT/Mongo helpers.
 *
 * Routes (mounted at /api by Express):
 *   GET /api/v1/auth/google           → redirect to Google consent screen
 *   GET /api/v1/auth/google/callback  → exchange code, create/find user, issue JWT
 */

import { Router, type Request, type Response } from "express";
import { ObjectId } from "mongodb";
import { getCollection } from "../lib/mongo.js";
import { signToken } from "../lib/jwt.js";
import { logger } from "../lib/logger.js";

const router = Router();

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Build the callback URL.
 *
 *  Priority:
 *  1. GOOGLE_REDIRECT_URI env var — when set, always use it (production, staging, local dev).
 *     This must exactly match a URI pre-registered in Google Cloud Console → Credentials.
 *  2. Derived from the incoming Host header — fallback for Replit preview / CI environments.
 *
 *  The resolved URI is logged on every request so it can be copy-pasted into Google Console.
 */
function buildCallbackUrl(req: Request): string {
  const env = process.env["GOOGLE_REDIRECT_URI"] ?? "";

  // Validate: reject localhost/non-https values — they come from stale or misconfigured secrets.
  const isValidProductionUri = (uri: string) => {
    try {
      const u = new URL(uri);
      return u.protocol === "https:" &&
             !u.hostname.includes("localhost") &&
             !u.hostname.includes("127.0.0.1") &&
             !u.hostname.includes("auth-ad");  // reject Replit's internal auth-ad proxy URIs
    } catch { return false; }
  };

  if (env && isValidProductionUri(env)) {
    logger.info({ redirectUri: env, source: "GOOGLE_REDIRECT_URI env" }, "Google OAuth — using configured redirect URI");
    return env;
  }

  if (env) {
    logger.error(
      { GOOGLE_REDIRECT_URI: env },
      "Google OAuth — GOOGLE_REDIRECT_URI is set but invalid (localhost / non-https / auth-ad proxy). " +
      "Update it in Replit Secrets to: https://worlddigital.ai/api/v1/auth/google/callback"
    );
  }

  // Derive from the incoming Host header (works through Replit's reverse proxy).
  // x-forwarded-proto and x-forwarded-host may be comma-separated — take first value.
  const rawProto = req.headers["x-forwarded-proto"];
  const rawHost  = req.headers["x-forwarded-host"] ?? req.headers["host"];
  const proto = (Array.isArray(rawProto) ? rawProto[0] : rawProto)?.split(",")[0]?.trim() ?? "https";
  const host  = (Array.isArray(rawHost)  ? rawHost[0]  : rawHost )?.split(",")[0]?.trim() ?? "worlddigital.ai";
  const derived = `${proto}://${host}/api/v1/auth/google/callback`;
  logger.warn(
    { redirectUri: derived, host, proto },
    "Google OAuth — using header-derived redirect URI. " +
    "Set GOOGLE_REDIRECT_URI=https://worlddigital.ai/api/v1/auth/google/callback in Replit Secrets."
  );
  return derived;
}

/** Return the frontend origin so we can redirect back after OAuth.
 *
 *  Priority:
 *  1. Derive from GOOGLE_REDIRECT_URI (most reliable in production — same registered domain).
 *  2. FRONTEND_URL / CLIENT_URL if not localhost.
 *  3. x-forwarded-host / host headers from the incoming request.
 */
function frontendOrigin(req: Request): string {
  // 1. Derive from GOOGLE_REDIRECT_URI — removes /api/v1/auth/google/callback suffix.
  const callbackUri = process.env["GOOGLE_REDIRECT_URI"] ?? "";
  if (callbackUri) {
    try {
      const origin = new URL(callbackUri).origin; // e.g. https://worlddigital.ai
      logger.info({ origin, source: "GOOGLE_REDIRECT_URI" }, "Google OAuth — frontend origin from GOOGLE_REDIRECT_URI");
      return origin;
    } catch {
      logger.warn({ callbackUri }, "Google OAuth — failed to parse GOOGLE_REDIRECT_URI as URL");
    }
  }

  // 2. Explicit frontend URL env var.
  const env = process.env["FRONTEND_URL"] ?? process.env["CLIENT_URL"] ?? "";
  if (env && !env.includes("localhost") && !env.includes("127.0.0.1")) {
    logger.info({ origin: env, source: "FRONTEND_URL" }, "Google OAuth — frontend origin from FRONTEND_URL");
    return env.replace(/\/$/, "");
  }

  // 3. Fall back to same origin as the API request.
  const rawProto = req.headers["x-forwarded-proto"];
  const rawHost  = req.headers["x-forwarded-host"] ?? req.headers["host"];
  const proto = (Array.isArray(rawProto) ? rawProto[0] : rawProto)?.split(",")[0]?.trim() ?? "https";
  const host  = (Array.isArray(rawHost)  ? rawHost[0]  : rawHost )?.split(",")[0]?.trim() ?? "worlddigital.ai";
  const origin = `${proto}://${host}`;
  logger.warn(
    { origin, source: "headers" },
    "Google OAuth — frontend origin derived from request headers. Set GOOGLE_REDIRECT_URI for reliable production redirects."
  );
  return origin;
}

interface GoogleTokenResponse {
  access_token?: string;
  error?: string;
  error_description?: string;
}

interface GoogleUserInfo {
  sub: string;
  email: string;
  name: string;
  picture?: string;
  email_verified?: boolean;
}

interface OAuthUserDoc {
  _id: ObjectId;
  email: string;
  name: string;
  passwordHash: string;
  role: "user" | "admin";
  subscriptionStatus: "none" | "active" | "paused" | "cancelled";
  googleId?: string;
  avatarUrl?: string;
  createdAt: Date;
}

// ── GET /api/v1/auth/google ───────────────────────────────────────────────────

router.get("/v1/auth/google", (req: Request, res: Response) => {
  const clientId = process.env["GOOGLE_CLIENT_ID"];
  if (!clientId) {
    res.status(503).json({ error: "Google OAuth is not configured (GOOGLE_CLIENT_ID missing)" });
    return;
  }

  const redirectUri = buildCallbackUrl(req);
  logger.info({ redirectUri }, "Google OAuth — redirect URI (add this to Google Console if not already)");

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    access_type: "offline",
    prompt: "select_account",
  });

  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
});

// ── GET /api/v1/auth/google/callback ─────────────────────────────────────────

router.get("/v1/auth/google/callback", async (req: Request, res: Response) => {
  const { code, error: oauthError } = req.query as Record<string, string>;
  const frontend = frontendOrigin(req);

  if (oauthError) {
    logger.warn({ oauthError }, "Google OAuth denied by user");
    res.redirect(`${frontend}/login?error=${encodeURIComponent("Google sign-in was cancelled")}`);
    return;
  }

  if (!code) {
    res.redirect(`${frontend}/login?error=${encodeURIComponent("No authorization code received from Google")}`);
    return;
  }

  const clientId = process.env["GOOGLE_CLIENT_ID"]!;
  const clientSecret = process.env["GOOGLE_CLIENT_SECRET"];
  const redirectUri = buildCallbackUrl(req);

  if (!clientSecret) {
    res.redirect(`${frontend}/login?error=${encodeURIComponent("Google OAuth is not fully configured")}`);
    return;
  }

  try {
    // 1. Exchange authorization code for access token ──────────────────────
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
      }),
      signal: AbortSignal.timeout(10_000),
    });

    const tokenData = await tokenRes.json() as GoogleTokenResponse;

    if (!tokenRes.ok || !tokenData.access_token) {
      const msg = tokenData.error_description ?? tokenData.error ?? "Token exchange failed";
      logger.error({ msg, status: tokenRes.status }, "Google token exchange failed");
      res.redirect(`${frontend}/login?error=${encodeURIComponent("Google sign-in failed: " + msg)}`);
      return;
    }

    // 2. Fetch Google user profile ─────────────────────────────────────────
    const userRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
      signal: AbortSignal.timeout(8_000),
    });

    if (!userRes.ok) {
      res.redirect(`${frontend}/login?error=${encodeURIComponent("Could not fetch Google profile")}`);
      return;
    }

    const googleUser = await userRes.json() as GoogleUserInfo;
    const { sub: googleId, email, name, picture } = googleUser;

    if (!email) {
      res.redirect(`${frontend}/login?error=${encodeURIComponent("Google did not return an email address")}`);
      return;
    }

    // 3. Find or create user in MongoDB ───────────────────────────────────
    const users = getCollection<OAuthUserDoc>("users");
    let user = await users.findOne({ email: email.toLowerCase() });

    if (user) {
      // Link Google ID if not already linked
      if (!user.googleId) {
        await users.updateOne({ _id: user._id }, { $set: { googleId, avatarUrl: picture } });
      }
      logger.info({ userId: user._id.toHexString(), email }, "Google OAuth — existing user logged in");
    } else {
      // Create new user (no password — OAuth only)
      const result = await users.insertOne({
        _id: new ObjectId(),
        email: email.toLowerCase(),
        name: name ?? email.split("@")[0] ?? "User",
        passwordHash: "",   // OAuth users have no password
        role: "user",
        subscriptionStatus: "none",
        googleId,
        avatarUrl: picture,
        createdAt: new Date(),
      });
      user = await users.findOne({ _id: result.insertedId });
      logger.info({ userId: result.insertedId.toHexString(), email }, "Google OAuth — new user created");
    }

    if (!user) {
      res.redirect(`${frontend}/login?error=${encodeURIComponent("Account creation failed")}`);
      return;
    }

    // 4. Issue JWT and redirect to frontend ───────────────────────────────
    const token = signToken({ userId: user._id.toHexString(), email: user.email, role: user.role });
    const isNew = !user.subscriptionStatus || user.subscriptionStatus === "none";

    res.redirect(
      `${frontend}/auth/callback?token=${encodeURIComponent(token)}&redirect=${isNew ? "/subscribe" : "/dashboard"}`
    );
  } catch (err) {
    logger.error({ err }, "Google OAuth callback error");
    res.redirect(`${frontend}/login?error=${encodeURIComponent("Google sign-in failed. Please try again.")}`);
  }
});

export default router;
