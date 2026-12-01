import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site-url";

/** Set to the deploy date of the SEO update. No blog URLs until the blog branch is fixed (handover B5). */
const lastModified = "2026-12-01";

const pages: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/menu", changeFrequency: "weekly", priority: 0.9 },
  { path: "/kerala-food", changeFrequency: "monthly", priority: 0.7 },
  { path: "/visit", changeFrequency: "monthly", priority: 0.9 },
  { path: "/celebrations", changeFrequency: "monthly", priority: 0.8 },
  { path: "/corporate-team-dining", changeFrequency: "monthly", priority: 0.8 },
  { path: "/lunch-dinner", changeFrequency: "monthly", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return pages.map(({ path, changeFrequency, priority }) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
