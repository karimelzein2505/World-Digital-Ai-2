"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "../../layout";
import Link from "next/link";

export default function NewBlogPost() {
  const { token } = useAdminAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    coverImageUrl: "",
    author: "WorldDigital.ai Team",
    status: "draft" as "draft" | "published",
    tags: "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (k: string, v: string) => {
    setForm((f) => {
      const updated = { ...f, [k]: v };
      if (k === "title" && !f.slug) {
        updated.slug = v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      }
      return updated;
    });
  };

  const save = async (status: "draft" | "published") => {
    if (!form.title || !form.slug) { setError("Title and slug are required"); return; }
    setSaving(true); setError("");
    const r = await fetch("/api/v1/admin/blogs", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        status,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      }),
    });
    setSaving(false);
    if (r.ok) {
      router.push("/admin/blogs");
    } else {
      const d = await r.json();
      setError(d.message || "Failed to save");
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/admin/blogs" className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
          <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <div>
          <h2 className="text-2xl font-black" style={{ color: "#0F172A" }}>New Blog Post</h2>
          <p className="text-sm" style={{ color: "#64748B" }}>Fill in the details below.</p>
        </div>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-xl text-sm text-red-600" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl p-5 space-y-4" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <Field label="Title *">
              <input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Your post title" />
            </Field>
            <Field label="Slug *">
              <input value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="url-friendly-slug" className="font-mono text-sm" />
            </Field>
            <Field label="Excerpt">
              <textarea value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="Short summary for blog listing…" rows={2} />
            </Field>
            <Field label="Content (Markdown or plain text)">
              <textarea value={form.content} onChange={(e) => set("content", e.target.value)} placeholder="Write your article here…" rows={14} className="font-mono text-sm" />
            </Field>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="rounded-2xl p-5 space-y-4" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <h3 className="font-bold text-sm" style={{ color: "#0F172A" }}>Post Details</h3>
            <Field label="Author">
              <input value={form.author} onChange={(e) => set("author", e.target.value)} />
            </Field>
            <Field label="Cover Image URL">
              <input value={form.coverImageUrl} onChange={(e) => set("coverImageUrl", e.target.value)} placeholder="https://…" />
            </Field>
            <Field label="Tags (comma separated)">
              <input value={form.tags} onChange={(e) => set("tags", e.target.value)} placeholder="AI, Marketing, Ads" />
            </Field>
          </div>

          {form.coverImageUrl && (
            <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #E2E8F0" }}>
              <img src={form.coverImageUrl} alt="Cover preview" className="w-full h-36 object-cover" />
            </div>
          )}

          <div className="rounded-2xl p-5 space-y-3" style={{ background: "white", border: "1px solid #E2E8F0" }}>
            <button
              onClick={() => save("published")}
              disabled={saving}
              className="w-full py-3 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 disabled:opacity-50"
              style={{ background: "linear-gradient(to right,#4285C7,#C13A2A)" }}
            >
              {saving ? "Saving…" : "Publish Now"}
            </button>
            <button
              onClick={() => save("draft")}
              disabled={saving}
              className="w-full py-2.5 rounded-xl text-sm font-semibold transition-all hover:bg-slate-50"
              style={{ border: "1px solid #E2E8F0", color: "#64748B" }}
            >
              Save as Draft
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type FieldChildProps = React.InputHTMLAttributes<HTMLInputElement> & React.TextareaHTMLAttributes<HTMLTextAreaElement>;

function Field({ label, children }: { label: string; children: React.ReactElement<FieldChildProps> }) {
  const props = children.props as FieldChildProps;
  return (
    <div>
      <label className="block text-xs font-bold mb-1.5" style={{ color: "#475569" }}>{label}</label>
      {children.type === "input"
        ? <input
            {...props}
            className={`w-full px-3 py-2 rounded-xl text-sm outline-none transition-all ${props.className ?? ""}`}
            style={{ border: "1px solid #E2E8F0", background: "#F8FAFC" }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#4285C7")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#E2E8F0")}
          />
        : <textarea
            {...props}
            className={`w-full px-3 py-2 rounded-xl text-sm outline-none transition-all resize-none ${props.className ?? ""}`}
            style={{ border: "1px solid #E2E8F0", background: "#F8FAFC" }}
            onFocus={(e) => (e.currentTarget.style.borderColor = "#4285C7")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "#E2E8F0")}
          />}
    </div>
  );
}
