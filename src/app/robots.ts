import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Auth and account pages have nothing for search engines to index.
      disallow: ["/login", "/signup", "/favorites", "/bg/login", "/bg/signup", "/bg/favorites"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
