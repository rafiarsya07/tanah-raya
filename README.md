# Tanah Raya — Commodity Sourcing & Export

A production-ready corporate website for an Indonesian commodity sourcing,
procurement and export company. Built as a multi-page marketing and lead-capture
site with a working request-for-quotation flow.

---

## 1. Project overview

The site positions the company as a B2B sourcing and procurement partner
connecting verified Indonesian supply with international buyers. It is not a
storefront: nothing is presented as held stock, and no specification is
presented as guaranteed.

**Routes (47 prerendered pages)**

| Route | Purpose |
| --- | --- |
| `/` | Home — capability band, solutions, industries, products, process, case studies, markets, differentiators, market desk |
| `/about` | Position in the chain, operating principles, team functions |
| `/solutions` | Five mandates, with scope boundaries stated |
| `/solutions/[slug]` | Mandate detail × 5 — overview, deliverables, sequence, related sectors |
| `/industries` | Five sectors served |
| `/industries/[slug]` | Sector detail × 5 — buying criteria, typical requirement, failure modes |
| `/products` | Sourcing range |
| `/products/[slug]` | Product detail × 6 — specification, grades, packaging, QC, documentation |
| `/projects` | Case studies index |
| `/projects/[slug]` | Case study × 4 — challenge, approach, outcome, measures |
| `/technology` | Systems register with in-use / being-established / planned status |
| `/sustainability` | Four ESG pillars, each with its stated limit |
| `/quality` | Inspection checkpoints, document register, traceability |
| `/export-process` | Transaction journey and trade terms |
| `/locations` | Head office, sourcing regions, loading ports |
| `/corporate` | Entity particulars and governance |
| `/careers` | Open roles and hiring process |
| `/insights` | Market Desk index |
| `/insights/[slug]` | Article × 6 |
| `/contact` | RFQ form and FAQ |
| `/privacy`, `/terms` | Legal |
| `404` | Custom not-found |
| `/api/rfq` | RFQ endpoint (POST) |
| `/sitemap.xml`, `/robots.txt` | Generated at build time (40 URLs) |

**Redirects** (in `next.config.ts`) — `/company` → `/about`, `/procurement` → `/solutions/sourcing-and-procurement`.

---

## 2. Technology stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** — configured through `@theme` in `src/app/globals.css`; there is no `tailwind.config.js`
- **Zod** — validation shared by the client form and the server route
- **React Hook Form** — form state
- **Lucide React** — icons (single icon library)
- **@fontsource-variable/inter** — self-hosted Inter, no external font request

No animation library is used. Motion is CSS plus one `IntersectionObserver`,
which keeps the bundle small and honours `prefers-reduced-motion` automatically.

---

## 3. Requirements

- **Node.js 20.9 or newer** (Node 22 recommended)
- npm 10 or newer

Check with `node -v`.

---

## 4. Installation

```bash
npm install
```

---

## 5. Development

```bash
npm run dev
```

