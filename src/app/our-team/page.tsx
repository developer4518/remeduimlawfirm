import type { Metadata } from "next";
import { PageHero, ContactBand } from "@/components/ui";
import { TeamSection } from "@/components/editorial-sections";
export const metadata: Metadata = {
  title: "Our Legal Team",
  description:
    "Meet Manoj Kumar Jain (Sagar), Samson Honey, Aman Kumar, Tiya Singh and Vivek Yadav at Remedium Law Firm, Delhi.",
};
export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="OUR LEGAL TEAM"
        title="The people behind the perspective."
        description="Professional profiles, presented with the care and accuracy they deserve."
        imageSrc="/images/team-chambers.png"
      />
      <TeamSection full />
      <ContactBand />
    </>
  );
}
