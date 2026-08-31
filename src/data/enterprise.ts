/**
 * ---------------------------------------------------------------------------
 * COMPANY FIGURES
 * ---------------------------------------------------------------------------
 * Achievement numbers for stat bands.
 *
 * Every entry carries `placeholder: true` until the company confirms the real
 * figure. Placeholder entries render with a visible "Placeholder" marker in the
 * UI, so an unverified number cannot reach production unnoticed. Set
 * `placeholder: false` once a figure has been checked against real records.
 *
 * Do not add customer counts, revenue or tonnage here unless they are real.
 */

export interface Figure {
  value: string;
  label: string;
  note?: string;
  placeholder: boolean;
}

export const headlineFigures: Figure[] = [
  {
    value: "9",
    label: "Sourcing categories",
    note: "Healthcare, industrial materials, edible oils and established commodity lines",
    placeholder: false, // Verifiable from this site's own catalogue
  },
  {
    value: "6",
    label: "Loading ports served",
    note: "Sumatra, Java, Riau and Sulawesi",
    placeholder: true,
  },
  {
    value: "20+",
    label: "Screened supplier relationships",
    note: "Producers and collectors across production regions",
    placeholder: true,
  },
  {
    value: "1",
    label: "Business day response",
    note: "For qualified enquiries",
    placeholder: false, // A commitment we set, not a claim about the past
  },
];

export const operationalFigures: Figure[] = [
  { value: "8", label: "Procurement stages", note: "Applied to every mandate", placeholder: false },
  { value: "7", label: "Quality checkpoints", note: "Specification through document review", placeholder: false },
  { value: "8", label: "Document types coordinated", note: "Standard and conditional", placeholder: false },
  { value: "4", label: "Incoterms supported", note: "EXW, FOB, CFR, CIF", placeholder: false },
];


/* ==========================================================================
   SOLUTIONS
   ========================================================================== */

export interface Solution {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  summary: string;
  overview: string[];
  outcomes: string[];
  deliverables: { title: string; description: string }[];
  process: { title: string; description: string }[];
  suitedTo: string[];
  image: string | null;
  imageAlt: string;
  imageCaption: string;
  relatedIndustries: string[];
}

