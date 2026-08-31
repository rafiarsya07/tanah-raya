import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { company } from "@/config/company";

export const metadata: Metadata = {
  title: "Supplier & Project Partner Onboarding",
  description:
    "Qualification requirements for suppliers, manufacturers, contractors and specialist project partners working with Tanah Raya.",
  alternates: { canonical: "/suppliers" },
};

const requirements = [
  ["Corporate identity", "Registered entity details, ownership contact, tax and business documents appropriate to your jurisdiction."],
  ["Authority to offer", "Evidence that the person submitting a product, allocation or project capability is authorised to do so."],
  ["Technical capability", "Product specification, production or service method, capacity basis and relevant references."],
  ["Quality evidence", "Sampling, inspection, laboratory or manufacturer records appropriate to the category."],
  ["Commercial clarity", "Validity, exclusions, lead time, payment expectations and the party responsible for delivery obligations."],
  ["Compliance boundaries", "Licences, approvals or registrations required for your role, supplied by their lawful holder."],
];

export default function SuppliersPage() {
  return (
    <>
      <PageHero
        eyebrow="Supplier & partner onboarding"
        title="Qualification before access to a mandate"
        lead="We welcome producers, authorised distributors, contractors and project specialists. A catalogue or price list alone is not enough—we need to understand authority, repeatability and the exact role you can contract for."
        crumbs={[{ label: "Home", href: "/" }, { label: "Supplier Onboarding" }]}
        facts={[
          { term: "Applies to", value: "Suppliers and project partners" },
          { term: "Review basis", value: "Role-specific evidence" },
          { term: "Fees", value: "No public listing fee" },
          { term: "Sensitive data", value: "Shared directly, not published" },
        ]}
      />

      <Section tone="canvas">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Qualification pack"
              title="What a complete introduction contains"
              lead="Do not send private permits, bank details or identity documents through social media. Begin with a company profile and document index."
            />
          </div>
          <ol className="divide-y divide-hairline lg:col-span-8">
            {requirements.map(([title, detail], index) => (
              <li key={title} className="grid gap-2 py-5 sm:grid-cols-[3rem_13rem_1fr]">
                <span className="label pt-1 text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="text-h4 text-primary">{title}</h2>
                <p className="text-small text-secondary">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="dark">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Submission route" title="Start with an indexed introduction" tone="light" />
            <p className="mt-5 text-body text-on-dark-2">
              State the categories you cover, the legal entity that would contract, your relationship to the goods or service, and the markets you can support.
            </p>
            <ButtonLink
              href={`mailto:${company.email}?subject=Supplier%20or%20project%20partner%20introduction`}
              external
              variant="onDark"
              size="lg"
              className="mt-7"
            >
              Introduce your company <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
          <div className="lg:col-span-7">
            <p className="label text-on-dark-3">Review sequence</p>
            <ol className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {["Desk review", "Authority and document check", "Technical clarification", "Reference or site verification where appropriate", "Category approval for relevant mandates"].map((step, index) => (
                <li key={step} className="flex items-center gap-4 py-4">
                  <span className="label text-accent-light">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-h4 text-on-dark">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>
    </>
  );
}

