import { z } from "zod";

/**
 * Single source of truth for RFQ validation — imported by both the client form
 * and the server route, so the two can never drift apart.
 */

export const units = [
  "MT (metric tonnes)",
  "kg",
  "Containers (20ft)",
  "Containers (40ft)",
  "m3",
  "Bales",
  "Blocks",
] as const;

export const incotermOptions = ["EXW", "FOB", "CFR", "CIF", "Not sure yet"] as const;

export const packagingOptions = [
  "Bulk / loose",
  "Jumbo bags",
  "Woven bags",
  "Compressed bales",
  "Palletised cartons",
  "Buyer-specified",
  "Advise me",
] as const;

export const rfqSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name."),
  companyName: z.string().trim().min(2, "Enter your company name."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your work email.")
    .email("Enter a valid email address, for example name@company.com."),
  phone: z.string().trim().min(6, "Enter a phone or WhatsApp number we can reach you on."),
  country: z.string().trim().min(2, "Enter the country you are buying into."),
  product: z.string().trim().min(1, "Select the product you need."),
  quantity: z.string().trim().min(1, "Enter the quantity you need."),
  unit: z.string().trim().min(1, "Select a unit."),
  specification: z
    .string()
    .trim()
    .min(10, "Describe the parameters that govern acceptance, such as moisture, ash, grade or size.")
    .max(2000, "Keep this under 2,000 characters."),
  packaging: z.string().trim().min(1, "Select a packaging preference."),
  destinationPort: z.string().trim().min(2, "Enter the destination port."),
  incoterm: z.string().trim().min(1, "Select a preferred Incoterm."),
  shipmentDate: z.string().trim().optional().or(z.literal("")),
  notes: z.string().trim().max(2000, "Keep this under 2,000 characters.").optional().or(z.literal("")),
  /**
   * Honeypot. Deliberately NOT constrained here: the route checks it and
   * returns a normal success response so an automated submitter learns nothing
   * about why its message went nowhere.
   */
  website: z.string().optional(),
});

export type RfqInput = z.infer<typeof rfqSchema>;
