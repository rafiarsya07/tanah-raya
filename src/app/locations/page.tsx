import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { DataRows } from "@/components/ui/DataRows";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { locations } from "@/data/corporate";
import { loadingPorts } from "@/data/markets";
import { company, formattedAddress } from "@/config/company";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Locations",
  description:
    "Head office, sourcing regions across Sumatra, Java and Sulawesi, and the loading ports Tanah Raya ships from.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  const office = locations.filter((l) => l.type === "Head office");
  const regions = locations.filter((l) => l.type === "Sourcing region");

  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Where we source, and where we load"
        lead="We do not own production sites or warehouses. These are the regions our supplier relationships sit in and the ports we load through — which is the information a buyer actually needs when planning a shipment."
        crumbs={[{ label: "Home", href: "/" }, { label: "Locations" }]}
        facts={[
          { term: "Head office", value: `${company.address.city}, ${company.address.country}` },
          { term: "Sourcing regions", value: `${regions.length} across three islands` },
          { term: "Loading ports", value: `${loadingPorts.length}` },
          { term: "Owned facilities", value: "None" },
        ]}
      />

      {/* Head office */}
      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Head office" title={office[0]?.name ?? "Jakarta"} />
            <p className="mt-4 text-body text-secondary">{office[0]?.detail}</p>
            <div className="surface-raised mt-6 p-5">
              <DataRows
                rows={[
                  { term: "Address", value: formattedAddress },
                  { term: "Email", value: <a href={`mailto:${company.email}`} className="link-underline font-medium">{company.email}</a> },
                  ...(company.phone ? [{ term: "Phone", value: company.phone }] : []),
                  ...company.businessHours.map((h) => ({ term: h.days, value: h.hours })),
                ]}
              />
              <p className="label mt-4 text-accent">Address is a placeholder — replace before launch</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="media-zoom rounded-md">
              <MediaFrame
                src="/images/port-container-terminal.webp"
                alt="Container terminal with gantry cranes at an Indonesian export port"
                ratio="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Sourcing regions */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="Sourcing regions"
          title="Where the material comes from"
          lead="Supplier identities are commercially confidential and shared with buyers under a mandate where appropriate. The regions themselves are not."
          width="wide"
        />

        <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
          {regions.map((loc, i) => (
            <Reveal
              as="li"
              key={loc.id}
              delay={Math.min(i, 4) * 45}
              className="grid gap-x-8 gap-y-3 py-5 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <h3 className="text-h3 text-primary">{loc.name}</h3>
                <p className="mt-1 text-small text-muted">{loc.region}</p>
              </div>
              <p className="text-small text-secondary lg:col-span-5">{loc.detail}</p>
              <div className="lg:col-span-4">
                {loc.commodities && (
                  <ul className="flex flex-wrap gap-1.5">
                    {loc.commodities.map((c) => (
                      <li key={c}><Badge tone="neutral">{c}</Badge></li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Loading ports */}
      <Section tone="dark">
        <SectionHeading
          eyebrow="Loading ports"
          title="Where shipments leave from"
          tone="light"
          lead="The loading port is confirmed per shipment against the sourcing region and the agreed Incoterm."
          width="wide"
        />
        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {loadingPorts.map((port, i) => {
            const [name, region] = port.split(", ");
            return (
              <Reveal as="li" key={port} delay={(i % 3) * 55} className="border-t border-ink-line pt-4">
                <p className="label text-accent-light">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-h3 text-on-dark">{name}</h3>
                <p className="mt-1 text-small text-on-dark-2">{region}</p>
              </Reveal>
            );
          })}
        </ul>
        <p className="mt-8 text-small text-on-dark-3">
          Confirm this list against your actual operating footprint before
          publishing. It is set in{" "}
          <code className="font-mono text-on-dark-2">src/data/markets.ts</code>.
        </p>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Locations", href: "/locations" }])} />
    </>
  );
}
