import type { RfqInput } from "./rfq-schema";
import { company } from "@/config/company";

/**
 * ---------------------------------------------------------------------------
 * RFQ DELIVERY ADAPTER
 * ---------------------------------------------------------------------------
 * One seam between the validated submission and whatever service actually
 * delivers it. Swap the provider here — nothing else in the codebase changes.
 *
 * Shipped implementation: Resend (set RESEND_API_KEY and RFQ_RECIPIENT_EMAIL).
 * If no key is configured the adapter runs in DEV FALLBACK mode: the submission
 * is validated and logged to the server console, and the caller is told
 * honestly that delivery is not configured. It is never reported as sent.
 *
 * To use a different provider, implement `deliver` for it and return the same
 * DeliveryResult shape. See README → "Connecting the RFQ form".
 */

export interface DeliveryResult {
  delivered: boolean;
  message: string;
}

export function renderRfqText(input: RfqInput): string {
  return [
    `New request for quotation — ${company.name}`,
    "",
    "BUYER",
    `Name:          ${input.fullName}`,
    `Company:       ${input.companyName}`,
    `Email:         ${input.email}`,
    `Phone:         ${input.phone}`,
    `Country:       ${input.country}`,
    "",
    "REQUIREMENT",
    `Product:       ${input.product}`,
    `Quantity:      ${input.quantity} ${input.unit}`,
    `Packaging:     ${input.packaging}`,
    `Destination:   ${input.destinationPort}`,
    `Incoterm:      ${input.incoterm}`,
    `Shipment date: ${input.shipmentDate || "Not specified"}`,
    "",
    "SPECIFICATION",
    input.specification,
    "",
    "ADDITIONAL REQUIREMENTS",
    input.notes || "None supplied",
    "",
    `Submitted ${new Date().toISOString()}`,
  ].join("\n");
}

export async function deliverRfq(input: RfqInput): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.RFQ_RECIPIENT_EMAIL;
  const body = renderRfqText(input);

  // --- Development fallback -------------------------------------------------
  if (!apiKey || !recipient) {
    console.info(
      "\n[RFQ] Delivery is not configured — no email was sent.\n" +
        "[RFQ] Set RESEND_API_KEY and RFQ_RECIPIENT_EMAIL in .env.local to enable delivery.\n" +
        `${body}\n`,
    );
    return {
      delivered: false,
      message:
        "Your details were validated, but email delivery is not configured on this deployment yet. " +
        `Please send your requirement to ${company.email} so it reaches our sourcing desk.`,
    };
  }

  // --- Resend ---------------------------------------------------------------
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // This sender domain must be verified in your Resend account.
        from: `${company.name} Website <rfq@${new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").hostname}>`,
        to: [recipient],
        reply_to: input.email,
        subject: `RFQ — ${input.product} — ${input.companyName} (${input.country})`,
        text: body,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("[RFQ] Resend rejected the request:", res.status, detail);
      return {
        delivered: false,
        message: `We could not deliver your request automatically. Please email ${company.email} and we will pick it up straight away.`,
      };
    }

    return {
      delivered: true,
      message: `Your requirement has reached our sourcing desk. ${company.responseCommitment}`,
    };
  } catch (error) {
    console.error("[RFQ] Delivery failed:", error);
    return {
      delivered: false,
      message: `We could not deliver your request automatically. Please email ${company.email} and we will pick it up straight away.`,
    };
  }
}
