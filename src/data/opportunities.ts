export type OpportunityStatus =
  | "Active requirement"
  | "Sourcing mandate"
  | "Indicative offer"
  | "Under document review"
  | "Partner opportunity"
  | "Closed / archived";

export interface Opportunity {
  slug: string;
  reference: string;
  status: OpportunityStatus;
  title: string;
  industry: string;
  category: string;
  origin: string;
  destination: string;
  volume: string;
  contract: string;
  commercial: string;
  documentStatus: string;
  updated: string;
  summary: string;
  specification: string[];
  requiredFromCounterparty: string[];
  process: string[];
  disclaimer: string;
}

export const opportunities: Opportunity[] = [
  {
    slug: "hospital-development-and-equipment-package",
    reference: "TR-OPP-2607-01",
    status: "Partner opportunity",
    title: "Hospital development and medical-equipment package",
    industry: "Healthcare & major projects",
    category: "Project procurement",
    origin: "Qualified regional partners",
    destination: "Indonesia — project location disclosed after qualification",
    volume: "Project package; RAB-led",
    contract: "Subject to technical and commercial review",
    commercial: "No public price; scope-controlled bid process",
    documentStatus: "Initial project document intake",
    updated: "2026-07-31",
    summary:
      "A sanitised partner call for qualified project and equipment counterparties able to respond to a structured hospital requirement. This is not a public tender notice or a claim of contract award.",
    specification: [
      "Relevant hospital construction, MEP or medical-equipment package capability",
      "Corporate, licence and reference documents appropriate to the offered role",
      "Ability to work from an RAB, bill of quantities and controlled clarification register",
      "Clear exclusions, lead times, installation, commissioning and warranty responsibilities",
    ],
    requiredFromCounterparty: [
      "Company profile and legal entity documents",
      "Role-specific licences or authorisations",
      "Relevant project references",
      "Named commercial and technical contact",
      "Conflict-of-interest and non-circumvention acknowledgement where applicable",
    ],
    process: ["Initial qualification", "Controlled document release", "Clarification round", "Technical-commercial comparison", "Project-party decision"],
    disclaimer:
      "Availability, scope and contracting route remain subject to validation by the relevant project parties. Tanah Raya acts only as a sourcing and coordination partner.",
  },
  {
    slug: "bulk-edible-oil-supply-programme",
    reference: "TR-OPP-2607-02",
    status: "Indicative offer",
    title: "Bulk edible-oil supply programme",
    industry: "Edible oils & agriculture",
    category: "Palm, sunflower and soybean oil",
    origin: "Multiple qualified origins, subject to offer",
    destination: "Buyer-nominated safe port",
    volume: "Programme volume; minimum subject to product and mode",
    contract: "Spot or term programme considered",
    commercial: "Indicative until grade, origin, volume and payment confirmation",
    documentStatus: "Supplier documentation under review",
    updated: "2026-07-31",
    summary:
      "A structured sourcing route for qualified buyers seeking bulk edible-oil programmes. Social-media price indications are not reproduced because price, authority and allocation must be reconfirmed.",
    specification: [
      "Exact product and grade",
      "Monthly quantity and contract duration",
      "Destination port and preferred Incoterm",
      "Bulk, flexitank, drum, jerrycan or retail-pack requirement",
      "Payment instrument and inspection requirement",
    ],
    requiredFromCounterparty: [
      "Buyer company profile",
      "Signed requirement or purchase intent after qualification",
      "Banking readiness appropriate to the agreed transaction",
      "Destination import requirements",
    ],
    process: ["Requirement qualification", "Supplier authority review", "Indicative alignment", "Firm offer", "Contract and shipment workstream"],
    disclaimer:
      "No price or allocation is binding until issued in a valid written offer by the authorised selling party and accepted under agreed terms.",
  },
  {
    slug: "silica-sand-long-term-requirement",
    reference: "TR-OPP-2607-03",
    status: "Under document review",
    title: "Silica sand long-term industrial requirement",
    industry: "Minerals & industrial materials",
    category: "Silica sand / quartz",
    origin: "Indonesia — source subject to due diligence",
    destination: "To be confirmed with qualified buyer",
    volume: "Trial and long-term programme under assessment",
    contract: "Long-term structure subject to source and logistics validation",
    commercial: "No public price",
    documentStatus: "Source, laboratory and regulatory documents under review",
    updated: "2026-07-31",
    summary:
      "A document-led sourcing assessment for industrial silica. No attached permit, allocation, reserve figure or laboratory result is represented as belonging to Tanah Raya.",
    specification: [
      "Required SiO₂ and Fe₂O₃ thresholds",
      "Particle-size distribution and processing state",
      "Representative sampling and agreed laboratory method",
      "Trial quantity, annual requirement and delivery cadence",
      "Port, vessel or container constraints",
    ],
    requiredFromCounterparty: [
      "Buyer company profile and end-use",
      "Written technical requirement",
      "Target quantity and destination",
      "Acceptance and independent-inspection protocol",
    ],
    process: ["Technical qualification", "Source and document review", "Representative sampling", "Logistics feasibility", "Commercial alignment"],
    disclaimer:
      "All source, laboratory, licence, allocation and export information remains subject to independent verification by the relevant professional or authority.",
  },
];

export const opportunitySlugs = opportunities.map((item) => item.slug);

export function getOpportunity(slug: string) {
  return opportunities.find((item) => item.slug === slug);
}