Opens on <http://localhost:3000>.

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build on port 3000
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
```

All scripts are cross-platform and run in Windows PowerShell without
Git Bash, WSL or any Unix-only utility.

---

## 6. Production build

```bash
npm run build
npm run start
```

---

## 7. Deployment

The site is a standard Next.js app and deploys unchanged to Vercel, Netlify,
Cloudflare (via `@opennextjs/cloudflare`), Render, Railway or any Node host.

**Vercel:** import the repository, set the environment variables from section 8,
deploy. No build configuration is required.

**Self-hosted:** run `npm run build`, then `npm run start` behind a reverse
proxy. The app needs a Node runtime because `/api/rfq` is server-rendered; a
purely static export would drop the RFQ endpoint.

Set `NEXT_PUBLIC_SITE_URL` to your real domain before deploying, or canonical
URLs, Open Graph tags and `sitemap.xml` will point at the placeholder domain.

---

## 8. Environment variables

Copy `.env.example` to `.env.local` and fill in real values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical origin for metadata, OG tags and sitemap |
| `RFQ_RECIPIENT_EMAIL` | For delivery | Where RFQ submissions are sent |
| `RESEND_API_KEY` | For delivery | Resend API key |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | Digits only, full international format. Leave blank and every WhatsApp control disappears |

`.env.local` is gitignored. No secrets ship with this project.

---

## 9. Editing company information

Everything about the business lives in **`src/config/company.ts`**. Change it
there and it updates across the header, footer, contact blocks, RFQ, legal pages
and structured data.

Values marked `PLACEHOLDER` must be replaced before launch:

- `legalName` — registered entity name
- `email`, `phone` — real contact details
- `address` — real office address
- `registrationNumber` — set a value to display it, or leave `null` to show "to be confirmed"
- `founded` — set a year to display it, or leave `null` to omit entirely

`src/config/seo.ts` holds title templates, the default description and the OG
image. `src/config/navigation.ts` holds the header and footer menus.

---

## 10. Editing products

Products live in **`src/data/products.ts`**, one object per commodity.

To add a product, append an object with a unique `slug`. The product detail
page, `/products` grid, navigation dropdown, footer links, RFQ dropdown and
sitemap all pick it up automatically — no other file needs editing.

> **Read this before publishing.** Every value in `specs` is a *typical or
> target range* for the commodity class, not a contractual figure. Confirm each
> one against your own supplier data. The disclaimer rendered beneath every
> specification table (`specDisclaimer`, same file) should stay in place.

Market Desk articles live in `src/data/insights.ts` using a small typed block
union (`p`, `h2`, `list`, `callout`) — no markdown pipeline or CMS needed.

Other data files: `capabilities.ts` (workflows, differentiators),
`markets.ts` (regions, Incoterms, ports), `documents.ts` (export document set),
`gallery.ts` (operational gallery).

---

## 11. Replacing images

Three real photographs ship with the project, in `public/images/`:

- `port-container-terminal.webp`
- `warehouse-bagged-commodities.webp`
- `sourcing-origin-landscape.webp`

Every other image slot renders a **designed placeholder** — a dark plate with a
grid texture, registration marks and the subject named in mono type. This is
deliberate: the layout is complete and credible without stock photography
standing in for operations that have not been photographed yet.

**To supply a real photo:**

1. Drop the file in `public/images/` (WebP or AVIF, roughly 1600px wide, under ~300 KB).
2. Set the `image` field for that item from `null` to `"/images/your-file.webp"`.
3. Write a `imageAlt` that describes what is in the frame.

Slots and where they are configured:

| Slot | File | Field |
| --- | --- | --- |
| Product photography (6) | `src/data/products.ts` | `image`, `imageAlt` |
| Operational gallery (6) | `src/data/gallery.ts` | `src`, `alt` |
| Procurement / company insets | the page file directly | `src` prop on `<MediaFrame>` |

To use hosted images instead, add your CDN hostname to `images.remotePatterns`
in `next.config.ts`. `images.unsplash.com` and `res.cloudinary.com` are already
allowed.

**Photography direction:** Indonesian industrial operations, commodity
stockpiles, biomass and coconut material, warehouses, quality inspection,
loading, containers, ports, packaging, supplier coordination. Avoid cafés,
lifestyle portraits, generic offices and tourism photography.

---

## 12. Connecting the RFQ form

The form posts to `/api/rfq`, which validates with Zod server-side and then
calls a single adapter: **`src/lib/rfq-delivery.ts`**.

**Behaviour today:** with no `RESEND_API_KEY` set, the endpoint runs in
development fallback. It validates the submission, logs it to the server
console, and returns an honest message telling the sender delivery is not
configured and to email you directly. **It never reports a fake success.**

**To enable delivery with Resend:**

1. Create a Resend account and verify your sending domain.
2. Set `RESEND_API_KEY` and `RFQ_RECIPIENT_EMAIL` in `.env.local`.
3. Adjust the `from` address in `rfq-delivery.ts` if you want something other than `rfq@yourdomain`.

**To use a different provider** — Formspree, EmailJS, Supabase, SendGrid, a CRM
webhook — replace the body of `deliverRfq()` and return the same
`DeliveryResult` shape (`{ delivered: boolean; message: string }`). Nothing else
in the codebase changes.

Anti-spam: a honeypot field (`website`) is hidden from humans and from assistive
technology. When it is filled, the endpoint returns a normal success response
and silently discards the submission, so an automated sender learns nothing.

---

## 13. SEO configuration

Already implemented:

- Unique title and meta description on every route
- Canonical URLs from `NEXT_PUBLIC_SITE_URL`
- Open Graph and Twitter card metadata
- `robots.txt` and `sitemap.xml` generated at build time (22 URLs)
- JSON-LD: Organization, WebSite, Service (products), Article (insights), BreadcrumbList, ContactPage
- Semantic headings, exactly one `<h1>` per page
- 404 marked `noindex`

To configure: set `NEXT_PUBLIC_SITE_URL`, then edit `src/config/seo.ts` for the
default title, description, OG image and Twitter handle.

Replace `public/og.png` — currently the port photograph is used as the OG image
via `seo.ogImage`. A purpose-made 1200×630 image will present better in link
previews.

---

## 14. Pre-launch checklist

**Content accuracy — do this first**

- [ ] Replace every `PLACEHOLDER` in `src/config/company.ts`
- [ ] Confirm every specification range in `src/data/products.ts` against real supplier data
- [ ] Confirm the loading port list in `src/data/markets.ts` matches your actual footprint
- [ ] Confirm the export regions list reflects markets you genuinely serve
- [ ] Replace or remove the team and milestone placeholders in `src/app/company/page.tsx`
- [ ] Update the article publish dates in `src/data/insights.ts`
- [ ] Have `privacy` and `terms` reviewed by a lawyer — they are a starting point, not legal advice

**Technical**

- [ ] Set `NEXT_PUBLIC_SITE_URL` to the real domain
- [ ] Configure RFQ delivery and send a real test submission
- [ ] Set or remove `NEXT_PUBLIC_WHATSAPP_NUMBER`
- [ ] Replace `public/favicon.svg` with the client's mark
- [ ] Add a purpose-made 1200×630 OG image
- [ ] Supply real photography for the placeholder slots
- [ ] Run `npm run build` and confirm it passes
- [ ] Submit `sitemap.xml` in Google Search Console

**Do not add** customer logos, certifications, export licences, shipment counts,
supplier counts, years of experience or testimonials unless they are real and
verifiable. The site is built to look credible without them.

### Placeholder policy

Unverified content is never presented as fact. Three mechanisms enforce this:

1. **Flagged figures.** Every entry in `headlineFigures`, `operationalFigures`,
   `sustainabilityFigures` (`src/data/enterprise.ts`, `src/data/corporate.ts`)
   and `corporateFacts` carries `placeholder: true | false`. Placeholder values
   render with a visible "Placeholder" marker. Set the flag to `false` once the
   figure is confirmed and the marker disappears.
2. **Flagged case studies.** All four entries in `caseStudies` have
   `illustrative: true` and render a notice on both the index and the detail
   page. Buyers are described generically ("a European industrial boiler
   operator") — no company name is ever invented. Replace with real
   engagements, with written client permission, then set `illustrative: false`.
3. **Status on capability.** Each entry in `techPillars` is marked *In use*,
   *Being established* or *Planned*, so nothing on the technology page reads as
   live when it is not.

Sections that state their own limits — the `limits` field on every ESG pillar,
the scope list on `/solutions`, the "not an offering" note on `/corporate` —
are deliberate. Removing them makes the site claim more than it can evidence.

---

## 15. Project structure

```
src/
  app/                     routes, layout, API, sitemap, robots
  components/
    layout/                header, footer, logo, skip link, WhatsApp
    sections/              hero, home sections, page hero, RFQ, legal
    products/              product card, specification table
    forms/                 RFQ form
    ui/                    container, button, media frame, reveal, accordion,
                           breadcrumbs, section heading, eyebrow
  config/                  company, SEO, navigation
  data/                    products, insights, capabilities, markets,
                           documents, gallery
  lib/                     cn, format, whatsapp, RFQ schema, RFQ delivery,
                           structured data
