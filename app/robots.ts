import type { MetadataRoute } from "next";

import { site, siteUrl } from "@/lib/site";

// Training-only crawlers. AI search and answer agents (OAI-SearchBot,
// ChatGPT-User, PerplexityBot, ...) fall under the "*" rule.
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
