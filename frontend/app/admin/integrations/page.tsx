"use client";

import { useState, useEffect } from "react";
import { useAdminAuth } from "../layout";

// ── Social platform status types ──────────────────────────────────────────────

interface SocialDebugResult {
  checked_at: string;
  dry_run_mode: boolean;
  summary: { readyToPost: string[]; needsOAuth: string[]; needsAppApproval: string[]; notConfigured: string[] };
  meta: { configured: boolean; tokenValid: boolean; tokenMasked: string | null; pagesFound: boolean; pageName: string | null; instagramBusinessFound: boolean; canPostFacebook: boolean; canPostInstagram: boolean; issues: string[] };
  tiktok: { siteVerificationConfigured: boolean; verificationCode: string | null; verificationMetaTag: boolean; verificationRouteLive: boolean; postingReady: boolean; issues: string[] };
  youtube: { apiKeyConfigured: boolean; apiKeyValid: boolean; apiKeyMasked: string | null; oauthConfigured: boolean; uploadReady: boolean; issues: string[] };
  linkedin: { clientConfigured: boolean; accessTokenConfigured: boolean; accessTokenMasked: string | null; organizationConfigured: boolean; postingReady: boolean; issues: string[] };
  x: { configured: boolean; credentialsValid: boolean; userHandle: string | null; readWriteAccess: boolean; postingReady: boolean; issues: string[] };
  snapchat: {
    clientIdSet: boolean; clientSecretSet: boolean; accessTokenSet: boolean;
    refreshTokenSet: boolean; adAccountIdSet: boolean;
    accessTokenMasked: string | null; refreshTokenMasked: string | null;
    clientConfigured: boolean; marketingApiReady: boolean;
    tokenExpired: boolean; canRefresh: boolean;
    issues: string[]; oauthSetupUrl: string;
  };
}

type SocialLevel = "ready" | "oauth" | "approval" | "partial" | "missing";

function socialLevelFor(platform: string, d: SocialDebugResult): SocialLevel {
  if (d.summary.readyToPost.includes(platform)) return "ready";
  if (d.summary.needsOAuth.includes(platform)) return "oauth";
  if (d.summary.needsAppApproval.includes(platform)) return "approval";
  if (d.summary.notConfigured.includes(platform)) return "missing";
  return "partial";
}

const SOCIAL_LEVEL_STYLE: Record<SocialLevel, { label: string; bg: string; color: string }> = {
  ready:    { label: "Ready to publish", bg: "rgba(22,163,74,0.1)",   color: "#16A34A" },
  oauth:    { label: "Needs OAuth",      bg: "rgba(217,119,6,0.1)",   color: "#D97706" },
  approval: { label: "Needs app approval", bg: "rgba(124,58,237,0.1)", color: "#7C3AED" },
  partial:  { label: "Partially set up", bg: "rgba(37,99,235,0.1)",   color: "#2563EB" },
  missing:  { label: "Not configured",   bg: "rgba(0,0,0,0.05)",      color: "#6B7280" },
};

interface SocialPlatformCardProps {
  icon: string;
  name: string;
  level: SocialLevel;
  details: Array<{ label: string; value: string | boolean | null }>;
  issues: string[];
}

function SocialPlatformCard({ icon, name, level, details, issues }: SocialPlatformCardProps) {
  const s = SOCIAL_LEVEL_STYLE[level];
  return (
    <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid #E2E8F0" }}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <span className="font-bold text-sm" style={{ color: "#0F172A" }}>{name}</span>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: s.bg, color: s.color }}>{s.label}</span>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-2">
        {details.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between text-xs">
            <span style={{ color: "#94A3B8" }}>{label}</span>
            <span className="font-medium" style={{ color: value === true ? "#16A34A" : value === false ? "#DC2626" : "#374151" }}>
              {value === true ? "✓ Yes" : value === false ? "✗ No" : value ?? "—"}
            </span>
          </div>
        ))}
      </div>
      {issues.map((iss, i) => (
        <div key={i} className="mt-1 px-3 py-1.5 rounded-xl text-xs" style={{ background: "#FEF3C7", color: "#92400E" }}>⚠ {iss}</div>
      ))}
    </div>
  );
}

