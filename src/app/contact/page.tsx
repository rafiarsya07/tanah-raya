import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RFQSection } from "@/components/sections/RFQSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { exportStages } from "@/data/capabilities";
import { JsonLd, breadcrumbSchema, contactPointSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Send a request for quotation to Tanah Raya. Specification, volume, destination port and Incoterm are enough to start — we reply to qualified enquiries within one business day.",
  alternates: { canonical: "/contact" },
};

const faq = [
  {
    title: "What do you need from me to quote?",
    content: (
      <p>
        Product, the parameters that govern acceptance, volume, destination port
        and preferred Incoterm. Packaging and target shipment window help. If you
        are unsure about any of these, send what you have and we will work the
        rest up with you.
      </p>
    ),
  },
  {
    title: "How quickly will you respond?",
    content: (
      <p>
        We reply to qualified enquiries within one business day. Where a
        requirement needs supplier confirmation before we can quote firmly, we
        will tell you that in the first reply along with a realistic timeline.
      </p>
    ),
  },
  {
    title: "Do you supply samples?",
    content: (
      <p>
        Yes, once a requirement is qualified and a supply route identified.
        Samples are drawn from the intended supply rather than from a separate
        batch, and sample and courier costs are agreed in advance.
      </p>
    ),
  },
  {
    title: "What is your minimum order?",
    content: (
      <p>
        It depends on the commodity and the shipment mode. A single container is
        a normal starting point for most lines, and a trial container against an
        approved sample is often the sensible first step before committing to a
        schedule.
      </p>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Discuss your sourcing requirement"
        lead="Send the specification, volume and destination. We will come back with what is sourceable on those terms, what it depends on, and what we would need to confirm before quoting firmly."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        aside={
          <div className="surface-dark">
            <div className="border-b border-white/10 px-5 py-3.5">
              <span className="label text-on-dark-2">What happens next</span>
            </div>
            <ol className="divide-y divide-white/[0.07]">
              {exportStages.slice(0, 4).map((stage, i) => (
                <li key={stage.id} className="flex gap-4 px-5 py-3.5">
                  <span className="label pt-0.5 text-accent-light">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-small font-medium text-on-dark">{stage.title}</p>
                    <p className="mt-1 text-small text-on-dark-2">{stage.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        }
      />

      <RFQSection />

      <section className="border-t border-hairline bg-surface py-14 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <SectionHeading eyebrow="Before you write" title="Questions we are asked most" />
            </div>
            <div className="lg:col-span-8">
              <Accordion items={faq} />
            </div>
          </div>
        </Container>
      </section>

      <JsonLd
        data={[
          contactPointSchema(),
          breadcrumbSchema([
            { label: "Home", href: "/" },
            { label: "Contact", href: "/contact" },
          ]),
        ]}
      />
    </>
  );
}
