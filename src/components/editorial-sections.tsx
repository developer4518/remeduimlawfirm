import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Scale,
  MessagesSquare,
  Plus,
  Phone,
  MapPin,
  Mail,
} from "lucide-react";
import { services, firm, faqs, advocates } from "@/lib/content";
import { Reveal } from "./reveal";
import { ButtonLink, TextLink } from "./ui";

export function FirmIntroduction() {
  return (
    <section className="section container reference-intro" id="introduction">
      <Reveal className="intro-photographs">
        <div className="intro-photo intro-photo-first">
          <Image
            src="/images/legal-desk.png"
            alt="Brass scales and an open book, illustrative legal artwork"
            fill
            sizes="(max-width: 767px) 45vw, 25vw"
          />
        </div>
        <div className="intro-photo intro-photo-second">
          <Image
            src="/images/legal-desk.png"
            alt=""
            fill
            sizes="(max-width: 767px) 45vw, 25vw"
          />
        </div>
      </Reveal>
      <Reveal className="reference-intro-copy">
        <p className="eyebrow">About us</p>
        <h2>
          Rooted in principle.
          <br />
          Considered in approach.
        </h2>
        <p>
          Remedium Law Firm is based in Delhi. Every legal question brings its
          own circumstances. A thoughtful discussion starts with understanding
          the facts and what matters to you.
        </p>
        <div className="intro-feature">
          <span>
            <Scale size={26} strokeWidth={1.3} />
          </span>
          <div>
            <h3>A clear starting point</h3>
            <p>
              Make room for the context, the documents and the questions you
              want to ask.
            </p>
          </div>
        </div>
        <div className="intro-feature">
          <span>
            <MessagesSquare size={26} strokeWidth={1.3} />
          </span>
          <div>
            <h3>Thoughtful legal dialogue</h3>
            <p>
              Discuss the scope and the possible next steps directly with the
              firm.
            </p>
          </div>
        </div>
        <TextLink href="/about">More about the firm</TextLink>
      </Reveal>
    </section>
  );
}

