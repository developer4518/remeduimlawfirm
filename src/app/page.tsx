import Link from "next/link";
import { ArrowDown, ArrowUpRight, Phone } from "lucide-react";
import { ButtonLink, TextLink, InsightsGrid } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { Visual } from "@/components/visual";
import { HeroBackdrop } from "@/components/hero-backdrop";
import { ConsultationSection } from "@/components/consultation-section";
import { AppointmentButton } from "@/components/appointment-dialog";
import {
  FirmIntroduction,
  ValuesStrip,
  TeamSection,
  PracticeShowcase,
  ApproachStatement,
  FAQSection,
  ContactPanel,
} from "@/components/editorial-sections";
import { firm, services } from "@/lib/content";
import { defaultDescription, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "Law Firm in Delhi",
  description: defaultDescription,
  keywords: [
    "legal consultation Delhi",
    ...services.map((service) => `${service.title} Delhi`),
  ],
});

export default function Home() {
  return (
    <>
      <section className="reference-hero">
        <HeroBackdrop />
        <div className="reference-hero-shade" />
        <div className="reference-hero-facts">
          <div>
            <span className="hero-fact-number">{services.length}</span>
            <p>Practice areas</p>
          </div>
          <div>
            <span className="hero-fact-place">Delhi</span>
            <p>Based in India</p>
          </div>
        </div>
        <div className="reference-hero-aside">
          <p>
            Every legal question has a context. Start with a conversation, a
            clear understanding and a considered next step.
          </p>
          <Link href={firm.telephone}>
            <Phone size={16} />
            {firm.phone}
            <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="reference-hero-title">
          <p className="eyebrow">REMEDIUM LAW FIRM</p>
          <h1>
            A clear perspective.
            <br />A considered
            <br />
            way forward.
          </h1>
          <ButtonLink href="/contact" light>
            Speak with the firm
          </ButtonLink>
        </div>
        <div className="reference-hero-card">
          <div className="hero-card-copy">
            <span className="hero-card-eyebrow">INITIAL CONSULTATION</span>
            <h2>Free</h2>
            <p className="hero-card-consultation">
              An initial legal conversation.
            </p>
            <AppointmentButton className="hero-booking-button" />
          </div>
          <div className="hero-card-sculpture">
            <Visual variant={3} />
          </div>
        </div>
        <a className="reference-scroll" href="#introduction">
          <ArrowDown size={15} />
          Scroll to discover
        </a>
      </section>
      <ConsultationSection />
      <FirmIntroduction />
      <ValuesStrip />
      <TeamSection />
      <PracticeShowcase />
      <ApproachStatement />
      <FAQSection />
      <section className="section container reference-insights">
        <Reveal className="center-heading">
          <p className="eyebrow">Insights</p>
          <h2>From the reading room.</h2>
          <p>
            Thoughtful notes on preparation, documentation
            <br />
            and approaching legal questions with care.
          </p>
        </Reveal>
        <InsightsGrid />
        <div className="reference-insights-bottom">
          <p className="editorial-note">
            Sample editorial content for general awareness. Not legal advice.
          </p>
          <TextLink href="/insights">Explore all insights</TextLink>
        </div>
      </section>
      <ContactPanel />
    </>
  );
}
