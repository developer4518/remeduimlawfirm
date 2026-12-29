import Link from "next/link";
import { ArrowDown, ArrowUpRight, Phone } from "lucide-react";
import { ButtonLink, TextLink, InsightsGrid } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { Visual } from "@/components/visual";
import { HeroBackdrop } from "@/components/hero-backdrop";
import {
  FirmIntroduction,
  ValuesStrip,
  TeamSection,
  PracticeShowcase,
  ApproachStatement,
  FAQSection,
  ContactPanel,
} from "@/components/editorial-sections";
import { firm } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="reference-hero">
        <HeroBackdrop />
        <div className="reference-hero-shade" />
        <div className="reference-hero-facts">
          <Reveal>
            <span className="hero-fact-number">12</span>
            <p>Practice areas</p>
          </Reveal>
          <Reveal delay={0.08}>
            <span className="hero-fact-place">Delhi</span>
            <p>Based in India</p>
          </Reveal>
        </div>
        <Reveal className="reference-hero-aside">
          <p>
            Every legal question has a context. Start with a conversation, a
            clear understanding and a considered next step.
          </p>
          <Link href={firm.telephone}>
            <Phone size={16} />
            {firm.phone}
            <ArrowUpRight size={16} />
          </Link>
        </Reveal>
        <Reveal className="reference-hero-title">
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
        </Reveal>
        <Reveal className="reference-hero-card">
          <div className="hero-card-copy">
            <span className="hero-card-eyebrow">A STARTING POINT</span>
            <h2>
              Thoughtful
              <br />
              counsel.
            </h2>
            <Link href="/practice-areas">
              Explore our practice areas <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="hero-card-sculpture">
            <Visual variant={3} />
          </div>
        </Reveal>
        <a className="reference-scroll" href="#introduction">
          <ArrowDown size={15} />
          Scroll to discover
        </a>
      </section>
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
