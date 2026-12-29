import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/profile", "/categories", "/app", "/api"],
    },
    sitemap: "https://alsyed-enterprises.vercel.app/sitemap.xml",
  };
}