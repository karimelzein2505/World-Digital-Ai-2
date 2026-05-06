/**
 * AI Video Service — OpenAI video generation (Sora) with proper unsupported fallback.
 * Uses CHAT_BOT / OPENAI_API_KEY / AI_API_KEY key candidates.
 * All calls are backend-only — no keys are ever sent to the client.
 */

import { getAIClient } from "../lib/ai.js";
import { getCollection } from "../lib/mongo.js";
import { logger } from "../lib/logger.js";
import { ObjectId } from "mongodb";

// ── Key name resolution (mirrors aiMediaService.ts pattern) ──────────────────
const AI_KEY_CANDIDATES = ["CHAT_BOT", "OPENAI_API_KEY", "AI_API_KEY"] as const;

function getActiveAIKeyName(): string | null {
  for (const k of AI_KEY_CANDIDATES) {
    if (process.env[k]) return k;
  }
  return null;
}

// ── Types ─────────────────────────────────────────────────────────────────────

export type VideoJobStatus =
  | "queued"
  | "generating"
  | "rendering"
  | "completed"
  | "failed"
  | "unsupported";

export interface ReelVideoJob {
  _id?: ObjectId;
  jobId: string;
  contentId: string;
  userId: string;
  status: VideoJobStatus;
  progress: number;
  openaiJobId: string | null;
  videoUrl: string | null;
  thumbnailUrl: string | null;
  script: string;
  shotList: string[];
  platform: string;
  durationSeconds: number;
  aspectRatio: string;
  style: string;
  ctaUrl: string;
  businessName: string;
  error: string | null;
  errorCode: string | null;
  unsupportedReason: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface VideoStartInput {
  contentId: string;
  userId: string;
  script: string;
  shotList: string[];
  businessName?: string;
  platform?: string;
  durationSeconds?: number;
  aspectRatio?: string;
  style?: string;
  ctaUrl?: string;
}

export interface VideoStartOutput {
  jobId: string;
  status: VideoJobStatus;
  unsupportedReason?: string;
}

// ── Video capability probe ─────────────────────────────────────────────────────

export async function probeVideoCapability(): Promise<{
  available: boolean;
  reason: string;
  model?: string;
}> {
  const client = getAIClient();
  if (!client) {
    return {
      available: false,
      reason: "No AI key configured. Set the CHAT_BOT environment variable.",
    };
  }

  try {
    const models = await client.models.list();
    const videoModels = models.data
      .map((m) => m.id)
      .filter(
        (id) =>
          id.includes("sora") ||
          id.startsWith("video-") ||
          id.includes("-video")
      );

    if (videoModels.length === 0) {
      return {
        available: false,
        reason:
          "Video generation is not enabled on this OpenAI account. The Sora API requires special access. Your reel script and storyboard are saved.",
      };
    }

    return {
      available: true,
      reason: `Video generation available (${videoModels.length} model${videoModels.length > 1 ? "s" : ""} found)`,
      model: videoModels[0],
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { available: false, reason: `Could not check video availability: ${msg}` };
  }
}

// ── Job helpers ───────────────────────────────────────────────────────────────

function makeJobId(): string {
  return `rvj_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function col() {
  return getCollection<ReelVideoJob>("reelVideoJobs");
}

export async function getVideoJob(
  jobId: string,
  userId: string
): Promise<ReelVideoJob | null> {
  return col().findOne({ jobId, userId });
}

export async function getVideoJobsByContent(
  contentId: string,
  userId: string
): Promise<ReelVideoJob[]> {
  return col()
    .find({ contentId, userId })
    .sort({ createdAt: -1 })
    .limit(10)
    .toArray();
}

// ── Build video prompt ────────────────────────────────────────────────────────

function buildVideoPrompt(input: VideoStartInput): string {
  const { script, shotList, businessName, platform, ctaUrl, style } = input;
  const shots = shotList.slice(0, 5).join(". ");
  const tone = style || "professional and engaging";
  const cta = ctaUrl ? ` Visit ${ctaUrl}.` : "";

  return [
    `Vertical 9:16 short-form video reel for ${businessName || "a business"}.`,
    `Style: ${tone}.`,
    `Platform: ${platform || "Instagram Reels / TikTok / YouTube Shorts"}.`,
    `Script summary: ${script.slice(0, 300)}.`,
    shots ? `Key shots: ${shots}.` : "",
    `End with a clear call to action.${cta}`,
    "Visually dynamic, brand-safe, no text overlays needed.",
  ]
    .filter(Boolean)
    .join(" ");
}

// ── Update job helper ─────────────────────────────────────────────────────────

async function updateJob(jobId: string, update: Partial<ReelVideoJob>) {
  await col().updateOne(
    { jobId },
    { $set: { ...update, updatedAt: new Date() } }
  );
}

// ── Start video generation job ─────────────────────────────────────────────────

export async function startVideoGeneration(
  input: VideoStartInput
): Promise<VideoStartOutput> {
  const jobId = makeJobId();
  const now = new Date();

  // Probe capability first — never deduct credits if unsupported
  const probe = await probeVideoCapability();
  if (!probe.available) {
    const job: ReelVideoJob = {
      jobId,
      contentId: input.contentId,
      userId: input.userId,
      status: "unsupported",
      progress: 0,
      openaiJobId: null,
      videoUrl: null,
      thumbnailUrl: null,
      script: input.script,
      shotList: input.shotList,
      platform: input.platform || "instagram",
      durationSeconds: input.durationSeconds || 8,
      aspectRatio: input.aspectRatio || "9:16",
      style: input.style || "professional",
      ctaUrl: input.ctaUrl || "",
      businessName: input.businessName || "",
      error: null,
      errorCode: "VIDEO_UNSUPPORTED",
      unsupportedReason: probe.reason,
      createdAt: now,
      updatedAt: now,
    };
    await col().insertOne(job);
    logger.info(
      { jobId, contentId: input.contentId, reason: probe.reason },
      "Video generation unsupported — no credit deducted"
    );
    return { jobId, status: "unsupported", unsupportedReason: probe.reason };
  }

  // Create a queued job record immediately so client gets a jobId to poll
  const job: ReelVideoJob = {
    jobId,
    contentId: input.contentId,
    userId: input.userId,
    status: "queued",
    progress: 5,
    openaiJobId: null,
    videoUrl: null,
    thumbnailUrl: null,
    script: input.script,
    shotList: input.shotList,
    platform: input.platform || "instagram",
    durationSeconds: input.durationSeconds || 8,
    aspectRatio: input.aspectRatio || "9:16",
    style: input.style || "professional",
    ctaUrl: input.ctaUrl || "",
    businessName: input.businessName || "",
    error: null,
    errorCode: null,
    unsupportedReason: null,
    createdAt: now,
    updatedAt: now,
  };
  await col().insertOne(job);
  logger.info(
    { jobId, contentId: input.contentId, model: probe.model },
    "Reel video job queued — starting background generation"
  );

  // Fire off generation in background — non-blocking
  void runVideoGeneration(jobId, input, probe.model).catch((e) => {
    logger.error({ jobId, err: e }, "Video generation background job crashed");
  });

  return { jobId, status: "queued" };
}

// ── Background generation runner ──────────────────────────────────────────────

async function runVideoGeneration(
  jobId: string,
  input: VideoStartInput,
  model?: string
): Promise<void> {
  const client = getAIClient();
  if (!client) {
    await updateJob(jobId, {
      status: "failed",
      error: "AI client unavailable.",
      errorCode: "CLIENT_UNAVAILABLE",
      progress: 0,
    });
    return;
  }

  await updateJob(jobId, { status: "generating", progress: 20 });

  const prompt = buildVideoPrompt(input);
  const videoModel = model || "sora-1.5-mini";
  const duration = input.durationSeconds || 8;
  const size = (input.aspectRatio || "9:16") === "9:16" ? "1080x1920" : "1920x1080";

  try {
    // Access the videos.generations endpoint if the SDK supports it
    const raw = client as unknown as {
      videos?: {
        generations?: {
          create: (params: unknown) => Promise<{
            id?: string;
            status?: string;
            [k: string]: unknown;
          }>;
          retrieve?: (id: string) => Promise<{
            id?: string;
            status?: string;
            output?: Array<{ url?: string; thumbnail_url?: string }>;
            error?: string;
            [k: string]: unknown;
          }>;
        };
      };
    };

    if (!raw.videos?.generations?.create) {
      // SDK version predates the video API — return unsupported rather than crash
      await updateJob(jobId, {
        status: "unsupported",
        errorCode: "SDK_NO_VIDEO",
        unsupportedReason:
          "This OpenAI SDK version does not include the video generation endpoint. The Sora API is not yet in general availability. Your reel script and storyboard are saved.",
        progress: 0,
      });
      return;
    }

    await updateJob(jobId, { progress: 35 });

    const response = await raw.videos.generations.create({
      model: videoModel,
      prompt,
      n: 1,
      size,
      duration,
    });

    const openaiJobId = response.id as string | undefined;
    if (!openaiJobId) {
      throw new Error("No job ID returned from OpenAI video API");
    }

    await updateJob(jobId, {
      openaiJobId,
      status: "generating",
      progress: 50,
    });
    logger.info(
      { jobId, openaiJobId },
      "OpenAI video job created — polling for completion"
    );

    // Poll for completion (max 10 min, 10 s intervals)
    const maxAttempts = 60;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      await new Promise((r) => setTimeout(r, 10_000));

      const poll = await raw.videos.generations.retrieve?.(openaiJobId);
      if (!poll) break;

      const pollStatus = poll.status as string | undefined;

      if (pollStatus === "completed") {
        const outputs = poll.output as
          | Array<{ url?: string; thumbnail_url?: string }>
          | undefined;
        const videoUrl = outputs?.[0]?.url ?? null;
        const thumbnailUrl = outputs?.[0]?.thumbnail_url ?? null;
        await updateJob(jobId, {
          status: "completed",
          progress: 100,
          videoUrl,
          thumbnailUrl,
        });
        logger.info(
          { jobId, openaiJobId, hasVideo: !!videoUrl },
          "Reel video generation completed"
        );
        return;
      }

      if (pollStatus === "failed") {
        const errMsg =
          (poll.error as string) || "Video generation failed on OpenAI side.";
        await updateJob(jobId, {
          status: "failed",
          error: errMsg,
          errorCode: "OPENAI_FAILED",
          progress: 0,
        });
        return;
      }

      const progressMap: Record<string, number> = {
        queued: 50,
        processing: 70,
        rendering: 85,
      };
      const statusMap: Record<string, VideoJobStatus> = {
        queued: "generating",
        processing: "generating",
        rendering: "rendering",
      };
      const prog = progressMap[pollStatus ?? ""] ?? Math.min(55 + attempt * 2, 92);
      const mappedStatus: VideoJobStatus =
        statusMap[pollStatus ?? ""] ?? "generating";
      await updateJob(jobId, { status: mappedStatus, progress: prog });
    }

    // Timed out
    await updateJob(jobId, {
      status: "failed",
      error: "Video generation timed out after 10 minutes.",
      errorCode: "TIMEOUT",
      progress: 0,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ jobId, err }, "Video generation failed");

    let errorCode = "GENERATION_FAILED";
    let status: VideoJobStatus = "failed";
    let unsupportedReason: string | null = null;

    if (
      msg.includes("404") ||
      msg.includes("not found") ||
      msg.includes("model_not_found") ||
      msg.includes("does not exist")
    ) {
      errorCode = "VIDEO_UNSUPPORTED";
      status = "unsupported";
      unsupportedReason =
        "Video generation is not enabled on this OpenAI account. The Sora API requires special access. Your reel script and storyboard are saved.";
    } else if (
      msg.includes("permission") ||
      msg.includes("403") ||
      msg.includes("access")
    ) {
      errorCode = "VIDEO_UNSUPPORTED";
      status = "unsupported";
      unsupportedReason =
        "Your OpenAI account does not have access to the video generation API. Your reel script and storyboard are saved.";
    } else if (msg.includes("quota") || msg.includes("billing")) {
      errorCode = "QUOTA_EXCEEDED";
    }

    await updateJob(jobId, {
      status,
      error: status === "unsupported" ? null : msg,
      errorCode,
      unsupportedReason,
      progress: 0,
    });
  }
}

// ── Admin capability check ────────────────────────────────────────────────────

export interface VideoCapabilityResult {
  available: boolean;
  keyPresent: boolean;
  activeKeyName: string | null;
  reason: string;
  videoModels: string[];
  checkedAt: string;
}

export async function checkVideoCapability(): Promise<VideoCapabilityResult> {
  const keyName = getActiveAIKeyName();
  const keyPresent = !!keyName;
  const checkedAt = new Date().toISOString();

  if (!keyPresent) {
    return {
      available: false,
      keyPresent: false,
      activeKeyName: null,
      reason: "No AI key configured. Set CHAT_BOT, OPENAI_API_KEY, or AI_API_KEY.",
      videoModels: [],
      checkedAt,
    };
  }

  const client = getAIClient();
  if (!client) {
    return {
      available: false,
      keyPresent: true,
      activeKeyName: keyName,
      reason: "AI client unavailable.",
      videoModels: [],
      checkedAt,
    };
  }

  try {
    const models = await client.models.list();
    const videoModels = models.data
      .map((m) => m.id)
      .filter(
        (id) =>
          id.includes("sora") ||
          id.startsWith("video-") ||
          id.includes("-video")
      );

    if (videoModels.length === 0) {
      return {
        available: false,
        keyPresent: true,
        activeKeyName: keyName,
        reason:
          "Video generation not enabled for this account. Sora API requires special access from OpenAI.",
        videoModels: [],
        checkedAt,
      };
    }

    return {
      available: true,
      keyPresent: true,
      activeKeyName: keyName,
      reason: `Video generation available — ${videoModels.length} model(s) accessible`,
      videoModels,
      checkedAt,
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return {
      available: false,
      keyPresent: true,
      activeKeyName: keyName,
      reason: `Model check failed: ${msg}`,
      videoModels: [],
      checkedAt,
    };
  }
}
