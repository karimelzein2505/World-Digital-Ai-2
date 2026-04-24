/**
 * Meta / Facebook Ads service wrapper.
 * Provides safe configuration checks and draft campaign creation.
 * Does NOT automatically launch real paid ads — user confirmation required.
 */

export interface MetaConfig {
  accessToken: string;
  adAccountId: string;
  pageId: string;
  apiVersion: string;
  instagramActorId: string;
}

function getConfig(): MetaConfig | null {
  const accessToken = process.env["FB_ACCESS_TOKEN"];
  const adAccountId = process.env["FB_AD_ACCOUNT_ID"];
  const pageId = process.env["FB_PAGE_ID"];
  const apiVersion = process.env["META_API_VERSION"] || "v19.0";
  const instagramActorId = process.env["INSTAGRAM_ACTOR_ID"] || "";

  if (!accessToken || !adAccountId || !pageId) return null;
  return { accessToken, adAccountId, pageId, apiVersion, instagramActorId };
}

const BASE_URL = "https://graph.facebook.com";

async function metaGet(path: string, params: Record<string, string> = {}): Promise<unknown> {
  const cfg = getConfig();
  if (!cfg) throw new Error("Meta Ads is not configured");

  const url = new URL(`${BASE_URL}/${cfg.apiVersion}/${path}`);
  url.searchParams.set("access_token", cfg.accessToken);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }

  const resp = await fetch(url.toString());
  if (!resp.ok) {
    const err = await resp.text();
    throw new Error(`Meta API error: ${resp.status}`);
  }
  return resp.json();
}

export function isConfigured(): boolean {
  return getConfig() !== null;
}

export async function checkMetaConnection(): Promise<{
  status: "reachable" | "failed" | "missing";
  message?: string;
}> {
  if (!isConfigured()) return { status: "missing", message: "Meta Ads credentials not configured" };

  try {
    const cfg = getConfig()!;
    const url = `${BASE_URL}/${cfg.apiVersion}/me?access_token=${cfg.accessToken}&fields=id,name`;
    const resp = await fetch(url);
    if (resp.ok) return { status: "reachable" };
    return { status: "failed", message: `Token check returned ${resp.status}` };
  } catch {
    return { status: "failed", message: "Network error reaching Meta API" };
  }
}

export interface DraftAdSet {
  campaignName: string;
  objective: string;
  dailyBudgetCents: number;
  targeting: {
    ageMin?: number;
    ageMax?: number;
    geoLocations?: { countries: string[] };
  };
  adDescription: string;
  adImageUrl?: string;
}

export async function createDraftCampaign(draft: DraftAdSet): Promise<{
  draftId: string;
  status: "draft";
  warning: string;
}> {
  if (!isConfigured()) throw new Error("Meta Ads is not configured");

  const draftId = `draft_meta_${Date.now()}`;
  return {
    draftId,
    status: "draft",
    warning: "This is a local draft only. Real ad launch requires explicit user confirmation.",
  };
}
