import type { Metadata } from "next";
import { PremiumHeroSection } from "@/components/home/PremiumHeroSection";
import { TrustStripSection } from "@/components/home/TrustStripSection";
import { ProblemSolutionSection } from "@/components/home/ProblemSolutionSection";
import { PremiumHowItWorksSection } from "@/components/home/PremiumHowItWorksSection";
import { ProductShowcaseSection } from "@/components/home/ProductShowcaseSection";
import { PlatformCoverageSection } from "@/components/home/PlatformCoverageSection";
import { PremiumHomePlansSection } from "@/components/home/PremiumHomePlansSection";
import { AnalyticsShowcaseSection } from "@/components/home/AnalyticsShowcaseSection";
import { PremiumSocialProofSection } from "@/components/home/PremiumSocialProofSection";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export const metadata: Metadata = {
  title: "worlddigital.ai — AI-Powered Marketing for Growing Businesses",
  description:
    "Launch high-performing ad campaigns in minutes. AI-powered marketing automation for Google, Meta, and Snapchat — built for small and medium businesses.",
};

export default function HomePage() {
  return (
    <>
      <PremiumHeroSection />
      <TrustStripSection />
      <ProblemSolutionSection />
      <PremiumHowItWorksSection />
      <ProductShowcaseSection />
      <PlatformCoverageSection />
      <PremiumHomePlansSection />
      <AnalyticsShowcaseSection />
      <PremiumSocialProofSection />
      <HomeFaqSection />
      <FinalCtaSection />
    </>
  );
}
