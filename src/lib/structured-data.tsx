import { company, formattedAddress } from "@/config/company";
import { absoluteUrl, siteUrl } from "@/config/seo";
import type { Product } from "@/data/products";
import type { Article } from "@/data/insights";

/** Organization schema — only fields we can state truthfully are included. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    legalName: company.legalName,
    url: siteUrl,
    description: company.descriptionShort,
    email: company.email,
    ...(company.phone ? { telephone: company.phone } : {}),
    ...(company.founded ? { foundingDate: company.founded } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.line1,
      addressLocality: company.address.city,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: company.address.countryCode,
    },
    ...(company.social.length > 0 ? { sameAs: company.social.map((s) => s.href) } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.name,
    description: company.descriptionShort,
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

/**
 * Products are described as an offered service rather than as stocked goods
 * with a price, because nothing on this site is held inventory.
 */
export function productServiceSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${product.name} sourcing and export`,
    serviceType: "Enterprise sourcing, procurement and trade coordination",
    description: product.summary,
    url: absoluteUrl(`/products/${product.slug}`),
    areaServed: "Worldwide",
    provider: { "@id": `${siteUrl}/#organization` },
    category: product.category,
  };
}

/** Generic service schema for solution pages. */
export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    serviceType: "Enterprise sourcing, procurement and project coordination",
    areaServed: "Worldwide",
    provider: { "@id": `${siteUrl}/#organization` },
  };
}

export function articleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    articleSection: article.category,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: absoluteUrl(`/insights/${article.slug}`),
  };
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };
}

export function contactPointSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `Contact ${company.name}`,
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@type": "Organization",
      name: company.name,
      email: company.email,
      address: formattedAddress,
    },
  };
}

/** Renders a JSON-LD script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
