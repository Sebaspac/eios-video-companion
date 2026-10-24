import type { MetadataRoute } from "next";

import { site, siteUrl } from "@/lib/site";

/** Crawlers that only collect AI training data (no search, no citations). */
const TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
];

/**
 * Preview: keep every crawler out. Launch (SITE_PREVIEW=false): allow search
 * engines and AI search/answer agents (OAI-SearchBot, ChatGPT-User,
 * PerplexityBot, Claude-SearchBot, …) via the wildcard rule, keep the API
 * out, and follow site.aiCrawlers for training-only crawlers.
 */
export default function robots(): MetadataRoute.Robots {
  if (site.isPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  const rules: MetadataRoute.Robots["rules"] = [
    { userAgent: "*", allow: "/", disallow: "/api/" },
  ];
  if (!site.aiCrawlers.allowTraining) {
    rules.push({ userAgent: TRAINING_CRAWLERS, disallow: "/" });
  }

  return {
    rules,
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
