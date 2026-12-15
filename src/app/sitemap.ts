import type { MetadataRoute } from "next";
import { site, nav } from "@/content/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((n) => ({
    url: new URL(n.href, process.env.NEXT_PUBLIC_SITE_URL || site.defaultUrl)
      .href,
  }));
}