export function ValuesStrip() {
  return (
    <section className="container reference-values" aria-label="Our approach">
      {[
        ["01", "Listen", "Understanding your circumstances."],
        ["02", "Consider", "Making room for the relevant detail."],
        ["03", "Communicate", "A clear conversation about the next step."],
      ].map(([n, title, text]) => (
        <Reveal key={n}>
          <div className="reference-value">
            <span>{n}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

export function TeamSection({ full = false }: { full?: boolean }) {
  return (
    <section className="reference-team section">
      <div className="container reference-team-grid">
        <Reveal className="reference-team-intro">
          <p className="eyebrow">Our Legal Team</p>
          <h2>
            The people
            <br />
            behind the
            <br />
            perspective.
          </h2>
          <p>
            Meet the advocates at Remedium Law Firm, led by Manoj Jain (Sagar).
            A shared commitment to listening carefully and understanding your
            circumstances.
          </p>
          <ButtonLink href={full ? "/contact" : "/our-team"}>
            {full ? "Contact the firm" : "Meet the legal team"}
          </ButtonLink>
        </Reveal>
        {advocates.map((advocate, i) => (
          <Reveal key={advocate.name} delay={(i % 3) * 0.06}>
            <article className="reference-profile">
              <div className="reference-profile-portrait">
                <Image
                  src={advocate.image}
                  alt={`${advocate.name}, ${advocate.role}`}
                  fill
                  sizes="(max-width: 420px) 90vw, (max-width: 767px) 45vw, 30vw"
                />
              </div>
              <div className="reference-profile-label">
                <div>
                  <h3>{advocate.name}</h3>
                  <p>{advocate.role}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function PracticeShowcase() {
  const items = services.slice(0, 6);
  const column = (list: typeof items, offset: number) => (
    <div className="reference-practice-column">
      {list.map((service, i) => (
        <Reveal key={service.slug} delay={i * 0.04}>
          <Link
            className={`reference-practice-card ${(i + offset) % 3 === 0 ? "is-orange" : ""}`}
            href={`/practice-areas/${service.slug}`}
          >
            <span>0{i + offset + 1}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ArrowUpRight size={21} />
          </Link>
        </Reveal>
      ))}
    </div>
  );
  return (
    <section className="section container reference-practice">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">Practice Areas</p>
          <h2>
            A clear perspective.
            <br />
            Across legal disciplines.
          </h2>
        </div>
        <TextLink href="/practice-areas">
          Explore all {services.length} practice areas
        </TextLink>
      </Reveal>
      <div className="reference-practice-grid">
        {column(items.slice(0, 3), 0)}
        <Reveal className="reference-practice-photo">
          <Image
            src="/images/law-library.png"
            alt="Books and documents in an illustrative legal reading room"
            fill
            sizes="(max-width: 767px) 90vw, 30vw"
          />
          <div>
            <span>REMEDIUM LAW FIRM</span>
            <h3>
              Space for the facts.
              <br />
              Care for the detail.
            </h3>
          </div>
        </Reveal>
        {column(items.slice(3, 6), 3)}
      </div>
    </section>
  );
}

export function ApproachStatement() {
  return (
    <section className="container reference-statement">
      <Reveal className="reference-statement-image">
        <Image
          src="/images/legal-desk.png"
          alt="Illustrative legal desk with scales and documentation"
          fill
          sizes="(max-width: 767px) 90vw, 40vw"
        />
      </Reveal>
      <Reveal className="reference-statement-copy">
        <p className="eyebrow">Our approach</p>
        <span className="statement-quote" aria-hidden="true">
          “
        </span>
        <h2>
          A clear understanding is the beginning of a considered way forward.
        </h2>
        <p>
          Listen carefully. Consider the circumstances. Agree on the next step.
        </p>
        <TextLink href="/about#approach">
          The principles behind our approach
        </TextLink>
      </Reveal>
    </section>
  );
}

export function FAQSection() {
  return (
    <section className="section reference-faq">
      <div className="container">
        <Reveal className="center-heading">
          <p className="eyebrow">Frequently asked questions</p>
          <h2>
            A few answers.
            <br />A clearer starting point.
          </h2>
          <p>Practical information before a conversation with the firm.</p>
        </Reveal>
        <div className="reference-faq-grid">
          <div className="reference-faq-art" aria-hidden="true">
            <Image
              src="/images/lady-justice.png"
              alt=""
              fill
              sizes="(max-width: 767px) 0px, 30vw"
            />
          </div>
          <Reveal>
            <div className="faq-list">
              {faqs.slice(0, 4).map(([q, a]) => (
                <details key={q}>
                  <summary>
                    <span>{q}</span>
                    <Plus size={20} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <TextLink href="/faqs">
              View all frequently asked questions
            </TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function ContactPanel() {
  return (
    <section className="section container reference-contact-section">
      <Reveal className="center-heading">
        <p className="eyebrow">Contact us</p>
        <h2>
          Let’s talk about
          <br />
          your next step.
        </h2>
        <p>A conversation with the firm is a starting point.</p>
      </Reveal>
      <div className="reference-contact-panel">
        <Reveal className="reference-contact-image">
          <Image
            src="/images/legal-desk.png"
            alt="Illustrative scales of justice and an open legal book"
            fill
            sizes="(max-width: 767px) 90vw, 45vw"
          />
        </Reveal>
        <Reveal className="reference-contact-details">
          <p className="eyebrow">Remedium Law Firm · Delhi</p>
          <h3>Begin with a conversation.</h3>
          <p>
            Please contact the firm directly to discuss your enquiry and arrange
            a suitable time.
          </p>
          <a className="reference-contact-phone" href={firm.telephone}>
            <Phone size={21} />
            <span>{firm.phone}</span>
            <ArrowUpRight size={21} />
          </a>
          <a className="contact-email" href={`mailto:${firm.email}`}>
            <Mail size={20} />
            <span>{firm.email}</span>
          </a>
          <div className="reference-contact-address">
            <MapPin size={22} />
            <address>
              <a href={firm.maps} target="_blank" rel="noopener noreferrer">
                {firm.address}
              </a>
            </address>
          </div>
          <div className="reference-contact-address">
            <MapPin size={22} />
            <address>
              <a
                href={firm.chamberMaps}
                target="_blank"
                rel="noopener noreferrer"
              >
                {firm.chamberAddress}
              </a>
            </address>
          </div>
          <ButtonLink href="/contact">Contact information</ButtonLink>
          <p className="editorial-note">
            Please call ahead before visiting. An enquiry does not establish an
            advocate–client relationship.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
