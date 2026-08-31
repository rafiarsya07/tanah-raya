/**
 * ---------------------------------------------------------------------------
 * PRODUCT CATALOGUE
 * ---------------------------------------------------------------------------
 * IMPORTANT — read before publishing.
 *
 * Every value in `specs` below is a TYPICAL or TARGET range for the commodity
 * class, not a guaranteed contractual figure. They are here so the site looks
 * complete and so buyers understand what parameters matter. Confirm each range
 * against your own supplier data before going live, and keep the disclaimer
 * that ships with every specification table.
 *
 * Nothing here claims owned production capacity, held stock, or certification.
 */

export interface SpecRow {
  parameter: string;
  typical: string;
  method?: string;
}

export interface Product {
  slug: string;
  name: string;
  category: string;
  /** One line used on cards and in meta descriptions. */
  summary: string;
  /** Two or three paragraphs for the detail page overview. */
  overview: string[];
  origin: string;
  keySpec: { label: string; value: string };
  shipmentFormat: string;
  image: string | null;
  imageAlt: string;
  /** Short caption shown on the designed placeholder when image is null. */
  placeholderCaption: string;
  applications: string[];
  grades: { name: string; note: string }[];
  specs: SpecRow[];
  packaging: string[];
  loading: string[];
  sourcingNotes: string[];
  qualityControl: string[];
  documentation: string[];
  /** HS code guidance — indicative only, classification is the importer's call. */
  hsCodeNote: string;
}

