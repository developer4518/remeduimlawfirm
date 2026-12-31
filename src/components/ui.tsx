import Link from "next/link";
import Image from "next/image";
import { Children, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { firm, services, articles } from "@/lib/content";
import { ServiceIcon } from "./icons";
import { Reveal } from "./reveal";
export function PolicyArticle({ children }: { children: ReactNode }) {
  return (
    <article className="section container policy-body">
      {Children.map(children, (child) => (
        <Reveal>{child}</Reveal>
      ))}
    </article>
  );
}
export function ButtonLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link href={href} className={`button ${light ? "button-light" : ""}`}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className="text-link">
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  actionHref = "/contact",
  actionLabel = "Speak with the firm",
  breadcrumbs = [],
  breadcrumbLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  actionHref?: string;
  actionLabel?: string;
  breadcrumbs?: { label: string; href: string }[];
  breadcrumbLabel?: string;
}) {
  return (
    <section className="page-hero">
      <Image
        className="page-hero-image"
        src={imageSrc}
        alt=""
        fill
        preload
        sizes="100vw"
      />
      <div className="page-hero-shade" aria-hidden="true" />
      <div className="container page-hero-grid">
        <div className="page-hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-description">{description}</p>
          <ButtonLink href={actionHref} light>
            {actionLabel}
          </ButtonLink>
        </div>
      </div>
      <nav className="container breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {breadcrumbs.map((item) => (
          <span key={item.href} style={{ display: "contents" }}>
            <span aria-hidden="true">/</span>
            <Link href={item.href}>{item.label}</Link>
          </span>
        ))}
        <span>/</span>
        <span aria-current="page">{breadcrumbLabel || eyebrow}</span>
      </nav>
    </section>
  );
}
export function PracticeGrid({ limit }: { limit?: number }) {
  return (
    <div className="practice-grid">
      {services.slice(0, limit).map((service, i) => (
        <Reveal key={service.slug} delay={(i % 3) * 0.06}>
          <Link
            className="practice-card"
            href={`/practice-areas/${service.slug}`}
          >
            <div className="card-top">
              <ServiceIcon name={service.icon} />
              <span>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="card-link">
              Explore area <ArrowUpRight size={17} />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
export function InsightsGrid() {
  return (
    <div className="insights-grid">
      {articles.map((article, i) => (
        <Reveal key={article.slug} delay={i * 0.07}>
          <Link className="insight-card" href={`/insights/${article.slug}`}>
            <div
              className={`article-visual article-visual-${i}`}
              aria-hidden="true"
            >
              <Image
                src={
                  [
                    "/images/legal-desk.png",
                    "/images/law-library.png",
                    "/images/lady-justice.png",
                  ][i]
                }
                alt=""
                fill
                sizes="(max-width: 767px) 90vw, 30vw"
              />
            </div>
            <div className="article-meta">
              <span>{article.category}</span>
              <span>{article.readTime}</span>
            </div>
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
            <span className="card-link">
              Read insight <ArrowUpRight size={16} />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="container contact-band-inner">
        <Reveal>
          <p className="eyebrow">A CONVERSATION IS A STARTING POINT</p>
          <h2>
            Let’s bring clarity
            <br />
            to your next step.
          </h2>
        </Reveal>
        <div>
          <p>
            For enquiries or to arrange a discussion,
            <br />
            please contact the firm directly.
          </p>
          <ButtonLink href={firm.telephone} light>
            <Phone size={16} />
            {firm.phone}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="container footer-top">
        <Link className="footer-logo" href="/">
          <Image
            className="footer-emblem"
            src="/brand/remedium-emblem.png"
            alt="Remedium Law Firm emblem"
            width={84}
            height={84}
            sizes="84px"
          />
          <span>Remedium Law Firm</span>
        </Link>
        <a className="footer-direct" href={firm.telephone}>
          <Phone size={19} />
          {firm.phone}
          <ArrowUpRight size={19} />
        </a>
      </div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>About the firm</h3>
          <p>
            Thoughtful counsel.
            <br />A considered way forward.
          </p>
          <span className="location-label">BASED IN DELHI, INDIA</span>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/about">The Firm</Link>
          <Link href="/practice-areas">Practice Areas</Link>
          <Link href="/our-team">Our Legal Team</Link>
          <Link href="/insights">Insights</Link>
          <Link href="/faqs">FAQs</Link>
        </div>
        <div>
          <h3>Practice areas</h3>
          {services.slice(0, 4).map((service) => (
            <Link key={service.slug} href={`/practice-areas/${service.slug}`}>
              {service.title}
            </Link>
          ))}
        </div>
        <div className="footer-contact">
          <h3>Get in touch</h3>
          <a href={firm.telephone}>
            <Phone size={15} />
            {firm.phone}
          </a>
          <a className="contact-email" href={`mailto:${firm.email}`}>
            <Mail size={17} />
            <span>{firm.email}</span>
          </a>
          <a href={firm.maps} target="_blank" rel="noopener noreferrer">
            <MapPin size={17} />
            <span>{firm.address}</span>
          </a>
          <a href={firm.chamberMaps} target="_blank" rel="noopener noreferrer">
            <MapPin size={17} />
            <span>{firm.chamberAddress}</span>
          </a>
          <a
            href={firm.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="map-link"
          >
            View on Google Maps <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <div className="container footer-note">
        <p>
          This website is for general information only and does not constitute
          legal advice. An enquiry does not establish an advocate–client
          relationship.
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Remedium Law Firm</span>
          <div>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/disclaimer">Disclaimer</Link>
          </div>
          <span>Made with purpose.</span>
        </div>
      </div>
    </footer>
  );
}
