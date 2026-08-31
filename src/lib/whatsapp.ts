import { company } from "@/config/company";

/**
 * Builds a WhatsApp deep link with a prefilled enquiry message.
 * Returns null when no number is configured, so callers can hide the control
 * entirely rather than render a dead link.
 */
export function whatsappLink(productName?: string): string | null {
  const raw = company.whatsapp;
  if (!raw) return null;

  const digits = raw.replace(/\D/g, "");
  if (digits.length < 8) return null;

  const message = productName
    ? `Hello ${company.name}, I would like to enquire about ${productName}. Please send your current offer and available specification.`
    : `Hello ${company.name}, I would like to discuss a sourcing requirement.`;

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
