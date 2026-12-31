import type { Metadata } from "next";
import { PageHero, PracticeGrid, ContactBand } from "@/components/ui";
import { ConsultationSection } from "@/components/consultation-section";
import { services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  path: "/practice-areas",
  title: "Legal Services & Practice Areas in Delhi",
  description: `Explore ${services.length} practice areas at Remedium Law Firm, Delhi, including civil litigation, criminal, family, property, consumer and commercial law.`,
  keywords: ["legal services Delhi", "Delhi law firm practice areas"],
});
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
            Remedium Law Firm provides assistance across the following{" "}
            {services.length} practice areas. Contact the firm to discuss the
            circumstances and scope of your enquiry.
          </p>
        </div>
        <PracticeGrid />
      </section>
      <ContactBand />
    </>
  );
}
