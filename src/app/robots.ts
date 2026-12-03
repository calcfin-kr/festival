import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/ads";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/notice/write", "/notice/*/edit", "/search"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
