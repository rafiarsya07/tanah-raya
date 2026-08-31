/**
 * ---------------------------------------------------------------------------
 * MARKET DESK ARTICLES
 * ---------------------------------------------------------------------------
 * Sample editorial content, written to be genuinely useful rather than to pad
 * the site. Replace or extend before launch — see README → "Editing content".
 *
 * Body blocks are a small typed union so articles stay easy to edit without a
 * markdown pipeline or a CMS dependency.
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string };

export interface Article {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  publishedAt: string; // ISO date — PLACEHOLDER dates, update before launch
  readingMinutes: number;
  author: string;
  body: Block[];
}

export const articles: Article[] = [
  {
    slug: "evaluating-indonesian-biomass-suppliers",
    title: "How international buyers evaluate Indonesian biomass suppliers",
    category: "Sourcing",
    excerpt:
      "The checks that separate a supplier who can repeat a lot from one who produced a good sample once.",
    publishedAt: "2026-05-18",
    readingMinutes: 6,
    author: "Tanah Raya Market Desk",
    body: [
      {
        type: "p",
        text: "Most disappointing biomass shipments do not fail because the supplier was dishonest. They fail because the buyer evaluated a sample and the supplier could not repeat it. Sampling tells you what one lot looked like on one day. Repeatability is a property of the operation, and it has to be assessed separately.",
      },
      { type: "h2", text: "Start with the production method, not the sample" },
      {
        type: "p",
        text: "Ask how the material is produced, dried and screened before you ask for a sample. A supplier who sun-dries on open ground will have a moisture profile that swings with the season. A supplier with mechanical drying will not. Neither is disqualifying, but they carry different risk, and the difference should be priced rather than discovered on arrival.",
      },
      { type: "h2", text: "Ask what happens to material that fails" },
      {
        type: "p",
        text: "This question is more revealing than any certificate. A supplier with a real process can describe where off-spec material goes and who decides. A supplier without one will usually answer in generalities, which tells you the specification is aspirational rather than operational.",
      },
      { type: "h2", text: "The practical checklist" },
      {
        type: "list",
        items: [
          "Production method, drying method and screening arrangement",
          "Whether the sample was drawn from the lot being offered or from a separate batch",
          "Storage conditions between production and loading",
          "Who performs pre-shipment checks and what is recorded",
          "References from prior counterparties, ideally in your own market",
          "Whether the supplier has issued the document set your destination requires before",
        ],
      },
      {
        type: "callout",
        text: "A trial container against an approved sample is cheaper than an unusable full shipment. Buyers who insist on one before committing to a schedule generally have fewer disputes.",
      },
      { type: "h2", text: "Seasonality is a specification issue" },
      {
        type: "p",
        text: "In Indonesia the rainy season materially affects the moisture content of open-stored biomass. If a moisture ceiling is agreed in the dry season and the schedule runs into the wet season, either the price or the ceiling needs to move. Agreeing tolerance bands up front avoids a renegotiation at the worst possible moment.",
      },
    ],
  },

  {
    slug: "key-documents-indonesian-commodity-exports",
    title: "Key documents in Indonesian commodity exports",
    category: "Documentation",
    excerpt:
      "What each document in a standard export set actually does, and which ones are conditional on your destination.",
    publishedAt: "2026-04-29",
    readingMinutes: 7,
    author: "Tanah Raya Market Desk",
    body: [
      {
        type: "p",
        text: "An export document set is not paperwork for its own sake. Each document answers a specific question from a specific party — the carrier, the customs authority, the bank or the buyer. Knowing which question each one answers makes it obvious why an incomplete set stops a shipment at the destination.",
      },
      { type: "h2", text: "The core set" },
      {
        type: "list",
        items: [
          "Commercial Invoice — what was sold, at what value, on what terms",
          "Packing List — what is physically in the shipment, by package, weight and mark",
          "Bill of Lading — the contract of carriage and, in negotiable form, the document of title",
          "Certificate of Origin — where the goods originated, which can determine duty treatment",
        ],
      },
      {
        type: "p",
        text: "These four appear on almost every shipment. Discrepancies between them are the most common cause of delay: a weight on the packing list that does not match the bill of lading will be queried, and under a letter of credit it will usually be rejected outright.",
      },
      { type: "h2", text: "The conditional documents" },
      {
        type: "p",
        text: "The remaining documents depend on the commodity and the destination. A phytosanitary certificate applies to goods of plant origin where the importing country's plant-health authority requires it. A fumigation certificate evidences treatment where the destination or the packaging requires it. A certificate of analysis reports tested parameters, and only exists if someone instructed the testing.",
      },
      {
        type: "callout",
        text: "Document availability depends on product type, origin, destination regulation and commercial agreement. Confirm the applicable set during requirement qualification, not after the container is sealed.",
      },
      { type: "h2", text: "Where letters of credit go wrong" },
      {
        type: "p",
        text: "Under a documentary credit, the bank checks documents against the credit terms, not goods against the contract. Small inconsistencies — a description that does not match the credit wording, a date outside the presentation period, a missing endorsement — create discrepancies that delay payment even when the goods are perfect. If you are paying by credit, agree the exact document wording before the credit is issued.",
      },
      { type: "h2", text: "Practical sequencing" },
      {
        type: "p",
        text: "Documents that depend on inspection or testing must be instructed early enough to exist by the time the vessel sails. Testing that takes a week cannot be instructed the day before loading. Building the document timeline backwards from the sailing date is the simplest way to avoid this.",
      },
    ],
  },

  {
    slug: "understanding-moisture-and-ash-specifications",
    title: "Understanding moisture and ash specifications",
    category: "Quality",
    excerpt:
      "Two parameters govern most biomass acceptance decisions. Here is what they mean commercially, not just technically.",
    publishedAt: "2026-04-08",
    readingMinutes: 5,
    author: "Tanah Raya Market Desk",
    body: [
      {
        type: "p",
        text: "For solid biomass fuels, moisture and ash do most of the work in a specification. They are also the two parameters most often quoted without stating the basis, which makes comparison between offers meaningless.",
      },
      { type: "h2", text: "Moisture: you are buying water" },
      {
        type: "p",
        text: "Moisture directly reduces the energy delivered per tonne, because water absorbs heat during combustion instead of releasing it. It also increases freight cost per useful unit of energy — you pay to ship water across an ocean. A three-point difference in moisture is not a technicality; it is a price difference.",
      },
      {
        type: "p",
        text: "Always confirm the basis. As-received, air-dried and dry basis figures are not interchangeable, and an offer quoted on a favourable basis can look better than a genuinely superior one quoted honestly.",
      },
      { type: "h2", text: "Ash: what is left, and what it does" },
      {
        type: "p",
        text: "Ash is the incombustible residue. High ash reduces calorific value and, more importantly, creates operational cost — disposal, more frequent cleaning, and in some cases slagging and fouling on boiler surfaces. Ash content limits are usually set by what the buyer's equipment tolerates rather than by an abstract quality preference.",
      },
      {
        type: "list",
        items: [
          "Moisture — energy delivered per tonne, freight efficiency, storage and mould risk",
          "Ash — residue handling, cleaning frequency, slagging and fouling risk",
          "Foreign matter — often the real cause of an out-of-spec ash result",
          "Calorific value — the outcome the other parameters drive, best confirmed by testing",
        ],
      },
      {
        type: "callout",
        text: "Where a shipment fails on ash, foreign matter picked up during handling and storage is a frequent cause. It is usually cheaper to fix at the yard than to argue about at the destination.",
      },
      { type: "h2", text: "Agree tolerance and consequence together" },
      {
        type: "p",
        text: "A specification without tolerance bands and an agreed consequence is incomplete. Decide in advance what happens if a lot lands slightly outside the range: a price adjustment on a defined scale, or rejection. Agreeing the mechanism in the contract turns a dispute into an arithmetic exercise.",
      },
    ],
  },

  {
    slug: "fob-versus-cfr-for-commodity-buyers",
    title: "FOB versus CFR for commodity buyers",
    category: "Trade terms",
    excerpt:
      "Where risk transfers, who arranges freight, and why the cheaper-looking term is not always cheaper.",
    publishedAt: "2026-03-21",
    readingMinutes: 5,
    author: "Tanah Raya Market Desk",
    body: [
      {
        type: "p",
        text: "FOB and CFR are the two terms most commonly used for containerised and bulk commodity trade out of Indonesia. The distinction matters for cost, for control, and for who is exposed if something goes wrong in transit.",
      },
      { type: "h2", text: "What each term covers" },
      {
        type: "p",
        text: "Under FOB, the seller delivers the goods on board the vessel at the named port of shipment. The buyer arranges and pays for carriage from that point. Under CFR, the seller arranges and pays for carriage to the named destination port — but risk still transfers when the goods are on board at origin.",
      },
      {
        type: "callout",
        text: "The point that surprises buyers most often: under CFR the seller pays the freight, but the risk of loss in transit still sits with the buyer from the moment the goods are loaded at origin. CFR is not CIF, and neither includes insurance cover for the buyer unless it is separately arranged.",
      },
      { type: "h2", text: "When FOB tends to suit the buyer" },
      {
        type: "list",
        items: [
          "You have freight rates through your own forwarder that beat what the seller can obtain",
          "You want direct control over the carrier, the routing and the schedule",
          "You are consolidating shipments from several origins",
          "You want visibility of the actual freight component rather than a bundled figure",
        ],
      },
      { type: "h2", text: "When CFR tends to suit the buyer" },
      {
        type: "list",
        items: [
          "You prefer a single landed figure to the destination port for internal costing",
          "You do not have established freight arrangements at the origin",
          "The volume is too small to obtain competitive rates independently",
          "You want the origin-side coordination handled as one package",
        ],
      },
      { type: "h2", text: "Compare like for like" },
      {
        type: "p",
        text: "An FOB price and a CFR price are not directly comparable. Add your own freight, and any origin charges you would carry under FOB, before deciding which offer is better. A CFR number that looks higher can be the cheaper outcome once your freight is included — and the reverse is equally common.",
      },
    ],
  },

  {
    slug: "preparing-a-professional-rfq",
    title: "Preparing a professional RFQ",
    category: "Buying process",
    excerpt:
      "A well-formed request for quotation gets a firm, comparable offer. A vague one gets a price that will not hold.",
    publishedAt: "2026-02-26",
    readingMinutes: 4,
    author: "Tanah Raya Market Desk",
    body: [
      {
        type: "p",
        text: "The quality of a quotation is largely determined by the quality of the request. A vague enquiry produces an indicative number that changes once real parameters appear, which wastes time for both sides.",
      },
      { type: "h2", text: "What a firm offer needs from you" },
      {
        type: "list",
        items: [
          "Product and grade, with the parameters that govern acceptance",
          "Quantity and unit, and whether this is a trial lot or a repeat schedule",
          "Destination port and country",
          "Preferred Incoterm",
          "Packaging requirement, including any marking or private-label needs",
          "Target shipment window",
          "Any documentation your destination requires",
          "Inspection arrangement — self, seller or third party",
        ],
      },
      {
        type: "p",
        text: "The parameters matter more than the product name. \"Palm kernel shell\" is a category. \"Palm kernel shell, moisture 15% max, ash 5% max, foreign matter 2% max, 25 kg bags\" is a specification someone can price against and be held to.",
      },
      { type: "h2", text: "Say what is flexible" },
      {
        type: "p",
        text: "Marking which parameters are firm and which are negotiable is genuinely useful. If your moisture ceiling is absolute but your shipment window has two weeks of latitude, saying so lets a supplier plan around the season instead of declining the enquiry.",
      },
      {
        type: "callout",
        text: "Requesting the tolerance band and the consequence of a deviation in your original enquiry, rather than at contract stage, removes the single most common source of dispute.",
      },
    ],
  },

  {
    slug: "quality-checks-before-container-loading",
    title: "Quality checks before container loading",
    category: "Quality",
    excerpt:
      "The last practical moment to catch a problem is at the yard. Here is what a useful pre-loading routine covers.",
    publishedAt: "2026-01-30",
    readingMinutes: 5,
    author: "Tanah Raya Market Desk",
    body: [
      {
        type: "p",
        text: "Once a container is sealed, options narrow sharply and get expensive. The pre-loading window is the last point at which a problem costs a delay rather than a shipment.",
      },
      { type: "h2", text: "What to check" },
      {
        type: "list",
        items: [
          "Material identity — that the lot presented is the lot that was sampled and approved",
          "Moisture, checked at the yard rather than relied on from an earlier reading",
          "Foreign matter, which frequently enters during handling and storage rather than production",
          "Package weight, count and condition against the packing list",
          "Marking and labelling against the buyer's requirement",
          "Container condition — dry, clean, structurally sound, no odour",
          "Dunnage, lining and desiccant where the commodity and route require them",
        ],
      },
      { type: "h2", text: "Record it as it happens" },
      {
        type: "p",
        text: "Photographs taken during loading, with the container number and seal number visible, are worth more than a report written afterwards. If a claim arises later, contemporaneous records are the difference between a resolvable discussion and an unprovable assertion.",
      },
      {
        type: "callout",
        text: "Where the buyer requires independent verification, third-party inspection at loading can be coordinated. It is most worthwhile on first shipments from a new supplier and on high-value lots.",
      },
      { type: "h2", text: "Condensation and transit damage" },
      {
        type: "p",
        text: "Material shipped from a tropical origin to a cooler destination can suffer container rain — moisture evaporating from the cargo and condensing on the container roof, then dripping back. Loading dry material, using liners or desiccant where appropriate, and avoiding wet dunnage prevent most of it. This is a loading-day decision, not a destination-day one.",
      },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export const articleSlugs = articles.map((a) => a.slug);

/** Articles sorted newest first. */
export const sortedArticles = [...articles].sort(
  (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
);
