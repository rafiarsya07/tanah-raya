/**
 * ---------------------------------------------------------------------------
 * CASE STUDIES / PROJECTS
 * ---------------------------------------------------------------------------
 * IMPORTANT — these are ILLUSTRATIVE SCENARIOS, not completed engagements.
 *
 * Every entry has `illustrative: true` and renders with a visible notice. They
 * exist so the site demonstrates how a mandate runs, without claiming a track
 * record the company has not yet built. Buyer names are generic descriptors
 * ("a European biomass buyer"), never invented company names.
 *
 * Replace with real engagements — with the client's written permission — and
 * set `illustrative: false` to remove the notice.
 */

export interface CaseStudy {
  slug: string;
  title: string;
  sector: string;
  buyerDescriptor: string;
  region: string;
  product: string;
  summary: string;
  illustrative: boolean;
  challenge: string[];
  approach: { title: string; description: string }[];
  outcome: string[];
  /** Outcome measures, framed as what would be tracked. */
  measures: { label: string; value: string }[];
  image: string | null;
  imageAlt: string;
  imageCaption: string;
  relatedSolution: string;
  relatedIndustry: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "biomass-moisture-tolerance-programme",
    title: "Holding a moisture specification across a rainy season",
    sector: "Energy & biomass",
    buyerDescriptor: "A European industrial boiler operator",
    region: "Northern Europe",
    product: "Palm Kernel Shell",
    summary:
      "A repeat schedule agreed in the dry season ran into the wet season. Rather than shipping and hoping, the tolerance and price mechanism were renegotiated before the drift appeared.",
    illustrative: true,
    challenge: [
      "The buyer agreed a 15% moisture ceiling in August, when open-stored material in the sourcing region routinely sits well below it.",
      "The schedule ran to March. From November, achievable moisture at the same price level rises by several points, and the supplier base had no mechanical drying capacity at the agreed price.",
      "The buyer's boiler feed system tolerated the variation, but their fuel accounting did not — they were paying a fixed price per tonne for progressively less delivered energy.",
    ],
    approach: [
      { title: "Seasonal risk raised before it materialised", description: "The drift was flagged at programme setup, not at the first out-of-spec lot, giving both sides time to agree a mechanism." },
      { title: "Tolerance band with a price scale", description: "A defined adjustment per percentage point above the target replaced a binary pass/fail that neither side wanted to enforce." },
      { title: "Split sourcing across regions", description: "Part of the wet-season volume moved to a region with a different rainfall pattern, reducing the average drift." },
      { title: "Moisture measured at loading", description: "Readings taken at the yard on the loading day rather than carried over from a production-date certificate." },
    ],
    outcome: [
      "The schedule completed without a rejected shipment or a mid-programme renegotiation.",
      "The buyer's fuel accounting reconciled, because price tracked delivered energy rather than nominal tonnage.",
      "The mechanism became the template for the following season's programme.",
    ],
    measures: [
      { label: "Rejected shipments", value: "Target: zero" },
      { label: "Price basis", value: "Adjusted per point above target" },
      { label: "Moisture reading point", value: "At loading, not production" },
      { label: "Sourcing regions", value: "Split across two" },
    ],
    image: null,
    imageAlt: "Biomass fuel stockpile under cover during the rainy season",
    imageCaption: "Covered stockpile, wet season",
    relatedSolution: "supply-programme-management",
    relatedIndustry: "energy-and-biomass",
  },

  {
    slug: "cocopeat-buffered-specification-dispute",
    title: "Preventing a washed-for-buffered substitution",
    sector: "Horticulture",
    buyerDescriptor: "A commercial glasshouse grower",
    region: "Middle East",
    product: "Cocopeat",
    summary:
      "The buyer had specified buffered material but was being offered washed at a buffered price. The distinction is invisible on inspection and decisive in the crop.",
    illustrative: true,
    challenge: [
      "The grower's previous supply had produced inconsistent crop performance that they had attributed to their own nutrient management.",
      "Their specification said 'buffered', but no treatment method was recorded and no test result had ever been requested.",
      "Washed and buffered material look identical, so nothing was detectable at goods-in.",
    ],
    approach: [
      { title: "Treatment method required in writing", description: "Suppliers had to state the buffering agent and process, not simply agree to the word 'buffered'." },
      { title: "Testing on the offered lot", description: "Sodium and potassium levels tested against the buffered claim, on the lot being shipped." },
      { title: "Water source checked at screening", description: "Achievable EC depends on the washing water at the production site, which was verified during supplier screening." },
      { title: "Pack format sized to the loading plan", description: "Block dimensions agreed against the container plan, recovering space lost to loose compression." },
    ],
    outcome: [
      "The specification gap was identified before contracting rather than after a growing cycle.",
      "The buyer moved to a supplier able to evidence the treatment, at a price reflecting the actual product.",
      "Container utilisation improved because block dimensions were set against the loading plan.",
    ],
    measures: [
      { label: "Treatment evidence", value: "Required per lot" },
      { label: "Test parameters", value: "EC, pH, Na, K" },
      { label: "Screening check", value: "Washing water source" },
      { label: "Pack format", value: "Sized to loading plan" },
    ],
    image: null,
    imageAlt: "Compressed cocopeat blocks being checked before container loading",
    imageCaption: "Growing media verification",
    relatedSolution: "quality-and-inspection",
    relatedIndustry: "horticulture",
  },

  {
    slug: "charcoal-consistency-supplier-screening",
    title: "Screening for repeatability, not for one good sample",
    sector: "Water & air filtration",
    buyerDescriptor: "An activated carbon producer",
    region: "South Asia",
    product: "Coconut Shell Charcoal",
    summary:
      "Sample results were excellent and production lots were not. The problem was the aggregation model, which no sample could have revealed.",
    illustrative: true,
    challenge: [
      "The buyer had received strong fixed-carbon results on samples from three separate suppliers, then variable results on the first production containers from each.",
      "Carbonisation was carried out by many small kilns and aggregated by a collector, so a sample reflected one kiln's output rather than the blend.",
      "Fixed carbon below the floor reduced activation yield, which the buyer only discovered after processing.",
    ],
    approach: [
      { title: "Screening on aggregation method", description: "How the collector blends, segregates and rejects kiln output — not just what the aggregate sample shows." },
      { title: "Sampling from the offered lot", description: "Representative increments across the prepared lot rather than a submitted sample of unknown provenance." },
      { title: "Repeat testing across lots", description: "Three consecutive lots tested before a schedule was agreed, to establish variance rather than a single point." },
      { title: "Destination controls confirmed early", description: "Charcoal import requirements checked with the buyer's broker during qualification." },
    ],
    outcome: [
      "Variance between lots became a measured, contractible number instead of an unpleasant surprise.",
      "The tolerance band was set from observed variance rather than from the best sample.",
      "The buyer could model activation yield with a realistic input range.",
    ],
    measures: [
      { label: "Lots tested pre-contract", value: "3 consecutive" },
      { label: "Screening focus", value: "Aggregation method" },
      { label: "Sampling basis", value: "Offered lot" },
      { label: "Tolerance set from", value: "Observed variance" },
    ],
    image: null,
    imageAlt: "Coconut shell charcoal lots laid out for comparative sampling",
    imageCaption: "Comparative lot sampling",
    relatedSolution: "sourcing-and-procurement",
    relatedIndustry: "water-filtration",
  },

  {
    slug: "documentation-timeline-letter-of-credit",
    title: "Building a document timeline backwards from the sailing date",
    sector: "Food & beverage",
    buyerDescriptor: "An ingredient importer",
    region: "East Asia",
    product: "Agricultural Commodities",
    summary:
      "Payment was by documentary credit, and the previous shipment had been held for discrepancies. The fix was sequencing, not paperwork volume.",
    illustrative: true,
    challenge: [
      "A prior shipment had been delayed at the bank because the goods description did not match the credit wording and a certificate was dated after the presentation period.",
      "Conditional documents requiring laboratory testing and treatment were being instructed close to the loading date, leaving no margin.",
      "The buyer's broker and the seller were working from different assumptions about which certificates the destination required.",
    ],
    approach: [
      { title: "Document wording agreed before the credit was issued", description: "Goods description settled against the credit terms in advance, since banks check documents against the credit rather than goods against the contract." },
      { title: "Timeline built backwards from sailing", description: "Each conditional document's lead time mapped against the sailing date, so testing was instructed early enough to produce a certificate in time." },
      { title: "Applicable set confirmed with the broker", description: "Destination requirements confirmed during qualification rather than assumed from the previous shipment." },
      { title: "Cross-check before release", description: "Invoice, packing list and bill of lading reconciled for weights, marks and description before presentation." },
    ],
    outcome: [
      "Documents were presented within the period without discrepancy.",
      "Conditional certificates existed before the vessel sailed rather than after.",
      "The timeline template carried forward to subsequent shipments.",
    ],
    measures: [
      { label: "Discrepancies at presentation", value: "Target: zero" },
      { label: "Timeline basis", value: "Backwards from sailing" },
      { label: "Wording agreed", value: "Before credit issued" },
      { label: "Pre-release check", value: "Three-document reconciliation" },
    ],
    image: "/images/port-container-terminal.webp",
    imageAlt: "Container vessel loading at an export terminal",
    imageCaption: "Shipment and document handover",
    relatedSolution: "export-management",
    relatedIndustry: "food-and-beverage",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
export const caseStudySlugs = caseStudies.map((c) => c.slug);

export const caseStudyNotice =
  "Illustrative scenario. This describes how a mandate of this type is run and what it produces. It is not a record of a completed engagement, and no client is identified. Replace with real engagements — with written client permission — before publishing.";

/* ==========================================================================
   TECHNOLOGY & SYSTEMS
   ========================================================================== */

export interface TechPillar {
  id: string;
  name: string;
  summary: string;
  detail: string;
  capabilities: string[];
  status: "In use" | "Being established" | "Planned";
}

export const techPillars: TechPillar[] = [
  {
    id: "specification-control",
    name: "Specification control",
    summary:
      "One written parameter set per mandate, versioned, and referenced by every check downstream.",
    detail:
      "Every mandate runs from a single specification document rather than from an email thread. Inspection records, offers and shipment documents all reference the same version, so a disagreement about what was agreed resolves against a record instead of a recollection.",
    capabilities: [
      "Versioned specification per mandate",
      "Tolerance bands and deviation consequences recorded alongside parameters",
      "Referenced by inspection records and offers",
      "Change history retained across a programme",
    ],
    status: "In use",
  },
  {
    id: "inspection-records",
    name: "Inspection recording",
    summary:
      "Structured check records with photographs captured at the point of inspection, not written up afterwards.",
    detail:
      "Checks produce a record at the time they happen: parameter readings, package counts, and photographs with container and seal numbers visible in frame. Contemporaneous records are the difference between a resolvable discussion and an unprovable assertion if a claim arises later.",
    capabilities: [
      "Per-parameter readings against the agreed specification",
      "Photographic capture during loading with seals visible",
      "Deviation flagged before loading rather than after",
      "Records issued to the buyer as they are produced",
    ],
    status: "In use",
  },
  {
    id: "document-sequencing",
    name: "Document sequencing",
    summary:
      "Document lead times mapped backwards from the sailing date so conditional certificates exist when needed.",
    detail:
      "Each document type has a lead time, and conditional documents requiring testing or treatment have the longest. Planning the sequence backwards from the sailing date is the single most effective way to avoid a shipment that is physically ready and documentarily incomplete.",
    capabilities: [
      "Applicable set determined during requirement qualification",
      "Lead times mapped against the confirmed sailing date",
      "Cross-check across invoice, packing list and bill of lading before release",
      "Credit wording settled before the credit is issued",
    ],
    status: "In use",
  },
  {
    id: "traceability",
    name: "Origin traceability",
    summary:
      "Passing supplier-level origin evidence through to the buyer, with the limits of that evidence stated plainly.",
    detail:
      "Where a supplier can evidence the origin of a lot, that evidence travels with the shipment records. Where they cannot, we say so rather than passing an unsubstantiated declaration upward as though it were verified. A structured framework for capturing this consistently is being established.",
    capabilities: [
      "Supplier-level origin evidence captured where available",
      "Unverifiable claims passed on as the supplier's claim, not ours",
      "Feedstock documentation requirements raised at enquiry stage",
      "Consistent capture framework in development",
    ],
    status: "Being established",
  },
  {
    id: "programme-reporting",
    name: "Programme trend reporting",
    summary:
      "Results tracked across lots so a slow drift is visible before it becomes a rejection.",
    detail:
      "Judging lots one at a time hides gradual movement. Consolidating results across a programme surfaces a drift in moisture or ash while there is still time to adjust the tolerance, the price or the loading window.",
    capabilities: [
      "Consolidated results across shipments in a programme",
      "Trend visibility rather than lot-by-lot judgement",
      "Seasonal risk raised in advance with options",
      "Periodic specification review at agreed intervals",
    ],
    status: "Being established",
  },
  {
    id: "buyer-portal",
    name: "Buyer shipment portal",
    summary:
      "A single place for a buyer to see specification, inspection records and document status for their shipments.",
    detail:
      "Records are currently issued directly to buyers as they are produced. A consolidated portal giving buyers self-service access to specification versions, inspection records and document status across their shipments is planned.",
    capabilities: [
      "Specification version history per mandate",
      "Inspection records and photographs by shipment",
      "Document status against the planned timeline",
      "Programme-level trend reporting",
    ],
    status: "Planned",
  },
];

import type { Figure } from "./enterprise";

export const sustainabilityFigures: Figure[] = [
  { value: "100%", label: "Suppliers screened before first shipment", placeholder: false },
  { value: "TBC", label: "Traceable-origin shipments", note: "Measurement framework being established", placeholder: true },
  { value: "TBC", label: "Residue-derived material by volume", note: "Biomass sourced from processing residue", placeholder: true },
  { value: "TBC", label: "Suppliers with documented labour policy", placeholder: true },
];

/* ==========================================================================
   SUSTAINABILITY / ESG
   ========================================================================== */

export interface EsgPillar {
  id: string;
  name: string;
  position: string;
  commitments: string[];
  limits: string;
}

export const esgPillars: EsgPillar[] = [
  {
    id: "material",
    name: "Material and circularity",
    position:
      "Most of what we source is a processing residue rather than a primary crop. Palm kernel shell, coconut shell, coir and pith are by-products that would otherwise be burned in the open or landfilled.",
    commitments: [
      "Prioritise residue-derived material over primary-harvest alternatives",
      "Decline mandates that would require land conversion to fulfil",
      "Raise feedstock documentation requirements at enquiry stage, not after contracting",
      "Pass through supplier-level origin evidence where it exists",
    ],
    limits:
      "We do not hold a chain-of-custody certification and do not present ourselves as certified. Where a buyer requires certified material, that certification comes from an accredited third party, not from us.",
  },
  {
    id: "supplier",
    name: "Supplier conduct",
    position:
      "Screening covers conduct as well as capability. A supplier who misrepresents origin or composition is a commercial risk before it is an ethical one.",
    commitments: [
      "Screen every supplier before they enter a shipment plan",
      "Decline suppliers who knowingly misrepresent origin or composition",
      "Keep pricing traceable to supplier level rather than bundled into an opaque margin",
      "Raise concerns with buyers rather than absorbing them silently",
    ],
    limits:
      "Our screening is commercial due diligence, not a social audit. Where a buyer requires an audited labour or human-rights assessment, that is commissioned from a specialist provider.",
  },
  {
    id: "environment",
    name: "Environmental practice",
    position:
      "Our own footprint is small — we do not operate mills, kilns or warehouses. Where we have influence is in what we choose to source and how efficiently it ships.",
    commitments: [
      "Size pack and bale formats to the loading plan, reducing shipped air",
      "Avoid specifications that force unnecessary drying energy where tolerance allows otherwise",
      "Prefer sourcing regions that reduce inland transport distance where specification permits",
      "Report shipment-level data to buyers who track supply-chain emissions",
    ],
    limits:
      "We do not currently publish a company carbon figure. A measurement framework is being established; we would rather publish nothing than publish an unverified number.",
  },
  {
    id: "governance",
    name: "Governance and conduct",
    position:
      "The commitments on this site are working commitments. They describe what we do on every mandate, and they are stated so buyers can hold us to them.",
    commitments: [
      "State achievability honestly at enquiry stage, including when the answer is no",
      "Agree tolerances and deviation consequences before contracting",
      "Produce a record at every quality checkpoint",
      "Do not claim certifications, capacity or history we do not have",
    ],
    limits:
      "We are a sourcing and procurement company. We do not own production, do not operate a laboratory, and are not a certification or inspection body.",
  },
];

/* ==========================================================================
   CAREERS
   ========================================================================== */

export interface Role {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  open: boolean;
}

/**
 * PLACEHOLDER ROLES. These describe functions a company of this type hires for.
 * Replace with real vacancies, or set `open: false` on all of them — the page
 * handles an empty pipeline gracefully rather than showing a broken list.
 */
export const roles: Role[] = [
  {
    id: "sourcing-officer",
    title: "Sourcing Officer",
    team: "Sourcing",
    location: "Jakarta, Indonesia",
    type: "Full time",
    summary:
      "Map and screen producers and collectors across production regions, and hold supplier relationships through repeat programmes.",
    responsibilities: [
      "Identify and assess producers against buyer requirements",
      "Conduct supplier screening including reference checks and site visits",
      "Maintain relationships across a portfolio of suppliers",
      "Flag seasonal and capacity risk before it affects a schedule",
    ],
    requirements: [
      "Experience in commodity sourcing, agricultural trade or procurement",
      "Willingness to travel to production regions",
      "Bahasa Indonesia and working English",
      "Comfortable saying no to a supplier who cannot meet a specification",
    ],
    open: true,
  },
  {
    id: "quality-coordinator",
    title: "Quality Coordinator",
    team: "Quality",
    location: "Jakarta, Indonesia",
    type: "Full time",
    summary:
      "Run the inspection sequence across active shipments and issue records to buyers as they are produced.",
    responsibilities: [
      "Schedule and attend pre-shipment inspection and loading",
      "Draw representative samples and coordinate laboratory testing",
      "Produce structured check records with photographic evidence",
      "Coordinate third-party inspection where buyers instruct it",
    ],
    requirements: [
      "Background in quality control, inspection or commodity surveying",
      "Familiarity with sampling method and proximate analysis",
      "Precise record-keeping habits",
      "Willingness to travel to yards and ports",
    ],
    open: true,
  },
  {
    id: "export-documentation-officer",
    title: "Export Documentation Officer",
    team: "Export",
    location: "Jakarta, Indonesia",
    type: "Full time",
    summary:
      "Plan and prepare document sets against sailing dates, and manage post-shipment handover.",
    responsibilities: [
      "Determine the applicable document set per shipment and destination",
      "Build document timelines backwards from confirmed sailing dates",
      "Cross-check documents for internal consistency before release",
      "Manage handover to buyers and banks under the agreed payment mechanism",
    ],
    requirements: [
      "Experience with Indonesian export documentation",
      "Familiarity with documentary credits and their discrepancy rules",
      "Strong written English",
      "Comfortable working to fixed external deadlines",
    ],
    open: true,
  },
  {
    id: "commercial-manager",
    title: "Commercial Manager",
    team: "Commercial",
    location: "Jakarta, Indonesia / Remote",
    type: "Full time",
    summary:
      "Qualify buyer requirements, structure offers, and hold commercial relationships through repeat programmes.",
    responsibilities: [
      "Qualify incoming requirements for achievability before quoting",
      "Structure offers with tolerances and deviation mechanisms",
      "Negotiate and document commercial terms",
      "Own buyer relationships across programmes",
    ],
    requirements: [
      "B2B commodity or industrial sales experience",
      "Working knowledge of Incoterms and trade payment mechanisms",
      "Fluent English; additional languages an advantage",
      "Preference for a clear no over an optimistic yes",
    ],
    open: false,
  },
];

export const careerPrinciples = [
  {
    title: "We say no at the enquiry stage",
    description:
      "Telling a buyer a specification is not achievable is more valuable than a quotation that unravels at inspection. Nobody here is measured on quotes issued.",
  },
  {
    title: "Records, not recollections",
    description:
      "Every check produces evidence. If it was not recorded, it did not happen — and that standard applies internally as much as it does to suppliers.",
  },
  {
    title: "One process, every order",
    description:
      "A trial container runs through the same sequence as a repeat programme. Consistency is the product.",
  },
  {
    title: "Travel is part of the work",
    description:
      "Sourcing and quality roles involve regular travel to production regions, yards and ports. Supplier screening does not happen over email.",
  },
];

/* ==========================================================================
   LOCATIONS
   ========================================================================== */

export interface Location {
  id: string;
  name: string;
  type: "Head office" | "Sourcing region" | "Loading port";
  region: string;
  detail: string;
  commodities?: string[];
  placeholder: boolean;
}

export const locations: Location[] = [
  {
    id: "jakarta",
    name: "Jakarta",
    type: "Head office",
    region: "DKI Jakarta, Java",
    detail:
      "Commercial, documentation and coordination base. Buyer contact, contracting and export documentation are run from here.",
    placeholder: true,
  },
  {
    id: "north-sumatra",
    name: "North Sumatra",
    type: "Sourcing region",
    region: "Sumatra",
    detail:
      "Palm processing concentration, with mill and collector relationships for palm kernel shell. Loading via Belawan.",
    commodities: ["Palm Kernel Shell", "Agricultural Commodities"],
    placeholder: false,
  },
  {
    id: "riau",
    name: "Riau",
    type: "Sourcing region",
    region: "Sumatra",
    detail:
      "Palm and wood residue sourcing, with proximity to Dumai for bulk and containerised loading.",
    commodities: ["Palm Kernel Shell", "Wood Pellets"],
    placeholder: false,
  },
  {
    id: "lampung",
    name: "Lampung",
    type: "Sourcing region",
    region: "Sumatra",
    detail:
      "Coconut and agricultural commodity sourcing, with loading through Panjang.",
    commodities: ["Coconut Fiber", "Cocopeat", "Agricultural Commodities"],
    placeholder: false,
  },
  {
    id: "east-java",
    name: "East Java",
    type: "Sourcing region",
    region: "Java",
    detail:
      "Coconut derivative processing and agricultural commodities, loading through Tanjung Perak, Surabaya.",
    commodities: ["Cocopeat", "Coconut Fiber", "Coconut Shell Charcoal"],
    placeholder: false,
  },
  {
    id: "south-sulawesi",
    name: "South Sulawesi",
    type: "Sourcing region",
    region: "Sulawesi",
    detail:
      "Coconut shell carbonisation concentration, with collector relationships for charcoal. Loading via Makassar.",
    commodities: ["Coconut Shell Charcoal", "Coconut Fiber"],
    placeholder: false,
  },
];

/* ==========================================================================
   CORPORATE INFORMATION
   ========================================================================== */

export const corporateFacts: { term: string; value: string; placeholder: boolean }[] = [
  { term: "Legal entity", value: "PT Tanah Raya Nusantara", placeholder: true },
  { term: "Entity type", value: "Perseroan Terbatas (PT)", placeholder: true },
  { term: "Business registration (NIB)", value: "To be confirmed", placeholder: true },
  { term: "Tax identification (NPWP)", value: "To be confirmed", placeholder: true },
  { term: "Registered office", value: "Jakarta, Indonesia", placeholder: true },
  { term: "Principal activity", value: "Commodity sourcing, procurement and export coordination", placeholder: false },
  { term: "Financial year end", value: "31 December", placeholder: true },
  { term: "Ownership", value: "Privately held", placeholder: true },
];

export const governanceItems = [
  {
    title: "Structure",
    body: "A privately held Indonesian limited company. There is no public listing and no publicly traded security. Corporate details on this page are provided for counterparty due diligence, not for investment purposes.",
  },
  {
    title: "Counterparty due diligence",
    body: "We expect buyers to verify who they are contracting with, and we provide registration documents, bank details and references on request as part of onboarding. We ask the same of counterparties.",
  },
  {
    title: "Contracting",
    body: "Commercial terms are documented in writing before any sourcing begins. Nothing on this website constitutes an offer capable of acceptance, and no contract arises from an enquiry.",
  },
  {
    title: "Records",
    body: "Commercial correspondence and shipment records are retained for the period required by applicable record-keeping and tax obligations.",
  },
];
