/**
 * GET /api/social/debug
 * Safe social integration status report.
 * Never exposes full credential values — only masked previews and boolean flags.
 */

import { Router } from "express";
import type { Request, Response } from "express";
import { testMetaConnection } from "../services/social/meta.js";
import { testYouTubeConnection } from "../services/social/youtube.js";
import { testLinkedInConnection } from "../services/social/linkedin.js";
import { testXConnection } from "../services/social/x.js";
import { testSnapchatConnection } from "../services/social/snapchat.js";
import { logger } from "../lib/logger.js";

const router = Router();

router.get("/social/debug", async (_req: Request, res: Response) => {
  logger.info("Social integration debug check requested");

  // TikTok — only site verification for now (no organic posting API)
  const tiktokToken = process.env["TIKTOK_SITE_VERIFICATION"];
  const tiktokContent = tiktokToken?.includes("=")
    ? tiktokToken.split("=").slice(1).join("=")
    : tiktokToken ?? "";

  const tiktokStatus = {
    siteVerificationConfigured: !!tiktokToken,
    verificationCode: tiktokContent ? `${tiktokContent.slice(0, 6)}...` : null,
    verificationMetaTag: !!tiktokToken,
    verificationRouteLive: true,
    postingReady: false,
    issues: tiktokToken
      ? ["TikTok site verification is set. Organic posting via TikTok Content Posting API requires separate OAuth app approval from TikTok."]
      : ["TIKTOK_SITE_VERIFICATION is not set"],
  };

  // Run all platform checks in parallel
  const [metaStatus, youtubeStatus, linkedinStatus, xStatus, snapchatStatus] =
    await Promise.all([
      testMetaConnection().catch((e): ReturnType<typeof testMetaConnection> =>
        Promise.resolve({
          configured: false, tokenValid: false, tokenMasked: null,
          pagesFound: false, pageName: null, instagramBusinessFound: false,
          canPostFacebook: false, canPostInstagram: false,
          issues: [e instanceof Error ? e.message : "Meta check failed"],
        })
      ),
      testYouTubeConnection().catch((e): ReturnType<typeof testYouTubeConnection> =>
        Promise.resolve({
          apiKeyConfigured: false, apiKeyValid: false, apiKeyMasked: null,
          oauthConfigured: false, uploadReady: false,
          issues: [e instanceof Error ? e.message : "YouTube check failed"],
        })
      ),
      testLinkedInConnection().catch((e): ReturnType<typeof testLinkedInConnection> =>
        Promise.resolve({
          clientConfigured: false, accessTokenConfigured: false, accessTokenMasked: null,
          organizationConfigured: false, postingReady: false,
          issues: [e instanceof Error ? e.message : "LinkedIn check failed"],
        })
      ),
      testXConnection().catch((e): ReturnType<typeof testXConnection> =>
        Promise.resolve({
          configured: false, credentialsValid: false, userHandle: null,
          readWriteAccess: false, postingReady: false,
          issues: [e instanceof Error ? e.message : "X check failed"],
        })
      ),
      testSnapchatConnection().catch((e): ReturnType<typeof testSnapchatConnection> =>
        Promise.resolve({
          clientConfigured: false, accessTokenConfigured: false, accessTokenMasked: null,
          marketingApiReady: false,
          issues: [e instanceof Error ? e.message : "Snapchat check failed"],
        })
      ),
    ]);

  const summary = {
    readyToPost: [
      metaStatus.canPostFacebook && "facebook",
      metaStatus.canPostInstagram && "instagram",
      xStatus.postingReady && "x",
      linkedinStatus.postingReady && "linkedin",
      snapchatStatus.marketingApiReady && "snapchat",
    ].filter(Boolean),
    needsOAuth: [
      !linkedinStatus.accessTokenConfigured && linkedinStatus.clientConfigured && "linkedin",
      !youtubeStatus.oauthConfigured && youtubeStatus.apiKeyValid && "youtube",
      !xStatus.configured && "x",
    ].filter(Boolean),
    needsAppApproval: [
      tiktokToken && !tiktokStatus.postingReady && "tiktok",
    ].filter(Boolean),
    notConfigured: [
      !metaStatus.configured && "meta",
      !snapchatStatus.clientConfigured && "snapchat",
    ].filter(Boolean),
  };

  const dryRunEnabled = process.env["SOCIAL_DRY_RUN"] === "true";

  res.json({
    checked_at: new Date().toISOString(),
    dry_run_mode: dryRunEnabled,
    summary,
    meta: {
      configured: metaStatus.configured,
      tokenValid: metaStatus.tokenValid,
      tokenMasked: metaStatus.tokenMasked,
      pagesFound: metaStatus.pagesFound,
      pageName: metaStatus.pageName,
      instagramBusinessFound: metaStatus.instagramBusinessFound,
      canPostFacebook: metaStatus.canPostFacebook,
      canPostInstagram: metaStatus.canPostInstagram,
      issues: metaStatus.issues,
    },
    tiktok: tiktokStatus,
    youtube: {
      apiKeyConfigured: youtubeStatus.apiKeyConfigured,
      apiKeyValid: youtubeStatus.apiKeyValid,
      apiKeyMasked: youtubeStatus.apiKeyMasked,
      oauthConfigured: youtubeStatus.oauthConfigured,
      uploadReady: youtubeStatus.uploadReady,
      issues: youtubeStatus.issues,
    },
    linkedin: {
      clientConfigured: linkedinStatus.clientConfigured,
      accessTokenConfigured: linkedinStatus.accessTokenConfigured,
      accessTokenMasked: linkedinStatus.accessTokenMasked,
      organizationConfigured: linkedinStatus.organizationConfigured,
      postingReady: linkedinStatus.postingReady,
      issues: linkedinStatus.issues,
    },
    x: {
      configured: xStatus.configured,
      credentialsValid: xStatus.credentialsValid,
      userHandle: xStatus.userHandle,
      readWriteAccess: xStatus.readWriteAccess,
      postingReady: xStatus.postingReady,
      issues: xStatus.issues,
    },
    snapchat: {
      clientIdSet: snapchatStatus.clientIdSet,
      clientSecretSet: snapchatStatus.clientSecretSet,
      accessTokenSet: snapchatStatus.accessTokenSet,
      refreshTokenSet: snapchatStatus.refreshTokenSet,
      adAccountIdSet: snapchatStatus.adAccountIdSet,
      accessTokenMasked: snapchatStatus.accessTokenMasked,
      refreshTokenMasked: snapchatStatus.refreshTokenMasked,
      clientConfigured: snapchatStatus.clientConfigured,
      marketingApiReady: snapchatStatus.marketingApiReady,
      tokenExpired: snapchatStatus.tokenExpired,
      canRefresh: snapchatStatus.canRefresh,
      issues: snapchatStatus.issues,
      oauthSetupUrl: "/admin/integrations/snapchat",
    },
  });
});

export default router;
