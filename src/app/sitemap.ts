import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { productCategories } from "@/content/products";
import { eventTypes } from "@/content/events";

export default function sitemap(): MetadataRoute.Sitemap {
  // Leaves out /privacy while that page asks search engines not to index it
  const staticRoutes = [
    "",
    "/about",
    "/menu",
    "/packages",
    "/gallery",
    "/contact",
    "/terms",
    "/allergens",
  ];

  const now = new Date();

  const entries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  for (const product of productCategories) {
    entries.push({
      url: `${site.url}/menu/${product.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const event of eventTypes) {
    entries.push({
      url: `${site.url}/events/${event.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
