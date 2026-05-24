import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { UserProvider } from "@/context/UserContext";
import { ClientShell } from "@/components/ClientShell";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { GTMScript, GTMNoScript } from "@/components/GoogleTagManager";
import { CookieConsent } from "@/components/CookieConsent";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";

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
    title: "WorldDigital AI — Automated Digital Marketing for Growing Businesses",
    description: "AI-powered digital marketing that automates Google Ads, Meta Ads, Snapchat & TikTok for SMBs. Smarter campaigns, real results — from $49.99/mo.",
    images: [
      {
        url: "https://worlddigital.ai/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "WorldDigital AI — AI-Powered Digital Marketing",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@worlddigitalai",
    creator: "@worlddigitalai",
    title: "WorldDigital AI — Automated Digital Marketing",
    description: "AI-powered digital marketing that automates Google Ads, Meta Ads, Snapchat & TikTok for SMBs. From $49.99/mo.",
    images: ["https://worlddigital.ai/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(process.env["NEXT_PUBLIC_SITE_URL"] || "https://worlddigital.ai"),
  ...(process.env["GOOGLE_SITE_VERIFICATION"]
    ? { verification: { google: process.env["GOOGLE_SITE_VERIFICATION"] } }
    : {}),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
      { url: "/android-chrome-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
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
        {/* GTM noscript — must be immediately after opening <body> tag */}
        <GTMNoScript />
        {/* GTM script — strategy="beforeInteractive" injects this into <head> */}
        <GTMScript />
        <GoogleAnalytics />
        <AuthProvider>
          <UserProvider>
            <ClientShell>{children}</ClientShell>
          </UserProvider>
        </AuthProvider>
        <CookieConsent />
        <LeadCapturePopup />
      </body>
    </html>
  );
}