export const products: Product[] = [
  {
    slug: "edible-oils",
    name: "Edible Oils",
    category: "Bulk food commodities",
    summary:
      "Palm, sunflower, soybean and related edible oils sourced against an exact grade, origin, delivery programme and documented commercial basis.",
    overview: [
      "Edible oil is handled as a specification-led sourcing mandate rather than as stock held by Tanah Raya. The requirement begins with product and grade, origin preference, monthly quantity, contract duration, destination and delivery mode.",
      "Supplier indications are labelled as indicative until authority, allocation, product documents and commercial terms have been reviewed. Time-sensitive prices are never presented as permanently available.",
      "Packaging and shipment route are part of the product: bulk vessel, flexitank, drum, jerrycan and retail-ready formats each create different economics and acceptance checks.",
    ],
    origin: "Indonesia and qualified international supply partners, subject to mandate",
    keySpec: { label: "Commercial basis", value: "Grade, origin and programme specific" },
    shipmentFormat: "Bulk vessel, flexitank, drums, jerrycans or retail pack",
    image: "/images/edible-oil-terminal.webp",
    imageAlt: "Food commodity programme prepared for international shipment",
    placeholderCaption: "Edible oil sourcing programme",
    applications: ["Food manufacturing", "Wholesale distribution", "Hospitality supply", "Private-label packing", "Government or institutional procurement"],
    grades: [
      { name: "Refined palm oil products", note: "Exact product designation and origin confirmed per mandate." },
      { name: "Sunflower and soybean oils", note: "Refined or crude basis, subject to supplier and allocation confirmation." },
      { name: "Buyer-specified programme", note: "Grade, pack, marking, monthly lift and contract duration defined by the buyer." },
    ],
    specs: [
      { parameter: "Product / grade", typical: "Per buyer requirement", method: "Supplier specification and agreed contract" },
      { parameter: "Origin", typical: "Declared per firm offer", method: "Origin documentation where applicable" },
      { parameter: "Quantity", typical: "Programme-specific", method: "Supplier capacity confirmation" },
      { parameter: "Packaging", typical: "Bulk to retail-ready", method: "Approved pack and loading plan" },
      { parameter: "Inspection", typical: "As instructed", method: "Independent quantity / quality provider" },
      { parameter: "Price validity", typical: "Stated on each offer", method: "Written commercial offer" },
    ],
    packaging: ["Bulk vessel", "Flexitank", "Drums or jerrycans", "Buyer-branded retail packaging where available"],
    loading: ["Loading point confirmed in firm offer", "Container or bulk programme scheduled against allocation", "Independent loading checks coordinated where instructed"],
    sourcingNotes: [
      "Tanah Raya acts as sourcing and coordination partner, not as the refinery or stock owner unless expressly documented.",
      "Prices and allocations remain indicative until confirmed in a valid written offer.",
      "Counterparty authority and document status are reviewed before sensitive buyer documents are requested.",
    ],
    qualityControl: ["Product and grade fixed in writing", "Supplier and document screening", "COA review where available", "Independent inspection coordinated where instructed", "Seal and loading records for containerised cargo"],
    documentation: ["Commercial Invoice", "Packing List", "Bill of Lading", "Certificate of Origin where applicable", "Certificate of Analysis where instructed", "Inspection certificate where instructed"],
    hsCodeNote:
      "Classification depends on the specific oil, grade and presentation. Final classification rests with the importer and their customs broker.",
  },
  {
    slug: "silica-sand-and-quartz",
    name: "Silica Sand & Quartz",
    category: "Industrial minerals",
    summary:
      "Silica and quartz requirements coordinated against chemistry, particle size, processing route, documentary status and logistics feasibility.",
    overview: [
      "Industrial mineral buyers need the offered material, laboratory result, source documents and shipment plan to describe one consistent supply route. A high headline purity is not enough.",
      "We capture the required chemistry and size distribution, coordinate representative sampling and document review, and test proposed volume against processing and port constraints.",
      "Licences, approvals, allocations and laboratory reports belong to their issuers and holders. They are submitted for relevant professional or authority review and are not presented as Tanah Raya assets.",
    ],
    origin: "Indonesian sources, subject to source and documentary confirmation",
    keySpec: { label: "Primary parameter", value: "SiO₂ and Fe₂O₃ to buyer specification" },
    shipmentFormat: "Bulk, jumbo bag or containerised",
    image: "/images/silica-processing.webp",
    imageAlt: "Industrial mineral sourcing region in Indonesia",
    placeholderCaption: "Silica and quartz sourcing",
    applications: ["Glass and foundry inputs", "Construction materials", "Ceramics", "Water treatment media", "Other specification-led industrial uses"],
    grades: [
      { name: "Washed and screened", note: "Particle-size distribution set for the intended process." },
      { name: "Low-iron requirement", note: "Subject to representative chemistry and source confirmation." },
      { name: "Buyer-specified material", note: "Chemistry, moisture, size and presentation defined by the buyer." },
    ],
    specs: [
      { parameter: "SiO₂", typical: "Per buyer requirement", method: "Accredited laboratory method as agreed" },
      { parameter: "Fe₂O₃", typical: "Per buyer requirement", method: "Accredited laboratory method as agreed" },
      { parameter: "Moisture", typical: "Per shipment specification", method: "Agreed test method" },
      { parameter: "Particle size", typical: "Per process requirement", method: "Sieve analysis" },
      { parameter: "Sampling basis", typical: "Representative offered lot", method: "Agreed sampling plan" },
      { parameter: "Source status", typical: "Subject to due diligence", method: "Document register and verification" },
    ],
    packaging: ["Bulk vessel", "Jumbo bags", "Containerised loose or bagged where appropriate"],
    loading: ["Mine or processing point to loading route reviewed", "Port and shipment size assessed before firm offer", "Loading supervision and sampling coordinated where instructed"],
    sourcingNotes: ["No reserve, licence, capacity or export approval is claimed by Tanah Raya.", "Published parameters are requirement categories, not guaranteed values.", "Firm availability depends on source, allocation, documents and logistics confirmation."],
    qualityControl: ["Sampling provenance review", "Laboratory report review", "Size and moisture checks", "Quantity and loading supervision where instructed", "Document consistency check before shipment"],
    documentation: ["Commercial Invoice", "Packing List", "Bill of Lading", "Certificate of Origin where applicable", "Certificate of Analysis", "Source or regulatory documents supplied by their lawful holder"],
    hsCodeNote:
      "Classification depends on mineral form, processing and destination interpretation. Final classification rests with the importer and their customs broker.",
  },
  {
    slug: "medical-equipment",
    name: "Medical Equipment Packages",
    category: "Project procurement",
    summary:
      "Project-based equipment sourcing coordinated from an approved equipment list, room schedule or RAB through comparison, delivery and handover.",
    overview: [
      "Medical-equipment procurement is managed as a project package, not a generic product catalogue. The starting point is an approved list with clinical purpose, technical minimums, quantity, accessories, installation scope and delivery sequence.",
      "Offers are compared on a common basis including model, origin, compliance documents, lead time, consumables, training, warranty and service assumptions.",
      "Product registration, clinical suitability, installation and acceptance remain responsibilities of qualified manufacturers, distributors, consultants and project authorities.",
    ],
    origin: "Qualified manufacturers and authorised distribution partners, subject to project review",
    keySpec: { label: "Procurement basis", value: "Approved equipment list or RAB" },
    shipmentFormat: "Phased project delivery by package or room",
    image: "/images/healthcare-project.webp",
    imageAlt: "Medical equipment procurement packages for a hospital project",
    placeholderCaption: "Hospital equipment package",
    applications: ["New hospital development", "Hospital expansion", "Department fit-out", "Diagnostic and treatment packages", "Institutional medical procurement"],
    grades: [
      { name: "Room package", note: "Equipment grouped by clinical room or department." },
      { name: "System package", note: "Equipment, accessories, installation and training grouped by system." },
      { name: "Approved equivalent review", note: "Alternates compared against documented minimum requirements." },
    ],
    specs: [
      { parameter: "Clinical purpose", typical: "Per approved project brief", method: "Consultant / operator approval" },
      { parameter: "Technical minimum", typical: "Per equipment schedule", method: "Compliance matrix" },
      { parameter: "Accessories", typical: "Included / excluded explicitly", method: "Bid comparison" },
      { parameter: "Installation", typical: "Responsibility assigned per package", method: "Scope matrix" },
      { parameter: "Warranty / service", typical: "Stated per offer", method: "Manufacturer or distributor terms" },
      { parameter: "Regulatory status", typical: "Verified for destination", method: "Relevant authority / professional review" },
    ],
    packaging: ["Manufacturer export packaging", "Room- or phase-coded delivery", "Special handling where required by the manufacturer"],
    loading: ["Delivery programme aligned to site readiness", "Serial and package records captured at handover", "Installation and commissioning scheduled with qualified parties"],
    sourcingNotes: ["Tanah Raya coordinates procurement and does not claim clinical or regulatory authority.", "No model is presented as approved until the project decision-maker confirms it.", "Prices depend on final scope, accessories, installation, warranty and delivery terms."],
    qualityControl: ["Compliance matrix review", "Manufacturer / distributor document review", "Pre-dispatch inspection where instructed", "Serial and quantity records", "Handover and outstanding-items register"],
    documentation: ["Commercial Invoice", "Packing List", "Product documentation from manufacturer", "Warranty documents", "Installation / commissioning records where applicable", "Regulatory documents from relevant holder"],
    hsCodeNote:
      "Classification varies by equipment type and destination. Final classification and import admissibility rest with the importer and their appointed professionals.",
  },
  {
    slug: "palm-kernel-shell",
    name: "Palm Kernel Shell",
    category: "Solid biomass fuel",
    summary:
      "Screened palm kernel shell for industrial boilers and co-firing, sourced from mills across Sumatra and Kalimantan.",
    overview: [
      "Palm kernel shell (PKS) is the hard endocarp left after the kernel is removed during palm oil milling. It is a dense, free-flowing solid fuel with a high calorific value relative to most agricultural residues, which is why it is widely used for industrial steam raising and power-station co-firing.",
      "Buyer requirements for PKS turn almost entirely on three parameters: moisture, ash and foreign matter. We qualify each enquiry against those parameters first, then map the request to mills and collectors able to meet it consistently rather than on a single lot.",
      "Material is screened and, where the buyer's specification requires it, sun-dried or mechanically dried before loading. Achievable ranges depend on the source region, the season and the agreed price level — we set expectations on this before quoting.",
    ],
    origin: "Sumatra and Kalimantan, Indonesia",
    keySpec: { label: "Calorific value", value: "3,800 – 4,300 kcal/kg (GAR)" },
    shipmentFormat: "Bulk vessel or containerised in jumbo bags",
    image: null,
    imageAlt: "Screened palm kernel shell stockpile prepared for loading",
    placeholderCaption: "Palm kernel shell stockpile",
    applications: [
      "Industrial boiler fuel for steam generation",
      "Biomass power-plant co-firing",
      "Cement and lime kiln alternative fuel",
      "Feedstock for activated carbon production",
      "Fuel for drying and processing operations",
    ],
    grades: [
      { name: "Standard grade", note: "Screened, general industrial boiler use where moisture tolerance is wider." },
      { name: "Low-moisture grade", note: "Additional drying and screening for buyers with tighter moisture and ash limits. Availability is seasonal." },
      { name: "Buyer-specified grade", note: "Sourced against a written specification supplied by the buyer, subject to supplier confirmation." },
    ],
    specs: [
      { parameter: "Moisture (as received)", typical: "10 – 18%", method: "ASTM D3173 / ISO 18134" },
      { parameter: "Ash content", typical: "2 – 6%", method: "ASTM D3174 / ISO 18122" },
      { parameter: "Calorific value (GAR)", typical: "3,800 – 4,300 kcal/kg", method: "ASTM D5865 / ISO 18125" },
      { parameter: "Foreign matter", typical: "≤ 2%", method: "Visual and manual separation" },
      { parameter: "Size distribution", typical: "5 – 25 mm, screened", method: "Sieve analysis" },
      { parameter: "Sulphur", typical: "≤ 0.1%", method: "ASTM D4239" },
      { parameter: "Origin", typical: "Sumatra / Kalimantan", method: "Declared at sourcing" },
      { parameter: "Loading method", typical: "Bulk or jumbo bag", method: "Per agreed shipment plan" },
    ],
    packaging: [
      "Bulk, loose loaded",
      "Jumbo bags of 800 – 1,000 kg with lifting loops",
      "Buyer-specified bagging and marking on request",
    ],
    loading: [
      "Bulk vessel loading at nominated port",
      "20ft or 40ft container loading, bagged or loose",
      "Inland transport from mill or collection yard to port arranged as part of the shipment plan",
    ],
    sourcingNotes: [
      "Available through a verified supplier network rather than from owned stock.",
      "Volumes and delivery windows are confirmed per shipment against current mill output.",
      "Moisture ranges vary with the rainy season; achievable specification is confirmed before a firm offer is issued.",
    ],
    qualityControl: [
      "Specification agreed in writing before sourcing begins",
      "Supplier screening and reference checks",
      "Pre-shipment sampling from the prepared lot",
      "Moisture and foreign-matter checks prior to loading",
      "Loading supervision with photographic records",
      "Third-party inspection and laboratory testing can be coordinated where required",
    ],
    documentation: [
      "Commercial Invoice",
      "Packing List",
      "Bill of Lading",
      "Certificate of Origin",
      "Certificate of Analysis (where testing is instructed)",
      "Inspection Report (where inspection is instructed)",
    ],
    hsCodeNote:
      "Commonly classified under HS 1404.90 or 4401.31 depending on presentation and destination interpretation. Final classification rests with the importer and their customs broker.",
  },

  {
    slug: "coconut-shell-charcoal",
    name: "Coconut Shell Charcoal",
    category: "Carbonised coconut derivative",
    summary:
      "Carbonised coconut shell in lump form, sourced for activated carbon feedstock and industrial fuel applications.",
    overview: [
      "Coconut shell charcoal is produced by carbonising mature coconut shell in kilns or pits. It is valued chiefly as feedstock for activated carbon because of its hard, microporous structure, and secondarily as a clean-burning industrial and consumer fuel.",
      "Fixed carbon and ash are the two parameters that determine commercial grade. Buyers producing activated carbon typically work to a fixed-carbon floor and an ash ceiling; buyers in fuel applications are usually more concerned with moisture, volatile matter and lump size.",
      "Because carbonisation is largely a small-producer activity in Indonesia, consistency across lots is the real sourcing challenge. We address that by screening producers on repeatability, not just on a single sample.",
    ],
    origin: "Sulawesi, Sumatra and Java, Indonesia",
    keySpec: { label: "Fixed carbon", value: "70 – 80%" },
    shipmentFormat: "Containerised in woven bags or jumbo bags",
    image: null,
    imageAlt: "Carbonised coconut shell charcoal lumps prepared for grading",
    placeholderCaption: "Coconut shell charcoal, lump grade",
    applications: [
      "Activated carbon feedstock",
      "Industrial and metallurgical fuel",
      "Briquette manufacturing input",
      "Water and air filtration media production",
      "Consumer charcoal manufacturing",
    ],
    grades: [
      { name: "Activated-carbon feedstock grade", note: "Higher fixed carbon and controlled ash, graded lump size." },
      { name: "Industrial fuel grade", note: "Wider tolerance on ash and volatile matter, priced accordingly." },
      { name: "Buyer-specified grade", note: "Sourced against the buyer's written parameters, subject to producer confirmation." },
    ],
    specs: [
      { parameter: "Fixed carbon", typical: "70 – 80%", method: "ASTM D3172 (by difference)" },
      { parameter: "Moisture", typical: "5 – 10%", method: "ASTM D3173" },
      { parameter: "Ash content", typical: "2 – 5%", method: "ASTM D3174" },
      { parameter: "Volatile matter", typical: "12 – 20%", method: "ASTM D3175" },
      { parameter: "Calorific value", typical: "6,500 – 7,200 kcal/kg", method: "ASTM D5865" },
      { parameter: "Size", typical: "30 – 150 mm lump, gradeable", method: "Manual grading" },
      { parameter: "Foreign matter", typical: "≤ 1%", method: "Visual inspection" },
      { parameter: "Packaging", typical: "Woven or jumbo bags", method: "Per agreed shipment plan" },
    ],
    packaging: [
      "Woven polypropylene bags of 20 – 50 kg",
      "Jumbo bags of 500 – 1,000 kg",
      "Buyer-branded or private-label bagging on request",
    ],
    loading: [
      "20ft container loading, palletised or floor-loaded",
      "40ft high-cube where volumetric weight allows",
      "Container stuffing supervised and photographed",
    ],
    sourcingNotes: [
      "Sourced through verified producer groups; consistency between lots is confirmed by sampling before shipment.",
      "Subject to specification and volume confirmation at the time of enquiry.",
      "Some destinations apply additional controls on charcoal imports — confirm requirements with your broker early.",
    ],
    qualityControl: [
      "Producer screening on lot-to-lot consistency",
      "Pre-shipment sampling and proximate analysis where instructed",
      "Moisture verification prior to bagging",
      "Bag weight and count verification",
      "Container loading supervision with photographic records",
      "Third-party inspection and laboratory testing can be coordinated where required",
    ],
    documentation: [
      "Commercial Invoice",
      "Packing List",
      "Bill of Lading",
      "Certificate of Origin",
      "Certificate of Analysis (where testing is instructed)",
      "Fumigation Certificate (where the destination requires it)",
    ],
    hsCodeNote:
      "Commonly classified under HS 4402.90. Final classification rests with the importer and their customs broker.",
  },

  {
    slug: "coconut-fiber",
    name: "Coconut Fiber",
    category: "Coconut derivative — coir",
    summary:
      "Baled coir fibre from coconut husk, supplied for mattress, erosion-control, automotive and horticultural manufacturing.",
    overview: [
      "Coconut fibre, or coir, is extracted from the husk surrounding the coconut shell. Indonesian coir is generally supplied as bristle or mattress fibre, compressed into bales for economic shipping.",
      "Buyers evaluate coir on fibre length, moisture, impurity content and bale density. Bale density matters commercially as much as the fibre itself, because loose baling wastes container space and raises landed cost per tonne.",
      "We size the bale format to the buyer's container plan rather than to whatever the supplier baled last, which is where most avoidable cost sits in this product.",
    ],
    origin: "Sumatra, Java and Sulawesi, Indonesia",
    keySpec: { label: "Bale density", value: "180 – 300 kg/m³" },
    shipmentFormat: "Compressed bales, containerised",
    image: null,
    imageAlt: "Compressed coconut coir fibre bales stacked in a warehouse",
    placeholderCaption: "Compressed coir fibre bales",
    applications: [
      "Mattress and upholstery filling",
      "Erosion-control blankets and geotextiles",
      "Automotive interior padding",
      "Horticultural growing media and liners",
      "Rope, brush and matting manufacture",
    ],
    grades: [
      { name: "Mattress fibre", note: "Shorter, curled fibre for filling and padding applications." },
      { name: "Bristle fibre", note: "Longer, straighter fibre for brush, rope and matting manufacture." },
      { name: "Buyer-specified grade", note: "Fibre length, cleaning level and bale format set by the buyer." },
    ],
    specs: [
      { parameter: "Moisture", typical: "12 – 18%", method: "Oven-dry method" },
      { parameter: "Impurity / dust content", typical: "≤ 5%", method: "Sieve and manual separation" },
      { parameter: "Fibre length", typical: "50 – 250 mm by grade", method: "Manual measurement" },
      { parameter: "Bale density", typical: "180 – 300 kg/m³", method: "Weight over measured volume" },
      { parameter: "Bale weight", typical: "100 – 120 kg", method: "Calibrated scale" },
      { parameter: "Colour", typical: "Natural brown to golden brown", method: "Visual reference" },
      { parameter: "Packaging", typical: "Wire- or strap-bound bales", method: "Per agreed shipment plan" },
    ],
    packaging: [
      "Compressed bales bound with wire or PP strapping",
      "Wrapped bales where the destination requires moisture protection",
      "Bale dimensions adjusted to the buyer's container loading plan",
    ],
    loading: [
      "40ft high-cube container loading for volumetric efficiency",
      "20ft container where weight rather than volume is the constraint",
      "Loading plan agreed in advance to maximise bales per container",
    ],
    sourcingNotes: [
      "Available through a verified supplier network; bale format is confirmed per order.",
      "Moisture rises during the rainy season and affects both weight and mould risk in transit.",
      "Subject to specification and volume confirmation.",
    ],
    qualityControl: [
      "Fibre grade and length confirmed against the agreed specification",
      "Moisture testing before baling",
      "Impurity and dust content check",
      "Bale weight and density verification",
      "Container loading supervision with photographic records",
      "Third-party inspection can be coordinated where required",
    ],
    documentation: [
      "Commercial Invoice",
      "Packing List",
      "Bill of Lading",
      "Certificate of Origin",
      "Phytosanitary Certificate (where the destination requires it)",
      "Fumigation Certificate (where the destination requires it)",
    ],
    hsCodeNote:
      "Commonly classified under HS 5305.00. Final classification rests with the importer and their customs broker.",
  },

  {
    slug: "cocopeat",
    name: "Cocopeat",
    category: "Coconut derivative — growing medium",
    summary:
      "Washed and compressed coconut pith for horticultural growing media, supplied in blocks, bricks and grow bags.",
    overview: [
      "Cocopeat, also called coir pith or coco coir, is the fine spongy material separated from coconut husk during fibre extraction. It is used as a peat substitute in professional horticulture because of its water-holding capacity and air-filled porosity.",
      "The parameters that decide whether a lot is usable are electrical conductivity and pH. Raw coir pith carries salts that must be washed out; buffered material has additionally been treated with calcium nitrate to displace sodium and potassium from the cation exchange sites.",
      "We ask every horticultural buyer for their EC ceiling and whether they need washed or buffered material before quoting, because the two are different products at different prices and the distinction is frequently blurred by suppliers.",
    ],
    origin: "Sumatra, Java and Sulawesi, Indonesia",
    keySpec: { label: "Electrical conductivity", value: "< 0.5 mS/cm (washed)" },
    shipmentFormat: "Compressed blocks or bricks, containerised",
    image: null,
    imageAlt: "Compressed cocopeat blocks stacked for container loading",
    placeholderCaption: "Compressed cocopeat blocks",
    applications: [
      "Professional horticultural growing media",
      "Hydroponic substrate",
      "Seed-raising and propagation mixes",
      "Soil conditioning and amendment",
      "Retail garden-centre packaging",
    ],
    grades: [
      { name: "Washed", note: "Rinsed to reduce salt content. Suitable where the buyer manages nutrient balance themselves." },
      { name: "Buffered", note: "Treated with calcium nitrate to displace sodium and potassium. Specified by most professional growers." },
      { name: "Low-EC premium", note: "Extended washing to a tighter EC ceiling. Confirm achievable range before contracting." },
    ],
    specs: [
      { parameter: "Electrical conductivity (EC)", typical: "< 0.5 mS/cm washed; < 1.0 mS/cm standard", method: "1:1.5 water extract" },
      { parameter: "pH", typical: "5.5 – 6.8", method: "1:1.5 water extract" },
      { parameter: "Moisture", typical: "15 – 20%", method: "Oven-dry method" },
      { parameter: "Expansion ratio", typical: "1 : 6 to 1 : 8 by volume", method: "Controlled hydration test" },
      { parameter: "Compression format", typical: "5 kg block / 650 g brick / grow bag", method: "Per agreed format" },
      { parameter: "Fibre content", typical: "10 – 20% by volume", method: "Sieve analysis" },
      { parameter: "Sodium", typical: "Reduced by washing; buffered on request", method: "Laboratory analysis" },
      { parameter: "Packaging", typical: "Shrink-wrapped, palletised", method: "Per agreed shipment plan" },
    ],
    packaging: [
      "5 kg compressed blocks, shrink-wrapped",
      "650 g bricks in cartons for retail distribution",
      "Grow bags and slabs to the buyer's dimensions",
      "Palletised loading on request",
    ],
    loading: [
      "40ft high-cube container loading, palletised or floor-loaded",
      "20ft container for smaller trial volumes",
      "Loading plan agreed in advance to maximise blocks per container",
    ],
    sourcingNotes: [
      "Available through a verified supplier network; washing and buffering levels confirmed per order.",
      "Achievable EC depends on the washing process and water source at the production site.",
      "Subject to specification and volume confirmation.",
    ],
    qualityControl: [
      "EC and pH testing on the prepared lot",
      "Expansion ratio verification",
      "Moisture check before compression",
      "Block weight and dimension verification",
      "Container loading supervision with photographic records",
      "Third-party laboratory testing can be coordinated where required",
    ],
    documentation: [
      "Commercial Invoice",
      "Packing List",
      "Bill of Lading",
      "Certificate of Origin",
      "Certificate of Analysis (where testing is instructed)",
      "Phytosanitary Certificate (where the destination requires it)",
    ],
    hsCodeNote:
      "Commonly classified under HS 5305.00. Final classification rests with the importer and their customs broker.",
  },

  {
    slug: "wood-pellets",
    name: "Wood Pellets",
    category: "Densified biomass fuel",
    summary:
      "Densified wood pellets sourced against buyer specification for industrial heat and power applications.",
    overview: [
      "Wood pellets are produced by drying, grinding and densifying wood residue into a uniform cylindrical fuel. The uniformity is the point: consistent size and moisture allow automated feed systems and predictable combustion behaviour.",
      "Industrial buyers typically work to a recognised standard framework covering diameter, length, moisture, ash, durability and fines. Durability and fines matter operationally, because pellets that break down in transit foul handling equipment on arrival.",
      "Feedstock traceability is increasingly part of the specification rather than an afterthought. Where a buyer requires documented feedstock origin, we establish whether the supplier can evidence it before quoting rather than after.",
    ],
    origin: "Indonesia — production site confirmed per order",
    keySpec: { label: "Calorific value", value: "4,000 – 4,600 kcal/kg" },
    shipmentFormat: "Bulk, jumbo bags or containerised",
    image: null,
    imageAlt: "Densified wood pellets prepared for bulk handling",
    placeholderCaption: "Densified wood pellets",
    applications: [
      "Industrial boiler fuel",
      "Biomass power generation and co-firing",
      "District and commercial heating",
      "Drying and process-heat applications",
    ],
    grades: [
      { name: "Industrial grade", note: "For power and large boiler applications where ash tolerance is wider." },
      { name: "Premium grade", note: "Tighter ash, fines and durability parameters. Confirm availability before contracting." },
      { name: "Buyer-specified grade", note: "Sourced against the buyer's written standard, subject to producer confirmation." },
    ],
    specs: [
      { parameter: "Diameter", typical: "6 mm or 8 mm", method: "Calliper measurement" },
      { parameter: "Length", typical: "10 – 40 mm", method: "Manual measurement" },
      { parameter: "Moisture", typical: "≤ 10%", method: "ISO 18134" },
      { parameter: "Ash content", typical: "≤ 3% (industrial grade)", method: "ISO 18122" },
      { parameter: "Calorific value", typical: "4,000 – 4,600 kcal/kg", method: "ISO 18125" },
      { parameter: "Mechanical durability", typical: "≥ 97%", method: "ISO 17831-1" },
      { parameter: "Fines (< 3.15 mm)", typical: "≤ 1%", method: "ISO 18846" },
      { parameter: "Bulk density", typical: "600 – 700 kg/m³", method: "ISO 17828" },
    ],
    packaging: [
      "Bulk, loose loaded",
      "Jumbo bags of 800 – 1,200 kg",
      "15 kg retail bags, palletised and shrink-wrapped",
    ],
    loading: [
      "Bulk vessel loading at nominated port",
      "Containerised in jumbo bags",
      "Palletised container loading for bagged product",
    ],
    sourcingNotes: [
      "Sourced through verified production sites rather than from owned capacity.",
      "Availability against a specific standard is confirmed before a firm offer is issued.",
      "Feedstock documentation requirements should be raised at enquiry stage, not after contracting.",
    ],
    qualityControl: [
      "Specification and applicable standard agreed in writing before sourcing",
      "Production-site screening and reference checks",
      "Pre-shipment sampling for moisture, ash, durability and fines",
      "Bag weight and count verification",
      "Loading supervision with photographic records",
      "Third-party inspection and laboratory testing can be coordinated where required",
    ],
    documentation: [
      "Commercial Invoice",
      "Packing List",
      "Bill of Lading",
      "Certificate of Origin",
      "Certificate of Analysis (where testing is instructed)",
      "Inspection Report (where inspection is instructed)",
    ],
    hsCodeNote:
      "Commonly classified under HS 4401.31. Final classification rests with the importer and their customs broker.",
  },

  {
    slug: "agricultural-commodities",
    name: "Agricultural Commodities",
    category: "Sourced to buyer requirement",
    summary:
      "Indonesian agricultural commodities sourced, inspected and shipped against a written buyer specification.",
    overview: [
      "Beyond the biomass and coconut lines we run as standing categories, we take sourcing mandates for Indonesian agricultural commodities where the buyer can define a clear specification and a realistic volume.",
      "This is a procurement service rather than a catalogue. We do not hold stock, and we do not present a commodity as available until we have identified suppliers who can meet the stated parameters at the stated volume.",
      "If the specification cannot be met reliably from the Indonesian supply base, we say so at the enquiry stage. That is more useful to a buyer than a quotation that unravels at inspection.",
    ],
    origin: "Sourced across Indonesia by commodity",
    keySpec: { label: "Basis", value: "Buyer-specified requirement" },
    shipmentFormat: "Confirmed per commodity and destination",
    image: null,
    imageAlt: "Agricultural commodity handling and preparation for export",
    placeholderCaption: "Agricultural commodity sourcing",
    applications: [
      "Food and beverage manufacturing inputs",
      "Ingredient and additive supply",
      "Industrial processing feedstock",
      "Distribution and re-sale",
    ],
    grades: [
      { name: "Buyer-specified", note: "Grade defined entirely by the buyer's written specification." },
      { name: "Standard export grade", note: "Where a recognised local export grade exists for the commodity." },
    ],
    specs: [
      { parameter: "Commodity", typical: "Defined at enquiry", method: "Buyer specification" },
      { parameter: "Grade", typical: "Defined at enquiry", method: "Buyer specification" },
      { parameter: "Moisture", typical: "Commodity-dependent", method: "Agreed test method" },
      { parameter: "Foreign matter", typical: "Commodity-dependent", method: "Agreed test method" },
      { parameter: "Packaging", typical: "Agreed per order", method: "Per shipment plan" },
      { parameter: "Volume", typical: "Subject to supplier confirmation", method: "Confirmed before offer" },
    ],
    packaging: [
      "Woven or laminated bags to the agreed weight",
      "Jumbo bags where the commodity allows",
      "Buyer-specified packaging and marking",
    ],
    loading: [
      "Containerised loading, palletised or floor-loaded",
      "Bulk loading where volume and commodity permit",
      "Loading plan agreed per shipment",
    ],
    sourcingNotes: [
      "Sourced on a mandate basis against a written requirement — this is not held inventory.",
      "Availability, seasonality and achievable specification are confirmed before any offer is issued.",
      "Some commodities carry export licensing or quota requirements that affect lead time.",
    ],
    qualityControl: [
      "Written specification agreed before sourcing begins",
      "Supplier screening and reference checks",
      "Sampling and specification approval before contracting",
      "Pre-shipment inspection against the agreed parameters",
      "Weight and packaging verification",
      "Third-party inspection and laboratory testing can be coordinated where required",
    ],
    documentation: [
      "Commercial Invoice",
      "Packing List",
      "Bill of Lading",
      "Certificate of Origin",
      "Phytosanitary Certificate (where the destination requires it)",
      "Fumigation Certificate (where the destination requires it)",
      "Certificate of Analysis (where testing is instructed)",
    ],
    hsCodeNote:
      "Classification depends on the specific commodity. Final classification rests with the importer and their customs broker.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const productSlugs = products.map((p) => p.slug);

/** Standard disclaimer shown beneath every specification table. */
export const specDisclaimer =
  "Values shown are typical or target ranges for this commodity class, provided for guidance only. They are not a guaranteed specification. Final parameters depend on supplier confirmation, lot availability and the terms of the commercial agreement between the parties.";
