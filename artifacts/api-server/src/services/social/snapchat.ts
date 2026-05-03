/**
 * Snapchat social service.
 * Snapchat is a Marketing API (paid/ad campaigns), not an organic posting platform.
 * Requires: SNAPCHAT_CLIENT_ID, SNAP_CLIENT_SECRET, SNAP_ACCESS_TOKEN, SNAP_AD_ACCOUNT_ID.
 */

import { logger } from "../../lib/logger.js";

export interface SnapchatStatus {
  clientConfigured: boolean;
  accessTokenConfigured: boolean;
  accessTokenMasked: string | null;
  marketingApiReady: boolean;
  issues: string[];
}

export interface AdDraftInput {
  caption: string;
  mediaUrl?: string;
  link?: string;
}

export interface AdDraftResult {
  success: boolean;
  draftId?: string;
  warning?: string;
  error?: string;
}

function mask(v: string): string {
  return v.length > 8 ? `${v.slice(0, 4)}****${v.slice(-4)}` : "****";
}

// ── Status ────────────────────────────────────────────────────────────────────

export async function testSnapchatConnection(): Promise<SnapchatStatus> {
  const clientId = process.env["SNAPCHAT_CLIENT_ID"] ?? process.env["SNAP_CLIENT_ID"];
  const clientSecret = process.env["SNAP_CLIENT_SECRET"];
  const accessToken = process.env["SNAP_ACCESS_TOKEN"];
  const adAccountId = process.env["SNAP_AD_ACCOUNT_ID"];
  const issues: string[] = [];

  const clientConfigured = !!(clientId && clientSecret);

  if (!clientId) {
    issues.push("SNAPCHAT_CLIENT_ID is not set — add from Snapchat Business Manager → App settings");
  }
  if (!clientSecret) {
    issues.push("SNAP_CLIENT_SECRET is not set — add from Snapchat Business Manager → App settings");
  }
  if (!accessToken) {
    issues.push("SNAP_ACCESS_TOKEN is not set — complete the Snapchat OAuth flow to get an access token");
  }
  if (!adAccountId) {
    issues.push("SNAP_AD_ACCOUNT_ID is not set — add your Snapchat ad account ID from Business Manager");
  }

  if (clientId && !clientSecret) {
    issues.push("Snapchat client ID is set, but Marketing API requires client secret, access token/refresh token, and ad account ID.");
  }

  let marketingApiReady = false;

  if (accessToken && adAccountId) {
    try {
      const resp = await fetch(`https://adsapi.snapchat.com/v1/adaccounts/${adAccountId}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        signal: AbortSignal.timeout(8000),
      });

      if (resp.ok) {
        marketingApiReady = true;
      } else if (resp.status === 401) {
        issues.push("SNAP_ACCESS_TOKEN is expired — re-run the Snapchat OAuth flow");
      } else {
        issues.push(`Snapchat API returned ${resp.status} — check credentials`);
      }
    } catch {
      issues.push("Snapchat Marketing API unreachable — network error");
    }
  }

  return {
    clientConfigured,
    accessTokenConfigured: !!accessToken,
    accessTokenMasked: accessToken ? mask(accessToken) : null,
    marketingApiReady,
    issues,
  };
}

// ── Ad Draft ─────────────────────────────────────────────────────────────────

export async function createSnapchatAdDraft(input: AdDraftInput): Promise<AdDraftResult> {
  const clientId = process.env["SNAPCHAT_CLIENT_ID"] ?? process.env["SNAP_CLIENT_ID"];
  const clientSecret = process.env["SNAP_CLIENT_SECRET"];
  const accessToken = process.env["SNAP_ACCESS_TOKEN"];
  const adAccountId = process.env["SNAP_AD_ACCOUNT_ID"];

  if (!clientId || !clientSecret) {
    return { success: false, error: "Snapchat client ID and secret are required" };
  }
  if (!accessToken) {
    return { success: false, error: "SNAP_ACCESS_TOKEN is not set — complete the Snapchat OAuth flow" };
  }
  if (!adAccountId) {
    return { success: false, error: "SNAP_AD_ACCOUNT_ID is not set — add your ad account ID" };
  }

  // Snapchat Marketing API ad draft creation is a complex multi-step process.
  // This stub validates credentials are in place and returns a local draft reference.
  logger.info({ platform: "snapchat", caption: input.caption.slice(0, 60) }, "Snapchat ad draft created locally");

  return {
    success: true,
    draftId: `snap_draft_${Date.now()}`,
    warning: "This is a local draft only. Creating a real Snapchat ad requires campaign setup in Snapchat Ads Manager. Posting directly via API requires Snap Marketing API approval.",
  };
}
