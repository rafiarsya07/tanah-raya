/**
 * Capability, process and differentiator content.
 * All copy here is neutral and verifiable — no volumes, buyer counts or
 * certifications are claimed.
 */

export interface Step {
  id: string;
  title: string;
  description: string;
  detail?: string[];
}

/** Top utility bar — short operational facts, not marketing claims. */
export const utilityPoints = [
  "Indonesia-based sourcing",
  "International buyer support",
  "Export documentation assistance",
  "Response within one business day",
];

/** Home page trust strip. Each item is a capability, not an achievement. */
export const trustPoints: { title: string; description: string }[] = [
  {
    title: "Verified supply coordination",
    description:
      "Suppliers are screened and referenced before they enter a shipment plan.",
  },
  {
    title: "Buyer-specific specifications",
    description:
      "Sourcing runs against your written parameters, agreed before we quote.",
  },
  {
    title: "Quality inspection support",
    description:
      "Sampling and pre-shipment checks, with third-party inspection coordinated where required.",
  },
  {
    title: "Export documentation",
    description:
      "Document sets prepared and reviewed against the destination's requirements.",
  },
  {
    title: "Flexible shipment planning",
    description:
      "Container or bulk, single trial lot or repeat schedule.",
  },
  {
    title: "Indonesia-wide sourcing network",
    description:
      "Producer and collector relationships across the main production regions.",
  },
];

/** Procurement workflow — a real sequence, so numbering carries meaning. */
export const procurementSteps: Step[] = [
  {
    id: "intake",
    title: "Requirement intake",
    description:
      "We capture the specification, volume, destination, packaging and commercial terms in writing before any sourcing begins.",
    detail: [
      "Written specification with the parameters that actually govern acceptance",
      "Target volume and delivery cadence",
      "Destination port and preferred Incoterm",
      "Any documentation the destination requires",
    ],
  },
  {
    id: "mapping",
    title: "Supplier mapping",
    description:
      "We identify producers and collectors in the relevant regions who can plausibly meet the requirement, rather than offering whatever is nearest.",
    detail: [
      "Region and season matched to the specification",
      "Production method and capacity reviewed",
      "Shortlist prepared with commercial comparison",
    ],
  },
  {
    id: "screening",
    title: "Supplier screening",
    description:
      "Shortlisted suppliers are checked on consistency, references and their ability to repeat a lot — not just to produce one good sample.",
    detail: [
      "Reference checks with prior counterparties where available",
      "Lot-to-lot consistency assessment",
      "Documentation capability confirmed",
    ],
  },
  {
    id: "sampling",
    title: "Sampling and validation",
    description:
      "Samples are drawn and, where instructed, tested. The buyer approves the sample against the specification before anything is contracted.",
    detail: [
      "Representative sampling from the prepared lot",
      "Laboratory testing coordinated where required",
      "Written specification approval from the buyer",
    ],
  },
  {
    id: "commercial",
    title: "Commercial alignment",
    description:
      "Price, payment terms, Incoterm, tolerances and inspection arrangements are agreed and documented before production or stock preparation starts.",
    detail: [
      "Firm offer issued against the approved sample",
      "Tolerance bands and rejection criteria agreed",
      "Payment and inspection terms confirmed",
    ],
  },
  {
    id: "inspection",
    title: "Quality inspection",
    description:
      "Material is checked against the agreed parameters before loading, with photographic records and, where instructed, third-party attendance.",
    detail: [
      "Pre-shipment sampling and checks",
      "Weight, moisture and packaging verification",
      "Photographic and written records issued to the buyer",
    ],
  },
  {
    id: "loading",
    title: "Loading supervision",
    description:
      "Loading is supervised so that what leaves the yard matches what was inspected, and the process is documented as it happens.",
    detail: [
      "Container or vessel loading attended",
      "Seal numbers recorded",
      "Loading photographs issued to the buyer",
    ],
  },
  {
    id: "export",
    title: "Export coordination",
    description:
      "Documentation is assembled and reviewed, and shipment progress is reported through to post-shipment document handover.",
    detail: [
      "Document set prepared against destination requirements",
      "Shipping and booking coordination",
      "Post-shipment document delivery",
    ],
  },
];

