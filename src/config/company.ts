/**
 * ---------------------------------------------------------------------------
 * COMPANY CONFIGURATION — single source of truth
 * ---------------------------------------------------------------------------
 * Everything a client needs to change about their business lives here.
 * No business detail should be hard-coded anywhere else in the codebase.
 *
 * Values marked PLACEHOLDER are deliberately neutral and must be replaced with
 * verified information before the site goes live. Nothing in this file claims
 * a certification, volume, buyer count or capability that has not been
 * confirmed by the company.
 */

export interface CompanyConfig {
  name: string;
  legalName: string;
  tagline: string;
  descriptionShort: string;
  descriptionLong: string;
  founded: string | null;
  registrationNumber: string | null;
  email: string;
  phone: string | null;
  whatsapp: string | null;
  address: {
    line1: string;
    line2: string | null;
    city: string;
    region: string;
    postalCode: string;
    country: string;
    countryCode: string;
  };
  businessHours: { days: string; hours: string }[];
  responseCommitment: string;
  social: { label: string; href: string }[];
}

export const company: CompanyConfig = {
  name: "Tanah Raya",
  legalName: "PT Tanah Raya Nusantara", // PLACEHOLDER — replace with registered entity name
  tagline: "Structured sourcing for industrial trade and complex projects",

  descriptionShort:
    "An enterprise sourcing, project procurement and trade-coordination partner for bulk commodities, industrial materials and healthcare requirements.",

  descriptionLong:
    "Tanah Raya works between qualified buyers, suppliers and project partners on large, specification-led requirements. We structure the brief, screen counterparties, coordinate commercial and technical review, and manage inspection, documentation and delivery workstreams. We act as a sourcing and coordination partner—not as the manufacturer, asset owner, laboratory or certification body.",

  founded: null, // PLACEHOLDER — set a year (e.g. "2019") to display it, or leave null to omit
  registrationNumber: null, // PLACEHOLDER — e.g. NIB / company registration number

  email: "sales@tanahraya.example", // PLACEHOLDER
  phone: "+62 21 0000 0000", // PLACEHOLDER — set to null to hide
  // Digits only, full international format. Read from env so it can differ per
  // deployment. Leave unset and every WhatsApp control disappears cleanly.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281372318336",

  address: {
    line1: "Jl. Placeholder No. 00", // PLACEHOLDER
    line2: null,
    city: "Jakarta",
    region: "DKI Jakarta",
    postalCode: "00000", // PLACEHOLDER
    country: "Indonesia",
    countryCode: "ID",
  },

  businessHours: [
    { days: "Monday – Friday", hours: "08:00 – 17:00 WIB (UTC+7)" },
    { days: "Saturday", hours: "By appointment" },
  ],

  responseCommitment: "We reply to qualified enquiries within one business day.",

  // Only real, working profiles belong here. An empty array hides the block.
  social: [],
};

/** Formatted single-line address for footers and schema markup. */
export const formattedAddress = [
  company.address.line1,
  company.address.line2,
  `${company.address.city}, ${company.address.region} ${company.address.postalCode}`,
  company.address.country,
]
  .filter(Boolean)
  .join(", ");
