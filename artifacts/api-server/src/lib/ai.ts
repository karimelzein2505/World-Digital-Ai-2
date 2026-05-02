/**
 * Central AI service — ALL AI features route through here.
 * Reads the API key from process.env.CHAT_BOT only.
 * Never exposes the key to the frontend.
 */

import OpenAI from "openai";
import { logger } from "./logger.js";

// ── Single key source ─────────────────────────────────────────────────────────

function getApiKey(): string | undefined {
  return process.env["CHAT_BOT"];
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

/**
 * Core AI call — every feature uses this.
 * Returns the raw text response, or null if AI is not configured or the call failed.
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
      logger.error({ status: response.status, err }, "AI API error");
      return null;
    }

    const data = (await response.json()) as {
      choices: Array<{ message: { content: string } }>;
    };
    return data.choices?.[0]?.message?.content ?? null;
  } catch (err) {
    logger.error({ err }, "AI call failed");
    return null;
  }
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
