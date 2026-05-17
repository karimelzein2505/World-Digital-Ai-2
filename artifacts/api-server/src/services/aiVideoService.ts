/**
 * AI Video Service — Runway Gen-4 video generation + ElevenLabs voiceover.
 * Video:     RUNWAY_API_KEY → POST /v1/text_to_video → poll /v1/tasks/{id}
 * Voiceover: ELEVENLABS_API_KEY → POST /v1/text-to-speech/{voice_id}
 */

import { getCollection } from "../lib/mongo.js";
import { logger } from "../lib/logger.js";
import { ObjectId } from "mongodb";

// ── Constants ─────────────────────────────────────────────────────────────────

const RUNWAY_BASE = "https://api.runwayml.com/v1";
const RUNWAY_VERSION = "2024-11-06";

const ELEVENLABS_BASE = "https://api.elevenlabs.io/v1";
// Rachel — neutral, professional female voice
const DEFAULT_VOICE_ID = "21m00Tcm4TlvDq8ikWAM";

// ── Types ─────────────────────────────────────────────────────────────────────

export type VideoJobStatus =
  | "queued"
  | "generating"
  | "rendering"
  | "completed"
  | "failed"
  | "unsupported";

export type AudioStatus = "idle" | "generating" | "completed" | "failed";

export interface ReelVideoJob {
  _id?: ObjectId;
  jobId: string;
  contentId: string;
  userId: string;
  status: VideoJobStatus;
  progress: number;
  runwayTaskId: string | null;
  /** @deprecated kept for backward compat with old Sora jobs */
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
  // ── Voiceover fields ──────────────────────────────────────────────────────
  audioStatus: AudioStatus;
  audioUrl: string | null;
  audioError: string | null;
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

// ── Key helpers ───────────────────────────────────────────────────────────────

function runwayKey(): string | null {
  return process.env["RUNWAY_API_KEY"] ?? null;
}

function elevenLabsKey(): string | null {
  return process.env["ELEVENLABS_API_KEY"] ?? null;
}

// ── Runway capability probe ───────────────────────────────────────────────────

export async function probeVideoCapability(): Promise<{
  available: boolean;
  reason: string;
  model?: string;
}> {
  const key = runwayKey();
  if (!key) {
    return {
      available: false,
      reason: "No Runway API key configured. Set the RUNWAY_API_KEY environment variable.",
    };
  }
  return { available: true, reason: "Runway Gen-4 is ready.", model: "gen4_turbo" };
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
  const shots = shotList.slice(0, 4).join(". ");
  const tone = style || "professional and engaging";
  const cta = ctaUrl ? ` End with a clear call to action: visit ${ctaUrl}.` : "";
  const biz = businessName ? `for ${businessName}` : "for a business";

  return [
    `Short-form vertical marketing video ${biz}.`,
    `Style: ${tone}.`,
    `Platform: ${platform || "Instagram Reels, TikTok, YouTube Shorts"}.`,
    `Scene: ${script.slice(0, 280)}.`,
    shots ? `Key visuals: ${shots}.` : "",
    `High-energy, vibrant colours, dynamic motion, brand-safe, no on-screen text.${cta}`,
  ]
    .filter(Boolean)
    .join(" ");
}

// ── Runway ratio helper ───────────────────────────────────────────────────────

function runwayRatio(aspectRatio: string): string {
  if (aspectRatio === "16:9") return "1280:768";
  if (aspectRatio === "1:1")  return "1280:1280";
  // Default: vertical 9:16 for reels
  return "768:1280";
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

  const probe = await probeVideoCapability();
  if (!probe.available) {
    const job: ReelVideoJob = {
      jobId,
      contentId: input.contentId,
      userId: input.userId,
      status: "unsupported",
      progress: 0,
      runwayTaskId: null,
      openaiJobId: null,
      videoUrl: null,
      thumbnailUrl: null,
      script: input.script,
      shotList: input.shotList,
      platform: input.platform || "instagram",
      durationSeconds: input.durationSeconds || 5,
      aspectRatio: input.aspectRatio || "9:16",
      style: input.style || "professional",
      ctaUrl: input.ctaUrl || "",
      businessName: input.businessName || "",
      error: null,
      errorCode: "VIDEO_UNSUPPORTED",
      unsupportedReason: probe.reason,
      audioStatus: "idle",
      audioUrl: null,
      audioError: null,
      createdAt: now,
      updatedAt: now,
    };
    await col().insertOne(job);
    return { jobId, status: "unsupported", unsupportedReason: probe.reason };
  }

  const job: ReelVideoJob = {
    jobId,
    contentId: input.contentId,
    userId: input.userId,
    status: "queued",
    progress: 5,
    runwayTaskId: null,
    openaiJobId: null,
    videoUrl: null,
    thumbnailUrl: null,
    script: input.script,
    shotList: input.shotList,
    platform: input.platform || "instagram",
    durationSeconds: input.durationSeconds || 5,
    aspectRatio: input.aspectRatio || "9:16",
    style: input.style || "professional",
    ctaUrl: input.ctaUrl || "",
    businessName: input.businessName || "",
    error: null,
    errorCode: null,
    unsupportedReason: null,
    audioStatus: elevenLabsKey() ? "idle" : "idle",
    audioUrl: null,
    audioError: null,
    createdAt: now,
    updatedAt: now,
  };
  await col().insertOne(job);
  logger.info({ jobId, contentId: input.contentId }, "Reel video job queued — Runway Gen-4");

  void runVideoGeneration(jobId, input).catch((e) => {
    logger.error({ jobId, err: e }, "Video generation background job crashed");
  });

  return { jobId, status: "queued" };
}

// ── Background generation runner (Runway Gen-4) ────────────────────────────────

async function runVideoGeneration(
  jobId: string,
  input: VideoStartInput
): Promise<void> {
  const key = runwayKey();
  if (!key) {
    await updateJob(jobId, {
      status: "failed",
      error: "Runway API key not configured.",
      errorCode: "CLIENT_UNAVAILABLE",
      progress: 0,
    });
    return;
  }

  await updateJob(jobId, { status: "generating", progress: 15 });

  const prompt = buildVideoPrompt(input);
  const duration = [5, 10].includes(input.durationSeconds ?? 5)
    ? (input.durationSeconds ?? 5)
    : 5;
  const ratio = runwayRatio(input.aspectRatio || "9:16");

  try {
    // ── 1. Create Runway task ────────────────────────────────────────────────
    const createRes = await fetch(`${RUNWAY_BASE}/text_to_video`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "X-Runway-Version": RUNWAY_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gen4_turbo",
        prompt_text: prompt,
        ratio,
        duration,
      }),
    });

    if (!createRes.ok) {
      const body = await createRes.text().catch(() => "");
      logger.error({ jobId, status: createRes.status, body }, "Runway task creation failed");

      if (createRes.status === 401 || createRes.status === 403) {
        await updateJob(jobId, {
          status: "unsupported",
          errorCode: "VIDEO_UNSUPPORTED",
          unsupportedReason: "Invalid or missing Runway API key. Set RUNWAY_API_KEY in your environment secrets.",
          progress: 0,
        });
        return;
      }
      if (createRes.status === 402) {
        await updateJob(jobId, {
          status: "failed",
          error: "Runway account has insufficient credits.",
          errorCode: "QUOTA_EXCEEDED",
          progress: 0,
        });
        return;
      }

      throw new Error(`Runway API error ${createRes.status}: ${body}`);
    }

    const taskData = await createRes.json() as { id?: string; status?: string };
    const runwayTaskId = taskData.id;
    if (!runwayTaskId) {
      throw new Error("Runway returned no task ID");
    }

    await updateJob(jobId, { runwayTaskId, progress: 30 });
    logger.info({ jobId, runwayTaskId }, "Runway task created — polling");

    // ── 2. Poll until complete (max 8 min, 8 s intervals) ───────────────────
    const maxAttempts = 60;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      await new Promise((r) => setTimeout(r, 8_000));

      const pollRes = await fetch(`${RUNWAY_BASE}/tasks/${runwayTaskId}`, {
        headers: {
          "Authorization": `Bearer ${key}`,
          "X-Runway-Version": RUNWAY_VERSION,
        },
      });

      if (!pollRes.ok) {
        logger.warn({ jobId, runwayTaskId, attempt, status: pollRes.status }, "Runway poll failed — retrying");
        continue;
      }

      const poll = await pollRes.json() as {
        id?: string;
        status?: string;
        output?: string[];
        progress?: number;
        failure?: string;
        failureCode?: string;
      };

      const pollStatus = poll.status;

      if (pollStatus === "SUCCEEDED") {
        const videoUrl = poll.output?.[0] ?? null;
        await updateJob(jobId, {
          status: "completed",
          progress: 100,
          videoUrl,
          thumbnailUrl: null,
        });
        logger.info({ jobId, runwayTaskId, hasVideo: !!videoUrl }, "Runway video generation completed");

        // Auto-trigger voiceover if ElevenLabs key is configured
        if (elevenLabsKey()) {
          void generateJobVoiceover(jobId, input.script, input.businessName).catch((e) => {
            logger.error({ jobId, err: e }, "Auto-voiceover failed");
          });
        }
        return;
      }

      if (pollStatus === "FAILED") {
        const errMsg = poll.failure || poll.failureCode || "Runway video generation failed.";
        await updateJob(jobId, {
          status: "failed",
          error: errMsg,
          errorCode: "RUNWAY_FAILED",
          progress: 0,
        });
        return;
      }

      // PENDING or RUNNING — update progress
      const runwayProgress = typeof poll.progress === "number" ? poll.progress : 0;
      const mappedProgress = Math.min(30 + Math.round(runwayProgress * 65), 95);
      const mappedStatus: VideoJobStatus =
        pollStatus === "RUNNING" ? "generating" : "generating";

      await updateJob(jobId, { status: mappedStatus, progress: mappedProgress });
    }

    // Timed out
    await updateJob(jobId, {
      status: "failed",
      error: "Video generation timed out after 8 minutes.",
      errorCode: "TIMEOUT",
      progress: 0,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ jobId, err }, "Runway video generation failed");

    await updateJob(jobId, {
      status: "failed",
      error: msg,
      errorCode: "GENERATION_FAILED",
      progress: 0,
    });
  }
}

