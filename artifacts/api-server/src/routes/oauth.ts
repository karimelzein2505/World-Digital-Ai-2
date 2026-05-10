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

// ── Hardcoded production URI ──────────────────────────────────────────────────
// This is the canonical callback URI registered in Google Cloud Console.
// It is used as the authoritative fallback whenever the GOOGLE_REDIRECT_URI
// env var is missing, localhost-valued, or otherwise invalid.
const PRODUCTION_CALLBACK_URI = "https://worlddigital.ai/api/v1/auth/google/callback";
const PRODUCTION_ORIGIN = "https://worlddigital.ai";

/** Return true for any https:// URI that is not localhost / auth-ad proxy */
function isValidProductionUri(uri: string): boolean {
  try {
    const u = new URL(uri);
    return (
      u.protocol === "https:" &&
      !u.hostname.includes("localhost") &&
      !u.hostname.includes("127.0.0.1") &&
      !u.hostname.includes("auth-ad")
    );
  } catch { return false; }
}

/** Build the callback URL.
 *
 *  Priority:
 *  1. GOOGLE_REDIRECT_URI env var — when it is a valid https production URI.
 *  2. Header-derived URL — when request arrives from a non-localhost host.
 *  3. Hardcoded PRODUCTION_CALLBACK_URI — guaranteed safe final fallback.
 *
 *  The resolved URI is logged on every request so it can be verified easily.
 */
function buildCallbackUrl(req: Request): string {
  const env = process.env["GOOGLE_REDIRECT_URI"] ?? "";

  if (env && isValidProductionUri(env)) {
    logger.info({ redirectUri: env, source: "GOOGLE_REDIRECT_URI env" }, "Google OAuth — redirect URI (env)");
    return env;
  }

  if (env) {
    logger.warn(
      { GOOGLE_REDIRECT_URI: env },
      "Google OAuth — GOOGLE_REDIRECT_URI is invalid (localhost/non-https/auth-ad). " +
      "Update Replit Secret to: " + PRODUCTION_CALLBACK_URI
    );
  }

  // Derive from request headers — works through Replit's reverse proxy.
  const rawProto = req.headers["x-forwarded-proto"];
  const rawHost  = req.headers["x-forwarded-host"] ?? req.headers["host"];
  const proto = (Array.isArray(rawProto) ? rawProto[0] : rawProto)?.split(",")[0]?.trim() ?? "https";
  const host  = (Array.isArray(rawHost)  ? rawHost[0]  : rawHost )?.split(",")[0]?.trim() ?? "";

  if (host && isValidProductionUri(`https://${host}`)) {
    const derived = `${proto}://${host}/api/v1/auth/google/callback`;
    logger.info({ redirectUri: derived, source: "x-forwarded-host" }, "Google OAuth — redirect URI (headers)");
    return derived;
  }

  // Final fallback — hardcoded production URI.
  logger.info({ redirectUri: PRODUCTION_CALLBACK_URI, source: "hardcoded" }, "Google OAuth — redirect URI (hardcoded production)");
  return PRODUCTION_CALLBACK_URI;
}

/** Return the frontend origin so we can redirect back after OAuth.
 *
 *  Priority:
 *  1. Derive from GOOGLE_REDIRECT_URI when it is a valid production URI.
 *  2. FRONTEND_URL / CLIENT_URL when not localhost.
 *  3. x-forwarded-host / host headers when from a valid production host.
 *  4. Hardcoded PRODUCTION_ORIGIN — guaranteed safe final fallback.
 */
function frontendOrigin(req: Request): string {
  // 1. Derive from GOOGLE_REDIRECT_URI.
  const callbackUri = process.env["GOOGLE_REDIRECT_URI"] ?? "";
  if (callbackUri && isValidProductionUri(callbackUri)) {
    try {
      const origin = new URL(callbackUri).origin;
      logger.info({ origin, source: "GOOGLE_REDIRECT_URI" }, "Google OAuth — frontend origin (env)");
      return origin;
    } catch { /* fall through */ }
  }

  // 2. Explicit frontend URL env var.
  const envUrl = process.env["FRONTEND_URL"] ?? process.env["CLIENT_URL"] ?? "";
  if (envUrl && isValidProductionUri(envUrl)) {
    logger.info({ origin: envUrl, source: "FRONTEND_URL" }, "Google OAuth — frontend origin (FRONTEND_URL)");
    return envUrl.replace(/\/$/, "");
  }

  // 3. Request headers.
  const rawProto = req.headers["x-forwarded-proto"];
  const rawHost  = req.headers["x-forwarded-host"] ?? req.headers["host"];
  const proto = (Array.isArray(rawProto) ? rawProto[0] : rawProto)?.split(",")[0]?.trim() ?? "https";
  const host  = (Array.isArray(rawHost)  ? rawHost[0]  : rawHost )?.split(",")[0]?.trim() ?? "";

  if (host && isValidProductionUri(`https://${host}`)) {
    const origin = `${proto}://${host}`;
    logger.info({ origin, source: "headers" }, "Google OAuth — frontend origin (headers)");
    return origin;
  }

  // 4. Hardcoded production origin.
  logger.info({ origin: PRODUCTION_ORIGIN, source: "hardcoded" }, "Google OAuth — frontend origin (hardcoded)");
  return PRODUCTION_ORIGIN;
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
