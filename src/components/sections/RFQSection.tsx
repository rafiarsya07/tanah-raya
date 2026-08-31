import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RFQForm } from "@/components/forms/RFQForm";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { DataRows } from "@/components/ui/DataRows";
import { Badge } from "@/components/ui/Badge";
import { company, formattedAddress } from "@/config/company";
import { exportDocuments, documentAvailabilityNote } from "@/data/documents";

/** Reused on the contact route and beneath product pages. */
export function RFQSection({
  defaultProduct,
  id = "rfq",
  tone = "canvas",
}: {
  defaultProduct?: string;
  id?: string;
  tone?: "canvas" | "surface";
}) {
  return (
    <Section id={id} tone={tone} className="scroll-mt-20" aria-labelledby="rfq-heading">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Request for quotation"
            title="Send us a requirement"
            lead="A specification, a volume and a destination are enough to start. We come back with what is sourceable, on what terms, and what it depends on."
          />

          <div className="surface-raised mt-8 p-5">
            <DataRows
              rows={[
                {
                  term: "Email",
                  value: (
                    <a href={`mailto:${company.email}`} className="link-underline font-medium">
                      {company.email}
                    </a>
                  ),
                },
                ...(company.phone
                  ? [{
                      term: "Phone",
                      value: (
                        <a
                          href={`tel:${company.phone.replace(/\s/g, "")}`}
                          className="link-underline font-medium"
                        >
                          {company.phone}
                        </a>
                      ),
                    }]
                  : []),
                { term: "Office", value: formattedAddress },
                ...company.businessHours.map((h) => ({ term: h.days, value: h.hours })),
              ]}
            />
          </div>

          <WhatsAppButton className="mt-5" productName={defaultProduct} />

          <div className="mt-9">
            <p className="label text-muted">Documentation we coordinate</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {exportDocuments.map((doc) => (
                <li key={doc.name}>
                  <Badge tone={doc.conditional ? "warning" : "neutral"}>{doc.name}</Badge>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-micro text-muted">{documentAvailabilityNote}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 id="rfq-heading" className="sr-only">
            Request for quotation form
          </h2>
          <RFQForm defaultProduct={defaultProduct} />
        </div>
      </div>
    </Section>
  );
}
