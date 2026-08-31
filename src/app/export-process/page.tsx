import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { incoterms } from "@/data/markets";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Export Process",
  description:
    "The full transaction journey from enquiry and qualification through quotation, sampling, contract, procurement, quality checks, logistics, customs documentation, loading and post-shipment document handling.",
  alternates: { canonical: "/export-process" },
};

/** The full transaction journey, in the order it actually happens. */
const journey = [
  {
    phase: "Enquiry and agreement",
    steps: [
      { title: "Enquiry", body: "You send a requirement, or we work one up with you from a general need. A product name alone is not enough — we need the parameters that govern acceptance." },
      { title: "Qualification", body: "We establish whether the specification, volume and timing are realistically sourceable from the Indonesian supply base, and tell you if they are not." },
      { title: "Quotation", body: "A firm offer is issued against a defined specification, volume, packaging, Incoterm and destination, with a stated validity period." },
      { title: "Sampling", body: "Samples are drawn from the intended supply and, where instructed, tested. You approve the sample against the specification in writing." },
      { title: "Contract", body: "Specification, tolerances, consequence of deviation, inspection arrangements, documentation and delivery terms are agreed and documented." },
      { title: "Payment terms", body: "Agreed at contract stage. Where a documentary credit is used, the exact document wording should be settled before the credit is issued, since banks check documents against the credit rather than goods against the contract." },
    ],
  },
  {
    phase: "Production and preparation",
    steps: [
      { title: "Procurement", body: "Material is purchased, collected or produced against the agreed specification. Progress is reported at defined intervals rather than on request." },
      { title: "Quality checks", body: "Pre-shipment sampling and checks against the agreed parameters, including weight and moisture verification, with records issued to you." },
      { title: "Packaging", body: "Bagging, baling or bulk preparation to the agreed format, with marking applied to your requirement and verified before dispatch." },
    ],
  },
  {
    phase: "Logistics and shipment",
    steps: [
      { title: "Inland logistics", body: "Transport from the production site or collection yard to the port, scheduled around the vessel or container booking." },
      { title: "Customs documentation", body: "Export documentation prepared and lodged. The applicable set depends on commodity, origin and destination regulation." },
      { title: "Loading", body: "Container stuffing or vessel loading supervised, with seal numbers recorded and photographic records taken during the process." },
      { title: "Shipment", body: "Booking confirmed, vessel departure reported, and shipment progress communicated through to arrival." },
      { title: "Post-shipment documents", body: "The document set is completed, checked for internal consistency, and released to you or to the bank in line with the agreed payment mechanism." },
    ],
  },
];

export default function ExportProcessPage() {
  // Running stage numbers computed up front so the render stays pure.
  const offsets = journey.reduce<number[]>((acc, phase, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + journey[i - 1].steps.length);
    return acc;
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Export process"
        title="The whole transaction, stage by stage"
        lead="Buyers new to sourcing from Indonesia usually want to know two things: what happens next, and who is responsible for it. This is the sequence we run, and where the handovers sit."
        crumbs={[{ label: "Home", href: "/" }, { label: "Export Process" }]}
        backgroundImage="/images/port-container-terminal.webp"
        facts={[
          { term: "Phases", value: "Enquiry to post-shipment" },
          { term: "Incoterms", value: "EXW, FOB, CFR, CIF" },
          { term: "Document planning", value: "Backwards from sailing" },
          { term: "Customs clearance", value: "Importer's responsibility" },
        ]}
      />

      <section className="bg-canvas py-14 lg:py-20">
        <Container>
          <div className="space-y-16 lg:space-y-20">
            {journey.map((phase, phaseIndex) => (
              <div key={phase.phase}>
                <div className="flex items-center gap-4 border-b border-hairline pb-4">
                  <h2 className="text-h2 text-primary">{phase.phase}</h2>
                </div>

                <ol className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                  {phase.steps.map((step, i) => {
                    const n = offsets[phaseIndex] + i + 1;
                    return (
                      <Reveal as="li" key={step.title} delay={(i % 3) * 60}>
                        <span className="label text-accent">
                          {String(n).padStart(2, "0")}
                        </span>
                        <h3 className="mt-3 text-h3 text-primary">{step.title}</h3>
                        <p className="mt-2.5 text-small text-secondary">{step.body}</p>
                      </Reveal>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Incoterms + limits */}
      <section className="border-t border-hairline bg-ink py-20 text-on-dark lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Trade terms"
                title="Where responsibility transfers"
                lead="Selecting a term is a commercial decision about cost and control, not a formality. Compare a like-for-like landed figure before deciding."
                tone="light"
              />

              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {incoterms.map((t) => (
                  <li key={t.code} className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[5rem_1fr]">
                    <span className="font-mono text-body text-accent-light">{t.code}</span>
                    <div>
                      <p className="text-body font-medium text-on-dark">{t.name}</p>
                      <p className="mt-1 text-small text-on-dark-2">{t.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="surface-dark p-6">
                <h2 className="label text-on-dark-2">What we do not promise</h2>
                <ul className="mt-5 space-y-3.5 text-small text-on-dark-2">
                  <li>
                    We do not guarantee customs clearance in any destination
                    country. Import admissibility depends on the destination&rsquo;s
                    own regulation and on your broker&rsquo;s declaration.
                  </li>
                  <li>
                    We do not provide legal or tariff-classification advice.
                    Classification rests with the importer and their customs
                    broker.
                  </li>
                  <li>
                    We do not act as the carrier, the inspection body or the
                    certifying authority. Those roles sit with independent
                    parties.
                  </li>
                  <li>
                    We do not guarantee a specification before sampling and
                    written approval.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Export Process", href: "/export-process" },
        ])}
      />
    </>
  );
}
