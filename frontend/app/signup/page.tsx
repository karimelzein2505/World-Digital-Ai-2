"use client";

import { useState } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { useAuth } from "@/context/AuthContext";

function WDLogo() {
  return (
    <svg width="48" height="48" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="36" height="36" rx="8" fill="white" />
      <path d="M5 8L10 28L15 16L20 28L25 8" stroke="#C13A2A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 8L23 28L28 16L31 22" stroke="#4285C7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </svg>
  );
}

export default function SignupPage() {
  const { signup } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    const result = await signup(form.name, form.email, form.password);
    if (result.ok) {
      window.location.href = "/subscribe";
    } else {
      setError(result.error || "Signup failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-24"
      style={{ background: "linear-gradient(160deg, #FDE8E2 0%, #E8F4FD 100%)" }}
    >
      <div className="w-full max-w-sm">
        <div
          className="rounded-3xl px-8 py-10"
          style={{ background: "rgba(232,244,253,0.9)", border: "1px solid rgba(0,0,0,0.06)", boxShadow: "0 8px 40px rgba(0,0,0,0.08)" }}
        >
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3 justify-center mb-5" aria-label="worlddigital.ai home">
              <WDLogo />
              <span className="font-bold text-lg text-gray-800">worlddigital.ai</span>
            </Link>
            <h1 className="text-2xl font-black text-gray-900 mb-1">Create Account</h1>
            <p className="text-gray-500 text-sm">Start your AI marketing journey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div role="alert" className="text-sm px-4 py-3 rounded-xl" style={{ background: "rgba(193,58,42,0.08)", border: "1px solid rgba(193,58,42,0.25)", color: "#C13A2A" }}>
                {error}
              </div>
            )}

            <input
              type="text"
              autoComplete="name"
              required
              className="input-light"
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="email"
              autoComplete="email"
              required
              className="input-light"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                className="input-light pr-12"
                placeholder="Password (min. 8 characters)"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Toggle password visibility"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>

            <input
              type="password"
              autoComplete="new-password"
              required
              className="input-light"
              placeholder="Confirm Password"
              value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-full font-bold text-base text-white transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ background: loading ? "#9B2D1F" : "linear-gradient(to right, #4285C7, #C13A2A)", boxShadow: "0 4px 20px rgba(193,58,42,0.3)" }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Creating account...
                </span>
              ) : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold" style={{ color: "#C13A2A" }}>
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
