import type { Metadata } from "next";
import { PremiumHeroSection } from "@/components/home/PremiumHeroSection";

export const metadata: Metadata = {
  title: "worlddigital.ai — AI-Powered Marketing for Growing Businesses",
  description:
    "Launch high-performing ad campaigns in minutes. AI-powered marketing automation for Google, Meta, and Snapchat — built for small and medium businesses.",
};

export default function HomePage() {
  return (
    <>
      <PremiumHeroSection />
    </>
  );
}
