import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo";

const routes = ["", "/about", "/services", "/portfolio", "/contact"];
const launchDate = new Date("2026-05-19");

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: new URL(route || "/", siteConfig.url).toString(),
    lastModified: launchDate,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8
  }));
}
