import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { IndexList } from "@/components/ui/IndexList";
import { corporateFacts, governanceItems } from "@/data/corporate";
import { company } from "@/config/company";
import { JsonLd, breadcrumbSchema, organizationSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Corporate Information",
  description:
    "Entity details, governance, counterparty due diligence and record-keeping for Tanah Raya. Provided for commercial due diligence, not investment purposes.",
  alternates: { canonical: "/corporate" },
};

export default function CorporatePage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate information"
        title="Entity details and governance"
        lead="This page exists for counterparty due diligence. Tanah Raya is privately held with no public listing and no traded security — nothing here is investor material."
        crumbs={[{ label: "Home", href: "/" }, { label: "Corporate Information" }]}
        facts={[
          { term: "Entity type", value: "Perseroan Terbatas (PT)" },
          { term: "Ownership", value: "Privately held" },
          { term: "Public listing", value: "None" },
          { term: "Jurisdiction", value: "Republic of Indonesia" },
        ]}
      />

      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Registry"
              title="Company particulars"
              lead="Items marked as placeholders must be replaced with verified registry data before this page is published."
            />

            <div className="mt-7 overflow-hidden">
              {/* Desktop table */}
              <table className="hidden w-full text-left md:table">
                <caption className="sr-only">Company registration particulars</caption>
                <thead>
                  <tr className="border-b border-hairline-strong">
                    <th scope="col" className="label pb-3 pr-4 text-muted">Item</th>
                    <th scope="col" className="label pb-3 pr-4 text-muted">Value</th>
                    <th scope="col" className="label pb-3 text-muted">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {corporateFacts.map((f) => (
                    <tr key={f.term} className="interactive-row">
                      <th scope="row" className="py-3 pr-4 align-top text-small font-medium text-primary">
                        {f.term}
                      </th>
                      <td className="py-3 pr-4 align-top text-small text-secondary">{f.value}</td>
                      <td className="py-3 align-top">
                        <span className={f.placeholder ? "label text-accent" : "label text-muted"}>
                          {f.placeholder ? "Placeholder" : "Confirmed"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Mobile rows */}
              <ul className="divide-y divide-hairline border-y border-hairline md:hidden">
                {corporateFacts.map((f) => (
                  <li key={f.term} className="py-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="label text-muted">{f.term}</p>
                      <span className={f.placeholder ? "label shrink-0 text-accent" : "label shrink-0 text-muted"}>
                        {f.placeholder ? "Placeholder" : "Confirmed"}
                      </span>
                    </div>
                    <p className="mt-1 text-small text-primary">{f.value}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="surface-sunken p-6">
              <p className="label text-muted">Documents on request</p>
              <p className="mt-3 text-small text-secondary">
                Registration documents, bank details and trade references are
                provided as part of counterparty onboarding. We ask the same of
                buyers we contract with.
              </p>
              <a
                href={`mailto:${company.email}?subject=Counterparty%20due%20diligence`}
                className="link-underline mt-4 inline-block text-small font-medium text-primary"
              >
                Request onboarding pack
              </a>
            </div>

            <div className="mt-5">
              <p className="label text-muted">Related</p>
              <IndexList
                className="mt-3"
                rows={[
                  { id: "terms", primary: "Terms of Use", secondary: "Status of information on this site", href: "/terms" },
                  { id: "privacy", primary: "Privacy Policy", secondary: "How enquiry data is handled", href: "/privacy" },
                  { id: "about", primary: "About", secondary: "How the business operates", href: "/about" },
                ]}
              />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Governance" title="How we contract and keep records" />
          </div>
          <div className="lg:col-span-8">
            <Accordion
              items={governanceItems.map((g) => ({
                title: g.title,
                content: <p>{g.body}</p>,
              }))}
            />
          </div>
        </div>
      </Section>

      <Section tone="dark" density="tight">
        <Reveal>
          <p className="text-small text-on-dark-2">
            <strong className="font-semibold text-on-dark">Not an offering.</strong>{" "}
            Nothing on this page or elsewhere on this website constitutes an offer
            of securities, an invitation to invest, or financial advice. Tanah
            Raya is privately held and has no publicly traded instrument.
          </p>
        </Reveal>
      </Section>

      <JsonLd
        data={[
          organizationSchema(),
          breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Corporate Information", href: "/corporate" }]),
        ]}
      />
    </>
  );
}