/** Quality workflow shown on the home page and quality page. */
export const qualitySteps: Step[] = [
  {
    id: "spec",
    title: "Specification review",
    description:
      "The buyer's parameters are reviewed for whether they are achievable from the Indonesian supply base before anything is promised.",
  },
  {
    id: "supplier",
    title: "Supplier verification",
    description:
      "Suppliers are screened on production method, consistency and references.",
  },
  {
    id: "sampling",
    title: "Sampling",
    description:
      "Representative samples are drawn from the prepared lot rather than presented from a separate batch.",
  },
  {
    id: "preshipment",
    title: "Pre-shipment inspection",
    description:
      "Material is checked against the agreed parameters before it is packed or loaded.",
  },
  {
    id: "measurement",
    title: "Weight and moisture verification",
    description:
      "Weights are confirmed on calibrated scales and moisture is checked, since both directly affect what the buyer receives.",
  },
  {
    id: "packaging",
    title: "Packaging verification",
    description:
      "Bag or bale condition, weight, count and marking are confirmed against the shipment plan.",
  },
  {
    id: "documents",
    title: "Documentation review",
    description:
      "The document set is checked for internal consistency and against the destination's stated requirements before release.",
  },
];

/** Export process timeline — buyer enquiry through post-shipment. */
export const exportStages: Step[] = [
  {
    id: "enquiry",
    title: "Buyer enquiry",
    description: "You send a requirement, or we work one up with you from a general need.",
  },
  {
    id: "qualification",
    title: "Requirement qualification",
    description: "We establish whether the specification and volume are realistically sourceable, and say so if they are not.",
  },
  {
    id: "matching",
    title: "Supplier matching",
    description: "Producers and collectors able to meet the requirement are identified and screened.",
  },
  {
    id: "sampling",
    title: "Sampling and specification approval",
    description: "Samples are drawn, tested where instructed, and approved by you in writing.",
  },
  {
    id: "agreement",
    title: "Commercial agreement",
    description: "Price, terms, tolerances, inspection and documentation are agreed and documented.",
  },
  {
    id: "preparation",
    title: "Production or stock preparation",
    description: "Material is produced, collected, dried, screened or graded to the agreed specification.",
  },
  {
    id: "loading",
    title: "Inspection and loading",
    description: "Pre-shipment checks are completed and loading is supervised and photographed.",
  },
  {
    id: "shipment",
    title: "Documentation and shipment",
    description: "The document set is assembled, reviewed and released, and shipment progress is reported.",
  },
];

/** Why Tanah Raya — capability differentiators, not superlatives. */
export const differentiators: { title: string; description: string }[] = [
  {
    title: "Direct access to local supply",
    description:
      "We work with producers and collectors in the production regions rather than through layers of intermediaries, which keeps the specification conversation short and the price traceable.",
  },
  {
    title: "Structured procurement",
    description:
      "Every mandate follows the same sequence — intake, mapping, screening, sampling, agreement, inspection, loading. You always know which stage your order is at.",
  },
  {
    title: "Transparent communication",
    description:
      "If a specification is not achievable at the volume or price discussed, we tell you at the enquiry stage rather than at inspection.",
  },
  {
    title: "Buyer-aligned specifications",
    description:
      "Sourcing runs against your written parameters. We do not substitute a supplier's house grade for the specification you agreed to.",
  },
  {
    title: "Quality checkpoints",
    description:
      "Sampling, pre-shipment inspection, weight and moisture verification and loading supervision, with third-party attendance coordinated where you require it.",
  },
  {
    title: "Export coordination",
    description:
      "Documentation prepared and reviewed against destination requirements, with post-shipment document handover managed rather than left to chance.",
  },
];

/** Procurement page — buyer segments served. */
export const buyerSegments: { title: string; description: string }[] = [
  {
    title: "International buyers",
    description:
      "End users sourcing directly from origin who need a counterparty in Indonesia to qualify suppliers and manage inspection.",
  },
  {
    title: "Importers",
    description:
      "Import businesses that need reliable origin-side coordination and a complete, correct document set on arrival.",
  },
  {
    title: "Distributors",
    description:
      "Distribution businesses running repeat schedules where lot-to-lot consistency matters more than a single low price.",
  },
  {
    title: "Manufacturers",
    description:
      "Production businesses buying raw material to a defined input specification, where an out-of-spec lot stops a line.",
  },
  {
    title: "Energy and biomass buyers",
    description:
      "Power, heat and industrial steam operations buying solid biomass fuels against calorific value, moisture and ash parameters.",
  },
  {
    title: "Private-label and contract sourcing",
    description:
      "Buyers needing product packed and marked to their own brand specification, subject to supplier capability confirmation.",
  },
];
