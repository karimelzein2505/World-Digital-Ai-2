import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ValueSection } from "@/components/home/ValueSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { SocialProofSection } from "@/components/home/SocialProofSection";
import { CtaBanner } from "@/components/home/CtaBanner";

export const metadata: Metadata = {
  title: "WorldDigital AI — Automated Digital Marketing for Growing Businesses",
  description:
    "AI-powered platform that automates Google Ads, Meta Ads, and Snapchat Ads for SMBs. Smarter campaigns, real results — zero complexity.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValueSection />
      <ServicesSection />
      <CtaBanner
        heading="Ready to put your marketing on autopilot?"
        subheading="Join thousands of businesses driving growth with WorldDigital AI."
        cta="Subscribe Now"
        ctaHref="/subscribe"
        secondary="See how it works"
        secondaryHref="#how-it-works"
        variant="gradient"
      />
      <HowItWorksSection id="how-it-works" />
      <SocialProofSection />
      <HowItWorksSection id="how-it-works-2" />
      <CtaBanner
        heading="Start automating your marketing today"
        subheading="No long-term contracts. Cancel anytime. Results from day one."
        cta="Get Started Free"
        ctaHref="/subscribe"
        secondary="Talk to sales"
        secondaryHref="/help"
        variant="dark"
      />
    </>
  );
}
