import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/Button";
import { roles, careerPrinciples } from "@/data/corporate";
import { company } from "@/config/company";
import { JsonLd, breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Open roles in sourcing, quality, export documentation and commercial at Tanah Raya, and how the company works day to day.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  const open = roles.filter((r) => r.open);

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Work where the answer is sometimes no"
        lead="Nobody here is measured on quotations issued. The job is establishing what is actually achievable and then producing the evidence — which requires people who would rather be right than agreeable."
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        facts={[
          { term: "Open roles", value: `${open.length} of ${roles.length} listed` },
          { term: "Base", value: `${company.address.city}, ${company.address.country}` },
          { term: "Travel", value: "Regular, for sourcing and quality roles" },
          { term: "Applications", value: company.email },
        ]}
      />

      {/* How we work */}
      <Section tone="canvas">
        <SectionHeading
          eyebrow="How we work"
          title="Four things worth knowing before applying"
          width="wide"
        />
        <ul className="mt-8 grid gap-x-12 gap-y-7 sm:grid-cols-2">
          {careerPrinciples.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 2) * 55}>
              <h3 className="flex gap-3 text-h3 text-primary">
                <span className="label pt-1.5 text-accent">{String(i + 1).padStart(2, "0")}</span>
                {p.title}
              </h3>
              <p className="mt-2 pl-8 text-body text-secondary">{p.description}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Open roles */}
      <Section tone="surface">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Open roles"
            title={open.length > 0 ? `${open.length} positions open` : "No positions open right now"}
            lead={
              open.length > 0
                ? "Apply by email with a CV and a short note on why the role fits. We reply to every application."
                : "We are not recruiting at the moment. Speculative applications are still read."
            }
            width="wide"
          />
          <ButtonLink
            href={`mailto:${company.email}?subject=Application`}
            variant="secondary"
            external
            className="shrink-0 self-start lg:self-auto"
          >
            Send an application
          </ButtonLink>
        </div>

        {open.length > 0 ? (
          <ul className="mt-8 space-y-4">
            {open.map((role, i) => (
              <Reveal as="li" key={role.id} delay={Math.min(i, 3) * 50}>
                <article className="surface-high p-6 lg:p-7">
                  <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone="accent">{role.team}</Badge>
                        <Badge tone="neutral">{role.type}</Badge>
                      </div>
                      <h3 className="mt-3 text-h2 text-primary">{role.title}</h3>
                      <p className="mt-2 text-small text-muted">{role.location}</p>
                      <p className="mt-3 text-body text-secondary">{role.summary}</p>
                      <ButtonLink
                        href={`mailto:${company.email}?subject=${encodeURIComponent(`Application — ${role.title}`)}`}
                        external
                        className="mt-5"
                      >
                        Apply for this role
                      </ButtonLink>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="label text-muted">Responsibilities</p>
                      <ul className="mt-3 space-y-2">
                        {role.responsibilities.map((r) => (
                          <li key={r} className="flex gap-2.5 text-small text-secondary">
                            <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-3">
                      <p className="label text-muted">What we look for</p>
                      <ul className="mt-3 space-y-2">
                        {role.requirements.map((r) => (
                          <li key={r} className="flex gap-2.5 text-small text-secondary">
                            <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-hairline-strong" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        ) : (
          <div className="surface-sunken mt-8 px-6 py-14 text-center">
            <p className="text-h3 text-primary">Nothing open at the moment</p>
            <p className="mx-auto mt-2 max-w-md text-small text-secondary">
              We keep speculative applications on file and come back to them when
              a role opens.
            </p>
            <ButtonLink
              href={`mailto:${company.email}?subject=Speculative application`}
              variant="secondary"
              external
              className="mt-6"
            >
              Send a speculative application
            </ButtonLink>
          </div>
        )}

        <p className="mt-6 text-small text-muted">
          Roles listed here are placeholders describing the functions a company of
          this type hires for. Replace with real vacancies before publishing.
        </p>
      </Section>

      {/* Process FAQ */}
      <Section tone="canvas">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Hiring process" title="What to expect" />
          </div>
          <div className="lg:col-span-8">
            <Accordion
              items={[
                { title: "How do I apply?", content: <p>By email, with a CV and a short note on why the role fits. There is no application portal, and we do not ask for unpaid test work.</p> },
                { title: "What does the process look like?", content: <p>An initial conversation, a practical discussion of a real sourcing or quality problem, and a final conversation with the team you would join. Usually three steps over two to three weeks.</p> },
                { title: "Is travel really required?", content: <p>For sourcing and quality roles, yes. Supplier screening does not happen over email, and inspection happens at yards and ports. Commercial and documentation roles travel less.</p> },
                { title: "Do you hire outside Indonesia?", content: <p>Commercial roles can be remote for candidates in buyer time zones. Sourcing, quality and documentation roles are Indonesia-based because the work is.</p> },
                { title: "Will I hear back?", content: <p>Yes. We reply to every application, including unsuccessful ones. If we have gone quiet, chase us.</p> },
              ]}
            />
          </div>
        </div>
      </Section>

      <JsonLd data={breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Careers", href: "/careers" }])} />
    </>
  );
}
