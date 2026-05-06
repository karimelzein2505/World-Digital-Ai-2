/**
 * Secret Resolver — multi-alias fallback for all integration env vars.
 *
 * Core behaviours:
 *  - resolveEnv(...candidates)  — returns value of first set candidate
 *  - scanAllSecrets()           — scans the full alias map, returns structured report
 *  - Results cached for CACHE_TTL (10 min) — call clearResolverCache() to invalidate
 *  - Never logs raw secret values; only masked representations
 */

import { logger } from "./logger.js";
import { SECRET_ALIASES, type AliasGroup, type IntegrationAliases } from "../config/secretAliases.js";

const CACHE_TTL_MS = 10 * 60 * 1000;

// ── Types ──────────────────────────────────────────────────────────────────────

export interface CandidateResult {
  key: string;
  present: boolean;
  masked: string | null;
  isActive: boolean;
}

export interface ResolvedGroup {
  label: string;
  required: boolean;
  hint?: string;
  activeKey: string | null;
  activeMasked: string | null;
  candidates: CandidateResult[];
  conflict: boolean;
  conflictingKeys: string[];
}

export interface ResolvedIntegration {
  id: string;
  name: string;
  groups: ResolvedGroup[];
  fullyResolved: boolean;
  missingRequired: string[];
  conflicts: string[];
  presentCount: number;
  requiredCount: number;
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function mask(v?: string): string | null {
  if (!v) return null;
  if (v.length <= 8) return "****";
  return `${v.slice(0, 4)}****${v.slice(-4)}`;
}

// ── Cache ──────────────────────────────────────────────────────────────────────

let _cache: ResolvedIntegration[] | null = null;
let _cacheTs = 0;

export function clearResolverCache(): void {
  _cache = null;
  _cacheTs = 0;
}

// ── Core ───────────────────────────────────────────────────────────────────────

/**
 * Returns the value of the first env var in candidates that is set and non-empty.
 * Logs which candidate was selected (key name only, never the value).
 */
export function resolveEnv(...candidates: string[]): string | undefined {
  for (const key of candidates) {
    const val = process.env[key];
    if (val && val.trim()) {
      if (candidates.length > 1) {
        logger.debug({ resolvedKey: key, candidates }, "Secret resolved via alias");
      }
      return val.trim();
    }
  }
  return undefined;
}

/**
 * Like resolveEnv but accepts an AliasGroup directly.
 */
export function resolveGroup(group: AliasGroup): string | undefined {
  return resolveEnv(...group.candidates);
}

/**
 * Scans all integrations in SECRET_ALIASES and returns a structured report.
 * Results are cached for CACHE_TTL_MS. Call clearResolverCache() to force refresh.
 */
export function scanAllSecrets(): ResolvedIntegration[] {
  const now = Date.now();
  if (_cache && now - _cacheTs < CACHE_TTL_MS) {
    return _cache;
  }

  const result: ResolvedIntegration[] = SECRET_ALIASES.map(
    (integration: IntegrationAliases) => resolveIntegration(integration)
  );

  _cache = result;
  _cacheTs = now;

  const issues = result.filter((r) => r.missingRequired.length > 0 || r.conflicts.length > 0);
  if (issues.length > 0) {
    logger.warn(
      { integrations: issues.map((i) => ({ id: i.id, missingRequired: i.missingRequired, conflicts: i.conflicts })) },
      "Secret resolver: integrations with missing required secrets or conflicts"
    );
  }

  return result;
}

/**
 * Scan a single integration by ID.
 */
export function scanIntegration(id: string): ResolvedIntegration | null {
  const def = SECRET_ALIASES.find((a) => a.id === id);
  if (!def) return null;
  return resolveIntegration(def);
}

// ── Private ────────────────────────────────────────────────────────────────────

function resolveIntegration(integration: IntegrationAliases): ResolvedIntegration {
  const missingRequired: string[] = [];
  const conflicts: string[] = [];

  const groups: ResolvedGroup[] = integration.groups.map((group) => {
    const candidates: CandidateResult[] = group.candidates.map((key) => {
      const val = process.env[key];
      const present = !!(val && val.trim());
      return { key, present, masked: present ? mask(val) : null, isActive: false };
    });

    const presentCandidates = candidates.filter((c) => c.present);
    const conflict = presentCandidates.length > 1;

    let activeKey: string | null = null;
    let activeMasked: string | null = null;

    if (presentCandidates.length > 0) {
      presentCandidates[0].isActive = true;
      activeKey = presentCandidates[0].key;
      activeMasked = presentCandidates[0].masked;
    }

    if (conflict) {
      conflicts.push(`${group.label}: multiple keys set (${presentCandidates.map((c) => c.key).join(", ")}) — "${activeKey}" is active`);
    }

    if (group.required && !activeKey) {
      missingRequired.push(group.label);
    }

    return {
      label: group.label,
      required: group.required,
      hint: group.hint,
      activeKey,
      activeMasked,
      candidates,
      conflict,
      conflictingKeys: conflict ? presentCandidates.map((c) => c.key) : [],
    };
  });

  const requiredCount = integration.groups.filter((g) => g.required).length;
  const presentCount = groups.filter((g) => g.activeKey !== null).length;
  const fullyResolved = missingRequired.length === 0;

  return {
    id: integration.id,
    name: integration.name,
    groups,
    fullyResolved,
    missingRequired,
    conflicts,
    presentCount,
    requiredCount,
  };
}
