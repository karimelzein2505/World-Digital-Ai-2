import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ValueSection } from "@/components/home/ValueSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { SocialProofSection } from "@/components/home/SocialProofSection";
import { PromotionsSection } from "@/components/home/PromotionsSection";

export const metadata: Metadata = {
  title: "worlddigital.ai — AI-Driven Marketing for Growing Businesses",
  description:
    "AI-powered platform that automates Google Ads, Meta Ads, and Snapchat Ads for SMBs. Effortless campaigns, stunning content, real results — all in one platform.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValueSection />
      <ServicesSection />
      <SocialProofSection />
      <HowItWorksSection id="how-it-works" />
      <PromotionsSection />
    </>
  );
}
