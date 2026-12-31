import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Plus } from "lucide-react";
import Link from "next/link";
import { services, firm } from "@/lib/content";
import { PageHero, ContactBand } from "@/components/ui";
import { AppointmentButton } from "@/components/appointment-dialog";
import { practiceGuides } from "@/lib/practice-guides";
import { pageMetadata } from "@/lib/seo";
import { BreadcrumbData } from "@/components/structured-data";
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  return pageMetadata({
    path: `/practice-areas/${service.slug}`,
    title: `${service.title} in Delhi`,
    description: `${service.title} at Remedium Law Firm, Delhi. ${service.description}`,
    keywords: [
      `${service.title} Delhi`,
      `${service.title} advocate`,
      ...service.topics.slice(0, 2),
    ],
  });
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];
  const guide = practiceGuides[slug];
  if (!service || !guide) notFound();
  return (
    <>
      <BreadcrumbData
        items={[
          { name: "Practice Areas", path: "/practice-areas" },
          { name: service.title, path: `/practice-areas/${service.slug}` },
        ]}
      />
      <PageHero
        eyebrow="PRACTICE AREA"
        breadcrumbs={[{ label: "Practice Areas", href: "/practice-areas" }]}
        breadcrumbLabel={service.title}
        title={service.title}
        description={service.description}
        imageSrc={
          [
            "corporate",
            "commercial",
            "banking",
            "tax",
            "property",
            "real-estate",
          ].some((subject) => slug.includes(subject))
            ? "/images/legal-desk.png"
            : "/images/courthouse.png"
        }
      />
      <section className="section container detail-grid">
        <article className="practice-guide">
          <p className="eyebrow">UNDERSTANDING YOUR MATTER</p>
          <h2>An informed starting point.</h2>
          <p className="lead">{service.introduction}</p>
          <p>{guide.overview}</p>
          <nav className="guide-toc" aria-label="Practice area contents">
            <a href="#matters">Matters to discuss</a>
            <a href="#documents">Documents to prepare</a>
            <a href="#legal-framework">Legal framework</a>
            <a href="#process">The process</a>
            <a href="#practice-faqs">FAQs</a>
            <a href="#references">Reference reading</a>
          </nav>

          <section className="guide-section" id="matters">
            <p className="eyebrow">THE QUESTIONS BEHIND THE ENQUIRY</p>
            <h2>Matters to discuss.</h2>
            {guide.matters.map((matter) => (
              <div className="guide-matter" key={matter.title}>
                <h3>{matter.title}</h3>
                <p>{matter.description}</p>
              </div>
            ))}
          </section>

          <section className="guide-section guide-documents" id="documents">
            <p className="eyebrow">BEFORE WE SPEAK</p>
            <h2>Documents to prepare.</h2>
            <ul className="topic-list">
              {guide.documents.map((document) => (
                <li key={document}>
                  <Check size={17} />
                  <span>{document}</span>
                </li>
              ))}
            </ul>
            <p className="editorial-note">
              Keep originals safe. Confirm a suitable way to share documents
              with the firm before sending sensitive material.
            </p>
          </section>

          <section className="guide-section" id="legal-framework">
            <p className="eyebrow">CONTEXT AND CONSIDERATIONS</p>
            <h2>The legal framework.</h2>
            <p>{guide.framework}</p>
          </section>

          <section className="guide-section" id="process">
            <p className="eyebrow">FROM THE FIRST DISCUSSION</p>
            <h2>How a matter may progress.</h2>
            {guide.stages.map((stage, step) => (
              <div className="service-process-step" key={stage.title}>
                <span>0{step + 1}</span>
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </div>
            ))}
          </section>

          <section className="guide-section" id="practice-faqs">
            <p className="eyebrow">A LITTLE MORE CLARITY</p>
            <h2>Frequently asked questions.</h2>
            <div className="faq-list guide-faqs">
              {guide.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>
                    {faq.question}
                    <Plus size={18} aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="guide-section guide-references" id="references">
            <p className="eyebrow">OFFICIAL RESOURCES</p>
            <h2>Reference reading.</h2>
            <ul>
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {source.title}
                    <ArrowRight size={17} />
                  </a>
                </li>
              ))}
              {service.reference && (
                <li>
                  <a
                    href={service.reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {service.reference.title}
                    <ArrowRight size={17} />
                  </a>
                </li>
              )}
            </ul>
            <p className="editorial-note">
              General information, checked on 30 December 2026. The provisions,
              procedure and scope relevant to your matter require an individual
              review; no result or timeframe is assured.
            </p>
          </section>
        </article>
        <aside className="detail-aside">
          <h3>Begin with a free consultation.</h3>
          <p>
            Discuss your enquiry, the available records and a suitable next step
            with the firm.
          </p>
          <AppointmentButton />
          <a href={firm.telephone}>
            {firm.phone}
            <ArrowRight size={16} />
          </a>
          <h4>Explore other areas</h4>
          {services
            .filter((s) => service.related.includes(s.slug))
            .map((s) => (
              <Link href={`/practice-areas/${s.slug}`} key={s.slug}>
                {s.title}
                <ArrowRight size={16} />
              </Link>
            ))}
          <Link href="/practice-areas">
            All practice areas
            <ArrowRight size={16} />
          </Link>
        </aside>
      </section>
      <ContactBand />
    </>
  );
}
