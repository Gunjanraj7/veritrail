import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// Only the two entry points: record pages are a demo's working screens.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/app/queue`, priority: 0.8 },
  ];
}
