"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { api, type AdHistoryItem } from "@/lib/api";

export default function DashboardPage() {
  const { user, loading, logout, refresh } = useAuth();
  const [history, setHistory] = useState<AdHistoryItem[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);
  const [portalError, setPortalError] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      window.location.href = "/login";
    }
  }, [user, loading]);

  useEffect(() => {
    if (user) {
      setHistoryLoading(true);
      api.ads.history().then((res) => {
        if (res.ok) setHistory(res.data.items);
        setHistoryLoading(false);
      });
    }
  }, [user]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("subscription") === "success") {
      refresh();
    }
  }, [refresh]);

  const openBillingPortal = async () => {
    setPortalLoading(true);
    setPortalError(null);
    const res = await api.stripe.portal();
    if (res.ok && res.data.url) {
      window.location.href = res.data.url;
    } else {
      setPortalError(res.error || "Could not open billing portal. Please try again.");
      setPortalLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#E8F4FD" }}>
        <div className="text-center">
          <svg className="w-8 h-8 animate-spin mx-auto mb-3" style={{ color: "#C13A2A" }} fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const isSubscribed = user.subscriptionStatus === "active";

  return (
    <div className="min-h-screen pt-20 pb-16 px-6" style={{ background: "#E8F4FD" }}>
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="eyebrow-line mb-3">Dashboard</div>
          <h1 className="text-3xl font-black text-gray-900 mb-1">
            Welcome back, {user.name.split(" ")[0]}!
          </h1>
          <p className="text-gray-500 text-sm">{user.email}</p>
        </div>

        {/* Subscription Status */}
        <div
          className="rounded-2xl p-5 mb-6"
          style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)" }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-gray-900">Subscription Status</h2>
            <span
              className="text-xs font-bold px-3 py-1 rounded-full"
              style={{
                background: isSubscribed ? "rgba(34,197,94,0.12)" : "rgba(193,58,42,0.08)",
                color: isSubscribed ? "#16a34a" : "#C13A2A",
              }}
            >
              {isSubscribed ? "Active" : user.subscriptionStatus === "paused" ? "Paused" : "No Subscription"}
            </span>
          </div>

          {isSubscribed ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">Your subscription is active. You can generate AI ad campaigns now.</p>
              <div className="flex gap-2">
                <Link
                  href="/generate"
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold text-white text-center"
                  style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
                >
                  Generate New Ads
                </Link>
                <button
                  onClick={openBillingPortal}
                  disabled={portalLoading}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border text-gray-700 hover:bg-gray-50 disabled:opacity-60"
                  style={{ border: "1px solid rgba(0,0,0,0.12)" }}
                >
                  {portalLoading ? "Opening…" : "Manage Billing"}
                </button>
              </div>
              {portalError && (
                <p className="text-xs text-red-600 rounded-lg px-3 py-2 border border-red-100 bg-red-50">{portalError}</p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">Subscribe to unlock AI-powered ad generation across Google, Meta, and Snapchat.</p>
              <Link
                href="/subscribe"
                className="block py-2.5 rounded-xl text-sm font-bold text-white text-center"
                style={{ background: "linear-gradient(to right, #4285C7, #C13A2A)" }}
              >
                Choose a Plan
              </Link>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Link
            href="/generate"
            className="rounded-2xl p-4 flex flex-col gap-2 transition-all hover:shadow-md"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)" }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)" }}>
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <p className="text-sm font-bold text-gray-900">Generate Ads</p>
            <p className="text-xs text-gray-500">Create AI-powered campaigns</p>
          </Link>

          <Link
            href="/subscribe"
            className="rounded-2xl p-4 flex flex-col gap-2 transition-all hover:shadow-md"
            style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)" }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #4285C7, #C13A2A)" }}>
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <p className="text-sm font-bold text-gray-900">Billing</p>
            <p className="text-xs text-gray-500">Manage your subscription</p>
          </Link>
        </div>

        {/* Ad History */}
        <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid rgba(0,0,0,0.06)" }}>
          <h2 className="font-bold text-gray-900 mb-4">Recent Campaigns</h2>

          {historyLoading ? (
            <div className="text-center py-6">
              <svg className="w-6 h-6 animate-spin mx-auto" style={{ color: "#C13A2A" }} fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            </div>
          ) : history.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 rounded-2xl mx-auto mb-3 flex items-center justify-center" style={{ background: "#F5F5F5" }}>
                <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <p className="text-gray-500 text-sm">No campaigns yet.</p>
              <p className="text-gray-400 text-xs mt-1">Generate your first AI ad campaign to get started.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 rounded-xl"
                  style={{ background: "#F8FBFE" }}
                >
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.businessName}</p>
                    <p className="text-xs text-gray-500">
                      {item.category} · {item.subcategory}
                    </p>
                  </div>
                  <span
                    className="text-xs px-2 py-1 rounded-full font-medium"
                    style={{
                      background: item.status === "confirmed" ? "rgba(34,197,94,0.12)" : "rgba(66,133,199,0.12)",
                      color: item.status === "confirmed" ? "#16a34a" : "#4285C7",
                    }}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sign Out */}
        <div className="text-center mt-8">
          <button
            onClick={logout}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors underline"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
