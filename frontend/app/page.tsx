import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/home/AboutHeroSection";
import { CampaignsSection } from "@/components/home/CampaignsSection";
import { HomePlansSection } from "@/components/home/HomePlansSection";
import { GrowthSection } from "@/components/home/GrowthSection";
import { SimpleStepsSection } from "@/components/home/SimpleStepsSection";

export const metadata: Metadata = {
  title: "worlddigital.ai — AI-Driven Marketing for Growing Businesses",
  description:
    "AI-powered platform that automates Google Ads, Meta Ads, and Snapchat Ads for SMBs. Effortless campaigns, stunning content, real results — all in one platform.",
};

export default function HomePage() {
  return (
    <>
      <AboutHeroSection />
      <CampaignsSection />
      <HomePlansSection />
      <GrowthSection />
      <SimpleStepsSection />
    </>
  );
}
