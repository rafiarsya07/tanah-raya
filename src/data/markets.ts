/**
 * Markets and shipment desk data.
 * NOTE: no shipment volumes, buyer counts or "countries served" figures appear
 * here. These are target/served regions and supported commercial mechanics only.
 */

export const exportRegions: { region: string; note: string }[] = [
  { region: "East Asia", note: "Japan, South Korea, Taiwan, China" },
  { region: "South Asia", note: "India, Bangladesh, Sri Lanka" },
  { region: "Southeast Asia", note: "Malaysia, Singapore, Thailand, Vietnam" },
  { region: "Middle East", note: "UAE, Saudi Arabia, Oman" },
  { region: "Europe", note: "Subject to destination regulation and documentation" },
  { region: "Oceania", note: "Australia, New Zealand" },
];

export const incoterms: { code: string; name: string; note: string }[] = [
  { code: "EXW", name: "Ex Works", note: "Collection from the nominated site by the buyer." },
  { code: "FOB", name: "Free On Board", note: "Delivered and loaded at the nominated Indonesian port." },
  { code: "CFR", name: "Cost and Freight", note: "Freight to the destination port arranged by us." },
  { code: "CIF", name: "Cost, Insurance and Freight", note: "Freight and marine insurance arranged by us." },
];

export const shipmentModes: { title: string; description: string }[] = [
  {
    title: "Containerised",
    description:
      "20ft and 40ft, floor-loaded, bagged or palletised. Suits trial lots, repeat schedules and higher-value grades.",
  },
  {
    title: "Bulk vessel",
    description:
      "For biomass volumes where bulk handling is economic. Loading port and stowage confirmed per shipment.",
  },
  {
    title: "Trial shipment",
    description:
      "A single container against the approved sample, so you can validate the material before committing to a schedule.",
  },
  {
    title: "Repeat schedule",
    description:
      "Agreed cadence against a fixed specification, with the same inspection routine applied to every lot.",
  },
];

/** Loading ports. Confirm this list against your actual operating footprint. */
export const loadingPorts: string[] = [
  "Belawan, North Sumatra",
  "Dumai, Riau",
  "Panjang, Lampung",
  "Tanjung Priok, Jakarta",
  "Tanjung Perak, Surabaya",
  "Makassar, South Sulawesi",
];