export const solutions: Solution[] = [
  {
    slug: "sourcing-and-procurement",
    name: "Sourcing & Procurement",
    shortName: "Sourcing",
    category: "Core mandate",
    summary:
      "We take a written requirement and run it through supplier mapping, screening, sampling and commercial alignment until you have an offer you can act on.",
    overview: [
      "Most origin-buying failures are structural rather than dishonest. A sample gets approved that nobody can repeat, the specification never gets written down, or the price is agreed before anyone has checked whether the volume exists.",
      "This mandate closes those gaps in a fixed order. We qualify the requirement, map producers who could plausibly meet it, screen them on repeatability rather than on a single lot, arrange sampling, then align commercially with tolerances and consequences agreed in advance.",
      "You receive a shortlist with commercial comparison, an approved sample, and a firm offer against a specification you have signed off — not a price with conditions discovered later.",
    ],
    outcomes: [
      "A specification both sides have agreed in writing",
      "Suppliers assessed on lot-to-lot consistency, not one good sample",
      "Price traceable to supplier level rather than bundled into an opaque margin",
      "Tolerance bands and deviation consequences settled before contracting",
    ],
    deliverables: [
      { title: "Requirement brief", description: "Your parameters, volume, destination and terms captured in one document both sides work from." },
      { title: "Supplier shortlist", description: "Screened candidates with production method, capacity and reference notes." },
      { title: "Commercial comparison", description: "Like-for-like pricing across the shortlist, with the freight component shown separately." },
      { title: "Approved sample record", description: "Sampling method, results where tested, and your written approval." },
      { title: "Firm offer", description: "Against the approved sample, with validity period, tolerances and rejection criteria stated." },
    ],
    process: [
      { title: "Requirement intake", description: "Specification, volume, destination, packaging and terms captured in writing." },
      { title: "Supplier mapping", description: "Region and season matched to the requirement; candidates identified." },
      { title: "Screening", description: "References, production method and repeatability assessed." },
      { title: "Sampling", description: "Drawn from the intended supply, tested where instructed, approved by you." },
      { title: "Commercial alignment", description: "Firm offer, tolerances, inspection arrangements and payment terms agreed." },
    ],
    suitedTo: ["Energy & biomass", "Manufacturing", "Horticulture", "Distribution"],
    image: "/images/sourcing-origin-landscape.webp",
    imageAlt: "Indonesian production land across a commodity sourcing region",
    imageCaption: "Sourcing region assessment",
    relatedIndustries: ["energy-and-biomass", "manufacturing", "horticulture"],
  },

  {
    slug: "project-procurement-and-coordination",
    name: "Project Procurement & Coordination",
    shortName: "Projects",
    category: "Complex mandate",
    summary:
      "A controlled procurement workstream for hospital, medical-equipment and industrial project packages where technical scope, counterparties and documentation must move together.",
    overview: [
      "Complex projects do not fail because nobody can find a vendor. They fail when the scope, bill of quantities, commercial terms and delivery responsibilities are being interpreted differently by each party.",
      "We begin with the available RAB, bill of quantities, technical schedule and project documents. Gaps are logged before supplier outreach, then packages are separated by qualification requirement, lead time and delivery risk.",
      "Tanah Raya coordinates the sourcing and review process. Licensed design, construction, clinical, engineering and regulatory responsibilities remain with appropriately qualified project parties and are never represented as our own.",
    ],
    outcomes: [
      "One controlled requirement pack for every bidder",
      "Commercial comparisons normalised against the same scope",
      "Qualification, licence and document gaps visible before award",
      "Package-level responsibilities and handover points recorded",
    ],
    deliverables: [
      { title: "Requirement register", description: "RAB, bill of quantities, technical schedules and missing information logged in one controlled index." },
      { title: "Bidder pre-qualification", description: "Corporate, licence, capability and reference documents collected for review by the appointing party." },
      { title: "Technical-commercial comparison", description: "Exclusions, alternates, lead times and commercial terms normalised into a decision-ready comparison." },
      { title: "Coordination schedule", description: "Clarifications, approvals, manufacturing, inspection, shipment and handover dates tracked by package." },
      { title: "Handover register", description: "Documents, warranties, inspection records and outstanding items recorded at delivery." },
    ],
    process: [
      { title: "Document intake", description: "RAB, drawings, equipment list, programme and approval authority identified." },
      { title: "Scope structuring", description: "Packages, interfaces, qualifications and decision gates mapped." },
      { title: "Partner screening", description: "Relevant suppliers, contractors and specialists pre-qualified." },
      { title: "Bid alignment", description: "Technical and commercial submissions compared on a common basis." },
      { title: "Delivery coordination", description: "Approvals, inspection, documentation and handover tracked through close-out." },
    ],
    suitedTo: ["Hospital development", "Medical equipment", "Industrial facilities", "Government-related procurement"],
    image: "/images/healthcare-project.webp",
    imageAlt: "Structured procurement and package coordination for a large project",
    imageCaption: "Project package coordination",
    relatedIndustries: ["healthcare-and-major-projects", "manufacturing"],
  },

  {
    slug: "quality-and-inspection",
    name: "Quality & Inspection",
    shortName: "Quality",
    category: "Assurance",
    summary:
      "Sampling, pre-shipment checks, weight and moisture verification and loading supervision — each producing a record you can rely on in a dispute.",
    overview: [
      "Quality control is only useful if it produces evidence. A supplier asserting that a lot meets specification is not a check; a sample drawn from the offered lot with a recorded result is.",
      "We run a fixed sequence of checkpoints and issue the records to you as they happen — sampling results, moisture and weight readings, packaging verification, and photographs taken during loading with container and seal numbers visible.",
      "Where you need independent verification, we coordinate third-party inspection and laboratory testing. Those reports are issued to you directly by the provider. We do not operate a laboratory and do not present ourselves as a certification body.",
    ],
    outcomes: [
      "Contemporaneous records rather than after-the-fact assertions",
      "Problems surfaced before loading, when they are still cheap to fix",
      "Third-party inspection coordinated where your process requires it",
      "A document set checked for internal consistency before release",
    ],
    deliverables: [
      { title: "Sampling record", description: "Method, increment points and results, with laboratory certificates where testing was instructed." },
      { title: "Pre-shipment check report", description: "Findings against each agreed parameter, with any deviation flagged before loading." },
      { title: "Weight and moisture verification", description: "Readings taken on calibrated equipment at the yard, not carried over from an earlier date." },
      { title: "Loading photographs", description: "Taken during stuffing, with container and seal numbers visible in frame." },
      { title: "Document consistency review", description: "Cross-check across invoice, packing list and bill of lading before release." },
    ],
    process: [
      { title: "Specification review", description: "Whether the parameters are achievable from the Indonesian supply base." },
      { title: "Sampling", description: "Representative increments from the offered lot." },
      { title: "Pre-shipment inspection", description: "Checks against the agreed parameters before packing." },
      { title: "Measurement", description: "Weight and moisture confirmed on calibrated equipment." },
      { title: "Loading supervision", description: "Attended and photographed, seal numbers recorded." },
    ],
    suitedTo: ["Energy & biomass", "Food & beverage", "Manufacturing", "Water filtration"],
    image: null,
    imageAlt: "Pre-shipment sampling and inspection of commodity material at a yard",
    imageCaption: "Pre-shipment inspection",
    relatedIndustries: ["energy-and-biomass", "food-and-beverage", "water-filtration"],
  },

  {
    slug: "export-management",
    name: "Export Management",
    shortName: "Export",
    category: "Logistics & documentation",
    summary:
      "Booking, inland transport, customs documentation, loading and post-shipment document handover, coordinated as one workstream.",
    overview: [
      "Export coordination fails in the joins: material ready before a booking exists, testing instructed too late to produce a certificate before sailing, a packing list that contradicts the bill of lading.",
      "We build the document timeline backwards from the sailing date and manage the sequence against it. Inland transport is scheduled around the booking rather than the other way round, and conditional documents are instructed early enough to exist when they are needed.",
      "Import admissibility and customs clearance remain the importer's responsibility. We prepare and review the origin-side document set; we do not guarantee clearance in any destination.",
    ],
    outcomes: [
      "Document timeline planned backwards from the sailing date",
      "Conditional documents instructed early enough to be ready",
      "Inland logistics scheduled against the confirmed booking",
      "Post-shipment documents released in line with the payment mechanism",
    ],
    deliverables: [
      { title: "Shipment plan", description: "Booking, loading window, inland transport and document milestones on one timeline." },
      { title: "Document set", description: "Prepared, cross-checked and released to you or your bank as agreed." },
      { title: "Loading confirmation", description: "Container and seal numbers, photographs and departure confirmation." },
      { title: "Progress reporting", description: "At defined milestones rather than only when asked." },
    ],
    process: [
      { title: "Booking coordination", description: "Vessel or container booking confirmed against the agreed window." },
      { title: "Document planning", description: "Applicable set determined; conditional documents instructed." },
      { title: "Inland logistics", description: "Transport scheduled from site to port around the booking." },
      { title: "Customs documentation", description: "Export documentation prepared and lodged." },
      { title: "Post-shipment handover", description: "Completed set released per the payment mechanism." },
    ],
    suitedTo: ["Importers", "Distribution", "Manufacturing"],
    image: "/images/port-container-terminal.webp",
    imageAlt: "Container terminal with gantry cranes loading a vessel at an export port",
    imageCaption: "Container terminal, loading port",
    relatedIndustries: ["manufacturing", "horticulture"],
  },

  {
    slug: "private-label-and-contract-sourcing",
    name: "Private Label & Contract Sourcing",
    shortName: "Private label",
    category: "Buyer-branded supply",
    summary:
      "Product packed and marked to your own brand specification, sourced on a mandate basis against your written requirement.",
    overview: [
      "Retail and distribution buyers frequently need material packed in their own format and marking rather than a supplier's house presentation. That is a production capability question before it is a commercial one.",
      "We establish whether shortlisted suppliers can hold your packaging, weight tolerance and marking specification consistently, and confirm artwork and label compliance requirements for the destination before contracting.",
      "This runs as a sourcing mandate rather than a catalogue purchase. We do not hold stock, and we do not present a private-label programme as available until suppliers who can meet it have been identified.",
    ],
    outcomes: [
      "Packaging and marking capability confirmed before contracting",
      "Artwork and label requirements checked against destination rules",
      "Weight tolerance and pack consistency verified at inspection",
      "Repeat schedules run against a fixed pack specification",
    ],
    deliverables: [
      { title: "Pack specification", description: "Format, weight, tolerance, material and marking, agreed in writing." },
      { title: "Artwork check", description: "Label content reviewed against the destination's stated requirements." },
      { title: "Pre-production sample", description: "Packed sample in final format, approved before the run." },
      { title: "Pack verification report", description: "Weight, count, seal integrity and marking confirmed at inspection." },
    ],
    process: [
      { title: "Pack requirement intake", description: "Format, marking and tolerance captured." },
      { title: "Capability screening", description: "Whether shortlisted suppliers can hold the pack specification." },
      { title: "Sample approval", description: "Pre-production sample in final packaging." },
      { title: "Run and verification", description: "Production with pack checks at inspection." },
    ],
    suitedTo: ["Distribution", "Horticulture", "Food & beverage"],
    image: "/images/warehouse-bagged-commodities.webp",
    imageAlt: "Bagged commodities on pallets in a warehouse prepared for dispatch",
    imageCaption: "Packing and marking",
    relatedIndustries: ["horticulture", "food-and-beverage"],
  },

  {
    slug: "supply-programme-management",
    name: "Supply Programme Management",
    shortName: "Programmes",
    category: "Repeat supply",
    summary:
      "Ongoing schedules run against a fixed specification, with the same inspection routine applied to every lot and consolidated reporting across shipments.",
    overview: [
      "A repeat schedule is not a series of unrelated spot purchases. The value is consistency, and consistency has to be managed — supplier capacity reviewed against the cadence, seasonal specification drift anticipated, and results tracked across lots rather than judged one at a time.",
      "We hold the specification fixed across the programme, run the same checkpoint sequence on every lot, and report trends so a slow drift in moisture or ash is visible before it becomes a rejection.",
      "Where a season makes the agreed range unachievable, we raise it in advance with options — adjust the tolerance, adjust the price, or move the window — rather than shipping and hoping.",
    ],
    outcomes: [
      "One specification held across every lot in the programme",
      "Trend reporting across shipments, not lot-by-lot judgement",
      "Seasonal risk raised in advance with options",
      "Supplier capacity reviewed against the agreed cadence",
    ],
    deliverables: [
      { title: "Programme specification", description: "The fixed parameter set every lot is sourced and checked against." },
      { title: "Shipment schedule", description: "Agreed cadence with loading windows and review points." },
      { title: "Consolidated quality report", description: "Results across lots, with trends surfaced rather than buried." },
      { title: "Seasonal risk note", description: "Advance warning where conditions will affect achievable specification." },
    ],
    process: [
      { title: "Programme setup", description: "Specification, cadence and review points agreed." },
      { title: "Capacity confirmation", description: "Supplier ability to sustain the schedule assessed." },
      { title: "Recurring execution", description: "Same checkpoint sequence applied to every lot." },
      { title: "Periodic review", description: "Trend reporting and specification review at agreed intervals." },
    ],
    suitedTo: ["Energy & biomass", "Manufacturing", "Water filtration"],
    image: null,
    imageAlt: "Commodity stockpile prepared for a scheduled repeat shipment programme",
    imageCaption: "Programme stock preparation",
    relatedIndustries: ["energy-and-biomass", "manufacturing", "water-filtration"],
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
export const solutionSlugs = solutions.map((s) => s.slug);

/* ==========================================================================
   INDUSTRIES
   ========================================================================== */

export interface Industry {
  slug: string;
  name: string;
  summary: string;
  overview: string[];
  /** What this sector actually cares about when buying. */
  buyingCriteria: { title: string; description: string }[];
  commonProducts: string[];
  typicalRequirements: { term: string; value: string }[];
  challenges: { title: string; description: string }[];
  image: string | null;
  imageAlt: string;
  imageCaption: string;
  relatedSolutions: string[];
}

export const industries: Industry[] = [
  {
    slug: "healthcare-and-major-projects",
    name: "Healthcare Infrastructure & Major Projects",
    summary:
      "Project owners, hospital operators and appointed contractors coordinating construction packages and medical-equipment procurement against an approved scope and RAB.",
    overview: [
      "A hospital project combines construction, building services, clinical workflow, medical equipment, commissioning and regulatory responsibilities. Treating it as one undifferentiated purchase hides the interfaces where cost and schedule risk accumulate.",
      "We structure incoming project documents into procurement packages, identify missing scope information, and coordinate qualified counterparties through a consistent technical and commercial review.",
      "Tanah Raya does not claim to be the designer, licensed contractor, medical-device registrant or clinical authority. Those roles remain with appropriately qualified parties appointed to the project.",
    ],
    buyingCriteria: [
      { title: "Controlled project scope", description: "RAB, bill of quantities, specifications and drawings aligned before bids are compared." },
      { title: "Qualified counterparties", description: "Corporate, licence, technical and reference documents reviewed by the appointing party." },
      { title: "Package interfaces", description: "Construction, MEP, equipment, installation and commissioning responsibilities made explicit." },
      { title: "Lifecycle handover", description: "Training, warranty, manuals, calibration and acceptance records planned before delivery." },
    ],
    commonProducts: ["medical-equipment"],
    typicalRequirements: [
      { term: "Engagement", value: "Project or package-based procurement mandate" },
      { term: "Starting documents", value: "RAB, BOQ, equipment list, programme and technical scope" },
      { term: "Review", value: "Technical-commercial comparison and exclusions register" },
      { term: "Delivery", value: "Phased by room, system or equipment package" },
      { term: "Close-out", value: "Inspection, handover, warranty and outstanding-items register" },
    ],
    challenges: [
      { title: "Incomplete scope entering the market", description: "Missing interfaces become bidder exclusions and later variations. We log them before commercial comparison." },
      { title: "Non-comparable offers", description: "Different brands, accessories, installation assumptions and warranty terms are normalised into one comparison." },
      { title: "Unclear regulatory responsibility", description: "Product registration, import, installation and clinical acceptance responsibilities are assigned to qualified parties in writing." },
    ],
    image: "/images/healthcare-project.webp",
    imageAlt: "Healthcare infrastructure and medical equipment procurement coordination",
    imageCaption: "Healthcare project procurement",
    relatedSolutions: ["project-procurement-and-coordination", "sourcing-and-procurement", "quality-and-inspection"],
  },
  {
    slug: "edible-oils-and-agriculture",
    name: "Edible Oils & Agricultural Commodities",
    summary:
      "Importers, distributors and food manufacturers sourcing bulk palm, sunflower, soybean and related oils on programme volumes and documented commercial terms.",
    overview: [
      "Bulk edible-oil trades are defined by exact grade, origin, quantity, delivery programme, packaging or vessel mode, and a bankable payment structure. A headline price without those qualifiers is not an actionable offer.",
      "We qualify buyer requirements, confirm whether an offer is indicative or firm, and coordinate supplier documentation and commercial review before parties progress to contract.",
      "Product availability and pricing are time-sensitive. Published content therefore describes the mandate and parameters rather than presenting social-media price updates as stock owned by Tanah Raya.",
    ],
    buyingCriteria: [
      { title: "Exact product and grade", description: "Refined, crude and specification variants separated before pricing." },
      { title: "Origin and programme volume", description: "Monthly lift, contract duration and supplier capacity assessed together." },
      { title: "Delivery and payment mechanics", description: "Loading point, Incoterm, packaging, inspection and banking instrument aligned." },
      { title: "Document status", description: "Corporate and product documents reviewed before an offer is treated as firm." },
    ],
    commonProducts: ["edible-oils", "agricultural-commodities"],
    typicalRequirements: [
      { term: "Volume", value: "Bulk or recurring container / flexitank programme" },
      { term: "Products", value: "Palm, sunflower, soybean and related edible oils" },
      { term: "Delivery", value: "Bulk vessel, flexitank, drum, jerrycan or retail pack" },
      { term: "Commercial basis", value: "Indicative until supplier and document confirmation" },
      { term: "Inspection", value: "Independent quantity and quality checks where instructed" },
    ],
    challenges: [
      { title: "Indicative prices treated as binding", description: "Validity, origin, volume and payment conditions are displayed beside every commercial indication." },
      { title: "Intermediary chain obscures authority", description: "Mandate and document status are clarified before sensitive buyer documents are exchanged." },
      { title: "Specification hidden inside a generic product name", description: "Grade and acceptance parameters are fixed in writing before supplier comparison." },
    ],
    image: "/images/edible-oil-terminal.webp",
    imageAlt: "Bulk edible oil sourcing and international delivery coordination",
    imageCaption: "Edible oil programme sourcing",
    relatedSolutions: ["sourcing-and-procurement", "quality-and-inspection", "export-management"],
  },
  {
    slug: "minerals-and-industrial-materials",
    name: "Minerals & Industrial Materials",
    summary:
      "Industrial buyers and project owners sourcing silica sand, quartz and other mineral inputs against chemistry, sizing, licence and logistics requirements.",
    overview: [
      "A mineral offer is only meaningful when chemistry, particle size, test method, source, annual availability and legal documentation refer to the same material and operating route.",
      "We structure buyer requirements, coordinate documentary review and sampling, and align logistics with loading-point and destination constraints before commercial discussions are treated as firm.",
      "Documents supplied by counterparties are passed through for verification by the relevant professional or authority. Tanah Raya does not present third-party permits, reserves or export approvals as its own.",
    ],
    buyingCriteria: [
      { title: "Chemistry on a stated method", description: "SiO₂, Fe₂O₃, moisture and other required parameters tied to representative sampling." },
      { title: "Sizing and processing route", description: "Washed, dried, screened or milled presentation aligned to the buyer's process." },
      { title: "Legal and documentary route", description: "Source, licence, allocation and export-document status reviewed before contracting." },
      { title: "Logistics feasibility", description: "Mine-to-port movement, loading point, draft and shipment size assessed with the specification." },
    ],
    commonProducts: ["silica-sand-and-quartz"],
    typicalRequirements: [
      { term: "Volume", value: "Trial lot through long-term bulk programme" },
      { term: "Key parameters", value: "SiO₂, Fe₂O₃, moisture and particle-size distribution" },
      { term: "Evidence", value: "Representative COA plus documentary due diligence" },
      { term: "Shipment", value: "Bulk, jumbo bag or container depending on grade" },
      { term: "Commercial status", value: "Subject to source, allocation and export confirmation" },
    ],
    challenges: [
      { title: "Certificate not representative of the offered lot", description: "Sampling provenance and test date are checked before a result is relied on." },
      { title: "Volume detached from logistics", description: "Annual figures are tested against production, stockpiling and port capacity." },
      { title: "Third-party approval presented as ownership", description: "Document issuer, holder, validity and relevance are recorded without overstating Tanah Raya's role." },
    ],
    image: "/images/silica-processing.webp",
    imageAlt: "Silica sand and quartz industrial mineral sourcing",
    imageCaption: "Industrial mineral programme",
    relatedSolutions: ["sourcing-and-procurement", "quality-and-inspection", "export-management"],
  },
  {
    slug: "energy-and-biomass",
    name: "Energy & Biomass",
    summary:
      "Power generation, industrial steam and process heat operations buying solid biomass fuel against calorific value, moisture and ash parameters.",
    overview: [
      "Biomass fuel buyers are buying energy per tonne, and everything in the specification traces back to that. Moisture reduces delivered energy and inflates freight cost per useful unit. Ash creates disposal and cleaning cost, and at the wrong composition it creates slagging and fouling on boiler surfaces.",
      "Because the material is a processing residue, supply follows the upstream industry's season rather than the buyer's schedule. Managing that gap — through tolerance bands, advance scheduling and honest seasonal warnings — is most of the work.",
      "Feedstock traceability is increasingly written into the specification rather than treated as a bonus. Where that applies, it changes which suppliers can be considered, and it is far harder to retrofit after contracting.",
    ],
    buyingCriteria: [
      { title: "Delivered energy, not nominal", description: "Calorific value on a stated basis, with moisture measured at loading rather than carried over from an earlier reading." },
      { title: "Ash behaviour, not just ash content", description: "Composition matters as much as percentage where slagging risk is a concern for the specific boiler." },
      { title: "Consistency across lots", description: "An automated feed system tolerates less variation than a specification band suggests." },
      { title: "Documented feedstock origin", description: "Where regulation or internal policy requires evidence of where the material came from." },
    ],
    commonProducts: ["palm-kernel-shell", "wood-pellets", "coconut-shell-charcoal"],
    typicalRequirements: [
      { term: "Volume", value: "Container trial through bulk vessel schedules" },
      { term: "Key parameters", value: "Moisture, ash, calorific value, fines" },
      { term: "Basis", value: "As-received or air-dried, stated explicitly" },
      { term: "Shipment", value: "Bulk or containerised in jumbo bags" },
      { term: "Inspection", value: "Third-party at loading, commonly required" },
    ],
    challenges: [
      { title: "Seasonal moisture swing", description: "Open-stored material rises in moisture through the rainy season. We agree tolerance bands and a price mechanism in advance rather than renegotiating mid-schedule." },
      { title: "Foreign matter from handling", description: "Out-of-spec ash results frequently trace to material picked up in storage and transfer, not to production. Yard checks catch it while it is still cheap." },
      { title: "Basis confusion between offers", description: "Quotes on different moisture bases are not comparable. We state the basis on every figure so a like-for-like comparison is possible." },
    ],
    image: null,
    imageAlt: "Biomass fuel stockpile at an industrial handling yard",
    imageCaption: "Biomass fuel handling",
    relatedSolutions: ["sourcing-and-procurement", "quality-and-inspection", "supply-programme-management"],
  },

  {
    slug: "horticulture",
    name: "Horticulture & Growing Media",
    summary:
      "Professional growers, substrate manufacturers and garden distribution buying coir-based growing media against EC, pH and expansion parameters.",
    overview: [
      "Growing media is judged on whether a crop performs in it, which makes electrical conductivity and pH the parameters that decide usability. Raw coir pith carries salts that must be washed out; buffered material has additionally been treated to displace sodium and potassium from the cation exchange sites.",
      "Those are two different products at two different prices, and the distinction is routinely blurred by suppliers. We establish which one a buyer actually needs before quoting, because substituting one for the other produces a crop failure rather than a quality complaint.",
      "Compression format matters commercially as much as the material. Bale and block density determine how much product fits in a container, and loose compression quietly raises landed cost per usable cubic metre.",
    ],
    buyingCriteria: [
      { title: "EC ceiling and washing level", description: "Whether washed material is sufficient or the crop requires buffered product." },
      { title: "pH within the usable band", description: "Measured on a stated extract method so results are comparable between suppliers." },
      { title: "Expansion ratio", description: "Determines usable volume per shipped tonne, and therefore real cost." },
      { title: "Compression and pack format", description: "Sized to the buyer's container plan rather than the supplier's default." },
    ],
    commonProducts: ["cocopeat", "coconut-fiber"],
    typicalRequirements: [
      { term: "Volume", value: "40ft container upward, often on repeat schedule" },
      { term: "Key parameters", value: "EC, pH, expansion ratio, fibre content" },
      { term: "Formats", value: "5 kg blocks, 650 g bricks, grow bags, slabs" },
      { term: "Shipment", value: "Containerised, palletised or floor-loaded" },
      { term: "Documentation", value: "Phytosanitary certificate commonly required" },
    ],
    challenges: [
      { title: "Washed sold as buffered", description: "The difference is invisible on inspection but decisive in use. We require the treatment method in writing and verify by testing where the buyer instructs it." },
      { title: "Washing water quality", description: "Achievable EC depends on the water source at the production site, not only on the process. This is checked during supplier screening." },
      { title: "Container space wasted by loose compression", description: "We agree block dimensions against the buyer's loading plan, which is where most avoidable cost sits in this category." },
    ],
    image: null,
    imageAlt: "Compressed coir growing media blocks stacked for container loading",
    imageCaption: "Growing media preparation",
    relatedSolutions: ["sourcing-and-procurement", "private-label-and-contract-sourcing", "export-management"],
  },

  {
    slug: "manufacturing",
    name: "Manufacturing & Industrial Inputs",
    summary:
      "Production businesses buying raw material to a defined input specification, where an out-of-spec lot stops a line rather than merely disappointing.",
    overview: [
      "For a manufacturer the cost of a bad lot is not the value of the material — it is downtime, rework and a missed delivery downstream. That changes what a sourcing partner is for: the job is preventing the bad lot from shipping, not resolving it afterwards.",
      "Input specifications here are usually narrower than commodity trade norms and are tied to equipment tolerance. We check achievability against the Indonesian supply base before quoting rather than accepting a specification we cannot reliably hit.",
      "Where material feeds an automated process, consistency between lots matters more than the headline figure. Programme management with trend reporting is usually a better fit than repeated spot purchasing.",
    ],
    buyingCriteria: [
      { title: "Input tolerance, not commodity grade", description: "The specification is set by what the equipment accepts, which is often tighter than trade standard." },
      { title: "Lot-to-lot consistency", description: "Variation inside the band still causes process drift on an automated line." },
      { title: "Reliable delivery windows", description: "Late material and off-spec material cost the same thing: downtime." },
      { title: "Traceable records", description: "Evidence attached to each lot for internal quality systems and audits." },
    ],
    commonProducts: ["coconut-fiber", "coconut-shell-charcoal", "agricultural-commodities"],
    typicalRequirements: [
      { term: "Volume", value: "Repeat schedule against annual requirement" },
      { term: "Key parameters", value: "Set by equipment tolerance" },
      { term: "Consistency", value: "Trend reporting across lots" },
      { term: "Shipment", value: "Containerised, scheduled cadence" },
      { term: "Records", value: "Per-lot documentation for internal QA" },
    ],
    challenges: [
      { title: "Specification tighter than the supply base", description: "Where a requirement cannot be reliably met from Indonesian supply, we say so at enquiry rather than quoting and discovering it later." },
      { title: "Spot buying on a production input", description: "Repeat requirements handled as unrelated purchases produce avoidable variation. A managed programme holds the specification steady." },
      { title: "Audit evidence gaps", description: "Manufacturers with quality systems need records, not assurances. Every checkpoint in our process produces one." },
    ],
    image: null,
    imageAlt: "Industrial raw material handling and processing facility",
    imageCaption: "Industrial input handling",
    relatedSolutions: ["supply-programme-management", "quality-and-inspection", "sourcing-and-procurement"],
  },

  {
    slug: "food-and-beverage",
    name: "Food & Beverage",
    summary:
      "Food manufacturers and ingredient buyers sourcing agricultural commodities where documentation, hygiene and traceability requirements are strict.",
    overview: [
      "Food-sector sourcing carries a documentation burden that other categories do not. Phytosanitary requirements, treatment certificates and origin evidence are frequently conditions of import rather than optional extras, and they need instructing early enough to exist by the sailing date.",
      "Specification here often includes parameters that are invisible on inspection — moisture that governs shelf stability, foreign matter limits that reflect a food-safety threshold rather than a commercial preference.",
      "We take these on a mandate basis against a written requirement. Where a specification cannot be met reliably from the Indonesian supply base, that is more useful to know at enquiry stage than after contracting.",
    ],
    buyingCriteria: [
      { title: "Documentation completeness", description: "Conditional certificates identified and instructed against the sailing date, not the loading date." },
      { title: "Moisture and shelf stability", description: "Parameters tied to storage behaviour rather than to appearance at inspection." },
      { title: "Foreign matter thresholds", description: "Set by food-safety limits, verified by sampling rather than declared." },
      { title: "Origin evidence", description: "Where the buyer's own compliance system requires it." },
    ],
    commonProducts: ["agricultural-commodities"],
    typicalRequirements: [
      { term: "Volume", value: "Container-scale, trial before schedule" },
      { term: "Key parameters", value: "Moisture, foreign matter, grade" },
      { term: "Documentation", value: "Phytosanitary and fumigation commonly required" },
      { term: "Packaging", value: "Food-grade liners and marking to requirement" },
      { term: "Inspection", value: "Third-party attendance common on first shipments" },
    ],
    challenges: [
      { title: "Conditional certificates instructed too late", description: "Testing and treatment take time. We build the document timeline backwards from the sailing date so nothing is instructed the day before loading." },
      { title: "Destination rules that change", description: "Import requirements vary by destination and are revised. We confirm the applicable set during qualification rather than assuming last shipment's set still applies." },
      { title: "Condensation damage in transit", description: "Tropical origin to a cooler destination creates container rain. Loading dry, with liners or desiccant where appropriate, prevents most of it." },
    ],
    image: null,
    imageAlt: "Agricultural commodity handling and packing for food-sector export",
    imageCaption: "Agricultural commodity handling",
    relatedSolutions: ["sourcing-and-procurement", "quality-and-inspection", "export-management"],
  },

  {
    slug: "water-filtration",
    name: "Water & Air Filtration",
    summary:
      "Activated carbon producers and filtration manufacturers buying coconut shell charcoal as feedstock against fixed carbon and ash parameters.",
    overview: [
      "Coconut shell charcoal is valued as activated carbon feedstock because of its hard, microporous structure. Fixed carbon sets the yield, and ash sets how much of the product is inert material the buyer pays to ship and then has to handle.",
      "The real sourcing difficulty is consistency. Carbonisation in Indonesia is largely small-producer activity, so a good sample proves very little about the next twenty tonnes. Screening producers on repeatability is the whole job.",
      "Some destinations apply additional controls on charcoal imports. Confirming those with the buyer's broker early avoids a shipment that is compliant at origin and inadmissible on arrival.",
    ],
    buyingCriteria: [
      { title: "Fixed carbon floor", description: "Sets activation yield, and therefore the economics of the whole purchase." },
      { title: "Ash ceiling", description: "Inert content the buyer ships, handles and disposes of." },
      { title: "Lot-to-lot repeatability", description: "The dominant risk in this category, and the focus of supplier screening." },
      { title: "Import admissibility", description: "Destination controls on charcoal confirmed before contracting." },
    ],
    commonProducts: ["coconut-shell-charcoal"],
    typicalRequirements: [
      { term: "Volume", value: "20ft container upward" },
      { term: "Key parameters", value: "Fixed carbon, ash, moisture, volatile matter" },
      { term: "Sizing", value: "Graded lump to buyer requirement" },
      { term: "Packaging", value: "Woven or jumbo bags" },
      { term: "Documentation", value: "Fumigation certificate where required" },
    ],
    challenges: [
      { title: "Sample not representative of supply", description: "We require sampling from the offered lot and screen producers on repeated results, not on a single submission." },
      { title: "Destination import controls", description: "Charcoal attracts additional scrutiny in some markets. This is raised during qualification, before an offer is issued." },
      { title: "Producer aggregation quality", description: "Material aggregated from many small kilns varies. Screening covers how the aggregator manages that, not just the aggregate result." },
    ],
    image: null,
    imageAlt: "Coconut shell charcoal graded and bagged for activated carbon feedstock",
    imageCaption: "Charcoal feedstock grading",
    relatedSolutions: ["quality-and-inspection", "sourcing-and-procurement", "supply-programme-management"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
export const industrySlugs = industries.map((i) => i.slug);
