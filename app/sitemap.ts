import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://devanshastro.com",
      lastModified: new Date("2026-07-09"),
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
