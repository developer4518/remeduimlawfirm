import type { Metadata } from "next";
import { PageHero, InsightsGrid, ContactBand } from "@/components/ui";
export const metadata: Metadata = {
  title: "Insights",
  description:
    "General legal awareness and sample editorial resources from the Remedium Law Firm website.",
};
export default function Insights() {
  return (
    <>
      <PageHero
        eyebrow="INSIGHTS"
        title="Understanding starts with a little perspective."
        description="Notes on preparation, documentation and approaching everyday legal questions with care."
        imageSrc="/images/legal-desk.png"
      />
      <section className="section container">
        <div className="listing-heading">
          <p className="eyebrow">FROM THE READING ROOM</p>
          <span>03 EDITORIAL NOTES</span>
        </div>
        <InsightsGrid />
        <div className="notice">
          <strong>Sample editorial content</strong>
          <p>
            These general awareness articles are draft content for firm review.
            They are not legal advice or a statement of current law.
          </p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
