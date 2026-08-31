import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { company } from "@/config/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${company.name} collects, uses and protects information submitted through this website, including request-for-quotation enquiries.`,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      lead={`How ${company.name} handles information you send us through this website.`}
      updated="1 July 2026"
      crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      sections={[
        {
          heading: "Who we are",
          paragraphs: [
            `${company.legalName}, trading as ${company.name}, operates this website. If you have a question about this policy or about information we hold, contact us at ${company.email}.`,
          ],
        },
        {
          heading: "Information we collect",
          paragraphs: [
            "We collect information you give us directly when you submit a request for quotation or contact us by email, phone or messaging.",
          ],
          list: [
            "Contact details: name, company name, work email, phone or WhatsApp number and country",
            "Requirement details: product, quantity, specification, packaging, destination port, Incoterm and target shipment date",
            "Any additional information you choose to include in your message",
          ],
        },
        {
          heading: "How we use it",
          list: [
            "To respond to your enquiry and prepare a quotation",
            "To source, screen suppliers and coordinate inspection against your stated requirement",
            "To prepare export documentation where you proceed to a shipment",
            "To keep records of our commercial correspondence",
          ],
          paragraphs: [
            "We do not sell your information, and we do not use it for advertising.",
          ],
        },
        {
          heading: "Who we share it with",
          paragraphs: [
            "To source against your requirement we may need to share the commercial specification with suppliers, inspection companies, freight forwarders and other parties involved in your shipment. We share the minimum necessary for them to perform their role.",
            "We may also share information where we are required to do so by law.",
          ],
        },
        {
          heading: "How long we keep it",
          paragraphs: [
            "We keep enquiry correspondence for as long as is needed for the commercial relationship and for any period required by applicable record-keeping or tax obligations, then delete or anonymise it.",
          ],
        },
        {
          heading: "Cookies and analytics",
          paragraphs: [
            "This website does not set advertising or tracking cookies as delivered. If you add analytics or marketing tools to it, update this section to describe what they collect and how visitors can opt out.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            `Depending on where you are located, you may have the right to request access to the information we hold about you, to have it corrected or deleted, or to object to certain processing. Contact ${company.email} and we will respond within a reasonable period.`,
          ],
        },
        {
          heading: "Security",
          paragraphs: [
            "We take reasonable measures to protect information submitted through this website. No method of transmission over the internet is completely secure, so please do not send sensitive financial or identity documents through the enquiry form.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this policy from time to time. The date at the top of this page shows when it was last revised.",
          ],
        },
      ]}
    />
  );
}
