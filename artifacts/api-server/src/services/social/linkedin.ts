/**
 * LinkedIn social publishing service.
 * Client ID + Secret are for OAuth app identification only.
 * Posting requires LINKEDIN_ACCESS_TOKEN + LINKEDIN_ORGANIZATION_ID.
 */

import { logger } from "../../lib/logger.js";

export interface LinkedInStatus {
  clientConfigured: boolean;
  accessTokenConfigured: boolean;
  accessTokenMasked: string | null;
  organizationConfigured: boolean;
  postingReady: boolean;
  issues: string[];
}

export interface PostInput {
  caption: string;
  mediaUrl?: string;
  link?: string;
}

export interface PublishResult {
  success: boolean;
  postId?: string;
  postUrl?: string;
  error?: string;
}

function mask(v: string): string {
  return v.length > 8 ? `${v.slice(0, 4)}****${v.slice(-4)}` : "****";
}

// ── Status ────────────────────────────────────────────────────────────────────

export async function testLinkedInConnection(): Promise<LinkedInStatus> {
  const clientId = process.env["LINKEDIN_CLIENT_ID"];
  const clientSecret = process.env["LINKEDIN_CLIENT_SECRET"];
  const accessToken = process.env["LINKEDIN_ACCESS_TOKEN"];
  const orgId = process.env["LINKEDIN_ORGANIZATION_ID"];
  const issues: string[] = [];

  const clientConfigured = !!(clientId && clientSecret);
  if (!clientConfigured) {
    if (!clientId) issues.push("LINKEDIN_CLIENT_ID is not set — add from LinkedIn Developer Portal");
    if (!clientSecret) issues.push("LINKEDIN_CLIENT_SECRET is not set — add from LinkedIn Developer Portal");
  }

  const accessTokenConfigured = !!accessToken;
  if (!accessTokenConfigured) {
    issues.push("LINKEDIN_ACCESS_TOKEN is not set — complete the OAuth flow in LinkedIn Developer Portal to get a token");
  }

  const organizationConfigured = !!orgId;
  if (!organizationConfigured) {
    issues.push("LINKEDIN_ORGANIZATION_ID is not set — add your LinkedIn company page ID");
  }

  if (!clientConfigured) {
    issues.push("LinkedIn app credentials are set, but posting requires LINKEDIN_ACCESS_TOKEN.");
  }

  return {
    clientConfigured,
    accessTokenConfigured,
    accessTokenMasked: accessToken ? mask(accessToken) : null,
    organizationConfigured,
    postingReady: accessTokenConfigured && organizationConfigured,
    issues,
  };
}

// ── Publish ───────────────────────────────────────────────────────────────────

export async function publishToLinkedIn(input: PostInput): Promise<PublishResult> {
  const accessToken = process.env["LINKEDIN_ACCESS_TOKEN"];
  const orgId = process.env["LINKEDIN_ORGANIZATION_ID"];

  if (!accessToken) {
    return { success: false, error: "LINKEDIN_ACCESS_TOKEN is not set. Complete OAuth flow at LinkedIn Developer Portal." };
  }
  if (!orgId) {
    return { success: false, error: "LINKEDIN_ORGANIZATION_ID is not set — add your LinkedIn company page ID" };
  }

  const text = input.link ? `${input.caption}\n\n${input.link}` : input.caption;

  const body: Record<string, unknown> = {
    author: `urn:li:organization:${orgId}`,
    lifecycleState: "PUBLISHED",
    specificContent: {
      "com.linkedin.ugc.ShareContent": {
        shareCommentary: { text },
        shareMediaCategory: "NONE",
      },
    },
    visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
  };

  try {
    const resp = await fetch("https://api.linkedin.com/v2/ugcPosts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        "X-Restli-Protocol-Version": "2.0.0",
      },
      body: JSON.stringify(body),
    });

    if (resp.ok) {
      const postId = resp.headers.get("x-restli-id") ?? "";
      return { success: true, postId };
    }

    const err = (await resp.json()) as { message?: string; status?: number };
    if (resp.status === 401) {
      return { success: false, error: "LINKEDIN_ACCESS_TOKEN is expired — re-run the OAuth flow to get a fresh token" };
    }
    return { success: false, error: err.message ?? `LinkedIn API returned ${resp.status}` };
  } catch (err) {
    logger.error({ err }, "LinkedIn publish error");
    return { success: false, error: "LinkedIn API request failed" };
  }
}
