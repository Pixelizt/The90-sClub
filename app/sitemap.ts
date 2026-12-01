import type { MetadataRoute } from "next";

import { publishedPosts } from "@/lib/posts";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const lastModified = "2026-10-21";
  const paths = [
    "",
    "/menu",
    "/kerala-food",
    "/visit",
  ];

  const pages: MetadataRoute.Sitemap = paths.map((path) => ({
    url: `${base}${path}`,
    lastModified,
    changeFrequency: path === "" || path === "/menu" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/menu" || path === "/visit" ? 0.9 : 0.7,
  }));

  const newest = publishedPosts.reduce((latest, post) => (post.date > latest ? post.date : latest), lastModified);

  return [
    ...pages,
    { url: `${base}/blog`, lastModified: newest, changeFrequency: "weekly", priority: 0.6 },
    ...publishedPosts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: post.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
