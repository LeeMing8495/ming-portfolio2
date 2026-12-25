import type { MetadataRoute } from "next";
import { DATA, projects } from "@/data/resume";
import { publishedPosts } from "@/lib/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!DATA.url) return [];
  return [
    "",
    "/blog",
    "/privacy",
    ...projects.map((p) => `/projects/${p.slug}`),
    ...publishedPosts.map((p) => `/blog/${p._meta.path}`),
  ].map((route) => ({ url: `${DATA.url}${route}` }));
}
