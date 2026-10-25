import type { MetadataRoute } from "next";

import { content } from "@/lib/content";
import { site, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (site.isPreview) return [];

  return [
    {
      url: `${siteUrl}/`,
      lastModified: content.meta.updated,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
