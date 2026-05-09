import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ClientShell } from "@/components/ClientShell";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "WorldDigital AI — Automated Digital Marketing for Growing Businesses",
    template: "%s | WorldDigital AI",
  },
  description:
    "AI-powered digital marketing platform that automates Google Ads, Meta Ads, and Snapchat Ads for SMBs. Get smarter campaigns, real results — with zero complexity.",
  keywords: [
    "digital marketing",
    "AI marketing",
    "automated ads",
    "Google Ads",
    "Meta Ads",
    "SMB marketing",
    "marketing automation",
  ],
  authors: [{ name: "WorldDigital AI" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://worlddigital.ai",
    siteName: "WorldDigital AI",
    title: "WorldDigital AI — Automated Digital Marketing",
    description: "AI-powered digital marketing that delivers smarter campaigns and real results.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "WorldDigital AI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "WorldDigital AI",
    description: "AI-powered digital marketing automation for growing businesses.",
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(process.env["NEXT_PUBLIC_SITE_URL"] || "https://worlddigital.ai"),
  verification: {
    google: "mrTTFEoWn4LZB-Dr9LZbK3PUZcdHy8hetz-lk7Ich1SCw",
  },
  other: {
    "tiktok-developers-site-verification": "U64u3JXifuxoHdD8s8StIcmvN3eKQdEd",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#E8F4FD",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable} data-scroll-behavior="smooth">
      <body className={inter.className}>
        <GoogleAnalytics />
        <AuthProvider>
          <ClientShell>{children}</ClientShell>
        </AuthProvider>
      </body>
    </html>
  );
}
