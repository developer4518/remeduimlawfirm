import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { services, firm } from "@/lib/content";
import { PageHero, ButtonLink, ContactBand } from "@/components/ui";
import { Reveal } from "@/components/reveal";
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
  return {
    title: service?.title || "Practice Area",
    description: service?.description,
  };
}
export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.slug === slug);
  const service = services[index];
  if (!service) notFound();
  return (
    <>
      <PageHero
        eyebrow="PRACTICE AREA"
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
        <Reveal>
          <p className="eyebrow">A STARTING POINT</p>
          <h2>
            Understanding
            <br />
            <em>your matter.</em>
          </h2>
          <p className="lead">{service.introduction}</p>
          {service.reference && (
            <p>
              <a
                className="text-link"
                href={service.reference.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {service.reference.title}
                <ArrowRight size={17} />
              </a>
            </p>
          )}
          <h3 className="subheading">Subjects for an initial discussion</h3>
          <p className="service-scope-note">
            These topics introduce the practice area. The work to be undertaken
            in your matter is discussed and agreed individually.
          </p>
          <ul className="topic-list">
            {service.topics.map((topic) => (
              <li key={topic}>
                <Check size={17} />
                {topic}
              </li>
            ))}
          </ul>
          <p>
            The appropriate course depends on the facts and applicable
            requirements. Scope, availability and professional terms should be
            confirmed directly with the firm.
          </p>
          <div className="service-process">
            <p className="eyebrow">HOW A MATTER BEGINS</p>
            {[
              ["Prepare the background", service.preparation],
              ["Discuss the context", service.review],
              [
                "Agree the next step",
                "Following an initial review, discuss the scope, professional terms and proposed next steps with the firm. Any applicable process and timing depend on the particular matter; no result or timeframe is assured.",
              ],
            ].map(([title, text], step) => (
              <Reveal key={title}>
                <div className="service-process-step">
                  <span>0{step + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
        <aside className="detail-aside">
          <h3>Begin with a conversation.</h3>
          <p>
            Call to discuss your enquiry and the proposed scope of assistance.
          </p>
          <ButtonLink href={firm.telephone}>{firm.phone}</ButtonLink>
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