// ── ElevenLabs Voiceover ───────────────────────────────────────────────────────

function buildVoiceoverScript(script: string, businessName?: string): string {
  // Strip markdown, trim to ~500 chars so ElevenLabs stays fast
  const cleaned = script
    .replace(/\*\*/g, "")
    .replace(/#{1,6}\s/g, "")
    .replace(/\n{2,}/g, " ")
    .trim();
  const maxLen = 500;
  if (cleaned.length <= maxLen) return cleaned;
  // Cut at last sentence boundary
  const truncated = cleaned.slice(0, maxLen);
  const lastPeriod = Math.max(truncated.lastIndexOf(". "), truncated.lastIndexOf("! "), truncated.lastIndexOf("? "));
  return lastPeriod > 200 ? truncated.slice(0, lastPeriod + 1) : truncated;
}

export async function generateJobVoiceover(
  jobId: string,
  script: string,
  businessName?: string
): Promise<void> {
  const key = elevenLabsKey();
  if (!key) {
    await updateJob(jobId, {
      audioStatus: "failed",
      audioError: "ElevenLabs API key not configured. Set ELEVENLABS_API_KEY.",
    });
    return;
  }

  await updateJob(jobId, { audioStatus: "generating" });

  const text = buildVoiceoverScript(script, businessName);

  try {
    const res = await fetch(
      `${ELEVENLABS_BASE}/text-to-speech/${DEFAULT_VOICE_ID}?output_format=mp3_44100_128`,
      {
        method: "POST",
        headers: {
          "xi-api-key": key,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          model_id: "eleven_turbo_v2_5",
          voice_settings: {
            stability: 0.45,
            similarity_boost: 0.80,
            style: 0.35,
            use_speaker_boost: true,
          },
        }),
      }
    );

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      logger.error({ jobId, status: res.status, body }, "ElevenLabs TTS failed");

      let audioError = `ElevenLabs error ${res.status}`;
      if (res.status === 401) audioError = "Invalid ElevenLabs API key.";
      else if (res.status === 429) audioError = "ElevenLabs rate limit hit — try again shortly.";
      else if (res.status === 422) audioError = "ElevenLabs: voice not available.";

      await updateJob(jobId, { audioStatus: "failed", audioError });
      return;
    }

    const arrayBuffer = await res.arrayBuffer();
    const b64 = Buffer.from(arrayBuffer).toString("base64");
    const audioUrl = `data:audio/mpeg;base64,${b64}`;

    await updateJob(jobId, { audioStatus: "completed", audioUrl });
    logger.info({ jobId, audioBytes: arrayBuffer.byteLength }, "ElevenLabs voiceover generated");
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    logger.error({ jobId, err }, "ElevenLabs voiceover generation failed");
    await updateJob(jobId, { audioStatus: "failed", audioError: msg });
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
  voiceoverAvailable: boolean;
  voiceoverReason: string;
}

export async function checkVideoCapability(): Promise<VideoCapabilityResult> {
  const runwayPresent = !!runwayKey();
  const elevenLabsPresent = !!elevenLabsKey();
  const checkedAt = new Date().toISOString();

  return {
    available: runwayPresent,
    keyPresent: runwayPresent,
    activeKeyName: runwayPresent ? "RUNWAY_API_KEY" : null,
    reason: runwayPresent
      ? "Runway Gen-4 video generation is configured and ready."
      : "Set RUNWAY_API_KEY to enable Runway Gen-4 video generation.",
    videoModels: runwayPresent ? ["gen4_turbo"] : [],
    checkedAt,
    voiceoverAvailable: elevenLabsPresent,
    voiceoverReason: elevenLabsPresent
      ? "ElevenLabs voiceover is configured and ready."
      : "Set ELEVENLABS_API_KEY to enable AI voiceover.",
  };
}
