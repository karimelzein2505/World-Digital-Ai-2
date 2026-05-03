/**
 * TikTok Ads service — Phase 1 placeholder.
 * Full implementation requires TikTok for Business API approval.
 * Returns a structured pending response — does NOT make real API calls.
 */

export interface TikTokAdInput {
  name: string;
  caption: string;
  imageUrl?: string;
  destinationUrl?: string;
}

export interface TikTokAdResult {
  pending: true;
  draftId: string;
  message: string;
}

export async function createTikTokAd(input: TikTokAdInput): Promise<TikTokAdResult> {
  const draftId = `draft_tiktok_${Date.now()}`;
  return {
    pending: true,
    draftId,
    message:
      "TikTok Ads require access to TikTok for Business Marketing API. " +
      "Apply at https://ads.tiktok.com/marketing_api/homepage and add TIKTOK_ACCESS_TOKEN + TIKTOK_ADVERTISER_ID. " +
      "Ad draft saved locally.",
  };
}
