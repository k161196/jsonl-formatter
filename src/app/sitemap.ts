import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://k161196.github.io/jsonl-formatter";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
