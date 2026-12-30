import type { Metadata } from "next";
import { PageHero, PracticeGrid, ContactBand } from "@/components/ui";
import { ConsultationSection } from "@/components/consultation-section";
export const metadata: Metadata = {
  title: "Practice Areas",
  description:
    "Explore the 12 practice areas of Remedium Law Firm, with introductions to each service and direct contact details.",
};
export default function PracticeAreas() {
  return (
    <>
      <PageHero
        eyebrow="PRACTICE AREAS"
        title="Different matters. A considered approach."
        description="Explore the firm’s areas of legal work, with room to understand your particular circumstances."
        imageSrc="/images/courthouse.png"
      />
      <ConsultationSection />
      <section className="section container">
        <div className="practice-introduction">
          <p className="eyebrow">OUR LEGAL SERVICES</p>
          <p className="lead">
            Remedium Law Firm provides assistance across the following 12
            practice areas. Contact the firm to discuss the circumstances and
            scope of your enquiry.
          </p>
        </div>
        <PracticeGrid />
      </section>
      <ContactBand />
    </>
  );
}
