/**
 * Operational gallery.
 * `src: null` renders a designed placeholder rather than a broken image, so the
 * layout is complete before real photography is supplied. See README →
 * "Replacing images".
 */

export interface GalleryItem {
  src: string | null;
  alt: string;
  caption: string;
  /** Grid emphasis on desktop. */
  span: "wide" | "tall" | "standard";
}

export const galleryItems: GalleryItem[] = [
  {
    src: "/images/port-container-terminal.webp",
    alt: "Container terminal with stacked containers and gantry cranes at an Indonesian export port",
    caption: "Container terminal, export port",
    span: "wide",
  },
  {
    src: "/images/warehouse-bagged-commodities.webp",
    alt: "Bagged commodities stacked on pallets inside a storage warehouse",
    caption: "Warehouse storage and bagged material",
    span: "standard",
  },
  {
    src: null,
    alt: "Material inspection and sampling before shipment",
    caption: "Inspection and sampling",
    span: "standard",
  },
  {
    src: "/images/sourcing-origin-landscape.webp",
    alt: "Aerial view of Indonesian agricultural production land in a sourcing region",
    caption: "Sourcing region, origin",
    span: "tall",
  },
  {
    src: null,
    alt: "Container stuffing and loading supervision at the yard",
    caption: "Container loading supervision",
    span: "standard",
  },
  {
    src: null,
    alt: "Packaging, bagging and marking prior to dispatch",
    caption: "Packaging and marking",
    span: "standard",
  },
];
