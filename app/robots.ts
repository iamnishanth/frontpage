import type { MetadataRoute } from "next";

import { VALID_POST_TYPES } from "@/lib/api";

// Crawlers were walking every HN item page (/news/123, /ask/456, ...),
// which burned through Vercel's free-tier limits. Allow the list pages,
// block the per-item pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: VALID_POST_TYPES.map((type) => `/${type}/`),
    },
  };
}