public/
  images/                  photography and placeholders
  documents/               downloadable spec sheets or certificates
```

### Design system

All tokens are defined once in `src/app/globals.css` under `@theme`. There is
no `tailwind.config.js` — Tailwind v4 reads the theme from CSS.

**Direction: depth and density, not outlines.** An earlier iteration separated
everything with 1px borders, corner registration marks and a grid-texture
overlay. At scale that reads as a wireframe. This version separates surfaces
with tonal steps and very soft shadow, keeps rules only where they divide real
data rows, and tightens the vertical rhythm so each screen carries more.

- **Surfaces** — `canvas` `#f4f2ee` → `surface` `#fbfaf8` → `surface-2` `#ffffff`, with `sunken` `#eceae5` for recessed bands and `ink`/`ink-2`/`ink-3` for dark sections.
- **Text** — `primary` `#101c26`, `secondary` `#445465`, `muted` `#6b7c8d`; on dark, `on-dark` / `on-dark-2` / `on-dark-3`.
- **Accent** — industrial bronze `#a06a35`, used for category labels, step numbers and focus rings. Never for decoration.
- **Semantic** — success / warning / danger / info, each with a `-wash` background.
- **Type** — Inter throughout, with a monospace face for labels and data. Scale runs `display` → `h1` → `h2` → `h3` → `h4` → `lead` → `body` → `small` → `micro` → `label`, plus `stat`. Sizes step down at 1279 / 1023 / 639px through `:root` overrides.
- **Elevation** — `shadow-xs` through `shadow-lg`. Radius stays small: 2 / 4 / 6 / 10px.

**Interaction rules, enforced by the utilities:**

| Utility | Behaviour |
| --- | --- |
| `interactive` | Hover raises tone and shadow only. Never translate, never resize, never add a border. |
| `interactive-row` | Row background shift for dense lists and tables. |
| `interactive-dark` | The same, for dark surfaces. |
| `media-zoom` | Image scales 1.04 inside a fixed container — the container never moves. |
| `link-underline` | Underline wipes in from the left. |
| `cta-arrow` | Arrow nudges 3px. This is the only movement permitted on hover. |

`disabled` and `aria-disabled` are handled inside `interactive`; loading state
lives on the `Button` component (`loading` prop → spinner + `aria-busy`);
empty state has its own `EmptyState` component; success and error states are
rendered by the RFQ form with `role="alert"` and an `aria-live` region.

**Motion** — one device: a 460ms opacity-and-rise on scroll entry, plus
accordion, mega-menu and hover transitions. All disabled under
`prefers-reduced-motion`, in CSS rather than JavaScript.

**Layout components** — `Section` owns all vertical rhythm (tone × density), so
padding cannot drift between pages. `Container` owns width. Composition
components (`FeatureRow`, `IndexList`, `DataRows`, `StatBand`) exist so pages
are not built from one uniform card grid.
