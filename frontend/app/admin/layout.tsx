"use client";

import { useState, useEffect, createContext, useContext } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

interface AdminAuthCtx { token: string | null; logout: () => void; }
const AdminAuthContext = createContext<AdminAuthCtx>({ token: null, logout: () => {} });
export const useAdminAuth = () => useContext(AdminAuthContext);

const nav = [
  { href: "/admin/overview",     label: "Overview",      icon: "📊" },
  { href: "/admin/blogs",        label: "Blog Posts",    icon: "✍️" },
  { href: "/admin/sales",        label: "Sales",         icon: "💰" },
  { href: "/admin/customers",    label: "Customers",     icon: "👥" },
  { href: "/admin/content",      label: "Content",       icon: "🎨" },
  { href: "/admin/publishing",   label: "Publishing",    icon: "📡" },
  { href: "/admin/analytics",    label: "Analytics",     icon: "📈" },
  { href: "/admin/integrations", label: "Integrations",  icon: "🔌" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("wdai_admin_token");
    if (stored) {
      fetch("/api/v1/admin/me", { headers: { Authorization: `Bearer ${stored}` } })
        .then((r) => { if (r.ok) setToken(stored); else localStorage.removeItem("wdai_admin_token"); })
        .catch(() => {})
        .finally(() => setChecking(false));
    } else {
      setChecking(false);
    }
  }, []);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/v1/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) {
      localStorage.setItem("wdai_admin_token", data.token);
      setToken(data.token);
      router.push("/admin/overview");
    } else {
      setError(data.message || "Invalid password");
    }
  };

  const logout = () => {
    localStorage.removeItem("wdai_admin_token");
    setToken(null);
    router.push("/admin");
  };

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#0F172A" }}>
        <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "linear-gradient(135deg,#0F172A 0%,#1E293B 100%)" }}>
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}>
                <span className="text-white font-black text-lg">W</span>
              </div>
              <span className="text-white font-black text-xl">Admin Portal</span>
            </div>
            <p className="text-slate-400 text-sm">WorldDigital.ai internal dashboard</p>
          </div>
          <form onSubmit={login} className="space-y-4">
            {error && (
              <div className="rounded-xl px-4 py-3 text-sm text-red-300" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
                {error}
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Admin Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoFocus
                className="w-full px-4 py-3 rounded-xl text-sm outline-none text-white"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "#4285C7")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !password}
              className="w-full py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-50"
              style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}
            >
              {loading ? "Verifying…" : "Access Admin Portal"}
            </button>
          </form>
          <p className="text-center text-xs text-slate-600 mt-6">
            <Link href="/" className="hover:text-slate-400 transition-colors">← Back to website</Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <AdminAuthContext.Provider value={{ token, logout }}>
      <div className="min-h-screen flex" style={{ background: "#F1F5F9" }}>
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed top-0 left-0 h-full z-30 w-64 flex flex-col transition-transform lg:translate-x-0 lg:static lg:z-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
          style={{ background: "#0F172A", minHeight: "100vh" }}
        >
          {/* Logo */}
          <div className="px-6 py-5 border-b border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}>
                <span className="text-white font-black text-sm">W</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-none">WorldDigital.ai</p>
                <p className="text-slate-500 text-[10px] mt-0.5">Admin Portal</p>
              </div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
            {nav.map(({ href, label, icon }) => {
              const active = pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setSidebarOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all"
                  style={{
                    background: active ? "rgba(66,133,199,0.15)" : "transparent",
                    color: active ? "#60A5FA" : "#94A3B8",
                    borderLeft: active ? "3px solid #4285C7" : "3px solid transparent",
                  }}
                >
                  <span className="text-base">{icon}</span>
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom */}
          <div className="px-3 py-4 border-t border-slate-700/50 space-y-1">
            <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-slate-300 transition-colors">
              <span>🌐</span> View Website
            </Link>
            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-red-400 transition-colors"
            >
              <span>🚪</span> Sign Out
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <header className="sticky top-0 z-10 flex items-center gap-4 px-6 py-4 border-b" style={{ background: "white", borderColor: "#E2E8F0" }}>
            <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100" onClick={() => setSidebarOpen(true)}>
              <svg className="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex-1">
              <h1 className="text-sm font-semibold text-slate-800">
                {nav.find((n) => pathname.startsWith(n.href))?.label || "Admin"}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "linear-gradient(135deg,#4285C7,#C13A2A)" }}>A</div>
              <span className="text-xs text-slate-500 hidden sm:block">Administrator</span>
            </div>
          </header>

          <main className="flex-1 p-6 overflow-auto">{children}</main>
        </div>
      </div>
    </AdminAuthContext.Provider>
  );
}
