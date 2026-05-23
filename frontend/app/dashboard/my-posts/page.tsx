"use client";

import { useUser } from "@/context/UserContext";
import PostCard from "../components/PostCard";
import EmptyState from "../components/EmptyState";
import SectionHeader from "../components/SectionHeader";

export default function MyPostsPage() {
  const { user } = useUser();
  const posts = user?.posts ?? [];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-black leading-tight" style={{ fontSize: "clamp(1.5rem,3vw,2rem)", color: "#111827" }}>My Posts</h1>
          <p className="text-xs mt-1" style={{ color: "#6B7280" }}>All content published on your behalf</p>
        </div>
      </div>

      <div className="rounded-xl p-3" style={{ background: "rgba(66,133,199,0.06)", border: "1px solid rgba(66,133,199,0.15)" }}>
        <p className="text-xs font-semibold" style={{ color: "#4285C7" }}>All posts below are published on WorldDigital.ai&apos;s platforms, branded to your business, and linked to your website.</p>
      </div>

      <SectionHeader title="Published Content" />

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((p, i) => <PostCard key={i} post={p} />)}
        </div>
      ) : (
        <EmptyState icon="&#128247;" title="Your first branded posts will appear here" subtitle="Once your platform is connected, we'll start posting content on your behalf." />
      )}
    </div>
  );
}
