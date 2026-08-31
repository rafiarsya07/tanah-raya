import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { qualitySteps } from "@/data/capabilities";
import { exportDocuments, documentAvailabilityNote } from "@/data/documents";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Quality & Compliance",
  description:
    "Specification alignment, sampling, pre-shipment inspection, weight and moisture verification, packaging checks and document review — with third-party inspection coordinated where required.",
  alternates: { canonical: "/quality" },
};

const samplingFaq = [
  {
    title: "How are samples drawn?",
    content: (
      <p>
        Samples are drawn from the lot being offered, not from a separate batch.
        Where the volume justifies it, increments are taken from several points
        across the lot and combined, so that what you assess reflects what will
        be loaded. Where you require it, sampling can be attended by a
        third-party inspection company.
      </p>
    ),
  },
  {
    title: "Who performs the testing?",
    content: (
      <p>
        We do not operate our own laboratory and do not claim laboratory
        capability. Where testing is instructed, third-party inspection and
        laboratory testing can be coordinated with an independent provider, and
        the resulting certificate is issued by that provider rather than by us.
      </p>
    ),
  },
  {
    title: "What happens if a lot falls outside the agreed range?",
    content: (
      <p>
        That should be settled in the contract, not after the fact. We ask
        buyers to agree tolerance bands and a consequence — a price adjustment
        on a defined scale, or rejection — before contracting. Where a
        pre-shipment check shows material outside the agreed range, we report it
        before loading rather than after.
      </p>
    ),
  },
  {
    title: "Can we appoint our own inspector?",
    content: (
      <p>
        Yes. Many buyers appoint their own inspection company, particularly on
        first shipments from a new supplier or on higher-value lots. We
        coordinate access, timing and the loading schedule around their
        attendance.
      </p>
    ),
  },
  {
    title: "What records do we receive?",
    content: (
      <p>
        Photographic records from inspection and loading, with container and
        seal numbers visible, plus the written check record against the agreed
        parameters. Where third-party inspection is instructed, their report is
        issued directly to you by the inspection company.
      </p>
    ),
  },
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality &amp; compliance"
        title="Verifiable checks, with records attached"
        lead="We describe quality control here as a sequence of checks that produce evidence. We do not claim certifications we do not hold, and we do not claim laboratory capability we do not operate."
        crumbs={[{ label: "Home", href: "/" }, { label: "Quality & Compliance" }]}
        facts={[
          { term: "Checkpoints", value: "7, specification to documents" },
          { term: "Records produced", value: "At every stage" },
          { term: "Laboratory", value: "Third-party, not in-house" },
          { term: "Certification body", value: "We are not one" },
        ]}
      />

      {/* Checkpoints */}
      <section className="bg-canvas py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Inspection checkpoints"
            title="Seven checks between specification and shipment"
            lead="Each checkpoint has a defined output. Where a check cannot be completed, we say so rather than record it as passed."
          />

          <ol className="mt-12 divide-y divide-hairline border-y border-hairline">
            {qualitySteps.map((step, i) => (
              <Reveal
                as="li"
                key={step.id}
                delay={Math.min(i, 4) * 45}
                className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[4rem_1fr] lg:grid-cols-[6rem_22rem_1fr]"
              >
                <span className="label pt-1 text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-h3 text-primary">{step.title}</h3>
                <p className="text-small text-secondary sm:col-start-2 lg:col-start-3">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Document ledger */}
      <section className="border-y border-hairline bg-surface py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Export documentation"
            title="The document set, and who issues each part"
            lead="Documents are not interchangeable paperwork. Each one answers a specific question from a specific party, and each has a different issuer."
          />

          <div className="mt-12">
            {/* Desktop ledger */}
            <div className="surface-raised hidden overflow-hidden md:block">
              <table className="w-full text-left text-small">
                <caption className="sr-only">
                  Export documents, issuing party and purpose
                </caption>
                <thead>
                  <tr className="border-b border-hairline bg-canvas">
                    <th scope="col" className="label px-5 py-3.5 text-muted">Document</th>
                    <th scope="col" className="label px-5 py-3.5 text-muted">Issued by</th>
                    <th scope="col" className="label px-5 py-3.5 text-muted">Purpose</th>
                    <th scope="col" className="label px-5 py-3.5 text-muted">Basis</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline">
                  {exportDocuments.map((doc) => (
                    <tr key={doc.name} className="transition-colors hover:bg-canvas/70">
                      <th scope="row" className="px-5 py-3.5 font-medium text-primary">{doc.name}</th>
                      <td className="px-5 py-3.5 text-secondary">{doc.issuedBy}</td>
                      <td className="px-5 py-3.5 text-secondary">{doc.purpose}</td>
                      <td className="px-5 py-3.5">
                        <span className={doc.conditional ? "text-accent" : "text-muted"}>
                          {doc.conditional ? "Conditional" : "Standard"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked rows */}
            <ul className="space-y-3 md:hidden">
              {exportDocuments.map((doc) => (
                <li key={doc.name} className="surface-raised p-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-body font-medium text-primary">{doc.name}</p>
                    <span
                      className={`label shrink-0 ${doc.conditional ? "text-accent" : "text-muted"}`}
                    >
                      {doc.conditional ? "Conditional" : "Standard"}
                    </span>
                  </div>
                  <p className="mt-2 text-small text-secondary">{doc.purpose}</p>
                  <p className="mt-2 text-small text-muted">Issued by {doc.issuedBy}</p>
                </li>
              ))}
            </ul>

            <p className="mt-6 max-w-3xl border-l-2 border-accent bg-white py-4 pl-5 pr-5 text-small text-secondary">
              {documentAvailabilityNote}
            </p>
          </div>
        </Container>
      </section>

      {/* Traceability + FAQ */}
      <section className="bg-canvas py-14 lg:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Traceability"
                title="What we can evidence, and what we cannot"
              />
              <div className="mt-7 space-y-4 text-small text-secondary">
                <p>
                  Where a supplier can evidence the origin of a lot, we pass that
                  evidence through to you with the shipment records. Where they
                  cannot, we tell you that rather than presenting an
                  unsubstantiated declaration.
                </p>
                <p>
                  Traceability requirements vary sharply by destination and by
                  commodity, and some buyers now require documented feedstock
                  origin as part of the specification itself. If that applies to
                  you, raise it at enquiry stage — it changes which suppliers can
                  be considered, and it is far harder to retrofit after
                  contracting.
                </p>
                <p>
                  We do not issue certifications, and we do not represent
                  ourselves as an accredited inspection or certification body.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-h2 text-primary">Common questions</h2>
              <Accordion className="mt-7" items={samplingFaq} />
            </div>
          </div>
        </Container>
      </section>

      <JsonLd
        data={breadcrumbSchema([
          { label: "Home", href: "/" },
          { label: "Quality & Compliance", href: "/quality" },
        ])}
      />
    </>
  );
}
