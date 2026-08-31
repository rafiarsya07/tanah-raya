import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { company } from "@/config/company";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms governing use of the ${company.name} website, including the status of specifications, indicative information and enquiries submitted through it.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      lead="The terms on which this website is made available, and the status of the information published on it."
      updated="1 July 2026"
      crumbs={[{ label: "Home", href: "/" }, { label: "Terms of Use" }]}
      sections={[
        {
          heading: "Acceptance",
          paragraphs: [
            `By using this website you accept these terms. If you do not accept them, please do not use the site. The site is operated by ${company.legalName}, trading as ${company.name}.`,
          ],
        },
        {
          heading: "Information is indicative, not contractual",
          paragraphs: [
            "Specification ranges, product descriptions, packaging formats, loading options and availability published on this website are indicative and are provided for general guidance only.",
            "They do not constitute a guaranteed specification, an offer of held stock, or a binding offer to sell. Final specification, availability, volume, price and terms depend on supplier confirmation and on a written agreement between the parties.",
          ],
        },
        {
          heading: "No offer or contract formation",
          paragraphs: [
            "Submitting an enquiry or a request for quotation through this website does not create a contract. A contract arises only where the parties have agreed terms in writing.",
          ],
        },
        {
          heading: "No professional advice",
          paragraphs: [
            "Content on this website, including notes published in the Market Desk, is general commercial information. It is not legal, tariff-classification, customs, financial or investment advice, and it should not be relied on as such.",
            "Tariff classification, import admissibility and customs clearance in any destination rest with the importer and their customs broker. We do not guarantee clearance in any country.",
          ],
        },
        {
          heading: "Third parties",
          paragraphs: [
            "We are not the carrier, the inspection body or a certifying authority. Where inspection, testing or certification is arranged, it is performed by independent third parties who issue their own reports and certificates directly.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            `The content, design and code of this website are owned by ${company.legalName} or its licensors. You may view and print pages for your own business use. You may not republish, sell or systematically extract content without our written permission.`,
          ],
        },
        {
          heading: "Acceptable use",
          list: [
            "Do not use the enquiry form to send unsolicited commercial messages",
            "Do not attempt to gain unauthorised access to the site or its systems",
            "Do not use automated means to scrape or overload the site",
            "Do not submit information you are not entitled to share",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            "To the extent permitted by applicable law, we are not liable for loss arising from reliance on indicative information published on this website. Nothing in these terms limits liability that cannot be limited by law.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the laws of the Republic of Indonesia, unless a separate written agreement between the parties provides otherwise.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [
            `Questions about these terms can be sent to ${company.email}.`,
          ],
        },
      ]}
    />
  );
}
