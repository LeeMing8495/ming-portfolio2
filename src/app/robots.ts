import type { MetadataRoute } from "next";
import { DATA } from "@/data/resume";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(DATA.url
        ? { allow: "/", disallow: ["/admin/", "/api/admin/"] }
        : { disallow: "/" }),
    },
    ...(DATA.url ? { sitemap: `${DATA.url}/sitemap.xml` } : {}),
  };
}
