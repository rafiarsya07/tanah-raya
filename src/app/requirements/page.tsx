import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { RFQSection } from "@/components/sections/RFQSection";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "Submit a Requirement",
  description:
    "Submit a buyer requirement, project brief or sourcing mandate to Tanah Raya for initial qualification.",
  alternates: { canonical: "/requirements" },
};

const tracks = [
  {
    title: "Commodity programme",
    detail: "Product, grade, monthly quantity, contract duration, destination and preferred commercial basis.",
  },
  {
    title: "Industrial material",
    detail: "Chemistry, particle size, annual requirement, sampling protocol, loading point and destination.",
  },
  {
    title: "Healthcare or major project",
    detail: "RAB or bill of quantities, technical schedule, project location, programme and decision authority.",
  },
  {
    title: "Supplier search",
    detail: "Written acceptance criteria, required qualifications, delivery window and evidence expected from bidders.",
  },
];

export default function RequirementsPage() {
  return (
    <>
      <PageHero
        eyebrow="Buyer intake"
        title="Give the sourcing desk a requirement it can test"
        lead="You do not need a finished tender pack. Send what exists, identify the decision-maker and tell us which parameters cannot move. We will return the gaps and a realistic next step."
        crumbs={[{ label: "Home", href: "/" }, { label: "Submit a Requirement" }]}
        facts={[
          { term: "First review", value: "Within one business day" },
          { term: "Minimum input", value: "Scope, volume and destination" },
          { term: "Commercial status", value: "No commitment at intake" },
          { term: "Confidentiality", value: "Sensitive documents shared directly" },
        ]}
      />

      <Section tone="surface" density="tight">
        <SectionHeading
          eyebrow="Mandate types"
          title="Four ways to start"
          lead="The form below covers a commodity requirement. For a project, select “Other” and describe the available RAB, BOQ or technical package."
          width="wide"
        />
        <ol className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((track, index) => (
            <li key={track.title} className="surface-raised p-5">
              <span className="label text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="mt-3 text-h4 text-primary">{track.title}</h2>
              <p className="mt-2 text-small text-secondary">{track.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <RFQSection />
    </>
  );
}