interface Integration {
  name: string;
  key: string;
  value: string;
  status: "connected" | "missing" | "misconfigured";
  note?: string;
  warning?: string;
}

function StatusIcon({ status }: { status: string }) {
  if (status === "connected") return <span className="text-green-500">●</span>;
  if (status === "missing") return <span className="text-red-500">●</span>;
  return <span className="text-yellow-500">●</span>;
}

function StatusBadge({ status }: { status: string }) {
  const m: Record<string, { bg: string; text: string }> = {
    connected: { bg: "rgba(22,163,74,0.1)", text: "#16A34A" },
    missing: { bg: "rgba(239,68,68,0.1)", text: "#DC2626" },
    misconfigured: { bg: "rgba(234,179,8,0.1)", text: "#CA8A04" },
  };
  const c = m[status] || m.missing;
  return <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: c.bg, color: c.text }}>{status}</span>;
}

export default function AdminIntegrations() {
  const { token } = useAdminAuth();
  const [items, setItems] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);
  const [socialData, setSocialData] = useState<SocialDebugResult | null>(null);
  const [socialLoading, setSocialLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    fetch("/api/v1/admin/integrations", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json()).then(setItems).finally(() => setLoading(false));
  }, [token]);

  function runSocialCheck() {
    setSocialLoading(true);
    fetch("/api/social/debug")
      .then((r) => r.json())
      .then((d) => setSocialData(d as SocialDebugResult))
      .finally(() => setSocialLoading(false));
  }

  useEffect(() => { runSocialCheck(); }, []);

  const connected = items.filter((i) => i.status === "connected").length;
  const issues = items.filter((i) => i.status !== "connected").length;

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-2xl font-black" style={{ color: "#0F172A" }}>Integration Health</h2>
        <p className="text-sm mt-1" style={{ color: "#64748B" }}>Status of all API keys and external services. Values are masked for security.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Integrations", value: items.length, color: "#0F172A" },
          { label: "Connected", value: connected, color: "#16A34A" },
          { label: "Needs Attention", value: issues, color: issues > 0 ? "#DC2626" : "#16A34A" },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-2xl p-5" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <p className="text-2xl font-black" style={{ color }}>{value}</p>
            <p className="text-sm mt-1" style={{ color: "#64748B" }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Email warning */}
      <div className="rounded-2xl p-5" style={{ background: "#FEF3C7", border: "1px solid #FDE68A" }}>
        <div className="flex gap-3">
          <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          <div>
            <p className="font-bold text-yellow-800">SendGrid Email Action Required</p>
            <p className="text-sm text-yellow-700 mt-1">
              <strong>support@worlddigital.ai</strong> was just registered as a sender in SendGrid. A verification email was sent to that address — someone with access to <strong>support@worlddigital.ai</strong> inbox must click the confirmation link. Until verified, no password-reset or system emails will be delivered.
            </p>
            <div className="mt-3 p-3 rounded-xl text-xs space-y-1" style={{ background: "rgba(255,255,255,0.6)" }}>
              <p className="font-bold text-yellow-800">Steps to fix:</p>
              <p className="text-yellow-700">1. Open the inbox for support@worlddigital.ai</p>
              <p className="text-yellow-700">2. Find the email from SendGrid titled &quot;Please Verify Your Sender Identity&quot;</p>
              <p className="text-yellow-700">3. Click the &quot;Verify Single Sender&quot; button in that email</p>
              <p className="text-yellow-700">4. Done — emails will begin delivering immediately</p>
            </div>
          </div>
        </div>
      </div>

      {/* Social Platform Integrations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-black" style={{ color: "#0F172A" }}>Social Platform Integrations</h3>
            <p className="text-xs mt-0.5" style={{ color: "#64748B" }}>Live status of all organic social posting credentials. No values exposed.</p>
          </div>
          <button
            onClick={runSocialCheck}
            disabled={socialLoading}
            className="px-4 py-2 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-50"
            style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)" }}
          >
            {socialLoading ? "Checking..." : "Test Integrations"}
          </button>
        </div>

        {socialData && (
          <>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {[
                { label: "Ready to post", count: socialData.summary.readyToPost.length, items: socialData.summary.readyToPost, color: "#16A34A" },
                { label: "Needs OAuth", count: socialData.summary.needsOAuth.length, items: socialData.summary.needsOAuth, color: "#D97706" },
                { label: "Needs approval", count: socialData.summary.needsAppApproval.length, items: socialData.summary.needsAppApproval, color: "#7C3AED" },
                { label: "Not configured", count: socialData.summary.notConfigured.length, items: socialData.summary.notConfigured, color: "#6B7280" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl p-4" style={{ background: "white", border: "1px solid #E2E8F0" }}>
                  <p className="text-xl font-black" style={{ color: s.color }}>{s.count}</p>
                  <p className="text-xs font-semibold mt-0.5" style={{ color: "#64748B" }}>{s.label}</p>
                  {s.items.length > 0 && <p className="text-xs mt-1" style={{ color: "#94A3B8" }}>{s.items.join(", ")}</p>}
                </div>
              ))}
            </div>

            {socialData.dry_run_mode && (
              <div className="mb-4 px-4 py-2.5 rounded-xl text-sm font-semibold" style={{ background: "#EFF6FF", color: "#1D4ED8", border: "1px solid #BFDBFE" }}>
                🧪 DRY RUN MODE active — posts are simulated, not published publicly (SOCIAL_DRY_RUN=true)
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              <SocialPlatformCard
                icon="📘" name="Meta — Facebook & Instagram"
                level={socialLevelFor("facebook", socialData)}
                details={[
                  { label: "Token valid", value: socialData.meta.tokenValid },
                  { label: "Token", value: socialData.meta.tokenMasked },
                  { label: "Facebook page", value: socialData.meta.pagesFound },
                  { label: "Instagram account", value: socialData.meta.instagramBusinessFound },
                ]}
                issues={socialData.meta.issues}
              />
              <SocialPlatformCard
                icon="🎵" name="TikTok"
                level={socialLevelFor("tiktok", socialData)}
                details={[
                  { label: "Site verification", value: socialData.tiktok.siteVerificationConfigured },
                  { label: "Meta tag in HTML", value: socialData.tiktok.verificationMetaTag },
                  { label: "Posting ready", value: socialData.tiktok.postingReady },
                ]}
                issues={socialData.tiktok.issues}
              />
              <SocialPlatformCard
                icon="▶️" name="YouTube"
                level={socialLevelFor("youtube", socialData)}
                details={[
                  { label: "API key", value: socialData.youtube.apiKeyMasked },
                  { label: "API key valid", value: socialData.youtube.apiKeyValid },
                  { label: "OAuth configured", value: socialData.youtube.oauthConfigured },
                  { label: "Upload ready", value: socialData.youtube.uploadReady },
                ]}
                issues={socialData.youtube.issues}
              />
              <SocialPlatformCard
                icon="💼" name="LinkedIn"
                level={socialLevelFor("linkedin", socialData)}
                details={[
                  { label: "App credentials", value: socialData.linkedin.clientConfigured },
                  { label: "Access token", value: socialData.linkedin.accessTokenMasked },
                  { label: "Organization set", value: socialData.linkedin.organizationConfigured },
                  { label: "Posting ready", value: socialData.linkedin.postingReady },
                ]}
                issues={socialData.linkedin.issues}
              />
              <SocialPlatformCard
                icon="𝕏" name="X (Twitter)"
                level={socialLevelFor("x", socialData)}
                details={[
                  { label: "All credentials set", value: socialData.x.configured },
                  { label: "Credentials valid", value: socialData.x.credentialsValid },
                  { label: "Handle", value: socialData.x.userHandle },
                  { label: "Read+Write access", value: socialData.x.readWriteAccess },
                ]}
                issues={socialData.x.issues}
              />
              <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid #E2E8F0" }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">👻</span>
                    <span className="font-bold text-sm" style={{ color: "#0F172A" }}>Snapchat Marketing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {(() => {
                      const level = socialLevelFor("snapchat", socialData);
                      const s = SOCIAL_LEVEL_STYLE[level];
                      return <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: s.bg, color: s.color }}>{s.label}</span>;
                    })()}
                    <a href="/admin/integrations/snapchat" className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(255,193,7,0.1)", color: "#D97706" }}>Setup →</a>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-2">
                  {[
                    { label: "Client ID", value: socialData.snapchat.clientIdSet },
                    { label: "Client Secret", value: socialData.snapchat.clientSecretSet },
                    { label: "Access Token", value: socialData.snapchat.accessTokenSet ? (socialData.snapchat.tokenExpired ? "Expired" : socialData.snapchat.accessTokenMasked) : false },
                    { label: "Refresh Token", value: socialData.snapchat.refreshTokenSet },
                    { label: "Ad Account ID", value: socialData.snapchat.adAccountIdSet },
                    { label: "Marketing API ready", value: socialData.snapchat.marketingApiReady },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between text-xs">
                      <span style={{ color: "#94A3B8" }}>{label}</span>
                      <span className="font-medium" style={{ color: value === true ? "#16A34A" : value === false ? "#DC2626" : typeof value === "string" && value === "Expired" ? "#D97706" : "#374151" }}>
                        {value === true ? "✓ Yes" : value === false ? "✗ No" : value ?? "—"}
                      </span>
                    </div>
                  ))}
                </div>
                {socialData.snapchat.tokenExpired && socialData.snapchat.canRefresh && (
                  <div className="mt-2 px-3 py-1.5 rounded-xl text-xs" style={{ background: "#FEF3C7", color: "#92400E" }}>
                    ⚠ Token expired — refresh token available. <a href="/admin/integrations/snapchat" className="font-bold underline">Click Setup to refresh</a>
                  </div>
                )}
                {socialData.snapchat.issues.filter(i => !i.includes("expired")).map((iss, i) => (
                  <div key={i} className="mt-1 px-3 py-1.5 rounded-xl text-xs" style={{ background: "#FEF3C7", color: "#92400E" }}>⚠ {iss}</div>
                ))}
              </div>
            </div>
          </>
        )}

        {socialLoading && !socialData && (
          <div className="flex justify-center py-10">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      <div>
        <h3 className="text-lg font-black mb-4" style={{ color: "#0F172A" }}>API Key & Service Health</h3>
      </div>

      {loading ? (
        <div className="flex justify-center h-40 items-center">
          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ background: "white", border: "1px solid #E2E8F0" }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: "#F8FAFC", borderBottom: "1px solid #E2E8F0" }}>
                {["Integration", "Secret Key", "Masked Value", "Status", "Notes"].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: "#64748B" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.key} className="hover:bg-slate-50 transition-colors border-b last:border-0" style={{ borderColor: "#F8FAFC" }}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <StatusIcon status={item.status} />
                      <span className="text-sm font-semibold" style={{ color: "#0F172A" }}>{item.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-xs font-mono" style={{ color: "#94A3B8" }}>{item.key}</td>
                  <td className="px-5 py-3 text-xs font-mono" style={{ color: "#64748B" }}>{item.value}</td>
                  <td className="px-5 py-3"><StatusBadge status={item.status} /></td>
                  <td className="px-5 py-3 text-xs" style={{ color: "#94A3B8" }}>
                    {item.warning && <span className="text-yellow-600 font-medium block">{item.warning}</span>}
                    {item.note && <span>{item.note}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
