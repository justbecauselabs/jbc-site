import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/story", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
  { path: "/leon/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/leon/terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/aardvark/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/aardvark/terms", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency,
    priority,
  }));
}
