import type { Metadata } from "next";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/content";
import { PageHero, ContactBand, TextLink } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  path: "/faqs",
  title: "Frequently Asked Questions",
  description:
    "Find information about contacting Remedium Law Firm, preparing an enquiry and discussing a professional engagement.",
  keywords: [
    "legal consultation FAQs",
    "preparing for an advocate consultation",
  ],
});
export default function FAQs() {
  return (
    <>
      <PageHero
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="A few questions. A clearer starting point."
        description="Practical information to help you prepare for a conversation with the firm."
        imageSrc="/images/reading-room.png"
      />
      <section className="section container faq-layout">
        <div>
          <p className="eyebrow">GOOD TO KNOW</p>
          <h2>
            Before
            <br />
            <em>we speak.</em>
          </h2>
          <p>
            For information specific to your enquiry, please contact the firm
            directly.
          </p>
          <TextLink href="/contact">Get in touch</TextLink>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], i) => (
            <details key={question}>
              <summary>
                <span className="faq-number">0{i + 1}</span>
                <span>{question}</span>
                <Plus size={19} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
