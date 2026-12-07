import type { MetadataRoute } from "next";
import { SALARY_PRESETS, FREELANCER_PRESETS, SITE_URL } from "@/lib/tax";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about/`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${SITE_URL}/privacy/`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    ...SALARY_PRESETS.map((v) => ({
      url: `${SITE_URL}/salary/${v}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...FREELANCER_PRESETS.map((v) => ({
      url: `${SITE_URL}/freelancer/${v}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];
}
