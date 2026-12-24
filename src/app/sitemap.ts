import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { type RouteKey, routes } from "@/i18n";

const PRIORITY: Record<RouteKey, number> = { home: 1, carte: 0.8, legal: 0.1 };

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(routes) as RouteKey[]).map((key) => ({
    url: `${SITE_URL}${routes[key]}`,
    changeFrequency: "monthly",
    priority: PRIORITY[key],
  }));
}
