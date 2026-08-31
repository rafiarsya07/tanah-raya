import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/seo";
import { productSlugs } from "@/data/products";
import { sortedArticles } from "@/data/insights";
import { solutionSlugs, industrySlugs } from "@/data/enterprise";
import { caseStudySlugs } from "@/data/corporate";
import { opportunitySlugs } from "@/data/opportunities";

export const dynamic = "force-static";

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: Freq }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.9, changeFrequency: "monthly" },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" },
    { path: "/projects", priority: 0.8, changeFrequency: "monthly" },
    { path: "/opportunities", priority: 0.9, changeFrequency: "weekly" },
    { path: "/quality", priority: 0.8, changeFrequency: "monthly" },
    { path: "/export-process", priority: 0.8, changeFrequency: "monthly" },
    { path: "/technology", priority: 0.7, changeFrequency: "monthly" },
    { path: "/sustainability", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/locations", priority: 0.6, changeFrequency: "monthly" },
    { path: "/corporate", priority: 0.5, changeFrequency: "yearly" },
    { path: "/careers", priority: 0.6, changeFrequency: "weekly" },
    { path: "/insights", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" },
    { path: "/requirements", priority: 0.9, changeFrequency: "monthly" },
    { path: "/suppliers", priority: 0.7, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  return [
    ...staticRoutes.map((r) => ({
      url: `${siteUrl}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...solutionSlugs.map((slug) => ({
      url: `${siteUrl}/solutions/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...industrySlugs.map((slug) => ({
      url: `${siteUrl}/industries/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...productSlugs.map((slug) => ({
      url: `${siteUrl}/products/${slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...caseStudySlugs.map((slug) => ({
      url: `${siteUrl}/projects/${slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...opportunitySlugs.map((slug) => ({
      url: `${siteUrl}/opportunities/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...sortedArticles.map((a) => ({
      url: `${siteUrl}/insights/${a.slug}`,
      lastModified: new Date(a.publishedAt),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
