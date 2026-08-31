/**
 * Export document set. Availability is conditional — the note below ships with
 * the list everywhere it appears and must not be removed.
 */

export interface ExportDocument {
  name: string;
  issuedBy: string;
  purpose: string;
  conditional: boolean;
}

export const exportDocuments: ExportDocument[] = [
  {
    name: "Commercial Invoice",
    issuedBy: "Seller",
    purpose: "States the goods, value and terms of sale for customs and payment purposes.",
    conditional: false,
  },
  {
    name: "Packing List",
    issuedBy: "Seller",
    purpose: "Details package count, weights, dimensions and marks for each shipment.",
    conditional: false,
  },
  {
    name: "Bill of Lading",
    issuedBy: "Carrier",
    purpose: "Contract of carriage and document of title for the shipment.",
    conditional: false,
  },
  {
    name: "Certificate of Origin",
    issuedBy: "Authorised chamber or agency",
    purpose: "Declares the country of origin, and may support preferential duty treatment.",
    conditional: false,
  },
  {
    name: "Certificate of Analysis",
    issuedBy: "Laboratory",
    purpose: "Reports tested parameters for the shipped lot against the agreed specification.",
    conditional: true,
  },
  {
    name: "Phytosanitary Certificate",
    issuedBy: "National plant protection authority",
    purpose: "Confirms plant-health requirements for commodities of plant origin.",
    conditional: true,
  },
  {
    name: "Fumigation Certificate",
    issuedBy: "Licensed fumigation provider",
    purpose: "Evidences treatment where the destination or commodity requires it.",
    conditional: true,
  },
  {
    name: "Inspection Report",
    issuedBy: "Inspection company",
    purpose: "Records third-party findings at sampling, inspection or loading.",
    conditional: true,
  },
];

export const documentAvailabilityNote =
  "Document availability depends on product type, origin, destination regulation and commercial agreement. We confirm the applicable document set for your shipment during requirement qualification, before any offer is issued.";
