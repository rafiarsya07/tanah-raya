export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  href: string;
  /** Columns inside the desktop mega panel. */
  columns?: { heading: string; links: NavLink[] }[];
  /** Promoted item shown at the side of the panel. */
  feature?: { eyebrow: string; title: string; body: string; href: string };
}

export const primaryNav: NavGroup[] = [
  {
    label: "Solutions",
    href: "/solutions",
    columns: [
      {
        heading: "Mandates",
        links: [
          { label: "Sourcing & Procurement", href: "/solutions/sourcing-and-procurement", description: "Requirement to firm offer" },
          { label: "Project Procurement", href: "/solutions/project-procurement-and-coordination", description: "Complex packages and workstreams" },
          { label: "Quality & Inspection", href: "/solutions/quality-and-inspection", description: "Checks that produce records" },
          { label: "Export Management", href: "/solutions/export-management", description: "Booking to document handover" },
        ],
      },
      {
        heading: "Programmes",
        links: [
          { label: "Private Label & Contract Sourcing", href: "/solutions/private-label-and-contract-sourcing", description: "Buyer-branded supply" },
          { label: "Supply Programme Management", href: "/solutions/supply-programme-management", description: "Repeat schedules, fixed spec" },
          { label: "All solutions", href: "/solutions", description: "Full capability overview" },
        ],
      },
    ],
    feature: {
      eyebrow: "Process",
      title: "Export process",
      body: "Enquiry through post-shipment document handover, stage by stage.",
      href: "/export-process",
    },
  },
  {
    label: "Industries",
    href: "/industries",
    columns: [
      {
        heading: "Priority sectors",
        links: [
          { label: "Healthcare & Major Projects", href: "/industries/healthcare-and-major-projects", description: "Hospital and medical-equipment packages" },
          { label: "Edible Oils & Agriculture", href: "/industries/edible-oils-and-agriculture", description: "Bulk food and oil programmes" },
          { label: "Minerals & Industrial Materials", href: "/industries/minerals-and-industrial-materials", description: "Silica, quartz and production inputs" },
        ],
      },
      {
        heading: "Additional sectors",
        links: [
          { label: "Energy & Biomass", href: "/industries/energy-and-biomass", description: "Solid fuel and residue programmes" },
          { label: "Manufacturing", href: "/industries/manufacturing", description: "Specification-led industrial inputs" },
          { label: "All industries", href: "/industries", description: "Sector overview" },
        ],
      },
    ],
    feature: {
      eyebrow: "Evidence",
      title: "Opportunity desk",
      body: "Sanitised active requirements, sourcing mandates and partner opportunities.",
      href: "/opportunities",
    },
  },
  {
    label: "Products",
    href: "/products",
    columns: [
      {
        heading: "Priority lines",
        links: [
          { label: "Edible Oils", href: "/products/edible-oils", description: "Palm, sunflower and soybean oils" },
          { label: "Silica Sand & Quartz", href: "/products/silica-sand-and-quartz", description: "Industrial mineral requirements" },
          { label: "Medical Equipment", href: "/products/medical-equipment", description: "Project-based equipment packages" },
        ],
      },
      {
        heading: "Established categories",
        links: [
          { label: "Palm Kernel Shell", href: "/products/palm-kernel-shell", description: "Industrial biomass fuel" },
          { label: "Coconut Derivatives", href: "/products/coconut-shell-charcoal", description: "Charcoal, fibre and growing media" },
          { label: "All sourcing categories", href: "/products", description: "Full mandate range" },
        ],
      },
    ],
    feature: {
      eyebrow: "Assurance",
      title: "Quality & compliance",
      body: "Inspection checkpoints, document register and traceability limits.",
      href: "/quality",
    },
  },
  {
    label: "Company",
    href: "/about",
    columns: [
      {
        heading: "About us",
        links: [
          { label: "About Tanah Raya", href: "/about", description: "How we operate" },
          { label: "Technology & Systems", href: "/technology", description: "How records are produced" },
          { label: "Sustainability & ESG", href: "/sustainability", description: "Positions and limits" },
        ],
      },
      {
        heading: "Corporate",
        links: [
          { label: "Locations", href: "/locations", description: "Offices, regions and ports" },
          { label: "Corporate Information", href: "/corporate", description: "Entity and governance" },
          { label: "Careers", href: "/careers", description: "Open roles" },
        ],
      },
    ],
    feature: {
      eyebrow: "Resources",
      title: "Market desk",
      body: "Practical notes on specifications, documentation and trade terms.",
      href: "/insights",
    },
  },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Market Desk", href: "/insights" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Solutions",
    links: [
      { label: "Sourcing & Procurement", href: "/solutions/sourcing-and-procurement" },
      { label: "Project Procurement", href: "/solutions/project-procurement-and-coordination" },
      { label: "Quality & Inspection", href: "/solutions/quality-and-inspection" },
      { label: "Export Management", href: "/solutions/export-management" },
      { label: "Private Label", href: "/solutions/private-label-and-contract-sourcing" },
      { label: "Supply Programmes", href: "/solutions/supply-programme-management" },
    ],
  },
  {
    heading: "Priority lines",
    links: [
      { label: "Edible Oils", href: "/products/edible-oils" },
      { label: "Silica Sand & Quartz", href: "/products/silica-sand-and-quartz" },
      { label: "Medical Equipment", href: "/products/medical-equipment" },
      { label: "Palm Kernel Shell", href: "/products/palm-kernel-shell" },
      { label: "Coconut Shell Charcoal", href: "/products/coconut-shell-charcoal" },
      { label: "All sourcing categories", href: "/products" },
    ],
  },
  {
    heading: "Industries",
    links: [
      { label: "Healthcare & Major Projects", href: "/industries/healthcare-and-major-projects" },
      { label: "Edible Oils & Agriculture", href: "/industries/edible-oils-and-agriculture" },
      { label: "Minerals & Industrial Materials", href: "/industries/minerals-and-industrial-materials" },
      { label: "Energy & Biomass", href: "/industries/energy-and-biomass" },
      { label: "Manufacturing", href: "/industries/manufacturing" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Technology", href: "/technology" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Quality & Compliance", href: "/quality" },
      { label: "Export Process", href: "/export-process" },
      { label: "Case Studies", href: "/projects" },
      { label: "Opportunities", href: "/opportunities" },
    ],
  },
  {
    heading: "Corporate",
    links: [
      { label: "Locations", href: "/locations" },
      { label: "Corporate Information", href: "/corporate" },
      { label: "Careers", href: "/careers" },
      { label: "Market Desk", href: "/insights" },
      { label: "Contact", href: "/contact" },
      { label: "Supplier Onboarding", href: "/suppliers" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];
