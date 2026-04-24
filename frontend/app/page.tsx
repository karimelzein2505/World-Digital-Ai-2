import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ValueSection } from "@/components/home/ValueSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { SocialProofSection } from "@/components/home/SocialProofSection";
import { PromotionsSection } from "@/components/home/PromotionsSection";
import { CtaBanner } from "@/components/home/CtaBanner";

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
      <HowItWorksSection id="how-it-works" />
      <SocialProofSection />
      <PromotionsSection />
      <CtaBanner
        variant="dark"
        heading="Ready to Run Smarter Campaigns?"
        subheading="Join 500+ businesses using WorldDigital.ai to grow faster with AI. Set up in under 10 minutes. Cancel anytime."
        cta="Subscribe Now"
        ctaHref="/subscribe"
        secondary="See Pricing"
        secondaryHref="/subscribe"
      />
    </>
  );
}
