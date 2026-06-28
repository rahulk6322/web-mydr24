import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

const routes = [
  "",
  "/emergency",
  "/consultation",
  "/appointments",
  "/home-healthcare",
  "/home-care-plans",
  "/remote-monitoring",
  "/doctors",
  "/about",
  "/how-it-works",
  "/pricing",
  "/enterprise",
  "/careers",
  "/partners",
  "/investors",
  "/blog",
  "/insurance",
  "/help",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
