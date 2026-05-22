/**
 * Central AI service — ALL AI features route through here.
 * Reads the API key from process.env.CHAT_BOT only.
 * Never exposes the key to the frontend.
 */

import OpenAI from "openai";
import { logger } from "./logger.js";

// ── Single key source ─────────────────────────────────────────────────────────

import { resolveEnv } from "./secretResolver.js";

function getApiKey(): string | undefined {
  return resolveEnv("CHAT_BOT", "OPENAI_API_KEY", "AI_API_KEY");
}

function createClient(): OpenAI | null {
  const key = getApiKey();
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}

// ── Public helpers ────────────────────────────────────────────────────────────

/** True when CHAT_BOT is set and the AI system is ready */
export function isAIReady(): boolean {
  return !!getApiKey();
}

/** Ping the OpenAI API — returns true if the key works */
export async function pingAI(): Promise<boolean> {
  try {
    const client = createClient();
    if (!client) return false;
    const models = await client.models.list();
    return models.data.length > 0;
  } catch {
    return false;
  }
}

// ── Core call ─────────────────────────────────────────────────────────────────

export interface AIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface AICallOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
}

const AI_RETRY_ATTEMPTS = 3;
const AI_RETRY_DELAY_MS = 1200;

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * Core AI call — every feature uses this.
 * Retries up to 3 times on transient failures (5xx, network errors).
 * Does NOT retry on 400/401/429 (bad request, bad key, quota exhausted).
 * Returns the raw text response, or null if AI is not configured or all attempts failed.
 */
export async function callAI(
  messages: AIMessage[],
  options: AICallOptions = {}
): Promise<string | null> {
  const key = getApiKey();
  if (!key) {
    logger.warn("CHAT_BOT not configured — AI call skipped");
    return null;
  }

  for (let attempt = 1; attempt <= AI_RETRY_ATTEMPTS; attempt++) {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: options.model ?? "gpt-4o-mini",
          messages,
          temperature: options.temperature ?? 0.7,
          max_tokens: options.maxTokens ?? 1000,
          ...(options.jsonMode ? { response_format: { type: "json_object" } } : {}),
        }),
      });

      if (!response.ok) {
        const err = await response.text();
        logger.error({ status: response.status, err, attempt }, "AI API error");
        // Don't retry on auth errors, quota exhausted, or bad requests
        if (response.status === 400 || response.status === 401 || response.status === 429) {
          return null;
        }
        if (attempt < AI_RETRY_ATTEMPTS) {
          logger.warn({ status: response.status, attempt }, "AI call failed — retrying");
          await sleep(AI_RETRY_DELAY_MS * attempt);
          continue;
        }
        return null;
      }

      const data = (await response.json()) as {
        choices: Array<{ message: { content: string } }>;
      };
      return data.choices?.[0]?.message?.content ?? null;
    } catch (err) {
      logger.error({ err, attempt }, "AI call threw — network error or timeout");
      if (attempt < AI_RETRY_ATTEMPTS) {
        await sleep(AI_RETRY_DELAY_MS * attempt);
        continue;
      }
      return null;
    }
  }
  return null;
}

/**
 * Convenience wrapper — calls AI in JSON mode and parses the result.
 * Returns null if AI is unavailable or parsing fails.
 */
export async function callAIJson<T>(
  messages: AIMessage[],
  options: AICallOptions = {}
): Promise<T | null> {
  const raw = await callAI(messages, { ...options, jsonMode: true });
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    logger.error({ raw }, "Failed to parse AI JSON response");
    return null;
  }
}

/**
 * Get the raw OpenAI SDK client (needed for DALL-E image generation).
 * Returns null when CHAT_BOT is not set.
 */
export function getAIClient(): OpenAI | null {
  return createClient();
}
