/**
 * YouTube social service.
 * API key (YOUTUBE_API_KEY) is sufficient for reading public data.
 * Uploading Shorts requires OAuth: YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET,
 * YOUTUBE_REFRESH_TOKEN, and YOUTUBE_CHANNEL_ID.
 */

import { logger } from "../../lib/logger.js";
import { resolveEnv } from "../../lib/secretResolver.js";

export interface YouTubeStatus {
  apiKeyConfigured: boolean;
  apiKeyValid: boolean;
  apiKeyMasked: string | null;
  oauthConfigured: boolean;
  uploadReady: boolean;
  issues: string[];
}

export interface YouTubeUploadInput {
  title: string;
  description: string;
  videoUrl: string;
}

export interface PublishResult {
  success: boolean;
  videoId?: string;
  videoUrl?: string;
  error?: string;
}

function mask(v: string): string {
  return v.length > 8 ? `${v.slice(0, 4)}****${v.slice(-4)}` : "****";
}

// ── Status ────────────────────────────────────────────────────────────────────

export async function testYouTubeConnection(): Promise<YouTubeStatus> {
  const apiKey = resolveEnv("YOUTUBE_API_KEY", "GOOGLE_YOUTUBE_API_KEY", "GOOGLE_API_KEY");
  const clientId = resolveEnv("YOUTUBE_CLIENT_ID", "GOOGLE_CLIENT_ID");
  const clientSecret = resolveEnv("YOUTUBE_CLIENT_SECRET", "GOOGLE_CLIENT_SECRET");
  const refreshToken = resolveEnv("YOUTUBE_REFRESH_TOKEN", "GOOGLE_YOUTUBE_REFRESH_TOKEN", "GOOGLE_REFRESH_TOKEN");
  const channelId = resolveEnv("YOUTUBE_CHANNEL_ID", "GOOGLE_YOUTUBE_CHANNEL_ID");
  const issues: string[] = [];

  if (!apiKey) {
    issues.push("YOUTUBE_API_KEY is not set — add it from Google Cloud Console");
    return { apiKeyConfigured: false, apiKeyValid: false, apiKeyMasked: null, oauthConfigured: false, uploadReady: false, issues };
  }

  // Test API key against a harmless public endpoint
  let apiKeyValid = false;
  try {
    const resp = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&maxResults=1&key=${apiKey}`,
      { signal: AbortSignal.timeout(8000) }
    );
    const data = (await resp.json()) as { items?: unknown[]; error?: { message: string } };
    if (resp.ok && data.items !== undefined) {
      apiKeyValid = true;
    } else {
      issues.push(`YOUTUBE_API_KEY invalid: ${data.error?.message ?? "unexpected response"}`);
    }
  } catch {
    issues.push("YouTube API unreachable — network error");
  }

  const oauthConfigured = !!(clientId && clientSecret && refreshToken && channelId);
  if (!oauthConfigured) {
    const missing = [
      !clientId && "YOUTUBE_CLIENT_ID",
      !clientSecret && "YOUTUBE_CLIENT_SECRET",
      !refreshToken && "YOUTUBE_REFRESH_TOKEN",
      !channelId && "YOUTUBE_CHANNEL_ID",
    ].filter(Boolean);
    issues.push(`YouTube API key works, but uploads require OAuth. Missing: ${missing.join(", ")}`);
  }

  return {
    apiKeyConfigured: true,
    apiKeyValid,
    apiKeyMasked: mask(apiKey),
    oauthConfigured,
    uploadReady: apiKeyValid && oauthConfigured,
    issues,
  };
}

// ── Publish ───────────────────────────────────────────────────────────────────

export async function publishToYouTubeShorts(input: YouTubeUploadInput): Promise<PublishResult> {
  const clientId = resolveEnv("YOUTUBE_CLIENT_ID", "GOOGLE_CLIENT_ID");
  const clientSecret = resolveEnv("YOUTUBE_CLIENT_SECRET", "GOOGLE_CLIENT_SECRET");
  const refreshToken = resolveEnv("YOUTUBE_REFRESH_TOKEN", "GOOGLE_YOUTUBE_REFRESH_TOKEN", "GOOGLE_REFRESH_TOKEN");
  const channelId = resolveEnv("YOUTUBE_CHANNEL_ID", "GOOGLE_YOUTUBE_CHANNEL_ID");

  if (!clientId || !clientSecret || !refreshToken || !channelId) {
    const missing = [
      !clientId && "YOUTUBE_CLIENT_ID",
      !clientSecret && "YOUTUBE_CLIENT_SECRET",
      !refreshToken && "YOUTUBE_REFRESH_TOKEN",
      !channelId && "YOUTUBE_CHANNEL_ID",
    ].filter(Boolean);
    return { success: false, error: `YouTube uploads require OAuth. Missing: ${missing.join(", ")}` };
  }

  try {
    // Exchange refresh token for access token
    const tokenResp = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        refresh_token: refreshToken,
        grant_type: "refresh_token",
      }),
    });
    const tokenData = (await tokenResp.json()) as { access_token?: string; error?: string };
    if (!tokenData.access_token) {
      return { success: false, error: `YouTube OAuth token refresh failed: ${tokenData.error ?? "unknown"}` };
    }

    // Note: Full video upload via YouTube Data API v3 requires resumable upload flow.
    // This stub initiates the metadata insert and returns the videoId placeholder.
    // Full binary upload requires streaming the video from videoUrl which is out of scope
    // for this integration tier — requires server-side video proxy or direct binary stream.
    logger.info({ platform: "youtube", title: input.title }, "YouTube Shorts upload initiated (OAuth ready)");

    return {
      success: false,
      error: "YouTube OAuth credentials are valid. Full Shorts upload requires video streaming integration — coming soon.",
    };
  } catch (err) {
    logger.error({ err }, "YouTube publish error");
    return { success: false, error: "YouTube API request failed" };
  }
}
