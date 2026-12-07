import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/cases";

// Allows every crawler, including search and AI crawlers
// (Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot...).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
