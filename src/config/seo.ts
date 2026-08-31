import { company } from "./company";

/**
 * SEO configuration. The production origin is read from NEXT_PUBLIC_SITE_URL so
 * that no incorrect live domain is ever baked into the build.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.tanahraya.example"
).replace(/\/$/, "");

export const seo = {
  titleTemplate: `%s — ${company.name}`,
  defaultTitle: `${company.name} — Enterprise Sourcing & Project Coordination`,
  defaultDescription: company.descriptionShort,
  locale: "en_US",
  twitterHandle: null as string | null, // PLACEHOLDER — e.g. "@tanahraya"
  ogImage: "/og-v2.png",
};

/** Builds an absolute canonical URL for a route path. */
export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
