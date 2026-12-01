import type { MetadataRoute } from "next";

import { publishedPosts } from "@/lib/posts";
import { getSiteUrl } from "@/lib/site-url";

/** Set to the deploy date of the SEO update. */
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
  const staticPages: MetadataRoute.Sitemap = pages.map(({ path, changeFrequency, priority }) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));

  const newest = publishedPosts.reduce((latest, post) => (post.date > latest ? post.date : latest), lastModified);

  return [
    ...staticPages,
    { url: `${base}/blog`, lastModified: newest, changeFrequency: "weekly" as const, priority: 0.6 },
    ...publishedPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
