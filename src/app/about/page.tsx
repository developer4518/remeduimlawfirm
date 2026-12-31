import type { Metadata } from "next";
import { PageHero, ContactBand } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { FirmIntroduction, ValuesStrip } from "@/components/editorial-sections";
import { firm } from "@/lib/content";
import { AwardsSection } from "@/components/awards-section";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Our Delhi Law Firm",
  description:
    "Learn about Remedium Law Firm in Gagan Vihar, Delhi, our approach to legal matters, guiding principles and Manoj Jain (Sagar)'s awards and recognition.",
  keywords: ["about Remedium Law Firm", "Manoj Jain Sagar advocate"],
});
export default function About() {
  return (
    <>
      <PageHero
        eyebrow="THE FIRM"
        title="A principled perspective. A human approach."
        description="Understanding the matter starts with understanding the person behind it."
        imageSrc="/images/law-library.png"
      />
      <FirmIntroduction />
      <ValuesStrip />
      <section className="section container intro-grid">
        <Reveal>
          <p className="eyebrow">ABOUT REMEDIUM</p>
          <h2>
            Space for the facts.
            <br />
            <em>Attention to the detail.</em>
          </h2>
        </Reveal>
        <Reveal className="intro-copy">
          <p className="lead">Remedium Law Firm is based at {firm.address}.</p>
          <p>
            This website introduces the firm and provides a starting point for
            enquiries. The principles described here express an intended
            approach: listening carefully, communicating clearly and considering
            each matter in its own context.
          </p>
          <p className="placeholder-note">
            Firm profile awaiting approval. The firm’s history, constitution and
            additional background will be added after verification.
          </p>
        </Reveal>
      </section>
      <section className="section values-section" id="approach">
        <div className="container">
          <Reveal>
            <p className="eyebrow">OUR GUIDING PRINCIPLES</p>
            <h2>
              Considered at <em>every step.</em>
            </h2>
          </Reveal>
          <div className="values-grid">
            {[
              [
                "01",
                "Listen with care",
                "A useful discussion begins with space to explain the circumstances, ask questions and identify what matters.",
              ],
              [
                "02",
                "Bring clarity",
                "Legal language should support understanding. Clear explanations help make the next steps easier to discuss.",
              ],
              [
                "03",
                "Act with purpose",
                "A considered scope and open communication provide a foundation for any agreed professional engagement.",
              ],
            ].map(([n, title, text]) => (
              <Reveal key={n}>
                <article className="value-card">
                  <span>{n}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <AwardsSection />
      <ContactBand />
    </>
  );
}
