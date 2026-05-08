import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/dashboard/",
          "/api/",
          "/generate",
          "/subscribe",
          "/auth/",
        ],
      },
    ],
    sitemap: "https://worlddigital.ai/sitemap.xml",
    host: "https://worlddigital.ai",
  };
}
