import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0F172A 0%, #1E3A5F 60%, #C13A2A 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Logo area */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "40px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://worlddigital.ai/icons/wdlogo.jpeg"
            alt="WorldDigital AI"
            width={100}
            height={100}
            style={{ borderRadius: "20px", marginRight: "24px" }}
          />
          <div
            style={{
              fontSize: "52px",
              fontWeight: "900",
              color: "white",
              letterSpacing: "-1px",
            }}
          >
            worlddigital.ai
          </div>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: "32px",
            fontWeight: "600",
            color: "rgba(255,255,255,0.85)",
            textAlign: "center",
            maxWidth: "900px",
            lineHeight: 1.3,
            marginBottom: "32px",
          }}
        >
          AI-Powered Digital Marketing for Growing Businesses
        </div>

        {/* Sub-tagline */}
        <div
          style={{
            fontSize: "20px",
            color: "rgba(255,255,255,0.55)",
            textAlign: "center",
            maxWidth: "700px",
          }}
        >
          Google Ads · Meta Ads · Snapchat · TikTok · LinkedIn · AI Content
        </div>

        {/* Bottom badge */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            right: "60px",
            background: "#C13A2A",
            color: "white",
            borderRadius: "50px",
            padding: "10px 28px",
            fontSize: "18px",
            fontWeight: "700",
          }}
        >
          From $350/mo
        </div>
      </div>
    ),
    { ...size }
  );
}
